import { useState } from 'react'
import './contacto.css'

export default function Contacto() {

    const [nombre, setNombre] = useState('')
    const [mensaje, setMensaje] = useState('')
    const [correo, setCorreo] = useState('')
    const [error, setError] = useState(null)
    const regex = {
        nombre: /^[a-zA-Z\s-]{2,}$/,
        correo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        mensaje: /^.{1,}$/,
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const nombreValido = regex.nombre.test(nombre)
        const correoValido = regex.correo.test(correo)
        const mensajeValido = regex.mensaje.test(mensaje)
        if (!nombreValido || !correoValido || !mensajeValido) {
            setError('Todos los campos son obligatorios')
            return
        }
        setError(null)
        e.target.submit()
    }

    return (
        <>
            <section className="contacto" id='contacto'>
                <div className="encabezado">
                    <h3 className="titulo">Hagamos de tu idea una realidad</h3>
                    <p className="subtitulo">Lorem ipsum dolor sit amet consectetur adipisicing elit</p>

                </div>
                <form action="" className='formulario' onSubmit={handleSubmit}>
                    <div className="grupo-formulario">
                        <label htmlFor="nombre">
                            Nombre
                        </label>
                        <input type="text" name="nombre" id="nombre" placeholder='Jhon Doe' value={nombre} onChange={e => setNombre(e.target.value)} />
                        <label htmlFor="correo">
                            correo
                        </label>
                        <input type="email" name="correo" id="correo" placeholder='Jhon@correo.com' value={correo} onChange={e => setCorreo(e.target.value)} />
                        <label htmlFor="mensaje">
                            Mensaje
                        </label>
                        <textarea type="text" className='mensaje' name="mensaje" id="mensaje" value={mensaje} onChange={e => setMensaje(e.target.value)} placeholder='Escribe un mensaje' ></textarea>
                    </div>
                    {error &&
                        <div className="grupo-formulario error">
                            <p>Error: {error}</p>
                        </div>
                    }
                    <div className="grupo-formulario enviar">
                        <button type="submit" className='boton'>Enviar mensaje</button>

                    </div>
                </form>
            </section>
        </>
    )
}
