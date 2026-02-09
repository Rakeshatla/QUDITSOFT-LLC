import logo from "../assets/logo.jpeg"

export default function Header() {
    return (
        <header className="header">
            <div className="logo-area">
                <img src={logo} alt="Quditsoft Logo" />
            </div>
            <nav>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#contact">Contact</a>
            </nav>
            <button className="consult-btn">Get Consultation</button>
        </header>
    )
}
