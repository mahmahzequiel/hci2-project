import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft, faMapMarkerAlt, faPhone, faEnvelope, faUser, faStar, faHeart, faBrain, faCamera, faUpload } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../services/api';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file');
      return;
    }

    // Validate file size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('File size must be less than 2MB');
      return;
    }

    setIsUploading(true);
    setUploadError('');

    try {
      const response = await authAPI.uploadProfilePicture(file);
      if (response.success) {
        updateUser(response.user);
        setUploadError('');
      } else {
        setUploadError('Failed to upload profile picture');
      }
    } catch (error) {
      setUploadError('An error occurred while uploading');
    } finally {
      setIsUploading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Enhanced Decorative Background Elements */}
      <div className="absolute inset-0">
        {/* Animated floating elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-100/50 to-pink-100/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-l from-blue-100/40 to-purple-100/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-purple-50/60 rounded-full blur-2xl animate-bounce slow"></div>
        <div className="absolute bottom-1/4 left-1/2 w-32 h-32 bg-purple-100/40 rounded-full blur-xl"></div>
        <div className="absolute top-1/4 right-1/4 w-24 h-24 bg-yellow-100/50 rounded-full blur-lg animate-pulse delay-500"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-32 right-20 w-16 h-16 bg-purple-200/30 rotate-45 rounded-lg blur-sm"></div>
        <div className="absolute bottom-32 left-20 w-12 h-12 bg-pink-200/40 rotate-12 rounded-full blur-sm"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-8 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          
          {/* Left Column - Enhanced Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl border-2 border-gray-200 p-8 shadow-2xl relative overflow-hidden">
              {/* Enhanced decorative background elements for the card */}
              <div className="absolute inset-0">
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-purple-100/40 to-pink-100/30 rounded-full -translate-y-8 translate-x-8 blur-xl"></div>
                <div className="absolute top-1/2 left-0 w-28 h-28 bg-gradient-to-br from-blue-100/30 to-purple-100/40 rounded-full -translate-x-8 blur-lg"></div>
                <div className="absolute bottom-1/4 left-1/4 w-20 h-20 bg-yellow-100/30 rounded-full blur-md"></div>
                <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-pink-100/40 rounded-full blur-sm"></div>
              </div>
              
              <div className="relative z-10">
                {/* Enhanced Profile Image and Name */}
                <div className="text-center mb-8">
                  <div className="relative w-44 h-44 mx-auto mb-6">
                    <div className="w-full h-full rounded-full border-4 border-purple-600 overflow-hidden bg-white shadow-2xl ring-4 ring-purple-200/50 ring-offset-4 ring-offset-transparent">
                      {user?.profile_picture ? (
                        <img 
                          src={`http://localhost:8000/storage/${user.profile_picture}`} 
                          alt={`${user?.name || 'User'} Profile`}
                          className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-purple-200">
                          <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center">
                            <FontAwesomeIcon icon={faUser} className="text-white text-2xl" />
                          </div>
                        </div>
                      )}
                    </div>
                    {/* Upload button */}
                    <button
                      onClick={handleUploadClick}
                      disabled={isUploading}
                      className="absolute bottom-2 right-2 w-8 h-8 bg-purple-600 hover:bg-purple-700 text-white rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-colors duration-200 disabled:opacity-50"
                    >
                      {isUploading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <FontAwesomeIcon icon={faCamera} className="w-3 h-3" />
                      )}
                    </button>
                    {/* Hidden file input */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                    {user?.name || 'User Profile'}
                  </h1>
                  
                  {/* Upload error message */}
                  {uploadError && (
                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                      {uploadError}
                    </div>
                  )}
                  <div className="inline-flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full mb-6">
                    <FontAwesomeIcon icon={faStar} className="text-purple-600 w-3 h-3" />
                    <span className="text-purple-800 text-sm font-medium">Pet Lover</span>
                  </div>
                  
                  {/* Enhanced Quote */}
                  <div className="bg-gray-50 p-4 rounded-2xl border-l-4 border-purple-400 mb-6">
                    <div className="flex items-start gap-3">
                      <FontAwesomeIcon icon={faQuoteLeft} className="text-purple-600 w-4 h-4 mt-1 flex-shrink-0" />
                      <p className="text-gray-700 text-sm italic font-medium leading-relaxed">
                        "Every pet deserves a loving home and every home deserves a loving pet!"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-gray-600 text-xs w-4" />
                    <span className="text-gray-800 text-sm">Your Location</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faPhone} className="text-gray-600 text-xs w-4" />
                    <span className="text-gray-800 text-sm">Your Phone</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faEnvelope} className="text-gray-600 text-xs w-4" />
                    <span className="text-gray-800 text-sm">{user?.email || 'your@email.com'}</span>
                  </div>
                </div>

                {/* Enhanced Focus and Values */}
                <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                  <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl border-2 border-purple-200 p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <FontAwesomeIcon icon={faBrain} className="text-white w-3 h-3" />
                      </div>
                      <span className="text-purple-700 text-sm font-semibold">Focus</span>
                    </div>
                    <p className="text-gray-700 text-sm font-medium">Pet Adoption</p>
                  </div>
                  <div className="bg-gradient-to-br from-white to-pink-50 rounded-xl border-2 border-pink-200 p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <FontAwesomeIcon icon={faHeart} className="text-white w-3 h-3" />
                      </div>
                      <span className="text-pink-700 text-sm font-semibold">Values</span>
                    </div>
                    <p className="text-gray-700 text-sm font-medium">Compassion, Care</p>
                  </div>
                </div>

                {/* Enhanced Personality Tags */}
                <div className="flex flex-wrap gap-3 relative z-10">
                  {['Animal Lover', 'Compassionate', 'Responsible', 'Caring', 'Patient', 'Loyal'].map((trait, index) => (
                    <span 
                      key={trait} 
                      className={`
                        bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm px-4 py-2 rounded-full 
                        shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-default
                        ${index % 2 === 0 ? 'hover:from-yellow-500 hover:to-orange-600' : 'hover:from-orange-400 hover:to-red-500'}
                      `}
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Middle Column - Pet Adoption Stats */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl border-2 border-gray-200 p-8 shadow-2xl h-full hover:shadow-3xl transition-all duration-300">
              
              {/* Pet Adoption Stats */}
              <section className="mb-8">
                <h2 className="text-gray-800 text-lg font-semibold mb-4">Adoption Journey</h2>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-purple-50 rounded-xl">
                    <div className="text-2xl font-bold text-purple-700 mb-1">0</div>
                    <div className="text-sm text-gray-600">Pets Adopted</div>
                  </div>
                  <div className="text-center p-4 bg-pink-50 rounded-xl">
                    <div className="text-2xl font-bold text-pink-700 mb-1">0</div>
                    <div className="text-sm text-gray-600">Favorites</div>
                  </div>
                </div>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-gray-600">•</span>
                    <span>Looking for the perfect companion to join your family.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-600">•</span>
                    <span>Committed to providing a loving and caring home.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-600">•</span>
                    <span>Ready to make a lifelong commitment to a pet.</span>
                  </li>
                </ul>
              </section>

              {/* Preferences */}
              <section className="mb-8">
                <h2 className="text-gray-800 text-lg font-semibold mb-4">Pet Preferences</h2>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-gray-600">•</span>
                    <span>Open to dogs, cats, and other companion animals.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-600">•</span>
                    <span>Prefer adult pets but open to all ages.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-600">•</span>
                    <span>Looking for a pet that matches your lifestyle.</span>
                  </li>
                </ul>
              </section>

              {/* Goals */}
              <section>
                <h2 className="text-gray-800 text-lg font-semibold mb-4">Adoption Goals</h2>
                <p className="text-sm text-gray-700 mb-6 leading-relaxed">
                  You're looking to find the perfect pet companion that will bring joy, love, and companionship 
                  to your home. You want to provide a safe, loving environment where your new pet can thrive 
                  and be part of your family.
                </p>

                {/* Platform Goals */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="border border-gray-300 rounded-xl p-4">
                    <h3 className="text-gray-800 text-sm font-semibold mb-3">What you're looking for</h3>
                    <ul className="space-y-2 text-xs text-gray-600">
                      <li className="flex items-start gap-2">
                        <span>•</span>
                        <span>Compatible personality and energy level</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>•</span>
                        <span>Good health and up-to-date vaccinations</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>•</span>
                        <span>Clear adoption process and support</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span>•</span>
                        <span>Post-adoption guidance and resources</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Right Column - Personality Traits, Skills, Behaviors, Contact */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Enhanced Personality Traits */}
            <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-3xl border-2 border-purple-400/30 p-8 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
              <h2 className="text-xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">Personality Traits</h2>
              <div className="space-y-4">
                {[
                  { trait: 'Caring', opposite: 'Independent', value: 85 },
                  { trait: 'Patient', opposite: 'Impatient', value: 75 },
                  { trait: 'Responsible', opposite: 'Carefree', value: 90 },
                  { trait: 'Loving', opposite: 'Reserved', value: 80 },
                  { trait: 'Committed', opposite: 'Flexible', value: 70 }
                ].map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>{item.trait}</span>
                      <span>{item.opposite}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-purple-400 to-pink-400 h-3 rounded-full transition-all duration-500 ease-out shadow-lg" 
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Pet Care Skills */}
            <div className="bg-gradient-to-br from-indigo-700 to-purple-800 rounded-3xl border-2 border-indigo-400/30 p-8 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
              <h2 className="text-xl font-bold mb-6 bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">Pet Care Skills</h2>
              <div className="space-y-3">
                {[
                  { skill: 'Feeding & Nutrition', level: 6 },
                  { skill: 'Exercise & Play', level: 7 },
                  { skill: 'Grooming', level: 5 },
                  { skill: 'Training', level: 4 }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm">{item.skill}</span>
                    <div className="flex gap-1">
                      {[...Array(10)].map((_, i) => (
                        <div 
                          key={i} 
                          className={`w-2.5 h-2.5 rounded-full ${
                            i < item.level ? 'bg-yellow-400' : 'bg-stone-400'
                          }`}
                        ></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Behaviors */}
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 shadow-xl">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">Pet-Related Activities</h2>
              <div className="space-y-3">
                {[
                  { behavior: 'Pet Research', percentage: 70, color: 'bg-yellow-500' },
                  { behavior: 'Shelter Visits', percentage: 40, color: 'bg-green-500' },
                  { behavior: 'Pet Care Learning', percentage: 60, color: 'bg-purple-500' },
                  { behavior: 'Community Engagement', percentage: 50, color: 'bg-rose-500' }
                ].map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm text-gray-700">
                      <span>{item.behavior}</span>
                      <span>{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-2">
                      <div 
                        className={`${item.color} h-2 rounded-full transition-all duration-300`} 
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 shadow-xl relative overflow-hidden">
              {/* Decorative elements for contact card */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100/30 rounded-full -translate-y-6 translate-x-6"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-pink-100/20 rounded-full translate-y-4 -translate-x-4"></div>
              
              <div className="relative z-10">
                <h2 className="text-lg font-semibold mb-4 text-gray-800">Contact</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faUser} className="text-gray-600 text-xs w-4" />
                    <span className="text-sm text-gray-700">{user?.name || 'User'}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faPhone} className="text-gray-600 text-xs w-4" />
                    <span className="text-sm text-gray-700">Your Phone</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faEnvelope} className="text-gray-600 text-xs w-4" />
                    <span className="text-sm text-gray-700">{user?.email || 'your@email.com'}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-gray-600 text-xs w-4" />
                    <span className="text-sm text-gray-700">Your Location</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
