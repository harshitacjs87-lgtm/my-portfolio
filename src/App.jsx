import "./App.css";
import Card from "./Card";

function App() {
  return (
    <div className="App">
      <header>
        <h1>Hi, I'm Harshitha 👩‍💻</h1>
        <p>Welcome to my simple portfolio site!</p>
      </header>

      <div className="cards-container">
        <Card
          title="Coding 💻"
          description="I love solving problems with JavaScript, React, and C++."
          image="https://media.istockphoto.com/id/629285904/photo/programming-code-abstract-technology-background-of-software-deve.jpg?s=612x612&w=0&k=20&c=YskpkpUYyGqsz8OMtMdGZaZUr3hlAIvtTcaHpTbGL4g="
        />
        <Card
          title="Music 🎶"
          description="Listening to music helps me focus and relax."
          image="https://static.vecteezy.com/system/resources/previews/024/295/098/non_2x/music-notes-background-illustration-ai-generative-free-photo.jpg"
        />
        <Card
          title="Travel ✈️"
          description="I enjoy exploring new places and experiencing new cultures."
          image="https://www.shutterstock.com/image-photo/travel-by-plane-woman-passenger-260nw-2467550689.jpg"
        />
        <Card
          title="Reading 📚"
          description="Books are my best friends; I enjoy novels and tech blogs."
          image="https://media.istockphoto.com/id/1957612313/photo/teenage-girl-sitting-on-windowsill-and-reading-a-book.jpg?s=612x612&w=0&k=20&c=5ffcOPYEmdP_r0yr0gPlb_nuVdipEdgG_SrtaeW_AIE="
        />
      </div>
    </div>
  );
}

export default App;
