export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  age: number;
  avatar: string;
  bio: string;
  level: number;
  totalScore: number;
  badges: Badge[];
  learningProgress: LearningProgress;
  streakDays: number;
  lastActiveDate?: Date;
  createdAt: Date;
  language: 'en' | 'zh' | 'vi';
  accountType: 'student' | 'teacher';
  investments: Investment[];
  subscriptionStatus?: 'free' | 'premium' | 'family';
  subscriptionExpiry?: Date;
}

export interface Investment {
  id: string;
  pitchId: string;
  amount: number;
  dateInvested: Date;
  expectedReturn: number;
  actualReturn?: number;
  status: 'active' | 'completed' | 'failed';
  returnDate?: Date;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}

export interface LearningProgress {
  completedLessons: string[];
  totalLessonsCompleted: number;
  currentModule: string;
  pointsFromLearning: number;
  quizScores: { [lessonId: string]: number };
  perfectQuizzes: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
  pointsRequired?: number;
  dateEarned?: Date;
  image?: string;
}

export interface Pitch {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  targetAudience: string;
  problemSolved: string;
  solution: string;
  uniqueFeature: string;
  revenueProjection: string;
  operationsCost: string;
  benefits: string;
  pointsRequested: number;
  createdAt: Date;
  scores?: SharkScore[];
  totalScore?: number;
  averageScore?: number;
  detailedAnalysis?: PitchAnalysis;
  isPrototype?: boolean;
  authorName?: string;
  pointsEarned?: number;
  rejected?: boolean;
  rejectionReason?: string;
  images?: string[];
  video?: string;
  fundingGoal?: number;
  currentFunding?: number;
  investors?: string[];
}

export interface PitchAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  marketPotential: number;
  innovationScore: number;
  feasibilityScore: number;
  presentationScore: number;
  overallRecommendation: string;
  businessViability: number;
  competitiveAdvantage: number;
  riskAssessment: string;
}

export interface SharkScore {
  sharkId: string;
  score: number;
  feedback: string;
  detailedFeedback: DetailedFeedback;
}

export interface DetailedFeedback {
  problemClarity: {
    score: number;
    comment: string;
  };
  solutionInnovation: {
    score: number;
    comment: string;
  };
  marketPotential: {
    score: number;
    comment: string;
  };
  feasibility: {
    score: number;
    comment: string;
  };
  presentation: {
    score: number;
    comment: string;
  };
  uniqueness: {
    score: number;
    comment: string;
  };
  targetAudienceFit: {
    score: number;
    comment: string;
  };
  scalability: {
    score: number;
    comment: string;
  };
  overallImpression: string;
  specificSuggestions: string[];
  questionsForPitcher: string[];
}

export interface Shark {
  id: string;
  name: string;
  avatar: string;
  personality: string;
  expertise: string[];
  scoreRange: [number, number];
  feedback: string[];
  evaluationCriteria: {
    problemClarity: number;
    solutionInnovation: number;
    marketPotential: number;
    feasibility: number;
    presentation: number;
    uniqueness: number;
    targetAudienceFit: number;
    scalability: number;
  };
  strictnessLevel: number;
  image: string;
  bio: string;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
  pointsReward: number;
  requiredLevel: number;
  image: string;
  video?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  prerequisites?: string[];
  authorId?: string;
  authorName?: string;
  isUserGenerated?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  type: 'reading' | 'video' | 'quiz' | 'interactive';
  pointsReward: number;
  quiz?: Quiz;
  duration: number;
  image?: string;
  video?: string;
  interactiveElements?: InteractiveElement[];
}

export interface InteractiveElement {
  id: string;
  type: 'drag-drop' | 'click-reveal' | 'slider' | 'matching' | 'dnd';
  title: string;
  description: string;
  data: any;
  correctAnswer: any;
  points: number;
  onComplete?: (isCorrect: boolean) => void;
}

export interface Quiz {
  questions: QuizQuestion[];
  passingScore: number;
  maxAttempts: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  image?: string;
  points: number;
}

export interface PrototypePitch extends Pitch {
  isPrototype: true;
  authorName: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  learningObjectives: string[];
  keyTakeaways: string[];
  images: string[];
  video: string;
  authorImage: string;
  fundingGoal: number;
  currentFunding: number;
  investors: string[];
  investmentReturns: {
    [userId: string]: {
      amount: number;
      returnRate: number;
      dateInvested: Date;
    };
  };
}

export interface AIAssistant {
  id: string;
  name: string;
  avatar: string;
  personality: string;
  expertise: string[];
  languages: ('en' | 'zh' | 'vi')[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  language: 'en' | 'zh' | 'vi';
  type: 'user' | 'assistant';
}

export interface TeacherSubmission {
  id: string;
  teacherId: string;
  teacherName: string;
  title: string;
  description: string;
  content: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  images: string[];
  video?: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: Date;
  reviewedAt?: Date;
  reviewNotes?: string;
}

// Business Simulation Types
export interface BusinessSimulation {
  id: string;
  userId: string;
  companyName: string;
  businessType: 'tech-startup' | 'manufacturing' | 'service' | 'import-export';
  industry: string;
  difficulty: 'easy' | 'medium' | 'hard';
  initialCapital: number;
  location: 'big-city' | 'small-city' | 'international';
  gameMode: 'sandbox' | 'campaign' | 'multiplayer';
  currentPhase: 'startup' | 'growth' | 'expansion' | 'corporation';
  daysPassed: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  
  // Game State
  finances: BusinessFinances;
  employees: Employee[];
  products: Product[];
  marketingCampaigns: MarketingCampaign[];
  competitors: AICompetitor[];
  events: BusinessEvent[];
  achievements: BusinessAchievement[];
  ceoLevel: number;
  ceoSkills: CEOSkills;
}

export interface BusinessFinances {
  cash: number;
  revenue: number;
  expenses: number;
  netProfit: number;
  debt: number;
  assets: number;
  marketValue: number;
  
  // Revenue streams
  productSales: number;
  stockInvestments: number;
  franchising: number;
  partnerships: number;
  
  // Operating costs
  salaries: number;
  rent: number;
  marketing: number;
  research: number;
  maintenance: number;
  taxes: number;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: 'engineering' | 'marketing' | 'sales' | 'hr' | 'finance' | 'operations';
  skills: {
    technical: number;
    creativity: number;
    leadership: number;
    communication: number;
  };
  motivation: number;
  loyalty: number;
  salary: number;
  experience: number;
  cultureFit: number;
  hiredDate: Date;
  performance: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  phase: 'idea' | 'research' | 'development' | 'production' | 'launch' | 'peak' | 'decline' | 'obsolete';
  quality: number;
  price: number;
  productionCost: number;
  marketShare: number;
  customerSatisfaction: number;
  developmentProgress: number;
  launchDate?: Date;
  totalSales: number;
  monthlyRevenue: number;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  type: 'social-media' | 'tv' | 'events' | 'influencer' | 'print' | 'radio';
  budget: number;
  duration: number;
  targetAudience: string;
  effectiveness: number;
  reach: number;
  conversions: number;
  isActive: boolean;
  startDate: Date;
  endDate: Date;
}

export interface AICompetitor {
  id: string;
  name: string;
  businessType: string;
  strategy: 'aggressive' | 'defensive' | 'innovative' | 'cost-leader';
  marketShare: number;
  strength: number;
  products: string[];
  recentActions: CompetitorAction[];
}

export interface CompetitorAction {
  type: 'price-war' | 'new-product' | 'marketing-blitz' | 'talent-poaching' | 'partnership';
  impact: number;
  description: string;
  date: Date;
}

export interface BusinessEvent {
  id: string;
  type: 'positive' | 'negative' | 'neutral' | 'crisis' | 'opportunity';
  title: string;
  description: string;
  impact: {
    finances?: number;
    reputation?: number;
    employees?: number;
    market?: number;
  };
  choices?: EventChoice[];
  date: Date;
  resolved: boolean;
}

export interface EventChoice {
  id: string;
  text: string;
  consequences: {
    finances?: number;
    reputation?: number;
    employees?: number;
    market?: number;
  };
  requirements?: {
    cash?: number;
    ceoLevel?: number;
    employees?: number;
  };
}

export interface BusinessAchievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'financial' | 'growth' | 'innovation' | 'leadership' | 'market' | 'special';
  earned: boolean;
  dateEarned?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface CEOSkills {
  negotiation: number;
  crisisManagement: number;
  innovation: number;
  leadership: number;
  finance: number;
  marketing: number;
  operations: number;
  strategy: number;
}

export interface MarketConditions {
  inflation: number;
  interestRate: number;
  consumerConfidence: number;
  economicGrowth: number;
  industryTrends: { [industry: string]: number };
  regulations: BusinessRegulation[];
}

export interface BusinessRegulation {
  id: string;
  name: string;
  description: string;
  impact: {
    costs?: number;
    restrictions?: string[];
    benefits?: string[];
  };
  effectiveDate: Date;
}