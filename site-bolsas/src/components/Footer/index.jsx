import './style.css'

export default function Footer(){
    const anoAtual = new Date().getFullYear()
    return(
        <>
        <Footer>
        <p>&copy : {anoAtual} Todos os direitos reservados a Nara Luz</p>
        </Footer>
        </>
    )
}