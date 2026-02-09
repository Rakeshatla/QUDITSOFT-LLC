export default function Services() {
    const services = [
        {
            title: "AI & Automation",
            desc: "Custom AI solutions, automation systems and intelligent business tools."
        },
        {
            title: "Cybersecurity",
            desc: "Security audits, cyber protection, risk assessment and secure infrastructure."
        },
        {
            title: "Software Development",
            desc: "Custom software, enterprise tools and system development."
        },
        {
            title: "Web & App Development",
            desc: "Web platforms, mobile applications and cloud systems."
        },
        {
            title: "Quantum & Advanced Computing",
            desc: "Research-based and next-generation computing solutions."
        },
        {
            title: "IT Consulting & Technical Services",
            desc: "Professional scientific and technical consulting for global clients."
        },
        {
            title: "Import & Export of Tech Services",
            desc: "Technology services and digital solutions across international markets."
        }
    ]

    return (
        <section id="services">

            <h2>Our Services</h2>

            <div className="services-grid">
                {services.map((service, i) => (
                    <div key={i} className="service-card">
                        <h3>{service.title}</h3>
                        <p className="service-desc">{service.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
