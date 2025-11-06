import React, { useState } from 'react';
import Header from '../Header';
import Footer from '../Footer';

const Songs = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const songs = [
    {name: "Pop Hits", description: "Catchy pop songs from top artists.", details1: "Pop Hits features catchy pop songs from global superstars, blending upbeat melodies, danceable rhythms, and infectious hooks that dominate charts worldwide. The collection includes tracks from artists like Taylor Swift, Ed Sheeran, and Billie Eilish, spanning eras from classic hits to contemporary bangers. Each song is produced with high-energy arrangements, layered vocals, and electronic beats designed for maximum appeal. Lyrics often explore themes of love, empowerment, and youth culture, resonating with diverse audiences.", details2: "Beyond the music, it offers behind-the-scenes videos, artist interviews, and live performance clips. Social features allow sharing playlists and discovering fan communities. Whether partying, driving, or working out, Pop Hits delivers feel-good energy, cultural relevance, and timeless entertainment that defines modern music trends." },
    { name: "Rock Classics", description: "Timeless rock anthems and legends.", details1: "Rock Classics compiles timeless anthems from legendary bands like The Beatles, Led Zeppelin, and Nirvana, showcasing powerful vocals, intricate guitar riffs, and driving drum beats. These songs capture the essence of rebellion, passion, and raw emotion, influencing generations of musicians. The collection spans subgenres from blues-rock to grunge, with iconic tracks like 'Stairway to Heaven' and 'Smells Like Teen Spirit' that defined cultural moments. Each piece features layered instrumentation, solos, and energetic performances that energize listeners.", details2: "It includes archival footage, band histories, and concert documentaries. Fan forums discuss influences and legacies. Whether reflecting on history or rocking out, Rock Classics provides anthems of freedom, nostalgia, and unbridled creativity that continue to inspire and unite rock enthusiasts worldwide." },
    { name: "Jazz Vibes", description: "Smooth jazz tunes for relaxation.", details1: "Jazz Vibes offers smooth jazz tunes with mellow instrumentals, improvisational solos on saxophone and piano, and subtle rhythms perfect for relaxation and contemplation. Artists like Miles Davis and contemporary fusion players create ambient soundscapes that evoke sophistication and calm. The music blends traditional jazz elements with modern influences, featuring lush harmonies, syncopated beats, and expressive melodies that encourage introspection. Tracks are ideal for background listening during dinners, reading, or unwinding after a long day.", details2: "It features live session recordings, artist spotlights, and jazz history lessons. Community discussions explore improvisation techniques. Whether a jazz novice or aficionado, Jazz Vibes delivers elegant, soulful experiences that soothe the mind, enhance ambiance, and celebrate the art of musical expression." },
    { name: "Hip-Hop Beats", description: "Groove to urban rhythms and rap.", details1: "Hip-Hop Beats grooves to urban rhythms with hard-hitting beats, rap verses, and cultural storytelling that reflect street life, social issues, and personal narratives. From pioneers like Tupac and Biggie to modern icons like Kendrick Lamar and Drake, the collection showcases lyrical prowess, sampled loops, and bass-heavy productions. Tracks blend spoken word poetry with infectious hooks, addressing themes of struggle, success, and identity in diverse communities. The music's rhythmic complexity and wordplay challenge and entertain listeners.", details2: "It includes cypher videos, artist documentaries, and beat-making tutorials. Social platforms connect fans for discussions and collaborations. Whether in the city or at home, Hip-Hop Beats provides authentic, empowering sounds that resonate with urban culture, fostering creativity and cultural awareness." },
    { name: "Classical Symphony", description: "Enjoy orchestral masterpieces.", details1: "Classical Symphony presents orchestral masterpieces from composers like Beethoven, Mozart, and Bach, featuring symphonies, concertos, and chamber music performed by world-class ensembles. The music showcases intricate harmonies, dynamic ranges, and emotional depth through strings, brass, woodwinds, and percussion. Each piece tells a story of human experience, from triumphant marches to serene adagios, performed with precision and passion. Recordings capture the grandeur of live orchestras, transporting listeners to concert halls.", details2: "It offers conductor insights, composer biographies, and virtual concerts. Educational forums discuss musical theory. Whether studying or meditating, Classical Symphony enriches the soul with timeless beauty, intellectual stimulation, and the pinnacle of musical craftsmanship." },
    { name: "Country Tunes", description: "Relish heartfelt country ballads.", details1: "Country Tunes features heartfelt ballads with twangy guitars, fiddle melodies, and storytelling lyrics that celebrate rural life, love, and resilience. Artists like Johnny Cash, Dolly Parton, and modern stars like Luke Bryan deliver emotional narratives of heartbreak, triumph, and Americana. The music blends acoustic instruments with pedal steel, creating warm, nostalgic sounds. Songs often draw from personal experiences, evoking a sense of community and tradition.", details2: "It includes live barn performances, artist stories, and songwriting sessions. Fan communities share interpretations. Whether on a road trip or by the fire, Country Tunes provides comforting, relatable tunes that honor heritage, evoke emotion, and connect listeners to the heart of country music." },
    { name: "Electronic Dance", description: "Dance to pulsating electronic tracks.", details1: "Electronic Dance pulses with high-energy tracks featuring synthesizers, heavy beats, and DJ mixes designed for clubbing and dancing. Producers like Daft Punk and Calvin Harris create euphoric soundscapes with layered effects, drops, and remixes that build intensity. The music spans EDM subgenres like house, techno, and trance, with infectious rhythms that drive crowds. Tracks are engineered for maximum impact, blending digital innovation with danceable grooves.", details2: "It features festival highlights, DJ sets, and production tutorials. Social features enable sharing mixes. Whether at a rave or home party, Electronic Dance delivers adrenaline-fueled fun, technological artistry, and communal energy that defines electronic music culture." },
    { name: "Reggae Rhythms", description: "Feel the island vibes with reggae.", details1: "Reggae Rhythms evokes island vibes with laid-back beats, offbeat rhythms, and positive messages of peace and love. Legends like Bob Marley and contemporary artists infuse tracks with bass lines, guitar strums, and horns that create a relaxed, groovy atmosphere. Lyrics promote unity, spirituality, and social justice, rooted in Jamaican culture. The music's syncopated style encourages movement and mindfulness, perfect for beach gatherings or casual listening.", details2: "It includes reggae history documentaries, artist profiles, and live performances. Community forums discuss cultural impacts. Whether chilling or celebrating, Reggae Rhythms offers uplifting, soulful tunes that inspire positivity, cultural appreciation, and a sense of global harmony." },
    { name: "Blues Legends", description: "Appreciate soulful blues guitar.", details1: "Blues Legends honors soulful guitar work with slide solos, harmonica wails, and raw emotional expression from masters like B.B. King and Muddy Waters. The music explores themes of hardship, love, and redemption through gritty vocals and improvisational riffs. Tracks feature bottleneck slides, call-and-response patterns, and deep grooves that convey profound feeling. Each song is a testament to the blues' roots in African-American culture, blending pain with resilience.", details2: "It offers blues festival recordings, artist biographies, and guitar tutorials. Fan discussions delve into techniques. Whether reflecting or jamming, Blues Legends provides authentic, emotive experiences that celebrate musical heritage, emotional depth, and the transformative power of blues." },
  ];

  return (
    <>
      <Header />
      <div className="category-page">
        <h1>Songs</h1>
        <p>Listen to your favorite music and songs.</p>
        <div className="list">
          {songs.map((song, index) => (
            <div key={index} className="item" onClick={() => setSelectedItem(song)}>
              <h3>{song.name}</h3>
              <p>{song.description}</p>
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

export default Songs;
