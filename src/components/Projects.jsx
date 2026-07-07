import img1 from "../assets/images/images (3).jpeg"
import img2 from "../assets/images/images (5).jpeg"
import img3 from "../assets/images/images (4).jpeg"
function Project() {
    return (
        <>
            <section className="container">
                <h1 className="text-center my-5">My Projects</h1>
                <div className="row">
                    <div className="col-lg-4 my-4">
                        <div className="card" >
                            <h2>BakeCakeWithUs</h2>
                            <div className="card-body">
                                
                                <img src={img1} alt="" style={{height:'280px'}} />
                                <p className="card-text py-3">A JavaScript project based on Food website.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4 my-4">
                        <div className="card" >
                            <h2>Arts and Arts</h2>
                            <div className="card-body">
                                
                                <img src={img2} alt="" style={{height:'240px'}}/>
                                <p className="card-text py-3">An HTML and CSS based the Art website.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4 my-4">
                      
                        <div className="card" >
                              <h2>ToDo List
                              </h2>
                            <div className="card-body">
                                
                                <img src={img3} alt="" style={{height:'300px'}} />
                                <p className="card-text py-3">A Python based project.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Project