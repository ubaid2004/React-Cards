// App.jsx
import "./App.css";

function App() {
  return (
    <div className="container">
      
      {/* Student Profile Card */}
      <div className="card">
        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="Profile"
          className="profile-img"
        />

        <h2>Muhammad Ubaid</h2>
        <h3>Modern Web Application Development</h3>
        <p className="institute">Saylani Mass IT Training</p>

        <p className="intro">
          I am a passionate web development student currently learning
          React.js, JavaScript, and modern frontend technologies.
          I love building clean and responsive user interfaces.
        </p>

        <button>Contact Me</button>
      </div>

      {/* Bonus Task - Teacher Card */}
      <div className="card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Teacher"
          className="profile-img"
        />

        <h2>Sir Mehrab Azam</h2>
        <h3>Data Structures & Algorithms</h3>
        <p className="institute">Experience: 5+ Years</p>

        <p className="intro">
          A highly skilled instructor with strong knowledge of programming,
          algorithms, and problem solving. Inspires students to learn deeply.
        </p>

        <button>Learn More</button>
      </div>

    </div>
  );
}

export default App;