export default function Header() {

    return (<div style={{ display: 'flex', width: '100%', height: 80, alignItems: 'center', background: '#fff',justifyContent:'space-between',padding:'3%' }}>
        <div style={{ display: 'flex', width: '10%', justifyContent: 'space-between'}}>
            <img src='/Users.svg' style={{ width: 14 }} />
            <div style={{ fontWeight: 500, fontSize: 16 }}>
                Login / Sing up
            </div>

        </div>
        <div style={{ fontWeight: 700, fontSize: 28 }}>
            DANI VANI VICI
        </div>
        <div style={{ display: 'flex',width:'7%',justifyContent:'space-between' }}>
            <img src='/in.png' style={{ width: 16 }} />
            <img src='/wishlist.png' style={{ width: 18 }} />
            <img src='/shopping-bag.svg' style={{ width: 18 }} />
        </div>
    </div>)
}