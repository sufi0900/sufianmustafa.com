// app/blogs/opengraph-image.jsx
import { ImageResponse } from 'next/og';

export const dynamic = 'force-dynamic';

// Image metadata
export const alt = 'AI in SEO & Digital Marketing';
export const size = {
  width: 1200,
  height: 630,
};

// Define the generateImage function
export default function Image() {
  const title = "AI in SEO & Digital Marketing";
  const description = "AI is revolutionizing how we approach SEO and digital marketing, making it smarter, faster, and more effective!";

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#1a202c',
          fontFamily: 'sans-serif',
          padding: '60px',
          background: 'linear-gradient(135deg, #dbeafe 0%, #c7d2fe 50%, #e9d5ff 100%)',
          position: 'relative',
        }}
      >
        <h1
          style={{
            fontSize: '68px',
            fontWeight: 'bold',
            lineHeight: '1.1',
            marginBottom: '20px',
            color: '#2b6cb0',
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontSize: '32px',
            lineHeight: '1.4',
            maxWidth: '900px',
            color: '#4a5568',
          }}
        >
          {description}
        </p>
        <div style={{ position: 'absolute', bottom: '40px', right: '40px', fontSize: '24px', color: '#2d3748' }}>
          sufianmustafa.com
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}