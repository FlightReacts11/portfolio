



function Footer() {
    return (
        <div className="footer-wrapper">
            <h2 className="footer-h2" id="contact">Contact Me Below</h2>
            <div className="footer-contacts">
                <h3 className="contacts">727-314-0659</h3>
                <h3 className="contacts">GCOverton@outlook.com</h3>      
                <h3 className="contacts"> <a href="https://github.com/FlightReacts11"
                target="_blank">Github</a></h3>        
                <h3 className="contacts"> <a href="https://www.linkedin.com/in/gabriel-cantarutti-overton-369712340/"
                target="_blank">LinkedIn</a></h3>
                <h3 className="contacts">  <a
    href={`${import.meta.env.BASE_URL}Gabriel_Cantarutti-Overton_Resume.pdf`}
    target="_blank"
    rel="noopener noreferrer"
  >
    Resume
  </a>
    
  </h3>
                
            </div>
        </div>
    )
}

export default Footer