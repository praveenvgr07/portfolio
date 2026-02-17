export default function Languages() {
    const languages = [
        { name: 'English', proficiency: 'Professional Working Proficiency' },
        { name: 'Tamil', proficiency: 'Native' }
    ]

    return (
        <section id="languages" className="languages">
            <h2>LANGUAGES :</h2>
            <div className="languages-grid">
                {languages.map((lang, idx) => (
                    <div key={idx} className="language-card">
                        <h3>{lang.name}</h3>
                        <p>{lang.proficiency}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
