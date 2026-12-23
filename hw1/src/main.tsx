import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { useSession } from './auth';
import { SessionPanel } from './SessionPanel';
function App() {
  const { user, ready } = useSession();
  return <main><h1>Common Ground</h1><p>A place for everyday stories.</p><SessionPanel user={user} ready={ready}/></main>;
}
const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
createRoot(root).render(<StrictMode><App/></StrictMode>);
