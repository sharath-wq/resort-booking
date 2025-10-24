import React from 'react'
import { Card } from './ui/card'

const Services = () => {
  return (
    <section className="py-20 px-4 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-secondary-foreground">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Accommodation */}
            <Card className="bg-background p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-accent-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 13h2v8H3zm4-8h2v16H7zm4-2h2v18h-2zm4 4h2v14h-2zm4-4h2v18h-2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Accommodation</h3>
              <p className="text-muted-foreground">
                Luxurious rooms and suites with stunning ocean views, premium amenities, and personalized service.
              </p>
            </Card>

            {/* Adventure Activities */}
            <Card className="bg-background p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-accent-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Adventure Activities</h3>
              <p className="text-muted-foreground">
                Thrilling water sports, hiking, snorkeling, and guided nature tours for the adventurous spirit.
              </p>
            </Card>

            {/* Wellness & Spa */}
            <Card className="bg-background p-8 text-center hover:shadow-lg transition-shadow">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-accent-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Wellness & Spa</h3>
              <p className="text-muted-foreground">
                Rejuvenate with world-class spa treatments, yoga sessions, and holistic wellness programs.
              </p>
            </Card>
          </div>
        </div>
      </section>
  )
}

export default Services