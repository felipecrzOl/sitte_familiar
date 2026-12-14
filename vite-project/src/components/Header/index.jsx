import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBars,
  faXmark,
  faHouse,
  faBagShopping,
  faCircleInfo,
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons'
import './style.css'

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false)

  function fecharMenu() {
    setMenuAberto(false)
  }

  return (
    <>
      <header className='topo-site'>
        <button
          className='botao-menu'
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        >
          <FontAwesomeIcon icon={menuAberto ? faXmark : faBars} />
        </button>

        <Link to='/' className='marca' onClick={fecharMenu}>
          <span>ATELIÊ BOLSAS</span>
        </Link>

        <Link to='/catalogo' className='atalho-catalogo' aria-label='Ver catálogo'>
          <FontAwesomeIcon icon={faBagShopping} />
        </Link>
      </header>

      {menuAberto && <div className='overlay' onClick={fecharMenu} />}

      <aside className={menuAberto ? 'sidebar aberta' : 'sidebar'}>
        <nav className='menu-lateral'>
          <NavLink to='/' end onClick={fecharMenu}>
            <FontAwesomeIcon icon={faHouse} />
            <span>Início</span>
          </NavLink>

          <NavLink to='/catalogo' onClick={fecharMenu}>
            <FontAwesomeIcon icon={faBagShopping} />
            <span>Catálogo</span>
          </NavLink>

          <NavLink to='/sobre' onClick={fecharMenu}>
            <FontAwesomeIcon icon={faCircleInfo} />
            <span>Sobre</span>
          </NavLink>

          <NavLink to='/contato' onClick={fecharMenu}>
            <FontAwesomeIcon icon={faEnvelope} />
            <span>Contato</span>
          </NavLink>
        </nav>
      </aside>
    </>
  )
}
