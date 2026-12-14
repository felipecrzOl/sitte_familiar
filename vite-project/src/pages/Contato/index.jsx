import './style.css'

export default function Contato() {
  return (
    <section className='contato'>
      <h1>Contato</h1>
      <p>Quer pedir uma bolsa ou tirar uma dúvida?</p>

      <div className='botoes-contato'>
        <a
          href='https://wa.me/5571999999999'
          target='_blank'
          rel='noreferrer'
          className='botao-contato whatsapp'
        >
          Chamar no WhatsApp
        </a>

        <a
          href='https://instagram.com/'
          target='_blank'
          rel='noreferrer'
          className='botao-contato instagram'
        >
          Ver no Instagram
        </a>
      </div>
    </section>
  )
}