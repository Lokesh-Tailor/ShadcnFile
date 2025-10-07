import Page from "./layout/page";
import { ThemeProvider } from "./layout/theme-provider"


function App() {
  return (
     <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div>

      <Page />
      </div>
    </ThemeProvider>
  );
}
export default App;
