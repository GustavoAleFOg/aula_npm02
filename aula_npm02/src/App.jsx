
import Frase from '../componentes/Frase'
import './App.css'


function App() {

 const url = "https://th.bing.com/th/id/R.c75616676f1093415cf282e6dee9600b?rik=f724zfgiTYVU7g&pid=ImgRaw&r=0" 


  return (
    <>
        <div className="">
            <h1>Série Resident evil Em blog</h1>

            <h2>Resident evil 1</h2>
              <p>A história do game se passa em 1998, quando crimes bizarros começam a assolar a pequena Raccoon City. As vítimas, normalmente andarilhos e excursionistas que passam pela floresta nos arredores da cidade, são brutalmente assassinadas e seus corpos apresentam sinais de canibalismo e violência extrema.</p>
            <img src={url} alt="Resident evil 1"/>
            <Frase/>
        </div>
    </>
  )
}

export default App
