import type { Route } from "./+types/layout";

import { Outlet, NavLink } from "react-router";

import {Friends, Sites, Pride} from '@/data/Directory.json';

type FriendEntry = typeof Friends[0]
type SiteEntry = typeof Sites[0]
type PrideEntry = typeof Pride[0]

function FriendEightyEight({badges, link, colors, hasOneko} : FriendEntry) {

    return <img key={link} src={`/photos/${badges[0][0]}`}/>
}

function SiteEightyEight({badges, link, colors} : SiteEntry) {
    return <img key={link} src={`/photos/${badges[0][0]}`}/>
}

function GayEightyEight({badge, color} : PrideEntry) {
    return <img key="badge" src={`/photos/${badge}`}/>
}


export default function Layout() {
    return <>
        <header>
            <nav>
                <h2><NavLink preventScrollReset to="/">home</NavLink></h2>
                <h2><NavLink preventScrollReset to="/projects">projects</NavLink></h2>
                <h2><NavLink preventScrollReset to="/onion">onion</NavLink></h2>
                <h2><NavLink preventScrollReset to="/contact">contact</NavLink></h2>
            </nav>
        </header>
        <Outlet/>
        <footer>
            {Friends.map(x => FriendEightyEight(x))}
            {Sites.map(x => SiteEightyEight(x))}
            {Pride.map(x => GayEightyEight(x))}
        </footer>
    </>
}