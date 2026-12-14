import banco from '../../services/db.json'
import './style.css'

export default function Catalogo() {
  return (
    <section className='catalogo'>
      <h1>Catálogo</h1>
      <p className='subtitulo'>Escolha sua bolsa favorita.</p>

      <div className='grade-bolsas'>
        {banco.bolsas.map((bolsa) => (
          <article key={bolsa.id} className='card-bolsa'>
            <div className='foto-bolsa' style={{ background: bolsa.cor }}>
  {bolsa.foto ? (
    <img src={bolsa.foto} alt={bolsa.nome} />
  ) : (
    <span>👜</span>
  )}
</div>
            <h2>{bolsa.nome}</h2>
            <p>{bolsa.descricao}</p>
            <strong>
              {bolsa.preco.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </strong>
            <a
              className='botao-pedir'
              href={`https://wa.me/5571999999999?text=${encodeURIComponent(
                `Olá! Tenho interesse na ${bolsa.nome}.`
              )}`}
              target='_blank'
              rel='noreferrer'
            >
              Pedir pelo WhatsApp
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
