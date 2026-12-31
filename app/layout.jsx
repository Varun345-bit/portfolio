import './globals.css';

export const metadata = { title: 'Varun Sharma, MERN stack developer' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Figtree:wght@400;600&display=swap" rel="stylesheet" /></head>
      <body>{children}</body>
    </html>
  );
}
