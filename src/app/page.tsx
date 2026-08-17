export default function Home() {
  return (
    <main style={{ 
      display: 'flex', 
      minHeight: '100vh', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '6rem 1.5rem' 
    }}>
      <div style={{ 
        maxWidth: '50rem', 
        textAlign: 'center' 
      }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          fontWeight: 'bold', 
          marginBottom: '1rem' 
        }}>
          Welcome to Site
        </h1>
        <p style={{ fontSize: '1.125rem' }}>
          This site is powered by Next.js and includes Vercel Speed Insights.
        </p>
      </div>
    </main>
  );
}
