import { useState } from "react";

export default function LoginForm() {
  const [message, setMessage] = useState("");

  function connecter(e) {
    e.preventDefault();
    setMessage("Vous êtes connecté.");
  }

  return (
    <section>
      <h2>Connexion</h2>
      <form onSubmit={connecter}>
        <input name="email" type="email" placeholder="E-mail" required />
        <input name="motDePasse" type="password" placeholder="Mot de passe" required />
        <button type="submit">Se connecter</button>
      </form>
      {message && <p>{message}</p>}
    </section>
  );
}