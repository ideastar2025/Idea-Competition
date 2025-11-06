import React, { useState } from 'react';
import { Heart, GraduationCap, Briefcase, Leaf, Shield, ChevronRight, Sparkles } from 'lucide-react';
import { AuthLayout, Button } from './SharedGoogleIcon';

const CategorySelection = ({ onCategorySelected }) => {
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = [
    {
      id: 'healthcare',
      name: 'AI in Healthcare',
      description: 'Revolutionize medical diagnostics, treatment, and patient care',
      icon: Heart,
      gradient: 'from-purple-500 via-purple-600 to-indigo-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-400',
      iconBg: 'bg-gradient-to-br from-purple-500 to-indigo-600'
    },
    {
      id: 'education',
      name: 'AI in Education',
      description: 'Transform learning experiences and educational outcomes',
      icon: GraduationCap,
      gradient: 'from-emerald-500 via-green-600 to-teal-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-400',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600'
    },
    {
      id: 'business',
      name: 'AI in Business & Marketing',
      description: 'Optimize operations, customer insights, and market strategies',
      icon: Briefcase,
      gradient: 'from-amber-500 via-orange-600 to-red-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-400',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600'
    },
    {
      id: 'environment',
      name: 'AI in Environment & Sustainability',
      description: 'Address climate change and environmental challenges',
      icon: Leaf,
      gradient: 'from-green-500 via-emerald-600 to-teal-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-400',
      iconBg: 'bg-gradient-to-br from-green-500 to-teal-600'
    },
    {
      id: 'security',
      name: 'AI in Security & Robotics',
      description: 'Enhance safety, automation, and intelligent systems',
      icon: Shield,
      gradient: 'from-red-500 via-rose-600 to-pink-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-400',
      iconBg: 'bg-gradient-to-br from-red-500 to-pink-600'
    }
  ];

  const handleContinue = () => {
    if (selectedCategory) {
      const category = categories.find(cat => cat.id === selectedCategory);
      onCategorySelected(category.name);
    }
  };

  return (
    <AuthLayout>
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg relative">
          <Sparkles className="w-8 h-8 text-white" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 rounded-full animate-ping"></div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 rounded-full"></div>
        </div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Choose Your AI Category</h1>
        <p className="text-neutral-600">Select the domain where you want to innovate</p>
      </div>

      <div className="space-y-3 mb-6 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 transform hover:scale-[1.02] ${
                isSelected
                  ? `${category.borderColor} ${category.bgColor} shadow-lg scale-[1.02]`
                  : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 shadow-sm'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-14 h-14 ${category.iconBg} rounded-xl flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-neutral-900 text-lg">{category.name}</h3>
                    {isSelected && (
                      <div className="bg-primary-600 rounded-full p-1">
                        <ChevronRight className="w-5 h-5 text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">{category.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Button 
        onClick={handleContinue} 
        disabled={!selectedCategory}
        className="mb-4"
      >
        Continue to Dashboard
      </Button>

      <p className="text-xs text-neutral-500 text-center">
        💡 You can change your category later in settings
      </p>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #7c3aed;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6d28d9;
        }
      `}</style>
    </AuthLayout>
  );
};

export default CategorySelection;
