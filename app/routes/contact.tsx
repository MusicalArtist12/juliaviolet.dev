import type { Route } from "./+types/contact";

import data from '@/data/contactInfo.json';

import Bluesky from '@/data/glyphs/fa-bluesky.svg?react'
import Discord from '@/data/glyphs/fa-discord.svg?react'
import Email from '@/data/glyphs/fa-email.svg?react'
import Github from '@/data/glyphs/fa-github.svg?react'
import Instagram from '@/data/glyphs/fa-instagram.svg?react'
import Radio from '@/data/glyphs/fa-radio.svg?react'
import { Link } from "react-router";

import "~/styles/contact.css"

const map = {
    "bluesky": <Bluesky/>,
    "discord": <Discord/>,
    "email": <Email/>,
    "github": <Github/>,
    "instagram": <Instagram/>,
    "radio": <Radio/>
}

function ContactInfoCard({name, handle, link, logo}: {name: string, handle: string, link:string, logo: string}) {
    const Logo = () => {
        return logo in map
            ? map[logo as keyof typeof map]
            : <></>
    }

    return <Link className="contact-info-card" key={link} to={link}>
        <Logo/>
        <div>
            <h1>{name}</h1>
            <h2>{handle}</h2>
        </div>


    </Link>
}

export default function Contact() {
    const nodes = data.map(x => ContactInfoCard(x))

    return <main className="contact">
        <title>Contact | Juliaviolet.dev</title>
        {nodes}
    </main>
}