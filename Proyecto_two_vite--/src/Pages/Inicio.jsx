import Footer from '../Componentes/Footer';

const Inicio =()=> {
    return(
        <section>
            <center> <h1>Introducción a React</h1> </center>

                    <section>
                        
                <h2>Componentes React</h2>
                <p>
                Los <strong>componentes</strong> son piezas reutilizables de código que definen
                la interfaz y la lógica de la aplicación.
                </p>
            </section>

            <section>
                <h2>¿Qué es un Layout?</h2>
                <p>
                Un <strong>layout</strong> organiza la estructura base de la aplicación:
                encabezado, menú, contenido y pie de página.
                </p>
            </section>

            <section>
                <h2>¿Qué es JSX?</h2>
                <p>
                <strong>JSX</strong> es una extensión de JavaScript que permite escribir HTML
                dentro del código React.
                </p>
            </section>

            <section>
                <h2>Diferencia entre JS y JSX</h2>
                <ul>
                <li><strong>JS:</strong> Lógica, cálculos, funciones, eventos.</li>
                <li><strong>JSX:</strong> Sintaxis que combina JS + HTML para interfaces.</li>
                </ul>
            </section>
            <Footer />
        </section>
    )
}
export default Inicio;