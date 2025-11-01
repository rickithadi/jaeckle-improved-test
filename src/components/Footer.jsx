import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <a
              href="https://www.trustpilot.com/review/godaddy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-sm font-medium hover:text-gray-100 transition-colors duration-300"
            >
              <span>Excellent</span>
              <span className="text-yellow-400 font-bold">4.6 out of 5</span>
              <span>Trustpilot</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}