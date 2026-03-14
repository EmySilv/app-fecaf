# 👗 MODA — Catálogo Interativo Mobile

Aplicativo mobile de catálogo de moda desenvolvido em React Native com Expo, consumindo a API pública [DummyJSON](https://dummyjson.com). Permite navegar por produtos femininos e masculinos, visualizar detalhes de cada item e gerenciar um carrinho de compras.

---

## 📱 Telas

<div>
    <img src="./img/loginScreen.png" alt="Login Page" width="200px" />
    <img src="./img/productListScreen.png" alt="Lists of Products Page" width="200px" />
    <img src="./img/productDetailScreen.png" alt="Products Details Page" width="200px" />
</div>

---

## 🚀 Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Aplicativo **Expo Go** no celular ou emulador Android/iOS

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/app-fecaf.git
cd app-fecaf

# 2. Instale as dependências
npm install

# 3. Inicie o projeto
npx expo start
```

### Executar no dispositivo

- **Android/iOS físico:** Abra o Expo Go e escaneie o QR Code exibido no terminal
- **Emulador Android:** Pressione `a` no terminal
- **Simulador iOS:** Pressione `i` no terminal (apenas macOS)

### Credenciais de acesso

```
Email:  usuario@moda.com
Senha:  moda123
```

---

## 🛠️ Tecnologias utilizadas

| Tecnologia                     | Uso                                       |
| ------------------------------ | ----------------------------------------- |
| React Native                   | Framework mobile                          |
| Expo                           | Plataforma de desenvolvimento             |
| Axios                          | Consumo da API REST                       |
| React Navigation               | Navegação entre telas                     |
| @expo/vector-icons             | Ícones (MaterialCommunityIcons, Ionicons) |
| react-native-safe-area-context | Área segura em todos os dispositivos      |

---

## 📁 Estrutura do projeto

```
app-fecaf/
├── App.js                          # Ponto de entrada da aplicação
├── context/
│   ├── AuthContext.js              # Gerenciamento de autenticação
│   └── CartContext.js              # Gerenciamento do carrinho e favoritos
├── navigation/
│   └── AppNavigator.js             # Configuração de rotas
├── screens/
│   ├── LoginScreen.js              # Tela de login
│   ├── ProductListScreen.js        # Listagem de produtos com tabs
│   ├── ProductDetailsScreen.js     # Detalhes do produto
│   └── CartScreen.js               # Carrinho de compras
├── components/
│   ├── ProductCard.js              # Card de produto reutilizável
│   └── LoadingSpinner.js           # Indicador de carregamento
├── services/
│   └── api.js                      # Configuração do Axios e chamadas à API
├── styles/
│   ├── LoginScreen.styles.js
│   ├── ProductListScreen.styles.js
│   ├── ProductDetailScreen.styles.js
│   ├── CartScreen.styles.js
│   ├── ProductCard.styles.js
│   └── LoadingSpinner.styles.js
└── app.json                        # Configuração do Expo
```

---

## 🌐 API utilizada

**Base URL:** `https://dummyjson.com`

| Endpoint                             | Descrição                         |
| ------------------------------------ | --------------------------------- |
| `GET /products/category/{categoria}` | Lista produtos por categoria      |
| `GET /products/{id}`                 | Detalhes de um produto específico |

**Categorias Femininas:** `womens-bags`, `womens-dresses`, `womens-jewellery`, `womens-shoes`, `womens-watches`

**Categorias Masculinas:** `mens-shirts`, `mens-shoes`, `mens-watches`

---

## ✨ Funcionalidades

- ✅ Login simulado com validação de campos e feedback de erro
- ✅ Listagem de produtos separada por abas (Feminino / Masculino)
- ✅ Filtro por categoria via chips horizontais
- ✅ Busca em tempo real por nome do produto
- ✅ Pull-to-refresh para recarregar produtos
- ✅ Tela de detalhes com seleção de cor e tamanho
- ✅ Favoritar produto com ícone de coração
- ✅ Adicionar ao carrinho com feedback visual
- ✅ Carrinho com controle de quantidade e remoção de itens
- ✅ Logout que limpa sessão e retorna ao login
- ✅ Tratamento de erros e estados de carregamento
- ✅ Layout responsivo compatível com Android e iOS
