import React, { useState } from 'react';
import Header from '../Header';
import Footer from '../Footer';

const Movies = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const movies = [
    { name: "Music Player", description: "Stream and enjoy your favorite music anytime.", details1: "Music Player offers unlimited streaming of millions of songs with personalized playlists curated based on your listening habits. It supports offline downloads for listening without internet, high-quality audio up to lossless formats, and seamless integration with music libraries. Discover new artists through recommendations, radio stations, and algorithmic suggestions that adapt to your tastes. The app includes lyrics display, sleep timers, and cross-device syncing for uninterrupted enjoyment.", details2: "Beyond streaming, it features social sharing of playlists, concert ticket integration, and exclusive content from artists. User-generated playlists and collaborative features allow sharing music with friends. Whether commuting, working out, or relaxing, Music Player provides a comprehensive, user-friendly platform for all music lovers, enhancing every listening experience with advanced features and intuitive design." },
    { name: "Movie Hub", description: "Watch the latest movies and TV shows in high quality.", details1: "Movie Hub streams the latest movies and TV shows in stunning HD and 4K quality, with personalized recommendations based on viewing history and preferences. It offers binge-watching modes with auto-play, subtitles in multiple languages, and customizable watchlists for organizing favorites. The app includes exclusive premieres, behind-the-scenes content, and interactive features like polls during shows. Parental controls ensure family-friendly viewing with PIN-protected profiles.", details2: "It supports offline downloads for travel, multiple device profiles, and social features for sharing reviews. Integration with calendars reminds you of new episodes. Whether catching up on series or discovering blockbusters, Movie Hub delivers immersive entertainment with cutting-edge technology and user-centric design, making it the go-to for cinematic experiences." },
    { name: "Streaming App", description: "Access a vast library of entertainment content.", details1: "Streaming App provides on-demand access to a vast library of movies, TV shows, documentaries, and original content across genres. It features personalized recommendations using AI to suggest based on mood, time of day, and past views. The app supports 4K streaming, Dolby Atmos sound, and offline viewing for up to 100 titles. Family profiles with individual watchlists and viewing histories cater to diverse tastes within households.", details2: "It includes live TV options, sports streaming, and interactive content like choose-your-own-adventure shows. Social integration allows sharing watch parties and reviews. Whether exploring classics or new releases, Streaming App offers unlimited entertainment with seamless navigation, high-quality playback, and innovative features for an unparalleled viewing experience." },
    { name: "Documentary Channel", description: "Explore real stories and educational films.", details1: "Documentary Channel delves into real stories through in-depth documentaries on history, science, culture, and current events. Expert interviews, archival footage, and stunning visuals bring narratives to life, offering thought-provoking insights into global issues. The app features curated collections by theme, with interactive timelines and fact-checks for deeper engagement. Subtitles and audio descriptions enhance accessibility for all viewers.", details2: "It includes exclusive series, filmmaker Q&As, and discussion forums for community engagement. Progress tracking and recommendations help explore related topics. Whether learning about wildlife conservation or historical revolutions, Documentary Channel educates and inspires, providing high-quality, informative content that broadens perspectives and fosters informed citizenship." },
    { name: "Comedy Central", description: "Laugh with hilarious movies and shows.", details1: "Comedy Central delivers hilarious movies, sitcoms, stand-up specials, and sketch comedy from top comedians and writers. It features classic episodes alongside new releases, with binge-friendly playlists and laugh tracks for enhanced enjoyment. The app includes interactive polls, behind-the-scenes clips, and comedian interviews to add depth to the humor. Personalized recommendations ensure you never miss a joke based on your comedy preferences.", details2: "Social features allow sharing favorite clips and joining fan communities. It supports offline viewing and family profiles. Whether seeking light-hearted relief or deep belly laughs, Comedy Central offers a treasure trove of comedic content, celebrating wit, satire, and the joy of laughter in an accessible, entertaining format." },
    { name: "Horror Flicks", description: "Get scared with thrilling horror movies.", details1: "Horror Flicks specializes in thrilling horror movies spanning supernatural, slasher, and psychological genres from classic films to modern blockbusters. It offers curated collections by subgenre, with detailed synopses and viewer ratings to guide selections. The app includes director commentaries, making-of features, and horror trivia for fans. High-quality streaming with immersive sound design heightens the scares.", details2: "It features themed watchlists, social discussions on forums, and recommendations based on fear tolerance. Parental warnings and skip options ensure appropriate viewing. Whether a horror enthusiast or casual viewer, Horror Flicks provides spine-tingling entertainment with expert curation, fostering a community of thrill-seekers who appreciate the art of fear." },
    { name: "Romance Cinema", description: "Enjoy romantic stories and love tales.", details1: "Romance Cinema showcases romantic comedies, dramas, and heartfelt love stories from timeless classics to contemporary hits. It features stories of passion, heartbreak, and triumph, with diverse representations of relationships. The app includes director's cuts, alternate endings, and cast interviews for deeper appreciation. Personalized playlists based on mood or subgenre like 'feel-good romances' enhance the viewing experience.", details2: "Social sharing of favorite scenes and discussion groups connect romantics. It supports offline downloads and family viewing. Whether believing in love or seeking escapism, Romance Cinema offers emotional journeys that celebrate the beauty of human connections, providing comfort, inspiration, and joy through cinematic storytelling." },
    { name: "Action Blockbusters", description: "Experience high-octane action adventures.", details1: "Action Blockbusters delivers high-octane action adventures with explosive fight scenes, thrilling chases, and epic battles featuring heroes and villains. It streams blockbuster movies with stunning visuals, Dolby sound, and slow-motion replays for intense moments. The app includes behind-the-scenes stunt work, actor training, and special effects breakdowns. Curated lists by era or theme keep action fans engaged.", details2: "Multiplayer watch parties and forums allow discussing plot twists. It features recommendations for similar films and offline viewing. Whether adrenaline junkie or casual viewer, Action Blockbusters provides non-stop excitement, showcasing the pinnacle of cinematic action with immersive technology and expert storytelling." },
    { name: "Kids Entertainment", description: "Fun and safe content for children.", details1: "Kids Entertainment offers fun, safe animated movies, educational shows, and family-friendly content designed for children of all ages. It features interactive elements like games within shows and parental controls for age-appropriate selections. The app includes bedtime stories, learning segments, and positive role models to inspire young minds. High-quality animation and cheerful soundtracks create engaging environments.", details2: "It supports multiple profiles for siblings, progress tracking for educational content, and offline downloads for travel. Community features include parent reviews and tips. Whether entertaining toddlers or educating preteens, Kids Entertainment prioritizes safety, fun, and learning, fostering creativity and imagination in a nurturing digital space." },
  ];

  return (
    <>
      <Header />
      <div className="category-page">
        <h1>Movies</h1>
        <p>Enjoy movies and entertainment content.</p>
        <div className="list">
          {movies.map((movie, index) => (
            <div key={index} className="item" onClick={() => setSelectedItem(movie)}>
              <h3>{movie.name}</h3>
              <p>{movie.description}</p>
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

export default Movies;
