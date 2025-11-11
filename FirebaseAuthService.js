import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";

class FirebaseAuthService {
  #auth;

  constructor(firebaseApp) {
    this.#auth = getAuth(firebaseApp);
  }

  async createUser(email, password) {
    try {
      const userCredential = await createUserWithEmailAndPassword(this.#auth, email, password);
      console.log("Usuário criado com sucesso:", userCredential.user);
      return userCredential.user;
    } catch (error) {
      console.error("Erro ao criar usuário:", error);
      throw error;
    }
  }

  async signIn(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(this.#auth, email, password);
      console.log("Login realizado:", userCredential.user);
      return userCredential.user;
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      throw error;
    }
  }

  async signOut() {
    try {
      await firebaseSignOut(this.#auth);
      console.log("Usuário deslogado com sucesso");
    } catch (error) {
      console.error("Erro ao sair:", error);
      throw error;
    }
  }

  monitorAuthState(callback) {
    onAuthStateChanged(this.#auth, callback);
  }
}

export default FirebaseAuthService;
