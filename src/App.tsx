import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import PitchForm from './components/PitchForm';
import SharkTank from './components/SharkTank';
import Leaderboard from './components/Leaderboard';
import UserProfile from './components/UserProfile';
import Learning from './components/Learning';
import PrototypePitches from './components/PrototypePitches';
import BusinessSimulation from './components/BusinessSimulation';
import Auth from "./components/Auth";
import LevelAssessment from './components/LevelAssessment';
import MobileAppPreview from './components/MobileAppPreview';
import { Pitch, User, Shark } from './types';
import { prototypePitches } from './data/prototypePitches';
import { Smartphone } from 'lucide-react';
import { 
  getCurrentSession, 
  updateUser, 
  savePitch, 
  updatePitch, 
  loadUserPitches, 
  loadAllPitches, 
  logout,
  uploadAttachment
} from './utils/auth';

const initialSharks: Shark[] = [
  {
    id: '1',
    name: 'Shark Emma',
    avatar: '🦈',
    personality: 'Tech Enthusiast',
    expertise: ['Technology', 'AI', 'Software', 'Innovation'],
    scoreRange: [45, 95],
    feedback: ['Impressive innovation!', 'I love the tech approach!', 'This could be transformative!'],
    strictnessLevel: 7,
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Former Silicon Valley executive with 15+ years in tech startups. Specializes in AI, machine learning, and scalable software solutions.',
    evaluationCriteria: {
      problemClarity: 0.15,
      solutionInnovation: 0.25,
      marketPotential: 0.20,
      feasibility: 0.15,
      presentation: 0.10,
      uniqueness: 0.10,
      targetAudienceFit: 0.05,
      scalability: 0.20
    }
  },
  {
    id: '2',
    name: 'Shark Alex',
    avatar: '🦈',
    personality: 'Business Guru',
    expertise: ['Business Strategy', 'Marketing', 'Finance', 'Scaling'],
    scoreRange: [35, 90],
    feedback: ['Strong business fundamentals!', 'I see real market potential!', 'Smart strategic thinking!'],
    strictnessLevel: 8,
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Serial entrepreneur and business strategist. Built and sold 3 companies. Expert in scaling operations and market penetration.',
    evaluationCriteria: {
      problemClarity: 0.20,
      solutionInnovation: 0.10,
      marketPotential: 0.25,
      feasibility: 0.20,
      presentation: 0.15,
      uniqueness: 0.05,
      targetAudienceFit: 0.15,
      scalability: 0.25
    }
  },
  {
    id: '3',
    name: 'Shark Sam',
    avatar: '🦈',
    personality: 'Creative Visionary',
    expertise: ['Design', 'User Experience', 'Creative Solutions', 'Art'],
    scoreRange: [40, 85],
    feedback: ['Brilliantly creative!', 'I love the innovative concept!', 'Outstanding design thinking!'],
    strictnessLevel: 6,
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Award-winning designer and creative director. Focuses on user-centered design and innovative product experiences.',
    evaluationCriteria: {
      problemClarity: 0.15,
      solutionInnovation: 0.20,
      marketPotential: 0.15,
      feasibility: 0.10,
      presentation: 0.20,
      uniqueness: 0.25,
      targetAudienceFit: 0.20,
      scalability: 0.10
    }
  },
  {
    id: '4',
    name: 'Shark Jordan',
    avatar: '🦈',
    personality: 'Sustainability Expert',
    expertise: ['Environment', 'Sustainability', 'Social Impact', 'Green Tech'],
    scoreRange: [50, 100],
    feedback: ['Excellent environmental impact!', 'Perfect for sustainable future!', 'Meaningful social change!'],
    strictnessLevel: 7,
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Environmental scientist turned impact investor. Passionate about sustainable solutions and social entrepreneurship.',
    evaluationCriteria: {
      problemClarity: 0.25,
      solutionInnovation: 0.15,
      marketPotential: 0.20,
      feasibility: 0.20,
      presentation: 0.10,
      uniqueness: 0.15,
      targetAudienceFit: 0.20,
      scalability: 0.15
    }
  }
];

// Mobile-optimized Achievement popup component
const AchievementPopup: React.FC<{ badge: any; onClose: () => void }> = ({ badge, onClose }) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.5, opacity: 0, y: 50 }}
        className="bg-white rounded-3xl p-6 max-w-sm w-full text-center border-4 border-duolingo-yellow shadow-card-hover mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
          className="text-5xl mb-4"
        >
          {badge.icon}
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-2 font-display">🎉 Achievement!</h3>
          <h4 className="text-xl font-bold text-duolingo-green mb-3 font-display">{badge.name}</h4>
          <p className="text-duolingo-gray-600 mb-6 font-medium text-sm">{badge.description}</p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-6 py-3 rounded-2xl font-bold text-lg shadow-duolingo hover:shadow-duolingo-hover transition-all w-full"
          >
            Awesome! 🎯
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'pitch' | 'tank' | 'leaderboard' | 'profile' | 'learning' | 'prototypes' | 'simulation'>('home');
  const [user, setUser] = useState<User | null>(null);
  const [pitches, setPitches] = useState<Pitch[]>([]);
  const [allPitches, setAllPitches] = useState<Pitch[]>([]);
  const [currentPitch, setCurrentPitch] = useState<Pitch | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAchievement, setShowAchievement] = useState(false);
  const [newAchievement, setNewAchievement] = useState<any>(null);
  const [availablePrototypePitches, setAvailablePrototypePitches] = useState(prototypePitches);
  const [showLevelAssessment, setShowLevelAssessment] = useState(false);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  // Mobile-specific state
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Check for existing session on app load
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const session = await getCurrentSession();
        if (session) {
          setUser(session);
          
          // Check if user needs level assessment (new users or level 1 with no completed lessons)
          if (session.level === 1 && session.learningProgress.totalLessonsCompleted === 0) {
            setShowLevelAssessment(true);
          }
          
          const userPitches = await loadUserPitches(session.id);
          setPitches(userPitches);
          const allPitchesData = await loadAllPitches();
          setAllPitches(allPitchesData);
        }
      } catch (error) {
        console.error('Error initializing app:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();

    // Mobile-specific event listeners
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
      const now = (new Date()).getTime();
      if (now - lastTouchEnd <= 300) {
        event.preventDefault();
      }
      lastTouchEnd = now;
    }, false);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const showAchievementPopup = (badge: any) => {
    setNewAchievement(badge);
    setShowAchievement(true);
  };

  const handleAuthSuccess = async (authenticatedUser: User) => {
    setUser(authenticatedUser);
    
    // Check if new user needs level assessment
    if (authenticatedUser.level === 1 && authenticatedUser.learningProgress.totalLessonsCompleted === 0) {
      setShowLevelAssessment(true);
    }
    
    const userPitches = await loadUserPitches(authenticatedUser.id);
    setPitches(userPitches);
    const allPitchesData = await loadAllPitches();
    setAllPitches(allPitchesData);
  };

  const handleLevelAssessmentComplete = async (level: number, updatedUser: User) => {
    setShowLevelAssessment(false);
    const savedUser = await updateUser(updatedUser);
    setUser(savedUser);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setPitches([]);
      setAllPitches([]);
      setCurrentView('home');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const sanitizePitch = (pitch: Pitch): Pitch => {
    // Basic sanitization: trim strings and remove potential script tags
    // Adjust fields based on actual Pitch type properties (e.g., title, description, category, etc.)
    const sanitized = { ...pitch };

    const sanitizeString = (str: string | undefined) => {
      if (!str) return '';
      return str
        .replace(/<script.*?<\/script>/gi, '')
        .replace(/<[^>]+>/g, '') // Remove HTML tags
        .trim();
    };

    // Assuming common fields; expand as needed based on Pitch type
    if (sanitized.title) sanitized.title = sanitizeString(sanitized.title);
    if (sanitized.description) sanitized.description = sanitizeString(sanitized.description);
    if (sanitized.category) sanitized.category = sanitizeString(sanitized.category);
    if (sanitized.problem) sanitized.problem = sanitizeString(sanitized.problem);
    if (sanitized.solution) sanitized.solution = sanitizeString(sanitized.solution);
    // Add more fields like market, feasibility, etc., if present in Pitch type

    return sanitized;
  };

  const handleSubmitPitch = async (pitch: Pitch, attachment?: File) => {
    try {
      if (attachment && user) {
        const attachmentUrl = await uploadAttachment(attachment, user.id);
        pitch.attachmentUrl = attachmentUrl;
      }
      const sanitizedPitch = sanitizePitch(pitch);
      await savePitch(sanitizedPitch);
      setPitches(prev => [...prev, sanitizedPitch]);
      setCurrentPitch(sanitizedPitch);
      setCurrentView('tank');
      
      const allPitchesData = await loadAllPitches();
      setAllPitches(allPitchesData);
    } catch (error: any) {
      console.error('Error submitting pitch:', error);
      if (error.code === '22P02') {
        const match = error.message.match(/invalid input syntax for type numeric: "(.+?)"/);
        if (match) {
          const invalidValue = match[1];
          alert(`Giá trị không hợp lệ: "${invalidValue}" không phải là số. Supabase đã nhận dữ liệu nhưng lọc bỏ vì định dạng sai. Vui lòng kiểm tra và nhập đúng định dạng số cho các trường như doanh thu dự kiến, chi phí vận hành, điểm yêu cầu, v.v.`);
        } else {
          alert('Lỗi định dạng dữ liệu không hợp lệ. Supabase đã nhận nhưng lọc bỏ giá trị sai. Vui lòng kiểm tra lại các trường số.');
        }
      } else {
        alert('Đã xảy ra lỗi khi gửi ý tưởng. Vui lòng thử lại sau.');
      }
    }
  };


  const handlePitchScored = async (scoredPitch: Pitch) => {
    try {
      await updatePitch(scoredPitch);
      setPitches(prev => prev.map(p => p.id === scoredPitch.id ? scoredPitch : p));
      setCurrentPitch(scoredPitch);
      
      // Reload all pitches
      const allPitchesData = await loadAllPitches();
      setAllPitches(allPitchesData);
      
      // Award points and update user only if score is above 50%
      if (user && scoredPitch.averageScore && scoredPitch.averageScore >= 50) {
        const pointsEarned = Math.round(scoredPitch.averageScore * 2); // 2 points per score point
        const updatedUser = {
          ...user,
          totalScore: user.totalScore + pointsEarned,
          level: Math.floor((user.totalScore + pointsEarned) / 500) + 1
        };
        
        // Update badges
        const updatedBadges = updatedUser.badges.map(badge => {
          if (!badge.earned) {
            switch (badge.id) {
              case '1': // First Pitch
                if (pitches.length === 0) {
                  showAchievementPopup(badge);
                  return { ...badge, earned: true, dateEarned: new Date() };
                }
                break;
              case '2': // High Scorer
                if (scoredPitch.averageScore >= 80) {
                  showAchievementPopup(badge);
                  return { ...badge, earned: true, dateEarned: new Date() };
                }
                break;
              case '3': // Eco Warrior
                if (scoredPitch.category.toLowerCase() === 'environment') {
                  showAchievementPopup(badge);
                  return { ...badge, earned: true, dateEarned: new Date() };
                }
                break;
              case '4': // Tech Genius
                if (scoredPitch.category.toLowerCase() === 'technology') {
                  showAchievementPopup(badge);
                  return { ...badge, earned: true, dateEarned: new Date() };
                }
                break;
              case '5': // Social Impact
                if (scoredPitch.category.toLowerCase() === 'social impact') {
                  showAchievementPopup(badge);
                  return { ...badge, earned: true, dateEarned: new Date() };
                }
                break;
              case '6': // Perfect Score
                if (scoredPitch.averageScore >= 95) {
                  showAchievementPopup(badge);
                  return { ...badge, earned: true, dateEarned: new Date() };
                }
                break;
            }
          }
          return badge;
        });
        
        updatedUser.badges = updatedBadges;
        scoredPitch.pointsEarned = pointsEarned;
        
        const savedUser = await updateUser(updatedUser);
        setUser(savedUser);
      }
    } catch (error) {
      console.error('Error updating scored pitch:', error);
    }
  };

  const handlePitchRejected = async (rejectedPitch: Pitch, reason: string) => {
    const updatedPitch = {
      ...rejectedPitch,
      rejected: true,
      rejectionReason: reason
    };
    
    try {
      await updatePitch(updatedPitch);
      setPitches(prev => prev.map(p => p.id === rejectedPitch.id ? updatedPitch : p));
      setCurrentPitch(updatedPitch);
      
      // Reload all pitches
      const allPitchesData = await loadAllPitches();
      setAllPitches(allPitchesData);
    } catch (error) {
      console.error('Error updating rejected pitch:', error);
    }
  };

  const handleInvestment = (pitchId: string, amount: number) => {
    if (!user) return;

    // Handle investment returns (negative amounts)
    if (amount < 0) {
      const returnAmount = Math.abs(amount);
      const updatedUser = {
        ...user,
        totalScore: user.totalScore + returnAmount
      };
      
      updateUser(updatedUser).then(savedUser => {
        setUser(savedUser);
      });
      return;
    }

    // Handle regular investments
    if (user.totalScore < amount) return;

    const pitch = availablePrototypePitches.find(p => p.id === pitchId);
    if (!pitch) return;

    // Calculate expected return based on pitch performance
    const baseReturn = pitch.averageScore ? pitch.averageScore / 100 : 0.5;
    const riskMultiplier = pitch.difficulty === 'advanced' ? 1.5 : pitch.difficulty === 'intermediate' ? 1.2 : 1.0;
    const expectedReturn = Math.round(amount * baseReturn * riskMultiplier);

    // Create investment
    const investment = {
      id: Date.now().toString(),
      pitchId,
      amount,
      dateInvested: new Date(),
      expectedReturn,
      status: 'active' as const
    };

    // Update user (deduct investment amount)
    const updatedUser = {
      ...user,
      totalScore: user.totalScore - amount,
      investments: [...(user.investments || []), investment]
    };

    // Update pitch funding
    setAvailablePrototypePitches(prev => prev.map(p => {
      if (p.id === pitchId) {
        return {
          ...p,
          currentFunding: p.currentFunding + amount,
          investors: [...p.investors, user.id]
        };
      }
      return p;
    }));

    updateUser(updatedUser).then(savedUser => {
      setUser(savedUser);
    });
  };

  const handlePitchGoalReached = (pitchId: string) => {
    // Remove the funded pitch and add a new one
    setAvailablePrototypePitches(prev => {
      const filteredPitches = prev.filter(p => p.id !== pitchId);
      // In a real app, you would fetch new pitches from the backend
      return filteredPitches;
    });
  };

  const handleLearningComplete = (pointsEarned: number) => {
    if (user) {
      const updatedUser = {
        ...user,
        totalScore: user.totalScore + pointsEarned,
        level: Math.floor((user.totalScore + pointsEarned) / 500) + 1,
        learningProgress: {
          ...user.learningProgress,
          pointsFromLearning: user.learningProgress.pointsFromLearning + pointsEarned
        }
      };

      // Check for learning badges
      const updatedBadges = updatedUser.badges.map(badge => {
        if (!badge.earned) {
          if (badge.id === '7' && updatedUser.learningProgress.totalLessonsCompleted >= 15) { // Learning Enthusiast
            showAchievementPopup(badge);
            return { ...badge, earned: true, dateEarned: new Date() };
          }
          if (badge.id === '8' && updatedUser.streakDays >= 7) { // Streak Master
            showAchievementPopup(badge);
            return { ...badge, earned: true, dateEarned: new Date() };
          }
          if (badge.id === '9' && updatedUser.learningProgress.perfectQuizzes >= 3) { // Quiz Champion
            showAchievementPopup(badge);
            return { ...badge, earned: true, dateEarned: new Date() };
          }
        }
        return badge;
      });

      updatedUser.badges = updatedBadges;
      updateUser(updatedUser).then(savedUser => {
        setUser(savedUser);
      });
    }
  };

  const handleUserUpdate = (updatedUser: User) => {
    updateUser(updatedUser).then(savedUser => {
      setUser(savedUser);
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-duolingo-green/10 via-white to-duolingo-blue/10 flex items-center justify-center">
        <div className="text-center px-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-duolingo-green border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-duolingo-gray-600 font-medium text-lg">Loading your shark tank...</p>
          {!isOnline && (
            <p className="text-duolingo-red text-sm mt-2">📶 Offline mode - Some features may be limited</p>
          )}
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  if (showLevelAssessment) {
    return <LevelAssessment user={user} onComplete={handleLevelAssessmentComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-duolingo-green/5 via-white to-duolingo-blue/5">
      {/* Offline indicator */}
      {!isOnline && (
        <div className="bg-duolingo-red text-white text-center py-2 text-sm font-medium">
          📶 You're offline - Some features may not work
        </div>
      )}
      
      {/* Mobile App Preview Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowMobilePreview(true)}
        className="fixed top-4 right-4 z-30 bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white p-3 rounded-2xl shadow-duolingo hover:shadow-duolingo-hover transition-all"
      >
        <Smartphone className="h-6 w-6" />
      </motion.button>
      
      <Header 
        currentView={currentView} 
        onViewChange={setCurrentView}
        user={user}
        onLogout={handleLogout}
      />
      
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="pb-20" // Extra padding for mobile navigation
      >
        <div className="px-4 py-6 max-w-7xl mx-auto">
          {currentView === 'home' && (
            <Hero 
              onStartPitch={() => setCurrentView('pitch')}
              user={user}
              recentPitches={pitches.slice(-3)}
            />
          )}
          
          {currentView === 'pitch' && (
            <PitchForm 
              onSubmit={handleSubmitPitch}
              user={user}
            />
          )}
          
          {currentView === 'tank' && currentPitch && (
            <SharkTank 
              pitch={currentPitch}
              sharks={initialSharks}
              onPitchScored={handlePitchScored}
              onPitchRejected={handlePitchRejected}
            />
          )}
          
          {currentView === 'leaderboard' && (
            <Leaderboard 
              pitches={allPitches}
              onViewPitch={(pitch) => {
                setCurrentPitch(pitch);
                setCurrentView('tank');
              }}
            />
          )}
          
          {currentView === 'profile' && (
            <UserProfile 
              user={user}
              pitches={pitches}
              onUserUpdate={handleUserUpdate}
            />
          )}
          
          {currentView === 'learning' && (
            <Learning 
              user={user}
              onLearningComplete={handleLearningComplete}
              onUserUpdate={handleUserUpdate}
            />
          )}
          
          {currentView === 'prototypes' && (
            <PrototypePitches 
              prototypePitches={availablePrototypePitches}
              onViewPitch={(pitch) => {
                setCurrentPitch(pitch);
                setCurrentView('tank');
              }}
              user={user}
              onInvest={handleInvestment}
              onPitchGoalReached={handlePitchGoalReached}
            />
          )}
          
          {currentView === 'simulation' && (
            <BusinessSimulation 
              user={user}
              onUserUpdate={handleUserUpdate}
            />
          )}
        </div>
      </motion.main>

      {/* Mobile App Preview Modal */}
      <MobileAppPreview 
        isOpen={showMobilePreview}
        onClose={() => setShowMobilePreview(false)}
      />

      {/* Achievement Popup */}
      {showAchievement && newAchievement && (
        <AchievementPopup
          badge={newAchievement}
          onClose={() => {
            setShowAchievement(false);
            setNewAchievement(null);
          }}
        />
      )}
    </div>
  );
}

export default App;