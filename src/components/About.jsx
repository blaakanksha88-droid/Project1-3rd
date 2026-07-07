import  img from "../assets/images/ss.jfif"

function About()
{
    return(
        <>
        <section className="container">
 <h1 className="text-center ">About Me</h1>
 
            <div className="row">

                <div className="col-lg-6">
                    <img src={img} alt="MyImg"  className="img-fluid shadow-lg p-3 mb-5 bg-body-tertiary rounded "/>
                </div>
                <div className="col-lg-6">
                <div className="row">
                     <p className="" >I am a third-year B.Tech  'IT' student with a strong interest in software development and modern technologies. I enjoy solving real-world problems through programming, continuously improving my technical skills, and working on projects that enhance my practical experience. I am eager to learn, collaborate, and contribute to meaningful innovations.</p>
                
                    <div className="col-lg-6 pt-5">
                       <h6>Name:Akanksha</h6>
                       <h6>Email:blaakanksha88@gmail.com</h6>
                       <h6>Degree:Btech 'IT'</h6>
                    </div>
                    <div className="col-lg-6 pt-5">
                       <h6>Location:Lucknow</h6>
                       <h6>Freelance- Available</h6>
                       <h6>Contact:XXXXXXXXXX</h6>
                    </div>
                 
                </div>
               
                </div>
            </div>
        </section>
        </>
    )
}

export  default About 


