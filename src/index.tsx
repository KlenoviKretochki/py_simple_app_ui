import { createRoot } from 'react-dom/client';
import Calendar from "components/Calendar";
import GlobalStyle from "config/globalStyles";
import App from "App";

const root = createRoot(document.getElementById('root')!);

root.render(
  <>
    <GlobalStyle/>
    <App />
  </>
);