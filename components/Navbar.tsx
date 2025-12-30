import Link from "next/link";
import Image from "next/image";
import '@/app/globals.css';

export default function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                <Image
                    src="/snapchat.png"
                    alt="Snapchat Logo"
                    width={50}
                    height={50}
                />
            </div>
            <div className="menu-items">
                <Link href="/" style={{ marginRight: '1rem' }}>Home</Link>
                <Link href="/chat" style={{ marginRight: '1rem' }}>Chat</Link>
                <Link href="/stories" style={{ marginRight: '1rem' }}>Stories</Link>
                <Link href="/profile">Profile</Link>
            </div>
        </nav>
    );
}   