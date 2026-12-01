import { useState } from "react";
import "./ProfileCard.css";

function IconeCoracao({ preenchido }) {
  return (
    <svg
      className="heart-icon"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
    >
      <path
        d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.7 3 5.5 6.2 5.5c1.9 0 3.3 1 3.8 2.1h4c.5-1.1 1.9-2.1 3.8-2.1 3.2 0 5 3.2 3.7 6.3C19.5 16.4 12 21 12 21z"
        transform="translate(0 -0.5)"
        fill={preenchido ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function pegarIniciais(nome) {
  const partes = nome.trim().split(/\s+/);
  const primeira = partes[0]?.[0] ?? "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

function ProfileCard({ aluno, destaque = false }) {
  const [curtido, setCurtido] = useState(false);
  const [curtidas, setCurtidas] = useState(aluno.curtidas);

  function alternarCurtida() {
    const proximo = !curtido;
    setCurtido(proximo);
    setCurtidas((atual) => atual + (proximo ? 1 : -1));
  }

  const Titulo = destaque ? "h1" : "h2";

  return (
    <article className={`profile-card ${destaque ? "profile-card--destaque" : ""}`}>
      <div className="profile-photo">
        {aluno.foto ? (
          <img
            src={aluno.foto}
            alt={`Foto de ${aluno.nome}`}
            style={aluno.fotoPosicao ? { objectPosition: aluno.fotoPosicao } : undefined}
          />
        ) : (
          <div
            className="profile-photo-placeholder"
            style={{ "--angulo": `${135 + aluno.id * 40}deg` }}
            role="img"
            aria-label={`Foto provisória de ${aluno.nome}`}
          >
            {pegarIniciais(aluno.nome)}
          </div>
        )}
      </div>

      <div className="profile-info">
        <Titulo className="profile-name">{aluno.nome}</Titulo>
        <p className="profile-role">{aluno.profissao}</p>
        <p className="profile-age">{aluno.idade} anos</p>
        <p className="profile-description">{aluno.descricao}</p>
      </div>

      <div className="profile-footer">
        <span className="like-count" aria-live="polite">
          {curtidas}
          <span className="visually-hidden"> curtidas</span>
        </span>

        <button
          type="button"
          className={`like-button ${curtido ? "liked" : ""}`}
          onClick={alternarCurtida}
          aria-pressed={curtido}
          aria-label={curtido ? `Remover curtida de ${aluno.nome}` : `Curtir ${aluno.nome}`}
        >
          <IconeCoracao preenchido={curtido} />
        </button>
      </div>
    </article>
  );
}

export default ProfileCard;
