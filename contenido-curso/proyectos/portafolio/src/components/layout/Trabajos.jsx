
import { useState } from 'react'
import trabajos from '../data/trabajos'
import './trabajos.css'
import Modal from '../Modal';

export default function Trabajos() {

    const [categoria, setCategoria] = useState('todos');
    const [trabajosFiltrados, setTrabajosFiltrados] = useState(trabajos);
    const [estadoModal, setEstadoModal] = useState(false)
    const [trabajoSeleccionado, setTrabajoSeleccionado] = useState({})
    const handleChange = (e) => {
        const categoria = e.target.id;
        setCategoria(categoria)
        if (categoria === 'todos') {
            setTrabajosFiltrados(trabajos);
            return
        }
        const trabajosFiltrados = trabajos.filter((trabajo) => trabajo.categoria === categoria ? trabajo : null);
        setTrabajosFiltrados(trabajosFiltrados)
    }

    const toogleModal = (e, id) => {
        e.preventDefault()
        setEstadoModal(true)
        const trabajo = (trabajos.find((t) => t.id === id))
        console.log("🚀 ~ toogleModal ~ trabajo:", trabajo)
        setTrabajoSeleccionado(trabajo)
    }
    const cerrarModal = () => {
        setEstadoModal(false)

    }
    return (
        <>
            <section className='trabajos' id='trabajos'>
                <div className='encabezado'>
                    <h3 className='titulo'>Mis Trabajos</h3>
                    <p className='subtitulo'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur rerum magni optio </p>

                </div>
                <div className="filtros">
                    <label htmlFor="todos">
                        <input type="radio" name="categoria" id="todos" onChange={handleChange} checked={categoria === 'todos'} />
                        <span className='opcion'>Todos</span>
                    </label>
                    <label htmlFor="diseño-web">
                        <input type="radio" name="categoria" id="diseño-web" onChange={handleChange} checked={categoria === 'diseño-web'} />
                        <span className='opcion'>Diseño Web</span>
                    </label>
                    <label htmlFor="desarrollo-web">
                        <input type="radio" name="categoria" id="desarrollo-web" onChange={handleChange} checked={categoria === 'desarrollo-web'} />
                        <span className='opcion'>Desarrollo web</span>
                    </label>
                    <label htmlFor="aplicaciones-moviles">
                        <input type="radio" name="categoria" id="aplicaciones-moviles" onChange={handleChange} checked={categoria === 'aplicaciones-moviles'} />
                        <span className='opcion'>Aplicaciones Moviles</span>
                    </label>
                    <label htmlFor="desarrollo-software">
                        <input type="radio" name="categoria" id="desarrollo-software" onChange={handleChange} checked={categoria === 'desarrollo-software'} />
                        <span className='opcion'>Desarrollo de software</span>
                    </label>
                </div>
                <div className="grid">

                    {
                        trabajosFiltrados.map((trabajo) => (
                            <div className="trabajo" key={trabajo.id}>
                                <a href="#" className='thumb' onClick={(e) => toogleModal(e, trabajo.id)}>
                                    <img src={trabajo.thumb.url} alt={trabajo.thumb.alt} />
                                </a>
                                <div className="info">
                                    <div className="textos">
                                        <a href="#" className='nombre' onClick={(e) => toogleModal(e, trabajo.id)}>{trabajo.info.nombre}</a>
                                        <p className='categoria'>{trabajo.categoria}</p>
                                    </div>
                                    <a href="#" className='btn-ir' onClick={(e) => toogleModal(e, trabajo.id)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                                            <path d="M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8m5.904 2.803a.5.5 0 1 1-.707-.707L9.293 6H6.525a.5.5 0 1 1 0-1H10.5a.5.5 0 0 1 .5.5v3.975a.5.5 0 0 1-1 0V6.707z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        ))
                    }



                </div>
            </section>


            {estadoModal && <Modal cerrarModal={cerrarModal} trabajoSeleccionado={trabajoSeleccionado} />}
        </>
    )
}
