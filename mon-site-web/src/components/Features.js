import React from 'react';

function Features() {
  const features = [
    {
      title: 'Rapide et Efficace',
      description: 'Une performance optimale pour une expérience utilisateur fluide et agréable',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Design Moderne',
      description: 'Une interface élégante et intuitive qui s\'adapte à tous vos appareils',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Sécurisé',
      description: 'Vos données sont protégées avec les dernières technologies de sécurité',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      title: 'Support 24/7',
      description: 'Notre équipe est disponible à tout moment pour vous accompagner',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez ce qui nous rend unique et comment nous pouvons vous aider
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-lg mb-4 flex items-center justify-center`}>
                <div className="w-6 h-6 bg-white rounded"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
