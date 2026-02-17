export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-links">
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#languages">Languages</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-social">
                    <a
                        href="https://www.linkedin.com/in/praveen-kumar-776a65327/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="https://github.com/praveenvgr07"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                    >
                        GitHub
                    </a>
                    <a
                        href="mailto:praveenvgr07@gmail.com"
                        aria-label="Email"
                    >
                        Email
                    </a>
                </div>

                <div className="footer-copyright">
                    <p>&copy; {currentYear} PRAVEEN KUMAR R. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    )
}
