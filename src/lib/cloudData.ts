import { supabase } from '@/lib/supabase'

export type CloudHighlight = {
  id: number
  book_id: string
  chapter: number
  verse_start: number
  verse_end: number
  color: string
  created_at: string
  updated_at: string
}

export type CloudSettings = {
  theme?: 'light' | 'dark'
  fontSize?: 'small' | 'medium' | 'large'
  lineSpacing?: 'compact' | 'comfortable'
  showVerseNumbers?: boolean
  translation?: string
  reminderEnabled?: boolean
  reminderTime?: string
  confession?: Record<string, number[]>
  saintNotifications?: Record<string, unknown>
  rosary?: Record<string, unknown>
  [key: string]: unknown
}

export type CloudBackup = {
  id: string
  storage_path: string
  label: string
  size_bytes: number
  created_at: string
}

type QueueOp =
  | { kind: 'highlight-save'; highlight: CloudHighlight }
  | { kind: 'highlight-remove'; id: number }
  | { kind: 'preferences'; settings: CloudSettings }

export const PREFERENCES_EVENT = 'trilho:preferences-changed'
export const HIGHLIGHTS_EVENT = 'trilho:highlights-changed'

const HIGHLIGHTS_KEY = 'trilho_highlights'
const PREFERENCES_KEY = 'trilho_cloud_preferences'
const QUEUE_KEY = 'trilho_supabase_queue'

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    return
  }
}

function isOnline() {
  return typeof navigator === 'undefined' || navigator.onLine !== false
}

function electronApi(): any {
  if (typeof window === 'undefined') return null
  return (window as any).catolicoAPI || null
}

function normalizeHighlight(value: any): CloudHighlight | null {
  if (!value || typeof value.book_id !== 'string') return null
  const id = Number(value.id ?? value.local_id)
  const chapter = Number(value.chapter)
  const verseStart = Number(value.verse_start)
  const verseEnd = Number(value.verse_end)
  if (!Number.isFinite(id) || !Number.isFinite(chapter) || !Number.isFinite(verseStart)) return null
  return {
    id,
    book_id: value.book_id,
    chapter,
    verse_start: verseStart,
    verse_end: Number.isFinite(verseEnd) ? verseEnd : verseStart,
    color: typeof value.color === 'string' ? value.color : '#FFF9C4',
    created_at: typeof value.created_at === 'string' ? value.created_at : new Date().toISOString(),
    updated_at: typeof value.updated_at === 'string' ? value.updated_at : new Date().toISOString(),
  }
}

export function readLocalHighlights(): CloudHighlight[] {
  const rows = readJson<any[]>(HIGHLIGHTS_KEY, [])
  return rows.map(normalizeHighlight).filter((h): h is CloudHighlight => h !== null)
}

export function writeLocalHighlights(highlights: CloudHighlight[]) {
  const sorted = [...highlights].sort((a, b) =>
    a.book_id.localeCompare(b.book_id) ||
    a.chapter - b.chapter ||
    a.verse_start - b.verse_start ||
    a.id - b.id
  )
  writeJson(HIGHLIGHTS_KEY, sorted)
  window.dispatchEvent(new CustomEvent(HIGHLIGHTS_EVENT, { detail: sorted }))
}

export function getLocalPreferences(): CloudSettings {
  return readJson<CloudSettings>(PREFERENCES_KEY, {})
}

export function writeLocalPreferences(settings: CloudSettings) {
  writeJson(PREFERENCES_KEY, settings)
  window.dispatchEvent(new CustomEvent(PREFERENCES_EVENT, { detail: settings }))
}

const NOVENAS_PROGRESS_KEY = 'trilho_novenas_progress'

export function getLocalNovenasProgress(): Record<string, number> {
  return readJson<Record<string, number>>(NOVENAS_PROGRESS_KEY, {})
}

export function writeLocalNovenasProgress(progress: Record<string, number>) {
  writeJson(NOVENAS_PROGRESS_KEY, progress)
}

async function getElectronHighlights(): Promise<CloudHighlight[]> {
  const api = electronApi()
  if (!api || typeof api.getAllHighlights !== 'function') return []
  try {
    const result = await api.getAllHighlights()
    if (!result?.success) return []
    const rows: any[] = result.data || []
    return rows
      .map((row: any) => normalizeHighlight(row))
      .filter((h): h is CloudHighlight => h !== null)
  } catch {
    return []
  }
}

export async function getCurrentUserId(): Promise<string | null> {
  if (!supabase) return null
  try {
    const { data } = await supabase.auth.getUser()
    return data.user?.id ?? null
  } catch {
    return null
  }
}

async function resolveUserId(explicit?: string | null): Promise<string | null> {
  if (explicit !== undefined) return explicit
  return getCurrentUserId()
}

function timestampOrZero(value: string) {
  const parsed = Date.parse(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function mergeHighlights(left: CloudHighlight[], right: CloudHighlight[]): CloudHighlight[] {
  const byId = new Map<number, CloudHighlight>()
  for (const highlight of [...left, ...right]) {
    const current = byId.get(highlight.id)
    if (!current || timestampOrZero(highlight.updated_at) > timestampOrZero(current.updated_at)) {
      byId.set(highlight.id, highlight)
    }
  }
  return Array.from(byId.values())
}

async function pushHighlightsNow(userId: string, highlights: CloudHighlight[]) {
  if (!supabase || highlights.length === 0) return
  const rows = highlights.map((h) => ({
    user_id: userId,
    local_id: h.id,
    book_id: h.book_id,
    chapter: h.chapter,
    verse_start: h.verse_start,
    verse_end: h.verse_end,
    color: h.color,
    created_at: h.created_at,
    updated_at: h.updated_at,
  }))
  const { error } = await supabase
    .from('bible_highlights')
    .upsert(rows, { onConflict: 'user_id,book_id,chapter,verse_start,verse_end' })
  if (error) throw error
}

async function pullHighlights(userId: string): Promise<CloudHighlight[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('bible_highlights')
    .select('local_id, book_id, chapter, verse_start, verse_end, color, created_at, updated_at')
    .eq('user_id', userId)
  if (error) throw error
  return (data || [])
    .map((row) => normalizeHighlight({ ...row, id: row.local_id }))
    .filter((h): h is CloudHighlight => h !== null)
}

async function pushPreferencesNow(userId: string, settings: CloudSettings) {
  if (!supabase) return
  const { error } = await supabase
    .from('user_preferences')
    .upsert(
      { user_id: userId, settings, updated_at: new Date().toISOString() },
      { onConflict: 'user_id' }
    )
  if (error) throw error
}

async function pullPreferences(userId: string): Promise<CloudSettings> {
  if (!supabase) return {}
  const { data, error } = await supabase
    .from('user_preferences')
    .select('settings')
    .eq('user_id', userId)
    .maybeSingle()
  if (error) throw error
  return (data?.settings as CloudSettings) || {}
}

function readQueue(): QueueOp[] {
  return readJson<QueueOp[]>(QUEUE_KEY, [])
}

function writeQueue(ops: QueueOp[]) {
  writeJson(QUEUE_KEY, ops)
}

export async function flushQueue(userId: string): Promise<number> {
  const pending = readQueue()
  if (pending.length === 0 || !supabase || !isOnline()) return pending.length
  const failed: QueueOp[] = []
  for (const op of pending) {
    try {
      if (op.kind === 'highlight-save') {
        await pushHighlightsNow(userId, [op.highlight])
      } else if (op.kind === 'highlight-remove') {
        const { error } = await supabase
          .from('bible_highlights')
          .delete()
          .eq('user_id', userId)
          .eq('local_id', op.id)
        if (error) throw error
      } else {
        await pushPreferencesNow(userId, op.settings)
      }
    } catch {
      failed.push(op)
    }
  }
  writeQueue(failed)
  return failed.length
}

export async function updateCloudPreferences(patch: CloudSettings, userId?: string | null) {
  const settings = { ...getLocalPreferences(), ...patch }
  writeLocalPreferences(settings)
  const resolved = await resolveUserId(userId)
  if (!resolved) return
  if (!isOnline()) {
    const ops = readQueue().filter((op) => op.kind !== 'preferences')
    writeQueue([...ops, { kind: 'preferences', settings }])
    return
  }
  try {
    await pushPreferencesNow(resolved, settings)
  } catch {
    const ops = readQueue().filter((op) => op.kind !== 'preferences')
    writeQueue([...ops, { kind: 'preferences', settings }])
  }
}

export async function syncUserData(userId: string) {
  if (!supabase) return
  let localHighlights = readLocalHighlights()
  if (localHighlights.length === 0) {
    localHighlights = await getElectronHighlights()
    if (localHighlights.length > 0) writeLocalHighlights(localHighlights)
  }

  await flushQueue(userId)
  await flushNotesQueue(userId)

  try {
    const { data } = await supabase.auth.getUser()
    const user = data.user
    if (user) {
      const metadataName = user.user_metadata?.display_name || user.user_metadata?.full_name
      const fallbackName = user.email ? user.email.split('@')[0] : 'Usuário'
      await supabase.from('user_profiles').upsert(
        {
          id: user.id,
          display_name: typeof metadataName === 'string' && metadataName ? metadataName : fallbackName,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      )
    }
  } catch {
    return
  }

  try {
    const remoteSettings = await pullPreferences(userId)
    writeLocalPreferences({ ...getLocalPreferences(), ...remoteSettings })
  } catch {
    return
  }

  try {
    const remoteHighlights = await pullHighlights(userId)
    const merged = mergeHighlights(localHighlights, remoteHighlights)
    writeLocalHighlights(merged)
    await pushHighlightsNow(userId, merged)
  } catch {
    return
  }
}

export async function getAllHighlights(userId?: string | null): Promise<CloudHighlight[]> {
  const resolved = await resolveUserId(userId)
  if (!resolved) {
    const electronHighlights = await getElectronHighlights()
    if (electronHighlights.length > 0) {
      writeLocalHighlights(electronHighlights)
      return electronHighlights
    }
    return readLocalHighlights()
  }

  if (isOnline()) {
    await syncUserData(resolved)
  }
  return readLocalHighlights()
}

export function getChapterHighlights(highlights: CloudHighlight[], bookId: string, chapter: number) {
  return highlights.filter((h) => h.book_id === bookId && h.chapter === chapter)
}

export async function saveHighlight(
  bookId: string,
  chapter: number,
  verseStart: number,
  verseEnd: number,
  color: string,
  userId?: string | null
) {
  const existing = readLocalHighlights()
  const id = existing.reduce((max, h) => Math.max(max, h.id), 0) + 1
  const now = new Date().toISOString()
  const highlight: CloudHighlight = {
    id,
    book_id: bookId,
    chapter,
    verse_start: verseStart,
    verse_end: verseEnd,
    color,
    created_at: now,
    updated_at: now,
  }
  const api = electronApi()
  const resolved = await resolveUserId(userId)

  if (!resolved && api && typeof api.saveHighlight === 'function') {
    const result = await api.saveHighlight(bookId, chapter, verseStart, verseEnd, color)
    if (!result?.success) throw new Error('Não foi possível salvar o destaque.')
    const refreshed = await getElectronHighlights()
    writeLocalHighlights(refreshed)
    return highlight
  }

  const local = mergeHighlights(existing, [highlight])
  writeLocalHighlights(local)

  if (!resolved) return highlight

  if (!isOnline()) {
    const ops = readQueue().filter((op) => !(op.kind === 'highlight-save' && op.highlight.id === id))
    writeQueue([...ops, { kind: 'highlight-save', highlight }])
    return highlight
  }

  try {
    await pushHighlightsNow(resolved, [highlight])
  } catch {
    const ops = readQueue().filter((op) => !(op.kind === 'highlight-save' && op.highlight.id === id))
    writeQueue([...ops, { kind: 'highlight-save', highlight }])
  }
  return highlight
}

export async function removeHighlight(id: number, userId?: string | null) {
  const resolved = await resolveUserId(userId)
  const api = electronApi()

  if (!resolved && api && typeof api.removeHighlight === 'function') {
    const result = await api.removeHighlight(id)
    if (!result?.success) throw new Error('Não foi possível remover o destaque.')
  }

  const local = readLocalHighlights().filter((h) => h.id !== id)
  writeLocalHighlights(local)

  if (!resolved) return

  if (!isOnline()) {
    const ops = readQueue().filter((op) => !(op.kind === 'highlight-remove' && op.id === id))
    writeQueue([...ops, { kind: 'highlight-remove', id }])
    return
  }

  try {
    if (!supabase) return
    const { error } = await supabase
      .from('bible_highlights')
      .delete()
      .eq('user_id', resolved)
      .eq('local_id', id)
    if (error) throw error
  } catch {
    const ops = readQueue().filter((op) => !(op.kind === 'highlight-remove' && op.id === id))
    writeQueue([...ops, { kind: 'highlight-remove', id }])
  }
}

export async function uploadCloudBackup(userId: string, content: unknown, label: string) {
  if (!supabase) throw new Error('Supabase não configurado.')
  const payload = JSON.stringify(content)
  const path = `${userId}/${Date.now()}.json`
  const blob = new Blob([payload], { type: 'application/json' })
  const { error: uploadError } = await supabase.storage
    .from('backups')
    .upload(path, blob, { contentType: 'application/json', upsert: false })
  if (uploadError) throw uploadError
  const { error: insertError } = await supabase.from('user_backups').insert({
    user_id: userId,
    storage_path: path,
    label: label || 'Backup na nuvem',
    size_bytes: blob.size,
  })
  if (insertError) throw insertError
}

export async function listCloudBackups(userId: string): Promise<CloudBackup[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('user_backups')
    .select('id, storage_path, label, size_bytes, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data || []) as CloudBackup[]
}

export async function downloadCloudBackup(backup: CloudBackup): Promise<unknown> {
  if (!supabase) throw new Error('Supabase não configurado.')
  const { data, error } = await supabase.storage.from('backups').download(backup.storage_path)
  if (error) throw error
  return JSON.parse(await data.text())
}

export async function deleteCloudBackup(backup: CloudBackup) {
  if (!supabase) throw new Error('Supabase não configurado.')
  const { error: storageError } = await supabase.storage.from('backups').remove([backup.storage_path])
  if (storageError) throw storageError
  const { error: dbError } = await supabase.from('user_backups').delete().eq('id', backup.id)
  if (dbError) throw dbError
}

export type CloudNote = {
  id: number
  book_id: string | null
  chapter: number | null
  verse_start: number | null
  verse_end: number | null
  title: string
  content: string
  color: string
  created_at: string
  updated_at: string
}

const NOTES_KEY = 'trilho_notes'

export function readLocalNotes(): CloudNote[] {
  const rows = readJson<any[]>(NOTES_KEY, [])
  return rows.map(normalizeNote).filter((n): n is CloudNote => n !== null)
}

export function writeLocalNotes(notes: CloudNote[]) {
  const sorted = [...notes].sort((a, b) => {
    const aDate = new Date(a.updated_at).getTime()
    const bDate = new Date(b.updated_at).getTime()
    return bDate - aDate
  })
  writeJson(NOTES_KEY, sorted)
  window.dispatchEvent(new CustomEvent('trilho:notes-changed', { detail: sorted }))
}

function normalizeNote(value: any): CloudNote | null {
  if (!value || typeof value.title !== 'string') return null
  return {
    id: Number(value.id),
    book_id: value.book_id ?? null,
    chapter: Number(value.chapter) ?? null,
    verse_start: Number(value.verse_start) ?? null,
    verse_end: Number(value.verse_end) ?? null,
    title: value.title,
    content: value.content || '',
    color: typeof value.color === 'string' ? value.color : '#FFF9C4',
    created_at: typeof value.created_at === 'string' ? value.created_at : new Date().toISOString(),
    updated_at: typeof value.updated_at === 'string' ? value.updated_at : new Date().toISOString(),
  }
}

type NoteQueueOp =
  | { kind: 'note-save'; note: CloudNote }
  | { kind: 'note-remove'; id: number }

async function pushNotesNow(userId: string, notes: CloudNote[]) {
  if (!supabase || notes.length === 0) return
  const rows = notes.map((h) => ({
    user_id: userId,
    book_id: h.book_id,
    chapter: h.chapter,
    verse_start: h.verse_start,
    verse_end: h.verse_end,
    title: h.title,
    content: h.content,
    color: h.color,
  }))
  const { error } = await supabase
    .from('user_notes')
    .upsert(rows, { onConflict: 'user_id,book_id,chapter,verse_start,verse_end' })
  if (error) throw error
}

async function pullNotes(userId: string): Promise<CloudNote[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from('user_notes')
    .select('id, book_id, chapter, verse_start, verse_end, title, content, color, created_at, updated_at')
    .eq('user_id', userId)
  if (error) throw error
  return (data || [])
    .map((row) => normalizeNote({ ...row, id: row.id }))
    .filter((n): n is CloudNote => n !== null)
}

function readNoteQueue(): NoteQueueOp[] {
  return readJson<NoteQueueOp[]>(QUEUE_KEY.replace('highlights', 'notes'), [])
}

function writeNoteQueue(ops: NoteQueueOp[]) {
  const notesQueueKey = QUEUE_KEY.replace('highlights', 'notes')
  writeJson(notesQueueKey, ops)
}

export async function getAllNotes(userId?: string | null): Promise<CloudNote[]> {
  const resolved = await resolveUserId(userId)
  if (!resolved) return readLocalNotes()

  if (isOnline()) {
    try {
      await flushNotesQueue(resolved)
      const remote = await pullNotes(resolved)
      const merged = mergeNotes(readLocalNotes(), remote)
      writeLocalNotes(merged)
      await pushNotesNow(resolved, merged)
    } catch {
      // keep local cache
    }
  }
  return readLocalNotes()
}

export async function flushNotesQueue(userId: string): Promise<number> {
  const pending = readNoteQueue()
  if (pending.length === 0 || !supabase || !isOnline()) return pending.length
  const failed: NoteQueueOp[] = []
  for (const op of pending) {
    try {
      if (op.kind === 'note-save') {
        await pushNotesNow(userId, [op.note])
      } else if (op.kind === 'note-remove') {
        const { error } = await supabase
          .from('user_notes')
          .delete()
          .eq('user_id', userId)
          .eq('id', op.id)
        if (error) throw error
      }
    } catch {
      failed.push(op)
    }
  }
  writeNoteQueue(failed)
  return failed.length
}

export async function saveNote(
  title: string,
  content: string,
  bookId: string | null,
  chapter: number | null,
  verseStart: number | null,
  verseEnd: number | null,
  color: string,
  userId?: string | null
) {
  const existing = readLocalNotes()
  const note: CloudNote = {
    id: existing.reduce((max, n) => Math.max(max, n.id), 0) + 1,
    book_id: bookId,
    chapter,
    verse_start: verseStart,
    verse_end: verseEnd,
    title,
    content,
    color,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  const api = electronApi()
  const resolved = await resolveUserId(userId)

  if (!resolved && api && typeof api.saveNote === 'function') {
    // TODO: implement electron API saveNote if needed
    const local = mergeNotes(existing, [note])
    writeLocalNotes(local)
    return note
  }

  const local = mergeNotes(existing, [note])
  writeLocalNotes(local)

  if (!resolved) return note

  if (!isOnline()) {
    const ops = readNoteQueue().filter((op) => !(op.kind === 'note-save' && op.note.id === note.id))
    writeNoteQueue([...ops, { kind: 'note-save', note }])
    return note
  }

  try {
    await pushNotesNow(resolved, [note])
  } catch {
    const ops = readNoteQueue().filter((op) => !(op.kind === 'note-save' && op.note.id === note.id))
    writeNoteQueue([...ops, { kind: 'note-save', note }])
  }
  return note
}

export async function removeNote(id: number, userId?: string | null) {
  const resolved = await resolveUserId(userId)
  const api = electronApi()

  if (!resolved && api && typeof api.removeNote === 'function') {
    const result = await api.removeNote(id)
    if (!result?.success) throw new Error('Não foi possível remover a anotação.')
  }

  const local = readLocalNotes().filter((n) => n.id !== id)
  writeLocalNotes(local)

  if (!resolved) return

  if (!isOnline()) {
    const ops = readNoteQueue().filter((op) => !(op.kind === 'note-remove' && op.id === id))
    writeNoteQueue([...ops, { kind: 'note-remove', id }])
    return
  }

  try {
    if (!supabase) return
    const { error } = await supabase
      .from('user_notes')
      .delete()
      .eq('user_id', resolved)
      .eq('id', id)
    if (error) throw error
  } catch {
    const ops = readNoteQueue().filter((op) => !(op.kind === 'note-remove' && op.id === id))
    writeNoteQueue([...ops, { kind: 'note-remove', id }])
  }
}

function mergeNotes(left: CloudNote[], right: CloudNote[]): CloudNote[] {
  const byId = new Map<number, CloudNote>()
  for (const note of [...left, ...right]) {
    const current = byId.get(note.id)
    if (!current || note.updated_at > current.updated_at) {
      byId.set(note.id, note)
    }
  }
  return Array.from(byId.values())
}

