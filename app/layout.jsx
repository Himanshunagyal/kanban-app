import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import './globals.css';


export const metadata = {
  title: 'Project Management App',
  description: 'A comprehensive project management solution',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}