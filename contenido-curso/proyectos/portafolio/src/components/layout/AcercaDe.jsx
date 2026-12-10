import './acerca-de.css'

export default function AcercaDe() {
    return (
        <>
            <section className="acerca-de" id='acerca-de'>
                <div className="grid">
                    <div className="col-1">
                        <div className="fotos">
                            <img src="./assets/acerca-de-1.png" className="foto" alt="" />
                            <img src="./assets/acerca-de-2.png" className="foto" alt="" />
                        </div>
                    </div>
                    <div className="col-2">
                        <h4 className="pre-titulo">Acerca de Mí</h4>
                        <h3 className="titulo">La razon por la que deberias contratarme</h3>
                        <p className="resumen">
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque dolores pariatur quasi, labore ducimus aliquam, iusto quidem earum eveniet ipsam placeat facilis sequi beatae vero et temporibus omnis
                            <br />
                            cupiditate minima quod cumque est tempore corrupti dolorem perspiciatis! Praesentium, doloremque commodi.
                        </p>
                        <a href="#contacto" className="boton">Mandame un mensaje

                            <span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4.414A2 2 0 0 0 3 11.586l-2 2V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12.793a.5.5 0 0 0 .854.353l2.853-2.853A1 1 0 0 1 4.414 12H14a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
                                    <path d="M5 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                                </svg>
                            </span>
                        </a>
                    </div>
                </div>
            </section>
        </>
    )
}
