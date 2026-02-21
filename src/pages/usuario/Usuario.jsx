import style from "./Usuario.module.scss";
import { LuMapPin } from "react-icons/lu";
import { MdOutlineEmail, MdOutlineCalendarToday } from "react-icons/md";
import avatarUsuario from "../../assets/images/usuario/usuario.jpg";

const Usuario = () => {
  return (
    <main className={style.main}>
      <section>
        <img className={style.avatar}
          src={avatarUsuario}
          alt="Avatar do usuário"
        />
        <div className={style.div}>
          <h1>Nathalia Nishihara</h1>
          <h2>Voluntário Ativo</h2>
          <p>
            Apaixonada por fazer a diferença na comunidade. Acredito que
            pequenas ações podem transformar vidas e estou sempre em busca de
            novas oportunidades para ajudar.
          </p>

          <ul>
            <li>
              <LuMapPin /> São Paulo, SP
            </li>
            <li>
              <MdOutlineEmail /> nishiharanathalia@gmail.com
            </li>
            <li>
              <MdOutlineCalendarToday /> Membro desde 2025
            </li>
          </ul>

          <ul>
            <li>Educação</li>
            <li>Meio Ambiente</li>
            <li>Assistência Social</li>
            <li>Design</li>
          </ul>
        </div>
      </section>
    </main>
  );
};

export default Usuario;
