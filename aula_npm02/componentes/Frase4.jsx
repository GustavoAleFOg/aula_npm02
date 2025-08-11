import Frase5 from './Frase5'


 const url = "https://tse2.mm.bing.net/th/id/OIP.5fWNMzPzejmEMAmTqcHz5gHaHa?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3"

function Frase4() {
    return (
        <>
        <div>
            <h2>Resident evil 5</h2>
            <p>Resident Evil 5 traz consigo uma DLC chamada Lost in Nightmares onde vemos um prelúdio para a campanha principal. Chris Redfield e Jill Valentine, em 2006, seguem a Mansão de Spencer, bem parecida com a de Arklay Mountains. Isso porque a BSAA (Bioterrorism Security Assessment Alliance - Aliança de Segurança e Avaliação em Bioterrorismo), uma multinacional com o intuito de livrar o bioterrorismo do mundo, recebeu notícias do possível paradeiro de Ozwell E. Spencer, co-criador da Corporação Umbrella e, no entanto, responsável por diversos desastres ocorridos no mundo. Com o objetivo de prendê-lo e ter mais informações sobre a Umbrella e seus projetos, Chris e Jill acabam se deparando com o homem morto por Albert Wesker. A dupla confronta Wesker, mas num minuto de desespero, Chris está perto de ser morto por Wesker fazendo com que Jill atacasse o inimigo contra uma janela. Wesker e Jill caem num abismo e não são mais encontrados, assim sendo considerados mortos.</p>
            <img src={url}  alt="teste"/>
             <h3>Veja o proximo jogo da franquia:</h3>
             <Frase5/>
        </div>
           
        </>
    )
}

export default Frase4

