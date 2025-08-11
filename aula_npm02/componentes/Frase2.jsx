import Frase3 from './Frase3'

 const url = "https://tse3.mm.bing.net/th/id/OIP.4iXAuKZYix12OvnkwwafHgHaD4?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3"

function Frase2() {
    return (
          <>
        <div>
            <h2>Resident evil 3</h2>
            <p>Resident Evil 3 é um jogo de videogame em que Jill Valentine tenta escapar de uma Raccoon City em ruínas, enquanto é perseguida pela arma biológica Nemesis. O filme Resident Evil 3 é a continuação de Resident Evil: Apocalypse e ainda estrelado por Milla Jovovich. O enredo do filme envolve uma Alice clonada que acorda em uma mansão, vaga por seus corredores, e é forçada a escapar de várias armadilhas de segurança, espelhando alguns acontecimentos do primeiro filme.</p>
                <img src={url}  alt="teste"/>

             <h3>Veja o proximo jogo da franquia:</h3>
             <Frase3/>
        </div>
        </>
    )
}

export default Frase2