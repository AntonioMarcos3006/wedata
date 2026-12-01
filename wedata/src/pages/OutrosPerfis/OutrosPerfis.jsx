import ProfileCard from "../../components/ProfileCard/ProfileCard";
import { alunos } from "../../data/alunos";
import "./OutrosPerfis.css";

function OutrosPerfis() {
  return (
    <section className="outros-perfis">
      <header className="outros-perfis-titulo">
        <h1>Outros perfis</h1>
        <p>Conheça os alunos da comunidade WEDATA.</p>
      </header>

      <div className="perfis-grid">
        {alunos.map((aluno) => (
          <ProfileCard key={aluno.id} aluno={aluno} />
        ))}
      </div>
    </section>
  );
}

export default OutrosPerfis;
