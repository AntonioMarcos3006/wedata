import ProfileCard from "../../components/ProfileCard/ProfileCard";
import { meuPerfil } from "../../data/alunos";
import "./MeuPerfil.css";

function MeuPerfil() {
  return (
    <section className="meu-perfil">
      <ProfileCard aluno={meuPerfil} destaque />
    </section>
  );
}

export default MeuPerfil;
