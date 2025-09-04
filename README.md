# 💬 Chat em Tempo Real - Firebase

Um aplicativo de chat em tempo real simples usando Firebase Realtime Database e GitHub Pages.

## 🚀 Funcionalidades

- ✅ Chat em tempo real
- ✅ Interface responsiva
- ✅ Múltiplos usuários simultâneos
- ✅ Mensagens persistentes

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla)
- Firebase Realtime Database

## 📋 Pré-requisitos

1. Conta no Firebase
2. Projeto Firebase configurado
3. Realtime Database habilitado

## ⚙️ Configuração

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/firebase-chat.git
cd firebase-chat
```

### 2. Configure o Firebase
1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Crie um novo projeto ou use um existente
3. Habilite o Realtime Database
4. Configure as regras de segurança:

```json
{
  "rules": {
    "mensagens": {
      ".read": true,
      ".write": true
    }
  }
}
```

### 3. Configuração das Chaves
⚠️ **IMPORTANTE**: Nunca commite suas chaves do Firebase no código!

Crie um arquivo `config.js` (já está no .gitignore):

```javascript
const firebaseConfig = {
    apiKey: "sua-api-key",
    authDomain: "seu-projeto.firebaseapp.com",
    databaseURL: "https://seu-projeto-default-rtdb.firebaseio.com/",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.firebasestorage.app",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};
```

## 🌐 Deploy

### GitHub Pages
1. Faça push do código para o GitHub
2. Vá em Settings > Pages
3. Selecione a branch main
4. Acesse: `https://seu-usuario.github.io/firebase-chat`

### Netlify
1. Conecte seu repositório GitHub
2. Deploy automático a cada commit

## 📱 Como Usar

1. Abra a aplicação no navegador
2. Digite seu nome
3. Clique em "Entrar"
4. Digite mensagens e clique "Enviar"
5. Veja mensagens de outros usuários em tempo real

## 🔒 Segurança

- Configure regras adequadas no Firebase
- Use variáveis de ambiente para chaves sensíveis
- Implemente autenticação para produção

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
3. Commit: `git commit -m 'Adiciona nova funcionalidade'`
4. Push: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📞 Contato

Seu Nome - [@seu_twitter](https://twitter.com/seu_twitter) - email@exemplo.com

Link do Projeto: [https://github.com/seu-usuario/firebase-chat](https://github.com/seu-usuario/firebase-chat)
