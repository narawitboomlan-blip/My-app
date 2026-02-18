import Image from 'next/image';

export default function GamePage() {
  const games = [
    { title: "Elden Ring", genre: "Action RPG", rating: "9.5", image: "https://via.placeholder.com/300x400" },
    { title: "Valorant", genre: "FPS", rating: "8.8", image: "https://via.placeholder.com/300x400" },
    { title: "Cyberpunk 2077", genre: "Open World", rating: "9.0", image: "https://via.placeholder.com/300x400" },
  ];

  return (
    <main style={{ backgroundColor: '#0f172a', color: 'white', minHeight: '100vh', padding: '2rem' }}>
      {/* Header Section */}
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#38bdf8' }}>MY GAMING HUB</h1>
        <p style={{ color: '#94a3b8' }}>รวมเกมโปรดและรีวิวฉบับเกมเมอร์</p>
      </header>

      {/* Game Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '2rem', 
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        {games.map((game, index) => (
          <div key={index} style={{ 
            background: '#1e293b', 
            borderRadius: '15px', 
            overflow: 'hidden', 
            border: '1px solid #334155',
            transition: 'transform 0.2s'
          }}>
            <img src={game.image} alt={game.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{game.title}</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>แนวเกม: {game.genre}</p>
              <div style={{ marginTop: '1rem', color: '#fbbf24', fontWeight: 'bold' }}>
                ⭐ {game.rating} / 10
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer style={{ marginTop: '4rem', textAlign: 'center', color: '#475569', fontSize: '0.8rem' }}>
        <p>© 2026 My Gaming Website | Built with Next.js</p>
      </footer>
    </main>
  );
}