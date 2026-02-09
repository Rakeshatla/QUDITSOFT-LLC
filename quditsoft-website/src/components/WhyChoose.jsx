export default function WhyChoose() {
    const points = [
        "US Registered Technology Company",
        "Secure & Reliable Systems",
        "Advanced Technology Expertise",
        "Global Client Support",
        "Professional Technical Team"
    ]

    return (
        <section id="whychoose">
            <h2>Why Choose Us</h2>

            <div className="grid">
                {points.map((item, i) => (
                    <div key={i} className="card">
                        {item}
                    </div>
                ))}
            </div>
        </section>
    )
}
