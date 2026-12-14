import { Link } from 'react-router-dom'
import banco from '../../services/db.json'
import './style.css'

export default function Home() {
  const destaques = banco.bolsas.slice(0, 3)

  return (
    <section className='home'>
      <div className='chamada'>
        <p className='etiqueta'>Nova coleção</p>
        <h1>Bolsas que completam você</h1>
        <p className='texto-chamada'>
          Modelos feitos com cuidado, para o dia a dia e para
          ocasiões especiais.
        </p>
        <Link to='/catalogo' className='botao-principal'>
          Ver catálogo
        </Link>
      </div>

      <h2 className='titulo-secao'>Destaques</h2>

      <div className='grade-bolsas'>
        {destaques.map((bolsa) => (
          <article key={bolsa.id} className='card-bolsa'>
            <div className='foto-bolsa' style={{ background: bolsa.cor }}>
              <span>👜</span>
            </div>
            <h3>{bolsa.nome}</h3>
            <p>{bolsa.descricao}</p>
            <strong>
              {bolsa.preco.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </strong>
          </article>
        ))}
      </div>
    </section>
  )
}