
import { Outlet } from "react-router";

import {Friends, Sites} from '@/data/Directory.json';

type FriendEntry = typeof Friends[0]
type SiteEntry = typeof Sites[0]

function FriendEightyEight({badges, link, colors, hasOneko} : FriendEntry) {

    return <img src={`/photos/${badges[0][0]}`}/>
}

function SiteEightyEight({badges, link, colors} : SiteEntry) {
    return <img src={`/photos/${badges[0][0]}`}/>
}

export default function Layout() {
    return <>
        <header>
            <nav>
                <h2><a href="/">home</a></h2>
                <h2><a href="/projects">projects</a></h2>
                <h2><a href="/onion">onion</a></h2>
                <h2><a href="/contact">contact</a></h2>
            </nav>
        </header>
        <Outlet/>
        <footer>
            {Friends.map(x => FriendEightyEight(x))}
            {Sites.map(x => SiteEightyEight(x))}
        </footer>
    </>
}