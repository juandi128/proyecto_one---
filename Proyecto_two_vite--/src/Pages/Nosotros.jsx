import Footer from '../Componentes/Footer';

const Nosotros =()=>{
    return(
     <section>
          
          <section>
            <h1>Bienvenido al proyecto con React + Vite</h1>

            {/* --- VITE --- */}
            <section>
                <h2>¿Qué es Vite?</h2>
                <p>
                    <strong>Vite</strong> es un empaquetador de aplicaciones web moderno, 
                    que ofrece un entorno de <br />desarrollo rápido gracias a su compilación ligera.
                    Es ampliamente usado <br />para proyectos con React, Vue y otros frameworks.
                </p>
            </section>

            {/* --- CARACTERÍSTICAS --- */}
            <section>
                <h2>Características de React</h2>
                <ul>
                    <li>Basado en <strong>componentes reutilizables</strong>.</li>
                    <li>Usa <strong>JSX</strong> para combinar HTML con JavaScript.</li>
                    <li>Actualizaciones rápidas gracias al <strong>Virtual DOM</strong>.</li>
                    <li>Unidireccionalidad en el flujo de datos.</li>
                </ul>
            </section>

            {/* --- VENTAJAS --- */}
            <section>
                <h2>Ventajas de React</h2>
                <ul>
                    <li>Gran rendimiento y velocidad en aplicaciones web.</li>
                    <li>Comunidad muy amplia y activa.</li>
                    <li>Soporte para librerías y herramientas externas.</li>
                    <li>Facilita el desarrollo de interfaces modernas y dinámicas.</li>
                </ul>
            </section>

            {/* Información adicional */}
            <section className="extra-info">
                <h2>Resumen</h2>
                <p>
                    Con <strong>Vite</strong> obtienes rapidez en el entorno de desarrollo, y 
                    con <strong>React</strong> construyes interfaces modernas, modulares y eficientes.
                </p>
            </section>
        </section>
            <Footer/>

        </section>
    )
}
export default Nosotros