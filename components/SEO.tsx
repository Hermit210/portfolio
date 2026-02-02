import Head from 'next/head'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
}

const SEO = ({ 
  title = '[Your Name] - Full Stack & Blockchain Developer',
  description = 'Professional portfolio of [Your Name] - B.Sc. IT Student passionate about Full Stack Development, Blockchain, and emerging technologies.',
  image = '/og-image.jpg',
  url = 'https://yourportfolio.com'
}: SEOProps) => {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />
      
      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="[Your Name]" />
      <link rel="canonical" href={url} />
    </Head>
  )
}

export default SEO