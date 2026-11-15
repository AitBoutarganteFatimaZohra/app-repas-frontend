import { useState } from "react";

export default function SignUpForm() {
  const [message, setMessage] = useState("");

  function inscrire(e) {
    e.preventDefault();
    setMessage(`Bienvenue ${e.target.nom.value} !`);
  }

  return (
    <section>
      <h2>Créer un compte</h2>
      <form onSubmit={inscrire}>
        <input name="nom" placeholder="Nom" required />
        <input name="email" type="email" placeholder="E-mail" required />
        <input name="motDePasse" type="password" placeholder="Mot de passe" minLength={8} required />
        <button type="submit">S'inscrire</button>
      </form>
      {message && <p>{message}</p>}
    </section>
  );
}