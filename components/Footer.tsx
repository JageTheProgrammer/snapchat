import Link from "next/link";

export default function Footer() {
    return (
        <footer className="footer">
        <p>&copy; 2024 Snapchat Clone. All rights reserved.</p>
            <nav>
                <Link href="/about" style={{ marginRight: '1rem' }}>About</Link>
                <Link href="/terms" style={{ marginRight: '1rem' }}>Terms of Service</Link>
                <Link href="/privacy">Privacy Policy</Link>
            </nav>
        </footer>
    );
}