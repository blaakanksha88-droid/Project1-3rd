import  img from "../assets/images/images (1).jpeg"
function Hero()
{

    return(
        <>
        <section className="container">
        <div className="row">
        <div className="col-lg-6 ">
        <h6 className="text-left my-1">Hello I'm</h6>
        <h1 className="text-left my-1">Akanksha</h1>
        <h3>Full Stack Developer</h3>
        <p>Passionate professional with strong communication, problem-solving, and teamwork skills. Committed to continuous learning, delivering quality results, and making a positive impact in every project.</p>
        <button className="btm btn-primary p-2 mx-2">Hire Me</button>
        <button className="border p-2">Download CV</button>
    </div>
        <div className="col-lg-6">
        < img src={img} alt="" className=" img-fluid  shadow-lg h-75"/>
        </div>
     </div>
    </section>
</>
        

    )
}
export default Hero