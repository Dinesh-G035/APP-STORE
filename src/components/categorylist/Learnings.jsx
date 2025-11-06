import React, { useState } from 'react';
import Header from '../Header';
import Footer from '../Footer';

const Learnings = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const learnings = [
    { name: "Math Learning", description: "Master mathematics with interactive lessons and quizzes.", details1: "Math Learning provides interactive lessons and quizzes designed to build mathematical proficiency from basic arithmetic to advanced calculus. Users engage with visual aids, step-by-step problem-solving guides, and adaptive quizzes that adjust to individual skill levels. The app covers key topics like algebra, geometry, trigonometry, and statistics, with real-world applications to make learning relevant. Progress tracking allows students to monitor improvements and identify weak areas for focused study.", details2: "Beyond core lessons, it includes gamified elements like math challenges and rewards to motivate learners. Integration with educational standards ensures alignment with school curricula. Teachers can assign homework and track student progress. Whether preparing for exams or enhancing problem-solving skills, Math Learning offers a comprehensive, engaging platform that fosters mathematical confidence and competence." },
    { name: "Language App", description: "Learn new languages through fun and immersive experiences.", details1: "Language App immerses users in new languages through conversational practice, vocabulary building, and cultural content. It features audio lessons with native speakers, interactive dialogues, and pronunciation guides to improve speaking skills. Flashcards and spaced repetition help memorize vocabulary efficiently. Cultural immersion includes videos, articles, and virtual trips to countries where the language is spoken, making learning contextual and enjoyable.", details2: "The app supports multiple languages with personalized learning paths based on goals like travel or business. Progress is tracked with streaks, badges, and detailed analytics. Social features allow practicing with native speakers or peers. Whether a beginner or advanced learner, Language App provides flexible, fun methods to achieve fluency and cultural understanding." },
    { name: "Coding App", description: "Dive into programming with hands-on coding challenges.", details1: "Coding App offers hands-on coding challenges and tutorials for beginners to advanced programmers. Users learn languages like Python, JavaScript, Java, and more through interactive projects, code editors, and debugging exercises. The app includes step-by-step tutorials, video lessons, and real-time feedback on code quality. Challenges range from simple scripts to complex applications, building practical skills in web development, data analysis, and software engineering.", details2: "It features a community forum for sharing projects and getting help. Progress tracking with certificates and portfolios showcases skills. Integration with online coding platforms allows collaborative coding. Whether aspiring to a career in tech or coding for fun, Coding App provides an accessible, engaging way to master programming fundamentals and advanced concepts." },
    { name: "Science Explorer", description: "Discover scientific concepts through experiments.", details1: "Science Explorer enables discovery of scientific concepts through virtual labs and interactive experiments. Users conduct simulations in physics, chemistry, and biology, observing reactions and phenomena in a safe, controlled environment. Detailed explanations accompany each experiment, linking theory to practice. The app covers topics from basic principles like Newton's laws to complex subjects like genetics and ecosystems, with quizzes to reinforce learning.", details2: "It includes educational videos, animations, and 3D models for deeper understanding. Progress tracking and badges encourage exploration. Teachers can assign experiments for classroom use. Whether a student or enthusiast, Science Explorer fosters curiosity, critical thinking, and a love for science through hands-on, immersive learning." },
    { name: "History Lessons", description: "Explore historical events and figures.", details1: "History Lessons brings historical events and figures to life with timelines, biographies, and interactive simulations. Users explore eras from ancient civilizations to modern times, with detailed accounts of key events, battles, and cultural shifts. Interactive maps show territorial changes, and virtual tours of historical sites provide immersive experiences. Biographies of influential figures include personal stories, achievements, and impacts on society.", details2: "The app features quizzes, videos, and primary source documents for comprehensive learning. Progress tracking helps retain information. Social sharing allows discussing historical topics. Whether for school or personal interest, History Lessons offers engaging, accurate content that builds historical knowledge and perspective." },
    { name: "Art Tutorials", description: "Learn drawing and painting techniques.", details1: "Art Tutorials guides users through drawing and painting techniques with step-by-step video lessons from professional artists. Covering basics like shading and perspective to advanced skills in watercolor, oil, and digital art, the app provides tutorials on various mediums and styles. Interactive exercises allow practicing techniques directly in the app, with feedback on improvements. Inspiration galleries showcase famous artworks and artist interviews.", details2: "It includes challenges, projects, and community galleries for sharing creations. Progress tracking builds skills over time. Whether a hobbyist or aspiring artist, Art Tutorials offers accessible, inspiring education to develop creativity and technical proficiency in visual arts." },
    { name: "Music Theory", description: "Understand music composition and notes.", details1: "Music Theory teaches music composition, notes, scales, and rhythm through interactive lessons and exercises. Users learn to read sheet music, understand chords, and compose melodies. The app includes ear training modules to identify intervals and harmonies, with games and quizzes for reinforcement. Tutorials cover classical, jazz, and modern music theory, with examples from famous compositions.", details2: "It features a virtual keyboard and instruments for hands-on practice. Progress tracking and certificates validate learning. Community forums allow sharing compositions. Whether a musician or beginner, Music Theory provides comprehensive, engaging tools to deepen musical knowledge and creativity." },
    { name: "Geography Maps", description: "Navigate and learn about world geography.", details1: "Geography Maps offers interactive maps and quizzes to learn world geography. Users explore continents, countries, capitals, and natural features with detailed facts and statistics. The app includes virtual tours, satellite imagery, and historical maps showing changes over time. Quizzes test knowledge of locations, climates, and cultures, with adaptive difficulty for personalized learning.", details2: "It features educational videos, infographics, and games for engagement. Progress tracking encourages global awareness. Whether for travel or education, Geography Maps provides an interactive, informative platform to understand and appreciate the world's diversity." },
    { name: "Literature Classics", description: "Read and analyze famous literary works.", details1: "Literature Classics allows reading and analyzing famous literary works with summaries, analyses, and discussions. Users access full texts of classics like Shakespeare, Dickens, and Austen, with annotations, themes, and character studies. Interactive discussions and quizzes deepen understanding of literary devices, historical context, and author biographies. The app includes audio versions for listening on the go.", details2: "It features thematic explorations, author spotlights, and reading challenges. Progress tracking and notes help retain insights. Community forums enable literary discussions. Whether a student or book lover, Literature Classics offers enriching, accessible ways to engage with timeless literature." },
  ];

  return (
    <>
      <Header />
      <div className="category-page">
        <h1>Learnings</h1>
        <p>Discover educational apps to learn and grow.</p>
        <div className="list">
          {learnings.map((learning, index) => (
            <div key={index} className="item" onClick={() => setSelectedItem(learning)}>
              <h3>{learning.name}</h3>
              <p>{learning.description}</p>
            </div>
          ))}
        </div>
        {selectedItem && (
          <div className="popup-overlay" onClick={() => setSelectedItem(null)}>
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedItem.name}</h2>
              <p>{selectedItem.details1}</p>
              <p>{selectedItem.details2}</p>
              <button onClick={() => setSelectedItem(null)}>Close</button>
            </div>
          </div>
        )}
      </div>
      <div className='category-footer'><Footer /></div>
    </>
  );
};

export default Learnings;
