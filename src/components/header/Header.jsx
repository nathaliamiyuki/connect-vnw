import { Link } from "react-router-dom";
import logo from "../../assets/icones/logo.png";
import avatarUsuario from "../../assets/images/usuario/usuario.jpg";
import style from "./Header.module.scss";
import { useEffect, useState } from "react";

const Header = () => {
  const [menuAberto, setMenuAberto] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    function menuMobile() {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setMenuAberto(false);
      }
    }
    window.addEventListener("resize", menuMobile);
    return () => window.removeEventListener("resize", menuMobile);
  }, []);
  return (
    <>
      <header className={style.header}>
        <Link to={"/"}>
          <img
            className={style.imgLogo}
            src={logo}
            alt="Imagem de logo do site connect sendo representada por uma mão segurando um coração, simbolizando apoio"
          />
        </Link>
        <nav className={style.nav}>
          <Link className={style.Link} to={"/doacao"}>
            Doação
          </Link>
          <Link className={style.Link} to={"/voluntariado"}>
            Voluntariado
          </Link>
          <Link className={style.Link} to={"/mentoria"}>
            Mentoria
          </Link>
          <Link className={style.Link} to={"/eventosEPalestras"}>
            Eventos e Palestras
          </Link>
        </nav>
        <img
          className={style.imgUser}
          src={avatarUsuario}
          alt="Avatar do usuário"
          onClick={() => setMenuAberto(!menuAberto)}
        />
      </header>
      <nav className={menuAberto ? style.openedNavUser :style.closedNavUser}>
        <Link to={"/usuario"} onClick={() => setMenuAberto(false)}>
          Nathalia Nishihara
        </Link>
        <Link onClick={() => setMenuAberto(false)}>Meus Voluntariado</Link>
        <Link onClick={() => setMenuAberto(false)}>Configurações de Conta</Link>
        <Link onClick={() => setMenuAberto(false)}>Sair</Link>
      </nav>
    </>
  );
};

export default Header;
