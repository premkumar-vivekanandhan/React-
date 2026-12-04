function Home(){
    return(
     
        <div>
            <nav>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#contect">Contect</a>
            </nav>
            <section id="home">
                <h1>Home</h1>
                <p>Welcome to my website</p>
            </section>

            <section id="about">
                <h1>About</h1>
                <p>About me</p>
            </section>

            <section id="contect">
                <h1>Contect</h1>
                <p>Contect details</p>
            </section>
            
            <link to="/out">
            <button>Out</button>
            </link>
        </div>

    )
}
export default Home;