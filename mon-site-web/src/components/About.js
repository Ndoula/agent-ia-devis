import React from 'react';

function About() {
  return (
    <section id="apropos" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              À propos de nous
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Nous sommes une équipe passionnée dédiée à créer des solutions innovantes qui transforment la façon dont vous travaillez et interagissez avec la technologie.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Notre mission est de fournir des outils puissants et intuitifs qui permettent à chacun de réaliser son plein potentiel.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Clients satisfaits</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md">
                <div className="text-3xl font-bold text-purple-600 mb-2">10+</div>
                <div className="text-gray-600">Années d'expérience</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl h-96 flex items-center justify-center shadow-2xl">
              <div className="text-white text-center p-8">
                <div className="text-6xl mb-4">🚀</div>
                <p className="text-2xl font-semibold">Innovation & Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
