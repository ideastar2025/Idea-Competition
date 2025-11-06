import React, { useState } from 'react';
import { 
  Home, User, FileText, Trophy, Award, BookOpen, Users, 
  LogOut, Menu, X, Clock, CheckCircle, AlertCircle, Play,
  Target, Lightbulb, Code, ChevronRight, Bell, Settings
} from 'lucide-react';

const MainDashboard = ({ userEmail, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentSection, setCurrentSection] = useState('overview');

  // Mock user data
  const userData = {
    name: 'John Doe',
    email: userEmail,
    category: 'AI in Healthcare',
    currentPhase: 1,
    overallProgress: 15,
    phases: {
      phase1: {
        name: 'Evaluation & Eligibility',
        status: 'in-progress',
        progress: 45,
        duration: '2 Weeks',
        assessments: [
          { name: 'AI Category Quiz', status: 'pending', score: null },
          { name: 'Communication Assessment', status: 'pending', score: null },
          { name: 'Personality Profile', status: 'pending', score: null }
        ]
      },
      phase2: {
        name: 'Idea Submission',
        status: 'locked',
        progress: 0,
        duration: '2 Months',
        deadline: null
      },
      phase3: {
        name: 'Implementation & Product Development',
        status: 'locked',
        progress: 0,
        duration: '6 Months',
        deadline: null
      }
    }
  };

  const navigationItems = [
    { id: 'overview', icon: Home, label: 'Overview' },
    { id: 'phase1', icon: Target, label: 'Phase 1: Evaluation' },
    { id: 'phase2', icon: Lightbulb, label: 'Phase 2: Idea Submission' },
    { id: 'phase3', icon: Code, label: 'Phase 3: Implementation' },
    { id: 'mentorship', icon: Users, label: 'Mentorship' },
    { id: 'resources', icon: BookOpen, label: 'Resources' },
    { id: 'certificates', icon: Award, label: 'Certificates' }
  ];

  const aiCategories = [
    { name: 'AI in Healthcare', color: 'from-blue-500 to-blue-600' },
    { name: 'AI in Education', color: 'from-green-500 to-green-600' },
    { name: 'AI in Business & Marketing', color: 'from-purple-500 to-purple-600' },
    { name: 'AI in Environment & Sustainability', color: 'from-emerald-500 to-emerald-600' },
    { name: 'AI in Security & Robotics', color: 'from-red-500 to-red-600' }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Play className="w-5 h-5 text-blue-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'locked':
        return <AlertCircle className="w-5 h-5 text-gray-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const OverviewSection = () => (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-navy-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {userData.name}!</h1>
            <p className="text-blue-100">Continue your AI innovation journey</p>
            <div className="mt-4 flex items-center space-x-2">
              <div className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <span className="font-semibold">{userData.category}</span>
              </div>
              <div className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <span className="font-semibold">Phase {userData.currentPhase}</span>
              </div>
            </div>
          </div>
          <Trophy className="w-24 h-24 opacity-20" />
        </div>
      </div>

      {/* Progress Overview */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Progress</h2>
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Overall Competition Progress</span>
            <span className="font-semibold text-gray-900">{userData.overallProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-navy-600 to-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${userData.overallProgress}%` }}
            />
          </div>
        </div>

        {/* Phase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {Object.entries(userData.phases).map(([key, phase]) => (
            <div 
              key={key}
              className={`border-2 rounded-xl p-6 ${
                phase.status === 'locked' 
                  ? 'border-gray-200 bg-gray-50' 
                  : phase.status === 'in-progress'
                  ? 'border-blue-300 bg-blue-50'
                  : 'border-gray-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">{phase.name}</h3>
                {getStatusIcon(phase.status)}
              </div>
              <p className="text-sm text-gray-600 mb-3">{phase.duration}</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-navy-600 to-indigo-600 h-2 rounded-full"
                  style={{ width: `${phase.progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">{phase.progress}% Complete</p>
            </div>
          ))}
        </div>
      </div>

      {/* Current Tasks */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Current Tasks</h2>
        <div className="space-y-3">
          {userData.phases.phase1.assessments.map((assessment, index) => (
            <div 
              key={index}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                {getStatusIcon(assessment.status)}
                <div>
                  <h4 className="font-semibold text-gray-900">{assessment.name}</h4>
                  <p className="text-sm text-gray-600">Phase 1 - Required Assessment</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-gradient-to-r from-navy-600 to-indigo-600 text-white rounded-lg hover:from-navy-700 hover:to-indigo-700 transition-all">
                Start
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm font-medium">Days Remaining</h4>
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">14</p>
          <p className="text-xs text-gray-500 mt-1">Phase 1 deadline</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm font-medium">Assessments</h4>
            <FileText className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">0/3</p>
          <p className="text-xs text-gray-500 mt-1">Completed</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm font-medium">Mentor Sessions</h4>
            <Users className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">0</p>
          <p className="text-xs text-gray-500 mt-1">Available after Phase 1</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm font-medium">Rank</h4>
            <Trophy className="w-8 h-8 text-yellow-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">-</p>
          <p className="text-xs text-gray-500 mt-1">Not yet ranked</p>
        </div>
      </div>
    </div>
  );

  const Phase1Section = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Target className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Phase 1: Evaluation & Eligibility</h1>
            <p className="text-gray-600">Complete all assessments to unlock Phase 2</p>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-blue-800">
            <strong>Duration:</strong> 2 Weeks | <strong>Required Score:</strong> 60% minimum on each assessment
          </p>
        </div>

        {/* Assessment Cards */}
        <div className="space-y-4">
          <AssessmentCard 
            title="AI Category Quiz"
            description="Test your knowledge in your chosen AI domain"
            duration="15-30 minutes"
            status="pending"
            passingScore="60%"
            icon={BookOpen}
          />
          <AssessmentCard 
            title="Communication Assessment"
            description="Submit a video/audio demonstrating your presentation skills"
            duration="3-5 minutes recording"
            status="pending"
            passingScore="Pass/Fail"
            icon={Users}
          />
          <AssessmentCard 
            title="Personality Profile"
            description="Complete questionnaire to assess creativity and collaboration"
            duration="10-15 minutes"
            status="pending"
            passingScore="Required"
            icon={User}
          />
        </div>
      </div>
    </div>
  );

  const AssessmentCard = ({ title, description, duration, status, passingScore, icon: Icon }) => (
    <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all">
      <div className="flex items-start justify-between">
        <div className="flex space-x-4 flex-1">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-xl font-bold text-gray-900">{title}</h3>
              {getStatusIcon(status)}
            </div>
            <p className="text-gray-600 mb-3">{description}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{duration}</span>
              </span>
              <span>•</span>
              <span>Passing: {passingScore}</span>
            </div>
          </div>
        </div>
        <button className="ml-4 px-6 py-3 bg-gradient-to-r from-navy-600 to-indigo-600 text-white rounded-lg hover:from-navy-700 hover:to-indigo-700 transition-all font-semibold">
          Start Assessment
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="text-gray-600 hover:text-gray-900 lg:hidden"
              >
                {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-navy-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Idea Competitor</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900 relative">
                <Bell className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="text-gray-600 hover:text-gray-900">
                <Settings className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-gray-900">{userData.name}</p>
                  <p className="text-xs text-gray-500">{userData.email}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out
          mt-16 lg:mt-0
        `}>
          <div className="h-full overflow-y-auto py-6">
            <nav className="space-y-1 px-3">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentSection(item.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all
                    ${currentSection === item.id
                      ? 'bg-gradient-to-r from-navy-600 to-indigo-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                  {currentSection === item.id && <ChevronRight className="w-4 h-4 ml-auto" />}
                </button>
              ))}
            </nav>

            {/* AI Categories Info */}
            <div className="mt-8 mx-3 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
              <h3 className="font-bold text-gray-900 mb-2">Your Category</h3>
              <p className="text-sm text-blue-800 font-semibold">{userData.category}</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          {currentSection === 'overview' && <OverviewSection />}
          {currentSection === 'phase1' && <Phase1Section />}
          {currentSection === 'phase2' && (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Phase 2 Locked</h2>
              <p className="text-gray-600">Complete Phase 1 assessments to unlock Idea Submission</p>
            </div>
          )}
          {currentSection === 'phase3' && (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Phase 3 Locked</h2>
              <p className="text-gray-600">Complete Phase 2 to unlock Implementation phase</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MainDashboard;