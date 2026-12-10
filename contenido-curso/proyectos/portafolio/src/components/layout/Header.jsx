import DarkmodeSwitch from '../DarkmodeSwitch'
import './header.css'
export default function Header() {
    return (
        < >
            <header className="header">
                <div className="logo">
                    <h2 className="titulo">Carlos Arturo</h2>
                    <p className="subtitulo">Desarrollo Web & Freelance</p>
                </div>
                <nav className="navbar">
                    <a href="#trabajos">Trabajos</a>
                    <a href="#acerca-de">Acerca de</a>
                    <a href="#contacto">Contacto</a>
                </nav>
                <DarkmodeSwitch />
            </header >
        </>
    )
}
