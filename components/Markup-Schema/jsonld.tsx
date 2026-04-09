import Head from 'next/head'

interface JSONLDProps {
  data: any | any[]
}

const JSONLD = ({ data }: JSONLDProps) => {
  const jsonLdArray = Array.isArray(data) ? data : [data]

  return (
    <Head>
      {jsonLdArray.map((item, idx) => (
        <script
          key={idx}
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </Head>
  )
}

export default JSONLD
