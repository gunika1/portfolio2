import React, { useState, useEffect, useRef } from 'react';


const portfolioSections = [
  { id: 'about', title: 'About Me', content: "I am a dedicated **Front-End Developer** passionate about creating visually stunning and highly interactive user experiences. I specialize in the modern web stack, leveraging technologies like **React**, **Tailwind CSS**, **Bootstrap**, **HTML5**, **CSS3**, and **JavaScript** to build responsive, performance-optimized interfaces. My expertise extends to **Three.js** for developing immersive 3D web applications and visualizations." },
  { id: 'projects', title: 'Key Projects', content: "I have developed a **Netflix Clone**, showcasing my ability to recreate complex UIs and interactions using a modern stack. This project utilized **HTML5, CSS3, JavaScript**, and advanced UI/UX components built with **React.js** and **Tailwind CSS**. I also integrated **Gemini** for features like personalized recommendations or content summaries, demonstrating expertise in AI-driven development. Explore other projects, from e-commerce platforms to AI-driven data tools." },
  { id: 'skills', title: 'Core Skills', content: "My core technical skills include proficiency in **JavaScript**, **HTML5**, and **CSS3**. I specialize in modern front-end frameworks like **React.js**, utilizing utility-first CSS with **Tailwind CSS** and component libraries such as **Bootstrap**. I also bring expertise in 3D web development with **Three.js** to build robust applications." },
  { 
    id: 'resume', 
    title: 'Resume', 
    content: `
      <h3 class="text-xl font-bold text-indigo-300 mb-3">Professional Profile</h3>
      <p class="mb-5">Detail-oriented and adaptable professional with strong communication, teamwork, and problem-solving skills. Experienced in using digital tools and technology to streamline tasks, manage records, and support smooth daily operations. Committed to delivering reliable, efficient, and organized work in dynamic environments. Eager to learn new systems and contribute effectively to team goals.</p>
      
      <h3 class="text-xl font-bold text-indigo-300 mb-3">Education</h3>
      <ul class="list-disc list-inside space-y-1 ml-4 mb-5">
        <li><strong>Bachelor of Computer Applications</strong> - Himachal Pradesh University (2023–2026)</li>
        <li><strong>Intermediate - 12th</strong> - Rudra Inter National School (2022–2023)</li>
        <li><strong>Matriculation - 10th</strong> - Rudra Inter National School (2020–2021)</li>
      </ul>

      <h3 class="text-xl font-bold text-indigo-300 mb-3">Additional Projects</h3>
      <div class="space-y-4 mb-5">
        <div>
          <h4 class="text-lg font-semibold text-gray-200">Netflix Clone <span class="text-sm font-normal text-indigo-400">| HTML, CSS, JavaScript</span></h4>
          <ul class="list-disc list-inside ml-4 text-sm text-gray-400">
            <li>Developed a responsive Netflix landing page clone using HTML, CSS, and JavaScript, replicating modern UI design and layout.</li>
            <li>Implemented interactive elements and responsive design techniques to ensure cross-device compatibility.</li>
            <li>Demonstrated strong front-end development by translating design into a fully functional web page.</li>
          </ul>
        </div>
        <div>
          <h4 class="text-lg font-semibold text-gray-200">Portfolio Website <span class="text-sm font-normal text-indigo-400">| Responsive Web Design, Git/GitHub, UI/UX</span></h4>
          <ul class="list-disc list-inside ml-4 text-sm text-gray-400">
            <li>Designed and developed a personal portfolio website using HTML, CSS, and JavaScript to showcase projects and skills in a clean, responsive layout.</li>
            <li>Implemented smooth navigation and modern styling to enhance user experience and highlight professional work.</li>
            <li>Deployed the website on GitHub Pages, demonstrating proficiency in version control and web publishing.</li>
          </ul>
        </div>
      </div>

      <h3 class="text-xl font-bold text-indigo-300 mb-3">Skills</h3>
      <p><strong>Technical:</strong> HTML/CSS, JavaScript, ReactJS, Tailwind CSS, Git, GitHub, G-Suite</p>
      <p><strong>Soft Skills:</strong> English, Communication, Teamwork, Problem-solving, Adaptability, Time Management</p>
    `
  },
  { id: 'contact', title: 'Contact', content: "Ready to collaborate? Reach out to me!<br /><br />**Phone:** -901596395<br />**Email:** <a href='mailto:gunika643@gamil.com' class='text-indigo-400 hover:text-indigo-300 transition duration-150'>gunika643@gamil.com</a><br />**GitHub:** <a href='https://github.com/gunika1' target='_blank' rel='noopener noreferrer' class='text-indigo-400 hover:text-indigo-300 transition duration-150'>github.com/gunika1</a><br />**LinkedIn:** <a href='https://www.linkedin.com/in/gunika-thakur-web?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app' target='_blank' rel='noopener noreferrer' class='text-indigo-400 hover:text-indigo-300 transition duration-150'>Gunika Thakur on LinkedIn</a>" },
];
const aboutMeSection = portfolioSections.find(s => s.id === 'about');
const contentSections = portfolioSections.filter(s => s.id !== 'about');


const navOrder = ['projects', 'skills', 'resume', 'contact'];
const orderedSections = navOrder.map(id => contentSections.find(s => s.id === id));


const generateStream = (length) => {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+{}[]|:;<>,./?';
  let stream = '';
  for (let i = 0; i < length; i++) {
    stream += chars.charAt(Math.floor(Math.random() * chars.length)) + '\n';
  }
  return stream;
};


const MatrixStream = ({ index }) => {
  
  const length = 40 + Math.floor(Math.random() * 20); 
  const streamContent = generateStream(length);
  
  
  const left = Math.random() * 100;
  const duration = 8 + Math.random() * 7; 
  const delay = -Math.random() * 15;
  
  
  const style = {
    left: `${left}vw`,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    opacity: 0.2 + Math.random() * 0.5, 
    color: Math.random() < 0.2 ? '#00FF00' : '#009000' 
  };

  return (
    <div className="stream-column" style={style}>
      {streamContent}
    </div>
  );
};


const App = () => {
 
  const [activeSection, setActiveSection] = useState(orderedSections.find(s => s.id === 'projects'));

  
  useEffect(() => {
   
  }, []); 

  
  const PortfolioCard = ({ title, content }) => (
    <div className="bg-gray-800/90 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-2xl transition-all duration-300 transform hover:scale-[1.01] border border-indigo-700/50">
      <h2 className="text-3xl font-extrabold text-indigo-400 mb-4 tracking-tight">{title}</h2>
      
      <div className="text-gray-300 text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  );
 
  const NavButton = ({ section }) => {
    const isActive = section.id === activeSection.id;
    return (
      <button
        onClick={() => setActiveSection(section)}
        className={`w-full py-3 px-6 text-sm font-semibold tracking-wide rounded-lg transition-all duration-300 shadow-lg 
          ${isActive 
            ? 'bg-indigo-600 text-white shadow-indigo-500/50' 
            : 'bg-gray-700 text-gray-300 hover:bg-indigo-500 hover:text-white'
          }`}
      >
        {section.title}
      </button>
    );
  };

  return (
   
    <div className="min-h-screen bg-gray-900 text-white font-inter flex flex-col items-center px-4 sm:px-8 pt-4 relative z-10">
      
     
      <div className="matrix-bg">
        {Array.from({ length: 50 }).map((_, i) => (
          <MatrixStream key={i} index={i} />
        ))}
      </div>
      
      
      <header className="text-center mb-2 sm:mb-4 w-full max-w-4xl z-20"> 
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-600 drop-shadow-lg">
          GUNIKA
        </h1>
        <p className="text-xl sm:text-2xl text-gray-400 mt-1 font-light">
          Front End Developer
        </p>
      </header>

    
      {aboutMeSection && (
        <div className="w-full max-w-6xl mb-4 z-20"> 
          <PortfolioCard
            title={aboutMeSection.title}
            content={aboutMeSection.content}
          />
        </div>
      )}

      
      <main className="w-full max-w-6xl flex flex-col gap-6 relative z-20">
        
      
        <div className="w-full flex flex-col gap-6 z-10">
         
          <nav className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-gray-800/80 rounded-xl shadow-inner border border-gray-700/50">
            {orderedSections.map((section) => (
              <NavButton key={section.id} section={section} />
            ))}
          </nav>

          
          <div className="flex-grow">
            <PortfolioCard
              title={activeSection.title}
              content={activeSection.content}
            />
          </div>

        
          <footer className="p-4 bg-gray-800/80 rounded-xl text-center border border-gray-700/50">
            <a 
              href="Gunika Resume.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-3 px-8 bg-purple-600 text-white font-bold rounded-full text-lg hover:bg-purple-700 transition duration-300 shadow-md hover:shadow-xl"
            >
              Download Resume (PDF)
            </a>
          </footer>
        </div>
      </main>

      
      <script src="https://cdn.tailwindcss.com"></script>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
        .font-inter { font-family: 'Inter', sans-serif; }

        /* --- Matrix Digital Rain CSS --- */
        @keyframes fall {
          from { transform: translateY(-100%); }
          to { transform: translateY(100%); }
        }

        .matrix-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0; /* Ensures it is behind the main content (z-10, z-20) */
          overflow: hidden;
          background-color: black; 
          opacity: 0.9;
        }

        .stream-column {
          position: absolute;
          white-space: pre; /* Essential for line breaks to show */
          font-family: 'Consolas', 'Courier New', monospace; 
          font-size: 16px;
          line-height: 1.1;
          text-shadow: 0 0 8px rgba(0, 255, 0, 0.4); /* Subtle green glow */
          animation: fall 10s linear infinite; /* Base animation applied */
        }
        /* --- End Matrix CSS --- */
      `}</style>
      
      
    </div>
  );
};

export default App;