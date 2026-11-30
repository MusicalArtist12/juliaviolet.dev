import type { Route } from "./+types/contact";

import data from '@/data/contactInfo.json';


function ContactInfoCard({name, handle, link, logo}: {name: string, handle: string, link:string, logo: string}) {
    return <div>
        <h1>{name}</h1>
        <h2><a href={link}>{handle}</a></h2>
    </div>
}

export default function Contact() {
    const nodes = data.map(x => ContactInfoCard(x))

    return <main>
        <title>Contact | Juliaviolet.dev</title>
        {nodes}
    </main>
}