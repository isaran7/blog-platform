const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Blog Platform. Built with the MERN stack.</p>
        <p className="footer-sub">A full-stack college project demo.</p>
      </div>
    </footer>
  );
};

export default Footer;
