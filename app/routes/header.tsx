import { NavLink } from "react-router"
import "~/styles/header.css"

export default function Header() {
    return <header>
        <meta property="og:site_name" content="Juliaviolet.dev"/>
        <meta name="author" content={`Julia Abdel-Monem`}/>
        <img src="/favicon_hidpi.png"/>
        <h1>Julia Abdel-Monem</h1>
        <nav>
            <NavLink preventScrollReset to="/">Home</NavLink>
            <NavLink preventScrollReset to="/projects">Projects</NavLink>
            <NavLink preventScrollReset to="/onion">Onion</NavLink>
            <NavLink preventScrollReset to="/contact">Contact</NavLink>
        </nav>

    </header>
}