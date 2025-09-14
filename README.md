# KSBold - Site Profissional

## Descrição
Site profissional, responsivo e animado para a empresa criativa KSBold, especializada em edição de fotos de pezinhos de bebê, quadros personalizados e artigos únicos para toda a família.

## Funcionalidades Implementadas

### ✅ Funcionalidades Obrigatórias
- **Idiomas**: Português e Inglês com alternância dinâmica
- **Página inicial**: Apresentação visual forte com animações suaves
- **Carrossel infinito**: Sem botões, para quando o mouse passa por cima
- **Cards da equipe**: Com foto, nome, cargo e ícones de redes sociais
- **Múltiplas páginas**:
  - Página geral de produtos/serviços
  - Página individual para cada produto/serviço
  - Página de rastreio de pedidos com visualização de status
  - Página de galeria de trabalhos anteriores
  - Página de avaliações/comentários de clientes
  - Página de contato personalizada
  - **Página de checkout**: Processo de compra em 3 etapas
  - **Página de sucesso**: Confirmação de pedido com animações

### 🎨 Design e Animações
- **Cores suaves e profissionais** com contrastes modernos
- **Ícones animados** e microinterações nos botões
- **Transições suaves** entre seções com efeitos de scroll reveal
- **Fontes modernas** (Poppins) e elegantes
- **Design 100% responsivo** para celular, tablet e desktop

### 🛠️ Funcionalidades Técnicas
- **Formulários funcionais**: Contato, pedidos e avaliações
- **Sistema de rastreio**: Com timeline visual do status do pedido
- **Processo de checkout**: 3 etapas (Informações, Pagamento, Confirmação)
- **Validação avançada**: Formulários com validação em tempo real
- **Métodos de pagamento**: Integração visual (Mpesa, Emola, Mkesh, PayPal, etc.)
- **Página de sucesso**: Com animações de confetti e timeline de próximos passos
- **Botão WhatsApp flutuante**: Visível em todo o site
- **Validação de formulários**: Com feedback visual
- **Notificações**: Sistema de alertas para ações do usuário

### 📱 Responsividade
- **Mobile-first**: Otimizado para dispositivos móveis
- **Breakpoints**: Tablet (768px) e Desktop (1200px)
- **Menu hamburger**: Para dispositivos móveis
- **Imagens responsivas**: Adaptam-se ao tamanho da tela

## Estrutura de Arquivos

```
ksbold_site/
├── index.html              # Página principal
├── css/
│   ├── style.css           # Estilos principais
│   ├── checkout/
│   │   └── checkout.css    # Estilos específicos do checkout
│   └── success/
│       └── success.css     # Estilos específicos da página de sucesso
├── js/
│   ├── script.js           # Funcionalidades JavaScript principais
│   ├── checkout/
│   │   └── checkout.js     # JavaScript específico do checkout
│   └── success/
│       └── success.js      # JavaScript específico da página de sucesso
├── images/                 # Imagens do site
│   ├── baby_feet_1.jpg
│   ├── full_photo_custom_1.jpg
│   ├── custom_frame_1.png
│   ├── baby_articles_1.jpg
│   ├── adult_articles_1.webp
│   └── social_media_icons.jpg
└── pages/                  # Páginas secundárias
    ├── products.html       # Página de produtos
    ├── product-detail.html # Detalhes do produto
    ├── gallery.html        # Galeria de trabalhos
    ├── contact.html        # Página de contato
    ├── tracking.html       # Rastreio de pedidos
    ├── reviews.html        # Avaliações de clientes
    ├── checkout.html       # Processo de checkout
    └── success.html        # Página de sucesso do pedido
```

## Tecnologias Utilizadas
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Animações, flexbox, grid, responsividade
- **JavaScript ES6+**: Funcionalidades interativas
- **Font Awesome**: Ícones profissionais
- **Google Fonts**: Tipografia moderna (Poppins)

## Serviços da KSBold
1. **Edição de fotos de pezinhos de bebé**
2. **Foto inteira personalizada**
3. **Quadros personalizados** (tamanhos A5 até o maior)
4. **Artigos físicos para bebés e adultos**

## Métodos de Pagamento Suportados
- Mpesa
- Emola
- Mkesh
- PayPal
- Transferência Bancária
- Cartão de Crédito/Débito

## Características Técnicas
- **Carregamento rápido**: Código otimizado
- **SEO-friendly**: Meta tags e estrutura semântica
- **Acessibilidade**: Navegação por teclado e screen readers
- **Cross-browser**: Compatível com todos os navegadores modernos
- **Performance**: Lazy loading de imagens e otimizações

## Como Usar
1. Abra o arquivo `index.html` em qualquer navegador
2. Navegue pelas diferentes seções e páginas
3. Teste a alternância de idiomas no canto superior direito
4. Experimente os formulários e funcionalidades interativas
5. Teste a responsividade redimensionando a janela do navegador

## Contato da KSBold
- **Telefone**: +258 123 456 789
- **Email**: info@ksbold.com
- **Localização**: Maputo, Moçambique
- **WhatsApp**: Botão flutuante disponível em todas as páginas

---

**Desenvolvido com ❤️ para transformar momentos especiais em memórias eternas.**



## Novas Funcionalidades - Checkout e Sucesso

### 🛒 Página de Checkout
- **Processo em 3 etapas**: Informações do Cliente → Pagamento → Confirmação
- **Barra de progresso visual**: Mostra o progresso atual do checkout
- **Validação em tempo real**: Campos validados conforme o usuário digita
- **Múltiplos métodos de pagamento**:
  - M-Pesa, E-Mola, Mkesh (pagamentos móveis)
  - PayPal (pagamento internacional)
  - Transferência Bancária (com dados bancários)
  - Cartão de Crédito/Débito (com formatação automática)
- **Resumo do pedido**: Sidebar com detalhes do produto e totais
- **Responsivo**: Otimizado para todos os dispositivos
- **Animações suaves**: Transições entre etapas
- **CSS e JS separados**: Arquivos independentes para fácil manutenção

### 🎉 Página de Sucesso
- **Animação de confirmação**: Checkmark animado com efeito bounce
- **Confetti**: Animação de confetti celebrando o pedido
- **Detalhes do pedido**: Número, data, valor e método de pagamento
- **Timeline de próximos passos**: Mostra o que acontece após o pedido
- **Informações de contato**: Canais de suporte disponíveis
- **Botões de ação**: Rastrear pedido, voltar ao início, continuar comprando
- **Compartilhamento social**: Facebook, Instagram e WhatsApp
- **Modal de confirmação**: Email de confirmação enviado
- **CSS e JS separados**: Arquivos independentes para fácil manutenção
- **Animações avançadas**: Elementos aparecem com delay sequencial

### 🔧 Características Técnicas das Novas Páginas
- **Arquitetura modular**: CSS e JS separados do site principal
- **Validação robusta**: Verificação de email, telefone e campos obrigatórios
- **Formatação automática**: Número de cartão, data de validade e CVV
- **Armazenamento local**: Dados do pedido salvos temporariamente
- **Notificações**: Sistema de alertas para feedback do usuário
- **Responsividade completa**: Design mobile-first
- **Acessibilidade**: Navegação por teclado e screen readers
- **Performance otimizada**: Carregamento rápido e animações suaves


