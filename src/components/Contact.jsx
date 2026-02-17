export default function Contact() {
    return (
        <section id="contact" className="contact">
            <h2>CONTACT ME :</h2>
            <div className="contact-content">
                <p>Let's connect! Feel free to reach out through any of these platforms:</p>
                <div className="contact-links">
                    <a
                        href="https://www.linkedin.com/in/praveen-kumar-776a65327/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-card"
                    >

                        <div className="contact-info">
                            <h3>LinkedIn</h3>
                            <p>Connect professionally</p>
                        </div>
                    </a>

                    <a
                        href="https://github.com/praveenvgr07"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-card"
                    >

                        <div className="contact-info">
                            <h3>GitHub</h3>
                            <p>Check out my code</p>
                        </div>
                    </a>

                    <a
                        href="mailto:praveenvgr07@gmail.com?subject=Contact from your portfolio&body=Hi Praveen Kumar,"
                        className="contact-card"
                    >

                        <div className="contact-info">
                            <h3>Email</h3>
                            <p>praveenvgr07@gmail.com</p>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    )
}
