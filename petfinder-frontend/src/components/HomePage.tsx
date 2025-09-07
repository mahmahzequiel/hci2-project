import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDog, faCat, faPaw, faHouse, faUser } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../contexts/AuthContext';

export default function HomePage() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Top Banner */}
      {!isAuthenticated && (
        <div className="bg-gray-100 py-1 px-4 text-center text-xs text-gray-600 relative">
          <span>Become a member of the myPetfinder community today for free!</span>
          <Link to="/login" className="ml-2 text-purple-700 hover:underline font-medium">Get Started</Link>
          <button className="absolute right-4 top-1 text-gray-500 hover:text-gray-700">×</button>
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src="/images/header_logo.png"
              alt="Pet Finder Logo"
              className="w-28 h-10 md:w-32 md:h-12 object-contain"
            />
            <div className="hidden md:flex items-center space-x-2">
              <span className="text-gray-500 text-xs font-medium">ALL ABOUT PETS</span>
              <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-400 hover:text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 text-sm">Welcome, {user?.name}</span>
                <div className="relative group">
                  <button className="w-12 h-12 flex items-center justify-center hover:opacity-80 transition-opacity">
                    {user?.profile_picture ? (
                      <img 
                        src={`http://localhost:8000/storage/${user.profile_picture}`} 
                        alt="Profile" 
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                        <FontAwesomeIcon icon={faUser} className="text-white text-lg" />
                      </div>
                    )}
                  </button>
                  {/* Dropdown menu */}
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <div className="text-sm font-medium text-gray-900">{user?.name || 'User'}</div>
                      <div className="text-xs text-gray-500">{user?.email || 'user@example.com'}</div>
                    </div>
                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Profile</Link>
                    <Link to="/favorites" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Favorites</Link>
                    <Link to="/adoptions" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Adoptions</Link>
                    <hr className="my-1" />
                    <button 
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="bg-purple-700 text-white px-5 py-2 rounded-full text-xs font-medium flex items-center space-x-2 whitespace-nowrap">
                <FontAwesomeIcon icon={faUser} className="w-3 h-3" />
                <span>SIGN IN</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center space-x-6 py-3 text-xs font-medium">
            <span className="hover:text-purple-200 cursor-pointer">ADOPT OR GET INVOLVED</span>
            <span className="hover:text-purple-200 cursor-pointer">DOGS & PUPPIES</span>
            <span className="hover:text-purple-200 cursor-pointer">CATS & KITTENS</span>
            <span className="hover:text-purple-200 cursor-pointer">OTHER TYPES OF PETS</span>
          </div>
          
          {/* Search Bar */}
          <div className="flex pb-4">
            <input
              type="text"
              placeholder="Search Terrier, Kitten, etc."
              className="flex-1 px-3 py-2 text-gray-500 text-sm bg-white rounded-l-md border-r border-gray-300 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Enter City, State, or ZIP"
              className="flex-1 px-3 py-2 text-gray-500 text-sm bg-white border-r border-gray-300 focus:outline-none"
            />
            <button className="bg-purple-800 text-white px-4 py-2 rounded-r-md hover:bg-purple-900">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
        {/* Background image */}
        <img
          src="/images/pets/hero_banner.jpg"
          alt="Hero Banner"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30 z-10" />

        {/* Foreground text */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">
          {isAuthenticated ? (
            <>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">Welcome back, {user?.name?.split(' ')[0]}!</h1>
              <p className="text-sm md:text-base opacity-90 max-w-2xl">
                Ready to find your perfect companion? Browse our latest pets and discover your new best friend.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">Find your new best friend</h1>
              <p className="text-sm md:text-base opacity-90 max-w-2xl">
                Browse pets from our network of over 14,500 shelters and rescues.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-8 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg shadow-sm border p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-10 h-10 mx-auto mb-3 flex items-center justify-center">
                <FontAwesomeIcon icon={faDog} className="text-yellow-500 text-2xl" />
              </div>
              <span className="text-sm text-gray-700">Dogs</span>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-10 h-10 mx-auto mb-3 flex items-center justify-center">
                <FontAwesomeIcon icon={faCat} className="text-purple-600 text-2xl" />
              </div>
              <span className="text-sm text-gray-700">Cats</span>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-10 h-10 mx-auto mb-3 flex items-center justify-center">
                <FontAwesomeIcon icon={faPaw} className="text-green-500 text-2xl" />
              </div>
              <span className="text-sm text-gray-700">Other Animals</span>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-10 h-10 mx-auto mb-3 flex items-center justify-center">
                <FontAwesomeIcon icon={faHouse} className="text-blue-500 text-2xl" />
              </div>
              <div className="text-xs text-gray-700">
                <div>Shelters &</div>
                <div>Rescues</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Section for Logged-in Users */}
      {isAuthenticated && (
        <section className="py-8 bg-purple-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-purple-700">Your Pet Adoption Journey</h2>
                <div className="flex space-x-2">
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">0 Favorites</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">0 Adoptions</span>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700 mb-1">0</div>
                  <div className="text-sm text-gray-600">Pets Saved</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700 mb-1">0</div>
                  <div className="text-sm text-gray-600">Applications</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-700 mb-1">0</div>
                  <div className="text-sm text-gray-600">Shelters Contacted</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pets Available Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center mb-8">
            <h2 className="text-lg md:text-xl font-semibold text-purple-700">
              Pets Available for Adoption Nearby
            </h2>
            <svg className="w-5 h-5 ml-2 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* Pet Cards */}
            {[
              { name: 'Picaso', image: '/images/pets/picaso.jpg' },
              { name: 'Sir Woofington', image: '/images/pets/sir_woofington.jpg' },
              { name: 'Garbo', image: '/images/pets/garbo.png' },
              { name: 'Chocolate', image: '/images/pets/chocolate.jpg' }
            ].map((pet, index) => (
              <div key={pet.name} className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative">
                  <div className="aspect-square relative">
                    <img
                      src={pet.image}
                      alt={pet.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button className="absolute top-2 right-2 bg-white rounded-full w-6 h-6 flex items-center justify-center shadow-sm hover:bg-gray-50">
                    <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </button>
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-medium text-purple-700 text-center">{pet.name}</h3>
                </div>
              </div>
            ))}
            
            {/* More Pets Card */}
            <div className="bg-purple-700 rounded-lg text-white p-6 flex flex-col items-center justify-center text-center">
              <div className="text-2xl mb-2">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              </div>
              <p className="text-xs mb-1">7 more pets available on</p>
              <p className="text-xs font-semibold mb-3">Petfinder</p>
              <button className="text-xs font-medium hover:underline">MEET THEM</button>
            </div>
          </div>
        </div>
      </section>

      {/* Planning Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-lg md:text-xl font-semibold text-center mb-12 text-black">PLANNING TO ADOPT A PET?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
              </div>
              <h3 className="text-xs font-semibold text-purple-700 mb-2">CHECKLIST FOR NEW ADOPTERS</h3>
              <p className="text-xs text-gray-600 mb-4">Make the adoption transition as smooth as possible.</p>
              <button className="border border-purple-700 text-purple-700 px-4 py-1 rounded-full text-xs hover:bg-purple-50">
                LEARN MORE
              </button>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 className="text-xs font-semibold text-purple-700 mb-2">HOW OLD IS A DOG IN HUMAN YEARS?</h3>
              <p className="text-xs text-gray-600 mb-4">Learn to translate dog years to human years (just for fun, not science). Finally answer how old your dog is.</p>
              <button className="border border-purple-700 text-purple-700 px-4 py-1 rounded-full text-xs hover:bg-purple-50">
                LEARN MORE
              </button>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xs font-semibold text-purple-700 mb-2">PET ADOPTION FAQS</h3>
              <p className="text-xs text-gray-600 mb-4">Get answers to all the your questions you haven't thought of for your adoption.</p>
              <button className="border border-purple-700 text-purple-700 px-4 py-1 rounded-full text-xs hover:bg-purple-50">
                LEARN MORE
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="flex">
                <div className="w-1/2 relative">
                  <img
                    src="/images/pets/dog_adoption_article.jpg"
                    alt="Dog Adoption Article"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="w-1/2 p-6">
                  <div className="w-10 h-10 rounded-full mb-4 overflow-hidden">
                    <img
                      src="/images/pets/dog_adoption_article.jpg"
                      alt="Dog icon"
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <h3 className="font-semibold text-sm mb-2 text-black">Dog Adoption Articles</h3>
                  <p className="text-xs text-gray-600 mb-4">Learn more about caring for your new dog</p>
                  <button className="text-purple-700 text-xs font-medium hover:underline">READ MORE</button>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="flex">
                <div className="w-1/2 relative">
                  <img
                    src="/images/pets/cat_adaption_article.jpg"
                    alt="Cat Adoption Article"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="w-1/2 p-6">
                  <div className="w-10 h-10 rounded-full mb-4 overflow-hidden">
                    <img
                      src="/images/pets/cat_adaption_article.jpg"
                      alt="Cat icon"
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <h3 className="font-semibold text-sm mb-2 text-black">Cat Adoption Articles</h3>
                  <p className="text-xs text-gray-600 mb-4">Helpful insights on what to expect</p>
                  <button className="text-purple-700 text-xs font-medium hover:underline">READ MORE</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-800 text-white">
        {/* Red stripe */}
        <div className="bg-red-600 h-10 md:h-12 flex items-center justify-center">
          <img
            src="/images/footer_logo.png"
            alt="Footer Logo"
            className="w-32 h-10 md:w-36 md:h-12 object-contain"
          />
        </div>
        
        {/* Footer content */}
        <div className="py-8">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="w-14 h-7 mb-6">
                  <img
                    src="/images/footer_logo.png"
                    alt="Footer Small Logo"
                    className="w-14 h-14 object-contain"
                  />
                </div>
                <ul className="space-y-2 text-xs">
                  <li>• MOBILE APPS</li>
                  <li>• HELP</li>
                  <li>• PETFINDER FOUNDATION</li>
                  <li>• PARTNERSHIPS</li>
                  <li>• PRESS</li>
                  <li>• PUT PETFINDER ON YOUR SITE</li>
                  <li>• FOR DEVELOPERS</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-xs font-medium mb-4">ADOPT OR GET INVOLVED</h4>
                <ul className="space-y-2 text-xs">
                  <li>• All Adopt or Get Involved</li>
                  <li>• Adopting Pets</li>
                  <li>• Animal Shelters & Rescues</li>
                  <li>• Other Ways to Help</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-xs font-medium mb-4">ABOUT DOGS & PUPPIES</h4>
                <ul className="space-y-2 text-xs">
                  <li>• All About Dogs & Puppies</li>
                  <li>• Dog Breeds</li>
                  <li>• Dog Adoption</li>
                  <li>• Dog Names</li>
                  <li>• Training Your Dog</li>
                  <li>• Dog Behavior</li>
                  <li>• Dog Health & Wellness</li>
                  <li>• Dog Supplies</li>
                  <li>• Other Dog Information</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-xs font-medium mb-4">ABOUT CATS & KITTENS</h4>
                <ul className="space-y-2 text-xs">
                  <li>• All About Cats & Kittens</li>
                  <li>• Cat Breeds</li>
                  <li>• Cat Adoption</li>
                  <li>• Cat Names</li>
                  <li>• Training Your Cat</li>
                  <li>• Cat Behavior</li>
                  <li>• Cat Health & Wellness</li>
                  <li>• Cat Supplies</li>
                  <li>• Other Cat Information</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
