import { app } from './firebase-config.js';
import FirebaseAuthService from './FirebaseAuthService.js';

const authService = new FirebaseAuthService(app);

// Referências dos formulários
const registroForm = document.getElementById('registro-form');
const loginForm = document.getElementById('login-form');
const logoutButton = document.getElementById('logout-btn');

// Registro de novo usuário
registroForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('registro-email').value;
  const senha = document.getElementById('registro-senha').value;

  try {
    await authService.createUser(email, senha);
    alert('Usuário criado com sucesso!');
    registroForm.reset();
  } catch (error) {
    alert('Erro ao criar usuário: ' + error.message);
  }
});

// Login
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const senha = document.getElementById('login-senha').value;

  try {
    await authService.signIn(email, senha);
    alert('Login realizado com sucesso!');
    loginForm.reset();
  } catch (error) {
    alert('Erro ao fazer login: ' + error.message);
  }
});

// Logout
logoutButton.addEventListener('click', async () => {
  try {
    await authService.signOut();
    alert('Logout realizado com sucesso!');
  } catch (error) {
    alert('Erro ao sair: ' + error.message);
  }
});

// Monitora se o usuário está logado
authService.monitorAuthState((user) => {
  if (user) {
    console.log('Usuário logado:', user.email);
  } else {
    console.log('Nenhum usuário logado');
  }
});
