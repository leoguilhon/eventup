import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <small>
          © {new Date().getFullYear()} EventUp — comunidade em ação.
        </small>
        <nav className="footer__nav">
          <a href="#termos">Termos</a>
          <a href="#privacidade">Privacidade</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </footer>
  );
}
