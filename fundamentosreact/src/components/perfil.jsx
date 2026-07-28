import foto from "../assets/persona.png"

function Perfil (){
return(
    <section>
        <div className="datos">
        <h3>Información Personal</h3>
        <img src={foto} alt="foto perfil" width="250" />
        <p>Lin Sai Daniela Zambrano Hernández</p>
        <p>20 años</p>
        <p>Bogotá</p>
        <p>linzambrano16@gmail.com</p>
        <p>Análisis y Desarrollo de Software</p>
      </div>
    </section>

)

}

export default Perfil