# ENCONDOMIZA - Frontend HTML/CSS/JS

Sistema de auditoria inteligente para condomínios com interface elegante e sofisticada.

## 📁 Estrutura de Arquivos

```
encondomiza-frontend/
├── index.html          # Arquivo HTML principal
├── styles.css          # Estilos CSS
├── script.js           # JavaScript para interatividade
└── README.md           # Este arquivo
```

## 🚀 Como Usar

1. **Abra o arquivo no Visual Studio Code:**
   - Clique em `File > Open Folder` e selecione a pasta `encondomiza-frontend`

2. **Execute um servidor local:**
   - Instale a extensão "Live Server" no VS Code
   - Clique com botão direito em `index.html` e selecione "Open with Live Server"
   - Ou use: `python -m http.server 8000` no terminal

3. **Acesse no navegador:**
   - http://localhost:5500 (Live Server)
   - http://localhost:8000 (Python)

## 🎨 Características

### Páginas Implementadas
- ✅ **Dashboard** - Visão geral com métricas e alertas
- ✅ **Auditoria** - Upload e análise de documentos
- ✅ **Fornecedores** - Gestão e comparativo de fornecedores
- ✅ **Alertas** - Central de alertas classificados por prioridade
- ✅ **Compras** - Histórico e comparativo de compras
- ✅ **Relatórios** - Geração de relatórios
- ✅ **Conformidades** - Checklist de conformidades
- ✅ **Configurações** - Gerenciamento de dados

### Design
- 🎯 Design sofisticado e elegante
- 📱 Totalmente responsivo (mobile, tablet, desktop)
- 🌙 Paleta de cores premium
- ⚡ Animações suaves
- 🎭 Componentes de alta qualidade visual

### Funcionalidades
- 🔄 Navegação suave entre páginas
- 📤 Upload de arquivos com drag & drop
- 🔔 Sistema de notificações
- 📊 Métricas e gráficos de status
- 🏷️ Filtros de alertas por prioridade
- 📋 Tabelas interativas
- 📱 Menu responsivo para mobile

## 🛠️ Personalização

### Alterar Cores
Edite as variáveis CSS em `styles.css`:
```css
:root {
    --primary: #4f46e5;
    --primary-dark: #4338ca;
    /* ... outras cores */
}
```

### Adicionar Novas Páginas
1. Adicione um novo `<div class="page">` em `index.html`
2. Adicione um novo `<a class="nav-item">` na navegação
3. O JavaScript detectará automaticamente

### Modificar Dados
Todos os dados são estáticos no HTML. Para integrar com backend:
1. Substitua os dados hardcoded por chamadas AJAX/Fetch
2. Conecte com a API tRPC do backend Node.js

## 📝 Estrutura HTML

```html
<!-- Sidebar (Navegação) -->
<aside class="sidebar">
    <!-- Logo -->
    <!-- Menu de Navegação -->
    <!-- Perfil do Usuário -->
</aside>

<!-- Conteúdo Principal -->
<main class="main-content">
    <!-- Header -->
    <!-- Container de Páginas -->
</main>
```

## 🎯 Próximos Passos

1. **Integração com Backend:**
   - Conectar com API tRPC
   - Implementar autenticação
   - Carregar dados dinâmicos

2. **Melhorias:**
   - Adicionar gráficos com Chart.js
   - Implementar dark mode
   - Adicionar mais animações

3. **Funcionalidades:**
   - Upload real de arquivos
   - Análise de documentos com IA
   - Geração de PDFs
   - Exportação de dados

## 📱 Responsividade

O sistema é totalmente responsivo:
- **Desktop**: Sidebar fixo + conteúdo expandido
- **Tablet**: Sidebar colapsável
- **Mobile**: Menu hamburger + conteúdo full-width

## 🔐 Segurança

⚠️ **Nota**: Este é um frontend de demonstração. Para produção:
- Implemente autenticação real
- Valide todos os inputs
- Use HTTPS
- Implemente CORS corretamente
- Sanitize dados do usuário

## 📞 Suporte

Para dúvidas ou sugestões sobre o frontend, consulte a documentação do projeto.

---

**ENCONDOMIZA** © 2026 - Auditoria Inteligente para Condomínios
