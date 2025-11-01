import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gray-100 py-20 md:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
              <head>
                <title>jaeckle.com</title>
              </head>
            </h1>
            <div
              className="text-gray-700 text-lg md:text-xl mb-8"
              dangerouslySetInnerHTML={{
                __html:
                  '<head><title>jaeckle.com</title></head>',
              }}
            />
            <div className="flex flex-col md:flex-row gap-4">
              {[].map((cta) => (
                <a
                  href={cta.url}
                  className="bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors duration-300"
                >
                  {cta.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            {/* Use the provided background image here */}
            {/* <img
              src={backgroundImage}
              alt="Hero Background"
              className="w-full h-auto rounded-md shadow-lg"
              loading="lazy"
            /> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;