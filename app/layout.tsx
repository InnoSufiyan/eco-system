import type { Metadata } from 'next';
import './globals.css';
import './motion.css';
import './studio.css';
export const metadata: Metadata = { title: 'Echosystm — Make things. Solve things.', description: 'A creative home for people who want to make videos and businesses ready for a fresh perspective.' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
