import Header from "./components/Header.jsx";
import SignUpForm from "./components/SignUpForm.jsx";
import LoginForm from "./components/LoginForm.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <h2>Bienvenue sur App Repas</h2>
        <p>Commandez vos plats préférés auprès des restaurants de votre ville.</p>
        <SignUpForm />
        <LoginForm />
      </main>
    </>
  );
}