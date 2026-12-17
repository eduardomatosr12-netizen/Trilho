# Aplicativo Católico Offline

Aplicativo desktop cross‑platform para estudos católicos, funcionando totalmente offline. Todo o conteúdo ( Bíblia, orações, litúrgia, terço, confissão) está embutido no bundle ou armazenado localmente em SQLite, sem necessidade de conexão à internet.

## Tecnologias

- **Electron** + **React** + **TypeScript**
- **SQLite** (`better-sqlite3`) para persistência local
- Empacotado como executável único para Windows, macOS e Linux

## Estrutura de Pastas

```
/
│
├─ package.json          # Dependências e scripts npm
├─ vite.config.js        # Configuração do Vite + React
├─ tsconfig.json         # Configurações TypeScript
├─ electron.main.ts      # Processo principal Electron, inicialização do banco SQLite
├─ electron.preload.ts   # Ponte de IPC entre processo principal e renderer
├─ index.html            # Ponto de entrada da UI (HTML + sidebar estática)
│
├─ src/
│  ├─ react/
│  │  ├─ App.tsx         # Componente principal, sidebar e troca de páginas
│  │  ├─ main.tsx        # Raiz React (createRoot)
│  │  ├─ catolicoAPI.ts  # Re‑export do `window.catolicoAPI` exposto pelo preload
│  │  ├─ components/
│  │  │  └─ Sidebar.tsx  # Barra lateral com botões de navegação
│  │  └─ pages/
│  │     ├─ DailyLiturgy.tsx          # Liturgia do dia
│  │     ├─ Bible.tsx                 # Busca e navegação bíblica
│  │     ├─ Prayers.tsx               # Lista de orações
│  │     ├─ Rosary.tsx                # Contador e mistérios do terço
│  │     ├─ Confession.tsx            # Guia de exame de consciência
│  │     └─ Profile.tsx               # Configurações e perfil do usuário
│  └─ data/
│        └─ (banco SQLite criado em tempo de execução em app.getPath('userData'))
│
└─ assets/               # Ícones e imagens (pode ficar vazio; imagens podem ser adicionadas)
```

## Scripts de Instalação e Execução

1. **Instalar dependências:**

   ```bash
   npm install
   ```

2. **Rodar em desenvolvimento (Vite + Electron):**

   ```bash
   npm run dev
   ```

   ou

   ```bash
   npm start
   ```

   Isso iniciará o Electron com o app rodando offline.

3. **Build para produção (executável único):**

   ```bash
   npm run build
   ```

   O Vite gerará os arquivos de build na pasta `dist/`. Para empacotar em um executável nativo, você pode usar o `electron-builder` ou `electron-packager` adicionalmente.

## Como Cada Funcionalidade Funciona Offline

- **Banco de Dados Local**: Ao primeira inicialização, o processo Electron cria um arquivo `app.db` na pasta de dados do usuário (`%APPDATA%` em Windows, `~/Library/Application Support` em macOS). Todas as tabelas (leituras, bíblia, orações, terço, confissão, perfil) são criadas ali e persistidas localmente.

- **Dados Embutidos**: O `electron.main.ts` injeta algumas leituras do dia como exemplo. Caso queira adicionar mais leituras, orações ou versículos, basta inserir rows na tabela SQLite correspondente; o app lerá desse banco.

- **Atualizações**: Como tudo está local, basta substituir o arquivo `app.db` ou re‑build o aplicativo com novos dados. Não há chamada a APIs externas.

## Páginas do Aplicativo

| Página | Descrição |
|---|---|
| **Liturgia Diária** | Exibe as leituras do dia (missa, primeira leitura, segunda leitura, evangelho, salmo). Botão “Marcar como lida”. |
| **Bíblia Católica** | Busca por palavra‑chave ou referência completa (ex.: “João 3:16”). Inclui livros deuterocanônicos. Versículos podem ser marcados como favoritos e receber anotações pessoais. |
| **Orações** | Lista de orações tradicionais (Pai Nosso, Ave Maria, Salmo 23, Salmo 51, Angelus, etc.) organizadas por categoria (diárias, específicas, novenas, tempos litúrgicos). Favoritar/salvar orações. |
| **Terço** | Contador interativo de contas (10 + conta final). Seleção de mistérios (alegres, dolorosos, gloriosos, luminosos) conforme calendário católico. Reprodução manual ou automática das orações de cada conta. |
| **Confissão** | Guia passo a passo de exame de consciência baseado no Catecismo. Checklist de perguntas. Opção de imprimir ou salvar como PDF local. Texto da confissão e oração de absolvição. |
| **Perfil** | Configurações: idioma (PT/EN), tema claro/escuro, notificações. Salvam favoritos e preferências de cada tópico. Histórico de uso (leituras acessadas, orações favoritas, contas de terço completadas). |

## Dados Iniciais (Seed)

Ao primeira execução, o app insere automaticamente leituras do dia atuais nas tabelas `readings`. Os demais dados (bíblia, orações, terço, confissão) podem ser popolados inserindo‑se rows diretamente no banco SQLite ou via scripts posteriores. Os scripts de seed podem ser encontrados em `src/data/seed.sql` (caso queira criar).

## Observações Importantes

- **Offline‑first**: Nenhuma chamada à internet é feita após a instalação. Todo o acesso é ao banco SQLite local.
- **Versões Católicas**: Todos os textos inseridos devem ser da edição católica (Bíblia Católica de Jerusalém, Catecismo, missais oficiais). O app não traz versões protestantes.
- **Temas e Idioma**: Atualmente suporta português (Brasil) e inglês. Mais idiomas podem ser adicionados preenchendo a tabela `profile` e os componentes de seleção.
- **Respeito litúrgico**: As cores e tipografia do sidebar utilizam tons suaves (azuis claros, tons terrosos) para ambiente de oração.

## Licença

MIT