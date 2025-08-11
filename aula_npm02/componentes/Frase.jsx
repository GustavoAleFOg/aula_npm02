import Frase2 from "./Frase2"

 const url = "https://tse2.mm.bing.net/th/id/OIP.RJGn0B6XJcqThAQmTQM_6wHaEK?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3" 

function Frase() {
    return (
          <>
        <div>
            <h1> Resident evil 2</h1>

            <p>O resumo a seguir foi baseado na ordem considerada a “mais canônica” do jogo, que é Claire A e Leon B. Também optamos por deixar de lado os eventos mostrados em sua releitura de 2019. Eventualmente, faremos um resumo separado dele.

29 de Setembro de 1998 – Era uma noite quente quando Leon S. Kennedy e Claire Redfield adentravam a cidade. As ruas aparentemente desertas lhes causaram estranheza, mas Claire estava aliviada por chegar e poder procurar por seu irmão, de quem não tinha notícias há semanas.

Em um posto de gasolina, um caminhoneiro resmungava por ter sido mordido por um funcionário, acreditando que o homem estava apenas fora de si, mas antes fosse isso… Leon, no entanto, estava intrigado com uma pessoa caída bem no meio da rua. Ele desce de seu jipe, e é logo cercado de pessoas com um comportamento bastante incomum.

Claire, ao entrar em uma lanchonete, também acaba se deparando com uma bizarra cena de um homem devorando um cadáver. Sem conseguir raciocinar muito bem, ela apenas recua enquanto se desculpa, mas se assusta ao ver que outras pessoas estão batendo nas janelas. Sua única saída é correr para uma porta dos fundos.</p>
            <img src={url}  alt="teste"/>

            <h3>Veja o proximo jogo da franquia:</h3>
            <Frase2/>
        </div>
        </>
    )
}

export default Frase