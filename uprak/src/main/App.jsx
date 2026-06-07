import BarKiri from "./components/BarLeft"
import BarKanan from "./components/BarKanan/barMain"
import Container from "./components/Tengah/Container"
import { AppProvider } from "./context/AppContext"
import { ThemeProvider } from "./context/ThemeContext"

function App() {

  return (
    <ThemeProvider>
      <AppProvider>
        <div className="flex" >
          <BarKiri />
          <Container />
          <BarKanan />
        </div>
      </AppProvider>
    </ThemeProvider>
  )
}

export default App
