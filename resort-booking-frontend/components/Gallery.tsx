import Image from 'next/image'

const Gallery = () => {
  return (
    <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">Gallery</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="overflow-hidden rounded-lg h-80 relative">
              <Image
                src="/galary-image-1.png"
                alt="Resort bedroom"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="overflow-hidden rounded-lg h-80 relative">
              <Image
                src="/galary-image-2.png"
                alt="Resort pool"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="overflow-hidden rounded-lg h-80 relative">
              <Image
                src="/galary-image-3.jpg"
                alt="Spa center"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
        </div>
      </section>
  )
}

export default Gallery