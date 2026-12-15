import {Friends, Sites, Pride} from '@/data/Directory.json';
import "~/styles/footer.css"

type FriendEntry = typeof Friends[0]
type SiteEntry = typeof Sites[0]
type PrideEntry = typeof Pride[0]


const forcedEightyEightStyle: React.CSSProperties = {
    width: "88px",
    height: "31px",
    imageRendering: "pixelated"
}

function FriendEightyEight({badges, link, colors, hasOneko} : FriendEntry) {

    return <a href={link} key={link}><img src={`${badges[0][0]}`} style={forcedEightyEightStyle}/></a>
}

function SiteEightyEight({badges, link, colors} : SiteEntry) {
    return  <a href={link} key={link}><img src={`${badges[0][0]}`} style={forcedEightyEightStyle}/></a>
}

function GayEightyEight({badge, color} : PrideEntry) {
    return <img key={badge} src={`${badge}`} style={forcedEightyEightStyle}/>
}


export default function Footer() {
    return <footer>
        <div>
            {Friends.sort((a, b) => a.name > b.name ? 1 : -1).map(x => FriendEightyEight(x))}
            {Sites.sort((a, b) => a.name > b.name ? 1 : -1).map(x => SiteEightyEight(x))}
            {Pride.map(x => GayEightyEight(x))}
        </div>

    </footer>
}