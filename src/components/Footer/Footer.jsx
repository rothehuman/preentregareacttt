function Footer() {
  const currentYear = new Date().getFullYear(); 
  const companyName = "Mi Empresa/Sitio Web";

  return (
    <footer className="app-footer">
      <p>
        &copy; {currentYear} {companyName}. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Footer;