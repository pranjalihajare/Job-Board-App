import './globals.css';
import { JobProvider } from '../context/JobContext';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Job Board',
  description: 'Job listings and applications',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
                  <Navbar />
        <JobProvider>{children}</JobProvider>
      </body>
    </html>
  );
}
