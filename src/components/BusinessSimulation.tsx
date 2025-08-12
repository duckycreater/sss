import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, TrendingUp, Users, Package, Megaphone, DollarSign, Target, Award, Settings, Play, Pause, RotateCcw, Calendar, BarChart3, Briefcase, Globe, Zap, AlertTriangle, CheckCircle, XCircle, Star, Crown, Lightbulb, Shield, Rocket, BarChart2 } from 'lucide-react';

interface User {
  id: string;
  name: string;
}

interface BusinessEvent {
  id: string;
  type: 'positive' | 'negative' | 'opportunity' | 'crisis';
  title: string;
  description: string;
  date: Date;
  resolved: boolean;
  impact?: {
    finances?: number;
    reputation?: number;
    marketShare?: number;
    employeeMorale?: number;
  };
  choices?: {
    id: string;
    text: string;
    consequences: {
      finances?: number;
      reputation?: number;
      marketShare?: number;
      employeeMorale?: number;
      ceoSkill?: keyof CeoSkills;
      skillBoost?: number;
    };
  }[];
}

interface Employee {
  id: string;
  name: string;
  position: string;
  department: 'operations' | 'marketing' | 'finance' | 'hr' | 'r&d';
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

interface Product {
  id: string;
  name: string;
  category: string;
  phase: 'idea' | 'development' | 'launch' | 'peak' | 'maturity' | 'decline';
  quality: number;
  price: number;
  monthlyRevenue: number;
  developmentCost: number;
  launchDate?: Date;
  innovationLevel: number;
}

interface MarketingCampaign {
  id: string;
  name: string;
  type: 'social' | 'tv' | 'online' | 'print' | 'influencer';
  budget: number;
  duration: number;
  isActive: boolean;
  effectiveness: number;
  startDate: Date;
  targetAudience: 'local' | 'national' | 'global';
}

interface Competitor {
  id: string;
  name: string;
  businessType: string;
  strategy: 'aggressive' | 'defensive' | 'innovative' | 'cost-leader' | 'niche';
  marketShare: number;
  strength: number;
  products: string[];
  recentActions: string[];
  aiIntelligence: number; // Higher means smarter decisions
}

interface CeoSkills {
  negotiation: number;
  crisisManagement: number;
  innovation: number;
  leadership: number;
  finance: number;
  marketing: number;
  operations: number;
  strategy: number;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockDate?: Date;
}

interface BusinessSimulation {
  id: string;
  userId: string;
  companyName: string;
  businessType: 'tech-startup' | 'manufacturing' | 'service' | 'import-export';
  industry: string;
  difficulty: 'easy' | 'medium' | 'hard';
  initialCapital: number;
  location: 'big-city' | 'small-city' | 'international';
  gameMode: 'campaign' | 'endless';
  currentPhase: 'startup' | 'growth' | 'mature' | 'enterprise' | 'global';
  daysPassed: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  finances: {
    cash: number;
    revenue: number;
    expenses: number;
    netProfit: number;
    debt: number;
    assets: number;
    marketValue: number;
    productSales: number;
    stockInvestments: number;
    franchising: number;
    partnerships: number;
    salaries: number;
    rent: number;
    marketing: number;
    research: number;
    maintenance: number;
    taxes: number;
    investments: number;
  };
  employees: Employee[];
  products: Product[];
  marketingCampaigns: MarketingCampaign[];
  competitors: Competitor[];
  events: BusinessEvent[];
  achievements: Achievement[];
  ceoLevel: number;
  ceoSkills: CeoSkills;
  marketShare: number;
  reputation: number;
  innovationScore: number;
  employeeMorale: number;
  customerSatisfaction: number;
}

interface BusinessSimulationProps {
  user: User;
  onUserUpdate: (user: User) => void;
}

const BusinessSimulation: React.FC<BusinessSimulationProps> = ({ user, onUserUpdate }) => {
  const [currentSimulation, setCurrentSimulation] = useState<BusinessSimulation | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameSpeed, setGameSpeed] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'finances' | 'employees' | 'products' | 'marketing' | 'events' | 'competitors' | 'achievements'>('overview');
  const [pendingEvents, setPendingEvents] = useState<BusinessEvent[]>([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<BusinessEvent | null>(null);
  const [showHireModal, setShowHireModal] = useState(false);
  const [candidatePool, setCandidatePool] = useState<Employee[]>([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', category: '', quality: 50, price: 1000000, developmentCost: 50000000, innovationLevel: 50 });
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [newCampaign, setNewCampaign] = useState({ name: '', type: 'social' as 'social' | 'tv' | 'online' | 'print' | 'influencer', budget: 100000000, duration: 30, effectiveness: 50, targetAudience: 'local' as 'local' | 'national' | 'global' });
  const [showInvestmentModal, setShowInvestmentModal] = useState(false);
  const [investmentAmount, setInvestmentAmount] = useState(0);
  const [showTrainEmployeeModal, setShowTrainEmployeeModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Game creation state
  const [newGame, setNewGame] = useState({
    companyName: '',
    businessType: 'tech-startup' as 'tech-startup' | 'manufacturing' | 'service' | 'import-export',
    industry: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    location: 'big-city' as 'big-city' | 'small-city' | 'international',
    gameMode: 'campaign' as 'campaign' | 'endless'
  });

  const businessTypes = [
    { id: 'tech-startup', name: 'Tech Startup', icon: '💻', description: 'High growth, innovation-driven, high risk' },
    { id: 'manufacturing', name: 'Manufacturing', icon: '🏭', description: 'Production-focused, supply chain management' },
    { id: 'service', name: 'Service Company', icon: '🤝', description: 'Customer-oriented, low capital start' },
    { id: 'import-export', name: 'Import/Export', icon: '🚢', description: 'Global trade, logistics and currency risks' }
  ];

  const difficulties = [
    { id: 'easy', name: 'Easy', capital: 10000000000, color: 'text-success-600', description: '10B VND - Forgiving mechanics' },
    { id: 'medium', name: 'Medium', capital: 2000000000, color: 'text-warning-600', description: '2B VND - Balanced challenge' },
    { id: 'hard', name: 'Hard', capital: 500000000, color: 'text-error-600', description: '500M VND - Ruthless competition' }
  ];

  const locations = [
    { id: 'big-city', name: 'Big City', icon: '🏙️', pros: ['Talent abundance', 'Large market'], cons: ['High costs', 'Fierce competition'] },
    { id: 'small-city', name: 'Small City', icon: '🏘️', pros: ['Low overhead', 'Loyal workforce'], cons: ['Limited growth', 'Talent scarcity'] },
    { id: 'international', name: 'International', icon: '🌍', pros: ['Global reach', 'Diverse markets'], cons: ['Complex regulations', 'Currency fluctuations'] }
  ];

  const industries = [
    'Technology', 'Healthcare', 'Education', 'Finance', 'Retail', 'Food & Beverage',
    'Entertainment', 'Real Estate', 'Transportation', 'Energy', 'Agriculture', 'Tourism'
  ];

  const achievementsList: Achievement[] = [
    { id: '1', name: 'First Hire', description: 'Hire your first employee', unlocked: false },
    { id: '2', name: 'Product Launch', description: 'Launch your first product', unlocked: false },
    { id: '3', name: 'Profitable Year', description: 'Achieve positive net profit for 365 days', unlocked: false },
    { id: '4', name: 'Market Leader', description: 'Reach 50% market share', unlocked: false },
    { id: '5', name: 'Innovation Master', description: 'Develop a product with 100 innovation level', unlocked: false },
    { id: '6', name: 'Global Empire', description: 'Expand to international location and reach enterprise phase', unlocked: false }
  ];

  // Breakthrough simulation logic with enhanced AI, emergent behaviors, and creative mechanics
  useEffect(() => {
    if (!isPlaying || !currentSimulation) return;
    const interval = setInterval(() => {
      simulateGameDay();
    }, 1000 / gameSpeed);
    return () => clearInterval(interval);
  }, [isPlaying, gameSpeed, currentSimulation]);

  const simulateGameDay = () => {
    if (!currentSimulation) return;

    // Calculate daily metrics
    const dailyRevenue = calculateDailyRevenue();
    const dailyExpenses = calculateDailyExpenses();
    const netDaily = dailyRevenue - dailyExpenses;

    // Employee dynamics: motivation, performance, possible turnover
    const updatedEmployees = currentSimulation.employees.map(emp => {
      const moraleImpact = currentSimulation.employeeMorale / 100;
      const motivationChange = (Math.random() * 10 - 5) + (emp.loyalty / 20) + (moraleImpact * 5);
      const newMotivation = Math.max(0, Math.min(100, emp.motivation + motivationChange));
      const newPerformance = Object.values(emp.skills).reduce((sum, s) => sum + s, 0) / 4 * (newMotivation / 100) * (emp.experience / 50);
      const turnoverRisk = (100 - newMotivation) / 100 * 0.05;
      if (Math.random() < turnoverRisk && emp.position !== 'Chief Executive Officer') {
        // Employee leaves
        return null;
      }
      return { ...emp, motivation: newMotivation, performance: Math.round(newPerformance), experience: emp.experience + 0.1 };
    }).filter(emp => emp !== null) as Employee[];

    // Product lifecycle with innovation decay
    const updatedProducts = currentSimulation.products.map(product => {
      let newPhase = product.phase;
      let newRevenue = product.monthlyRevenue;
      let newInnovation = product.innovationLevel;
      if (product.phase === 'idea' && Math.random() < 0.05 * (currentSimulation.ceoSkills.innovation / 100)) {
        newPhase = 'development';
      } else if (product.phase === 'development' && Math.random() < 0.1 * (updatedEmployees.filter(e => e.department === 'r&d').length / 10)) {
        newPhase = 'launch';
        product.launchDate = new Date();
        checkAchievement('2');
      } else if (product.phase === 'launch' && currentSimulation.daysPassed - (product.launchDate?.getDate() || 0) > 30) {
        newPhase = 'peak';
      } else if (product.phase === 'peak' && Math.random() < 0.01 - (product.innovationLevel / 10000)) {
        newPhase = 'maturity';
        newRevenue *= 0.85;
      } else if (product.phase === 'maturity' && Math.random() < 0.005) {
        newPhase = 'decline';
        newRevenue *= 0.6;
      }
      newInnovation = Math.max(0, newInnovation - 0.1); // Innovation decays over time
      return { ...product, phase: newPhase, monthlyRevenue: newRevenue, innovationLevel: newInnovation };
    });

    // Marketing campaigns with diminishing returns
    const updatedCampaigns = currentSimulation.marketingCampaigns.map(c => {
      if (c.isActive) {
        const daysRunning = currentSimulation.daysPassed - c.startDate.getDate();
        if (daysRunning >= c.duration) {
          return { ...c, isActive: false };
        }
        const effectivenessDecay = 1 - (daysRunning / c.duration) * 0.3;
        return { ...c, effectiveness: c.effectiveness * effectivenessDecay };
      }
      return c;
    });

    // Advanced AI Competitors with reactive strategies and emergent market dynamics
    let marketImpact = 0;
    const playerStrength = calculateCompanyStrength();
    const updatedCompetitors = currentSimulation.competitors.map(competitor => {
      const comp = { ...competitor };
      // AI decision making based on intelligence level
      const decisionThreshold = 0.2 + (comp.aiIntelligence / 100) * 0.3;
      if (Math.random() < decisionThreshold) {
        let action: string;
        if (comp.strategy === 'aggressive' && playerStrength > comp.strength) {
          action = 'price-war';
          marketImpact -= 3 + (comp.aiIntelligence / 50);
          comp.marketShare += 1;
        } else if (comp.strategy === 'innovative') {
          action = 'r&d-investment';
          comp.products.push(`Innovative Product ${comp.products.length + 1}`);
          comp.strength += 5;
          if (Math.random() < 0.4) {
            marketImpact -= 2; // Steal some innovation score
            setCurrentSimulation(prev => prev ? {...prev, innovationScore: prev.innovationScore - 2} : null);
          }
        } else if (comp.strategy === 'defensive' && currentSimulation.marketShare > comp.marketShare) {
          action = 'fortify-market';
          comp.strength += 3;
          marketImpact += 1; // Player gains less
        } else if (comp.strategy === 'cost-leader') {
          action = 'efficiency-drive';
          comp.marketShare += 0.5;
          if (currentSimulation.businessType === 'manufacturing') {
            marketImpact -= 1.5; // Harder for manufacturing players
          }
        } else {
          action = 'niche-expansion';
          comp.marketShare += 1;
          if (Math.random() < 0.2) {
            // Poach employee
            if (updatedEmployees.length > 1) {
              updatedEmployees.splice(Math.floor(Math.random() * updatedEmployees.length), 1);
              action += ' - talent poached';
            }
          }
        }
        comp.recentActions.push(action);
        if (comp.recentActions.length > 5) comp.recentActions.shift();
        // AI learns: increase intelligence if successful
        if (Math.random() < 0.1) comp.aiIntelligence = Math.min(100, comp.aiIntelligence + 1);
      }
      // Competitor growth
      comp.marketShare = Math.min(100, comp.marketShare + (comp.strength / 100) * 0.2);
      return comp;
    });

    // Market share calculation with emergent competition
    const totalMarketShare = updatedCompetitors.reduce((sum, c) => sum + c.marketShare, currentSimulation.marketShare);
    const normalizedMarketShare = (currentSimulation.marketShare / totalMarketShare) * 100 + marketImpact;
    const newMarketShare = Math.max(0, Math.min(100, normalizedMarketShare));

    if (newMarketShare >= 50) checkAchievement('4');

    // Random events with more variety and chaining possibilities
    if (Math.random() < 0.12) { // 12% chance for more dynamic play
      generateRandomEvent();
    }

    // Crisis management based on CEO skills
    if (Math.random() < 0.02 && currentSimulation.currentPhase !== 'startup') {
      generateCrisisEvent();
    }

    // Update company phase with breakthrough conditions
    let newPhase = currentSimulation.currentPhase;
    const phaseThresholds = {
      growth: { days: 180, profit: 500000000 },
      mature: { days: 365, profit: 2000000000 },
      enterprise: { days: 730, profit: 10000000000 },
      global: { days: 1095, profit: 50000000000 }
    };
    if (currentSimulation.daysPassed > phaseThresholds.global.days && currentSimulation.finances.netProfit > phaseThresholds.global.profit && currentSimulation.location === 'international') {
      newPhase = 'global';
      checkAchievement('6');
    } else if (currentSimulation.daysPassed > phaseThresholds.enterprise.days && currentSimulation.finances.netProfit > phaseThresholds.enterprise.profit) {
      newPhase = 'enterprise';
    } else if (currentSimulation.daysPassed > phaseThresholds.mature.days && currentSimulation.finances.netProfit > phaseThresholds.mature.profit) {
      newPhase = 'mature';
    } else if (currentSimulation.daysPassed > phaseThresholds.growth.days && currentSimulation.finances.netProfit > phaseThresholds.growth.profit) {
      newPhase = 'growth';
    }

    // Tax and investment returns
    const dailyTaxes = dailyRevenue * (0.05 + (currentSimulation.reputation / 1000)); // Taxes increase with reputation
    const investmentReturns = currentSimulation.finances.investments * 0.001 * (currentSimulation.ceoSkills.finance / 100);
    const netAfterTax = netDaily - dailyTaxes + investmentReturns;

    // Employee morale and customer satisfaction
    const newMorale = currentSimulation.employeeMorale + (netDaily > 0 ? 1 : -1) + (updatedEmployees.length > 10 ? 0.5 : -0.5);
    const newSatisfaction = currentSimulation.customerSatisfaction + (dailyRevenue > dailyExpenses ? 0.5 : -0.5) + (currentSimulation.innovationScore / 200);

    // Innovation score update
    const newInnovation = currentSimulation.innovationScore + (updatedProducts.reduce((sum, p) => sum + p.innovationLevel, 0) / 1000) - 0.05;

    // Check profitable year achievement
    if (currentSimulation.daysPassed % 365 === 0 && currentSimulation.finances.netProfit > 0) {
      checkAchievement('3');
    }

    // Update simulation
    const updatedSimulation: BusinessSimulation = {
      ...currentSimulation,
      daysPassed: currentSimulation.daysPassed + 1,
      finances: {
        ...currentSimulation.finances,
        cash: currentSimulation.finances.cash + netAfterTax,
        revenue: currentSimulation.finances.revenue + dailyRevenue,
        expenses: currentSimulation.finances.expenses + dailyExpenses,
        netProfit: currentSimulation.finances.netProfit + netAfterTax,
        taxes: currentSimulation.finances.taxes + dailyTaxes,
        assets: currentSimulation.finances.assets + investmentReturns,
        marketValue: currentSimulation.finances.marketValue + (netAfterTax * 0.1)
      },
      employees: updatedEmployees,
      products: updatedProducts,
      marketingCampaigns: updatedCampaigns,
      competitors: updatedCompetitors,
      marketShare: newMarketShare,
      currentPhase: newPhase,
      employeeMorale: Math.max(0, Math.min(100, newMorale)),
      customerSatisfaction: Math.max(0, Math.min(100, newSatisfaction)),
      innovationScore: Math.max(0, newInnovation)
    };

    setCurrentSimulation(updatedSimulation);

    // Game over conditions
    if (updatedSimulation.finances.cash < -100000000 || updatedSimulation.marketShare < 1) {
      setIsPlaying(false);
      alert('Game Over: Bankruptcy or market elimination!');
    } else if (updatedSimulation.gameMode === 'campaign' && updatedSimulation.currentPhase === 'global' && updatedSimulation.marketShare > 70) {
      setIsPlaying(false);
      alert('Victory! You\'ve built a global empire dominating the market!');
    }
  };

  const calculateDailyRevenue = (): number => {
    if (!currentSimulation) return 0;
    let total = currentSimulation.products.reduce((sum, product) => {
      let factor = 1;
      switch (product.phase) {
        case 'launch': factor = 0.7; break;
        case 'peak': factor = 1.5 + (product.innovationLevel / 100); break;
        case 'maturity': factor = 1.0; break;
        case 'decline': factor = 0.4; break;
        default: factor = 0;
      }
      return sum + (product.monthlyRevenue / 30) * factor * (currentSimulation.marketShare / 100) * (currentSimulation.customerSatisfaction / 100);
    }, 0);

    // Marketing boost with target audience multiplier
    const marketingBoost = currentSimulation.marketingCampaigns.reduce((sum, c) => {
      if (c.isActive) {
        let multiplier = 1;
        if (c.targetAudience === 'global' && currentSimulation.location === 'international') multiplier = 1.5;
        return sum + (c.effectiveness / 100) * multiplier;
      }
      return sum;
    }, 0);
    total *= (1 + marketingBoost);

    // Type-specific bonuses
    if (currentSimulation.businessType === 'import-export') total *= 1.1;

    return total;
  };

  const calculateDailyExpenses = (): number => {
    if (!currentSimulation) return 0;
    const salaries = currentSimulation.employees.reduce((total, emp) => total + (emp.salary / 30), 0);
    const rentFactor = currentSimulation.location === 'big-city' ? 1.5 : currentSimulation.location === 'small-city' ? 0.8 : 1.2;
    const rent = 50000000 * rentFactor / 30;
    const marketing = currentSimulation.marketingCampaigns
      .filter(c => c.isActive)
      .reduce((total, c) => total + (c.budget / c.duration), 0);
    const research = currentSimulation.products.filter(p => p.phase === 'development' || p.phase === 'idea').reduce((sum, p) => sum + (p.developmentCost / 365), 0);
    const maintenance = currentSimulation.assets * 0.001;
    const debtInterest = currentSimulation.finances.debt * 0.0005;
    return salaries + rent + marketing + research + maintenance + debtInterest;
  };

  const calculateCompanyStrength = (): number => {
    if (!currentSimulation) return 0;
    return (currentSimulation.employees.reduce((sum, e) => sum + e.performance, 0) / 10) +
           (currentSimulation.products.length * 20) +
           (currentSimulation.innovationScore) +
           (Object.values(currentSimulation.ceoSkills).reduce((sum, s) => sum + s, 0) / 8) +
           (currentSimulation.reputation);
  };

  const generateRandomEvent = () => {
    if (!currentSimulation) return;
    const eventTemplates = [
      { type: 'positive' as const, title: '🏆 Breakthrough Innovation', description: 'Your R&D team made a discovery!', impact: { finances: 200000000, innovationScore: 20, reputation: 15 } },
      { type: 'negative' as const, title: '📉 Market Downturn', description: 'Economic slump affects sales.', impact: { finances: -150000000, marketShare: -5 } },
      { type: 'opportunity' as const, title: '🤝 Merger Proposal', description: 'Acquire a competitor?', choices: [
        { id: 'accept', text: 'Accept Merger', consequences: { finances: -300000000, marketShare: 15, strength: 20 } },
        { id: 'decline', text: 'Decline', consequences: { reputation: 10 } }
      ] },
      { type: 'positive' as const, title: '🌟 Viral Product', description: 'One product goes viral!', impact: { finances: 500000000, marketShare: 10, customerSatisfaction: 20 } },
      { type: 'negative' as const, title: '🔒 Regulatory Fine', description: 'Compliance issue leads to fine.', impact: { finances: -250000000, reputation: -10 } },
      { type: 'opportunity' as const, title: '💡 Patent Opportunity', description: 'Patent a new technology?', choices: [
        { id: 'patent', text: 'File Patent', consequences: { finances: -100000000, innovationScore: 30, ceoSkill: 'innovation', skillBoost: 10 } },
        { id: 'skip', text: 'Open Source It', consequences: { reputation: 20, marketShare: 5 } }
      ] },
      { type: 'crisis' as const, title: '⚡ Supply Chain Disruption', description: 'Suppliers fail, production halts.', impact: { finances: -300000000, employeeMorale: -15 } }
    ];
    const randomTemplate = eventTemplates[Math.floor(Math.random() * eventTemplates.length)];
    const event: BusinessEvent = {
      id: Date.now().toString(),
      ...randomTemplate,
      date: new Date(),
      resolved: false
    };
    setPendingEvents(prev => [...prev, event]);
    if (event.choices) {
      setCurrentEvent(event);
      setShowEventModal(true);
    } else {
      applyEventImpact(event);
    }
  };

  const generateCrisisEvent = () => {
    const crisisTemplates = [
      { type: 'crisis' as const, title: '🛡️ PR Crisis', description: 'Negative publicity hits reputation.', impact: { reputation: -25, customerSatisfaction: -20 }, choices: [
        { id: 'respond', text: 'Crisis Response (uses CEO skill)', consequences: { finances: -50000000 } },
        { id: 'ignore', text: 'Ignore', consequences: { reputation: -10 } }
      ] }
    ];
    const event = { ...crisisTemplates[0], id: Date.now().toString(), date: new Date(), resolved: false };
    setPendingEvents(prev => [...prev, event]);
    setCurrentEvent(event);
    setShowEventModal(true);
  };

  const applyEventImpact = (event: BusinessEvent) => {
    if (!currentSimulation || !event.impact) return;
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        finances: {
          ...prev.finances,
          cash: prev.finances.cash + (event.impact.finances || 0)
        },
        reputation: prev.reputation + (event.impact.reputation || 0),
        marketShare: prev.marketShare + (event.impact.marketShare || 0),
        employeeMorale: prev.employeeMorale + (event.impact.employeeMorale || 0),
        innovationScore: prev.innovationScore + (event.impact.innovationScore || 0),
        customerSatisfaction: prev.customerSatisfaction + (event.impact.customerSatisfaction || 0)
      };
    });
    setPendingEvents(prev => prev.filter(e => e.id !== event.id));
  };

  const handleEventChoice = (event: BusinessEvent, choiceId: string) => {
    const choice = event.choices?.find(c => c.id === choiceId);
    if (!choice || !currentSimulation) return;
    let additionalImpact = {};
    if (choice.id === 'respond' && event.title === '🛡️ PR Crisis') {
      const mitigation = currentSimulation.ceoSkills.crisisManagement / 2;
      additionalImpact = { reputation: mitigation, customerSatisfaction: mitigation / 2 };
    }
    setCurrentSimulation(prev => {
      if (!prev) return null;
      let newSkills = { ...prev.ceoSkills };
      if (choice.consequences.ceoSkill) {
        newSkills[choice.consequences.ceoSkill] += choice.consequences.skillBoost || 0;
      }
      return {
        ...prev,
        finances: {
          ...prev.finances,
          cash: prev.finances.cash + (choice.consequences.finances || 0)
        },
        reputation: prev.reputation + (choice.consequences.reputation || 0) + (additionalImpact.reputation || 0),
        marketShare: prev.marketShare + (choice.consequences.marketShare || 0),
        employeeMorale: prev.employeeMorale + (choice.consequences.employeeMorale || 0),
        customerSatisfaction: prev.customerSatisfaction + (additionalImpact.customerSatisfaction || 0),
        ceoSkills: newSkills
      };
    });
    setShowEventModal(false);
    setCurrentEvent(null);
    setPendingEvents(prev => prev.filter(e => e.id !== event.id));
  };

  const createNewSimulation = () => {
    const difficulty = difficulties.find(d => d.id === newGame.difficulty)!;
    const competitorCount = newGame.difficulty === 'hard' ? 4 : newGame.difficulty === 'medium' ? 3 : 2;
    const competitors: Competitor[] = Array.from({ length: competitorCount }, (_, i) => ({
      id: `${i + 1}`,
      name: `Competitor ${i + 1}`,
      businessType: newGame.businessType,
      strategy: ['aggressive', 'defensive', 'innovative', 'cost-leader', 'niche'][Math.floor(Math.random() * 5)] as any,
      marketShare: 20 - (i * 2),
      strength: 50 + Math.random() * 30,
      products: [`Product A${i}`, `Product B${i}`],
      recentActions: [],
      aiIntelligence: 50 + (newGame.difficulty === 'hard' ? 30 : newGame.difficulty === 'medium' ? 15 : 0)
    }));
    const simulation: BusinessSimulation = {
      id: Date.now().toString(),
      userId: user.id,
      companyName: newGame.companyName,
      businessType: newGame.businessType,
      industry: newGame.industry,
      difficulty: newGame.difficulty,
      initialCapital: difficulty.capital,
      location: newGame.location,
      gameMode: newGame.gameMode,
      currentPhase: 'startup',
      daysPassed: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      finances: {
        cash: difficulty.capital,
        revenue: 0,
        expenses: 0,
        netProfit: 0,
        debt: 0,
        assets: difficulty.capital,
        marketValue: difficulty.capital,
        productSales: 0,
        stockInvestments: 0,
        franchising: 0,
        partnerships: 0,
        salaries: 0,
        rent: 0,
        marketing: 0,
        research: 0,
        maintenance: 0,
        taxes: 0,
        investments: 0
      },
      employees: [
        { id: '1', name: 'You (CEO)', position: 'Chief Executive Officer', department: 'operations', skills: { technical: 70, creativity: 80, leadership: 90, communication: 85 }, motivation: 100, loyalty: 100, salary: 0, experience: 50, cultureFit: 100, hiredDate: new Date(), performance: 85 }
      ],
      products: [],
      marketingCampaigns: [],
      competitors,
      events: [],
      achievements: achievementsList,
      ceoLevel: 1,
      ceoSkills: { negotiation: 50, crisisManagement: 40, innovation: 60, leadership: 70, finance: 55, marketing: 45, operations: 50, strategy: 65 },
      marketShare: 10,
      reputation: 50,
      innovationScore: 0,
      employeeMorale: 70,
      customerSatisfaction: 50
    };
    setCurrentSimulation(simulation);
    setShowCreateModal(false);
    setNewGame({ companyName: '', businessType: 'tech-startup', industry: '', difficulty: 'medium', location: 'big-city', gameMode: 'campaign' });
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000000) return `${(amount / 1000000000).toFixed(1)}B VND`;
    if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M VND`;
    if (amount >= 1000) return `${(amount / 1000).toFixed(1)}K VND`;
    return `${amount.toLocaleString()} VND`;
  };

  const checkAchievement = (id: string) => {
    setCurrentSimulation(prev => {
      if (!prev) return null;
      const updatedAchievements = prev.achievements.map(a => 
        a.id === id && !a.unlocked ? { ...a, unlocked: true, unlockDate: new Date() } : a
      );
      return { ...prev, achievements: updatedAchievements };
    });
  };

  // Hiring logic with talent pool based on location
  const generateCandidates = () => {
    if (!currentSimulation) return;
    const talentMultiplier = currentSimulation.location === 'big-city' ? 1.2 : currentSimulation.location === 'small-city' ? 0.8 : 1.0;
    const names = ['Alice Nguyen', 'Bob Tran', 'Charlie Le', 'Dana Pham', 'Evan Ho'];
    const positions = ['Software Engineer', 'Marketing Specialist', 'Financial Analyst', 'HR Manager', 'R&D Scientist'];
    const departments = ['operations', 'marketing', 'finance', 'hr', 'r&d'] as const;
    const candidates: Employee[] = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i + '',
      name: names[i % names.length],
      position: positions[i % positions.length],
      department: departments[i % departments.length],
      skills: {
        technical: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        creativity: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        leadership: Math.floor((Math.random() * 50 + 50) * talentMultiplier),
        communication: Math.floor((Math.random() * 50 + 50) * talentMultiplier)
      },
      motivation: 80,
      loyalty: 70,
      salary: Math.floor((Math.random() * 50000000 + 20000000) / talentMultiplier),
      experience: Math.floor(Math.random() * 10) + 1,
      cultureFit: Math.floor(Math.random() * 50) + 50,
      hiredDate: new Date(),
      performance: 70
    }));
    setCandidatePool(candidates);
    setShowHireModal(true);
  };

  const hireEmployee = (candidate: Employee) => {
    if (!currentSimulation || currentSimulation.finances.cash < candidate.salary) return;
    setCurrentSimulation(prev => {
      if (!prev) return null;
      const newEmployees = [...prev.employees, candidate];
      if (newEmployees.length === 2) checkAchievement('1'); // First hire
      return {
        ...prev,
        employees: newEmployees,
        finances: { ...prev.finances, cash: prev.finances.cash - (candidate.salary / 12) } // Bonus
      };
    });
    setShowHireModal(false);
  };

  // Product creation with idea phase
  const createProduct = () => {
    if (!currentSimulation || currentSimulation.finances.cash < newProduct.developmentCost / 10) return;
    const product: Product = {
      id: Date.now().toString(),
      ...newProduct,
      phase: 'idea',
      monthlyRevenue: newProduct.price * (newProduct.quality / 10) * (newProduct.innovationLevel / 50)
    };
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        products: [...prev.products, product],
        finances: { ...prev.finances, cash: prev.finances.cash - (newProduct.developmentCost / 10) }, // Initial investment
        innovationScore: prev.innovationScore + (newProduct.innovationLevel / 10)
      };
    });
    if (newProduct.innovationLevel === 100) checkAchievement('5');
    setShowProductModal(false);
    setNewProduct({ name: '', category: '', quality: 50, price: 1000000, developmentCost: 50000000, innovationLevel: 50 });
  };

  // Campaign creation with audience targeting
  const createCampaign = () => {
    if (!currentSimulation || currentSimulation.finances.cash < newCampaign.budget) return;
    const campaign: MarketingCampaign = {
      id: Date.now().toString(),
      ...newCampaign,
      isActive: true,
      startDate: new Date()
    };
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        marketingCampaigns: [...prev.marketingCampaigns, campaign],
        finances: { ...prev.finances, cash: prev.finances.cash - newCampaign.budget / 2 }
      };
    });
    setShowCampaignModal(false);
    setNewCampaign({ name: '', type: 'social', budget: 100000000, duration: 30, effectiveness: 50, targetAudience: 'local' });
  };

  // Investment mechanic
  const makeInvestment = () => {
    if (!currentSimulation || currentSimulation.finances.cash < investmentAmount) return;
    setCurrentSimulation(prev => {
      if (!prev) return null;
      return {
        ...prev,
        finances: {
          ...prev.finances,
          cash: prev.finances.cash - investmentAmount,
          investments: prev.finances.investments + investmentAmount
        }
      };
    });
    setShowInvestmentModal(false);
    setInvestmentAmount(0);
  };

  // Employee training
  const trainEmployee = (employee: Employee, skill: keyof Employee['skills']) => {
    if (!currentSimulation || currentSimulation.finances.cash < 10000000) return;
    setCurrentSimulation(prev => {
      if (!prev) return null;
      const updatedEmployees = prev.employees.map(e => {
        if (e.id === employee.id) {
          return { ...e, skills: { ...e.skills, [skill]: Math.min(100, e.skills[skill] + 10) } };
        }
        return e;
      });
      return {
        ...prev,
        employees: updatedEmployees,
        finances: { ...prev.finances, cash: prev.finances.cash - 10000000 }
      };
    });
    setShowTrainEmployeeModal(false);
    setSelectedEmployee(null);
  };

  if (!currentSimulation) {
    return (
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="text-6xl mb-4">🏢</div>
          <h1 className="text-4xl font-bold text-duolingo-gray-800 font-display">Business Simulation Pro</h1>
          <p className="text-duolingo-gray-600 text-lg">Forge your path from startup to global tycoon with advanced AI dynamics</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Rocket, title: 'Dynamic Empire Building', desc: 'Evolve with emergent markets and AI rivals', color: 'duolingo-blue' },
            { icon: Users, title: 'Advanced Team Management', desc: 'Train, motivate, and retain top talent', color: 'duolingo-green' },
            { icon: Zap, title: 'Strategic Finance & Innovation', desc: 'Invest, innovate, and conquer crises', color: 'duolingo-orange' },
            { icon: Shield, title: 'Breakthrough Competition', desc: 'Outsmart evolving AI competitors', color: 'duolingo-purple' }
          ].map((feature, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }} className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all">
              <div className={`bg-${feature.color}/10 p-3 rounded-xl mb-4 inline-block`}>
                <feature.icon className={`h-6 w-6 text-${feature.color}`} />
              </div>
              <h3 className="font-bold text-duolingo-gray-800 mb-2">{feature.title}</h3>
              <p className="text-duolingo-gray-600 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-center">
          <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} onClick={() => setShowCreateModal(true)} className="bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white px-8 py-4 rounded-2xl text-xl font-bold shadow-duolingo hover:shadow-duolingo-hover transition-all">
            <div className="flex items-center space-x-3">
              <Crown className="h-6 w-6" />
              <span>Embark on Your Tycoon Odyssey</span>
            </div>
          </motion.button>
        </motion.div>
        <AnimatePresence>
          {showCreateModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setShowCreateModal(false)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <h2 className="text-3xl font-bold text-duolingo-gray-800 mb-6 text-center">Forge Your Empire</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">Company Name *</label>
                    <input type="text" value={newGame.companyName} onChange={e => setNewGame({...newGame, companyName: e.target.value})} placeholder="Enter your company name" className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-3">Business Type *</label>
                    <div className="grid grid-cols-2 gap-3">
                      {businessTypes.map(type => (
                        <motion.button key={type.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setNewGame({...newGame, businessType: type.id as any})} className={`p-4 rounded-xl border-2 text-left transition-all ${newGame.businessType === type.id ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'}`}>
                          <div className="text-2xl mb-2">{type.icon}</div>
                          <h3 className="font-bold text-duolingo-gray-800 text-sm">{type.name}</h3>
                          <p className="text-xs text-duolingo-gray-600">{type.description}</p>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">Industry *</label>
                    <select value={newGame.industry} onChange={e => setNewGame({...newGame, industry: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green transition-all">
                      <option value="">Select an industry</option>
                      {industries.map(industry => <option key={industry} value={industry}>{industry}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-3">Difficulty Level *</label>
                    <div className="space-y-3">
                      {difficulties.map(diff => (
                        <motion.button key={diff.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => setNewGame({...newGame, difficulty: diff.id as any})} className={`w-full p-4 rounded-xl border-2 text-left transition-all ${newGame.difficulty === diff.id ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'}`}>
                          <div className="flex justify-between items-center">
                            <div>
                              <h3 className={`font-bold ${diff.color} text-lg`}>{diff.name}</h3>
                              <p className="text-duolingo-gray-600 text-sm">{diff.description}</p>
                            </div>
                            <div className="text-2xl">{diff.id === 'easy' ? '😊' : diff.id === 'medium' ? '😐' : '😰'}</div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-3">Headquarters Location *</label>
                    <div className="space-y-3">
                      {locations.map(location => (
                        <motion.button key={location.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => setNewGame({...newGame, location: location.id as any})} className={`w-full p-4 rounded-xl border-2 text-left transition-all ${newGame.location === location.id ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200 hover:border-duolingo-gray-300'}`}>
                          <div className="flex items-start space-x-3">
                            <div className="text-2xl">{location.icon}</div>
                            <div className="flex-1">
                              <h3 className="font-bold text-duolingo-gray-800">{location.name}</h3>
                              <div className="flex space-x-4 mt-2 text-xs">
                                <div><span className="text-success-600 font-medium">Pros: </span><span className="text-duolingo-gray-600">{location.pros.join(', ')}</span></div>
                                <div><span className="text-error-600 font-medium">Cons: </span><span className="text-duolingo-gray-600">{location.cons.join(', ')}</span></div>
                              </div>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-duolingo-gray-700 mb-2">Game Mode *</label>
                    <div className="grid grid-cols-2 gap-3">
                      <motion.button onClick={() => setNewGame({...newGame, gameMode: 'campaign'})} className={`p-4 rounded-xl border-2 ${newGame.gameMode === 'campaign' ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200'}`}>
                        <h3 className="font-bold">Campaign</h3>
                        <p className="text-xs">Achieve victory goals</p>
                      </motion.button>
                      <motion.button onClick={() => setNewGame({...newGame, gameMode: 'endless'})} className={`p-4 rounded-xl border-2 ${newGame.gameMode === 'endless' ? 'border-duolingo-green bg-duolingo-green/10' : 'border-duolingo-gray-200'}`}>
                        <h3 className="font-bold">Endless</h3>
                        <p className="text-xs">Build forever</p>
                      </motion.button>
                    </div>
                  </div>
                  <div className="flex space-x-4 pt-6">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowCreateModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold hover:bg-duolingo-gray-300 transition-colors">Cancel</motion.button>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={createNewSimulation} disabled={!newGame.companyName || !newGame.industry} className={`flex-1 py-3 rounded-xl font-bold transition-all ${newGame.companyName && newGame.industry ? 'bg-gradient-to-r from-duolingo-green to-duolingo-green-dark text-white shadow-duolingo hover:shadow-duolingo-hover' : 'bg-duolingo-gray-200 text-duolingo-gray-400 cursor-not-allowed'}`}>Launch Empire</motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-duolingo-gray-800 font-display">{currentSimulation.companyName}</h1>
            <div className="flex items-center space-x-4 text-sm text-duolingo-gray-600 mt-2">
              <span className="bg-duolingo-blue/10 text-duolingo-blue px-2 py-1 rounded-full">{currentSimulation.industry}</span>
              <span>Day {currentSimulation.daysPassed}</span>
              <span className="capitalize">{currentSimulation.currentPhase}</span>
              <span>Mode: {currentSimulation.gameMode}</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setIsPlaying(!isPlaying)} className={`p-3 rounded-xl font-bold transition-all ${isPlaying ? 'bg-duolingo-red text-white' : 'bg-duolingo-green text-white'}`}>
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </motion.button>
            <select value={gameSpeed} onChange={e => setGameSpeed(Number(e.target.value))} className="px-3 py-2 rounded-xl border-2 border-duolingo-gray-200 focus:ring-2 focus:ring-duolingo-green focus:border-duolingo-green">
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={2}>2x</option>
              <option value={5}>5x</option>
              <option value={10}>10x</option>
            </select>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Cash', value: formatCurrency(currentSimulation.finances.cash), icon: DollarSign, color: 'duolingo-green' },
          { label: 'Revenue', value: formatCurrency(currentSimulation.finances.revenue), icon: TrendingUp, color: 'duolingo-blue' },
          { label: 'Market Share', value: `${currentSimulation.marketShare.toFixed(1)}%`, icon: Target, color: 'duolingo-purple' },
          { label: 'Reputation', value: `${currentSimulation.reputation}/100`, icon: Star, color: 'duolingo-yellow' },
          { label: 'Innovation', value: currentSimulation.innovationScore.toFixed(1), icon: Lightbulb, color: 'duolingo-orange' }
        ].map((metric, index) => (
          <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }} className="bg-white rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-duolingo-gray-600 text-sm">{metric.label}</p>
                <p className="text-xl font-bold text-duolingo-gray-800">{metric.value}</p>
              </div>
              <div className={`bg-${metric.color}/10 p-2 rounded-lg`}>
                <metric.icon className={`h-5 w-5 text-${metric.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-2 shadow-card">
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'finances', label: 'Finances', icon: DollarSign },
            { id: 'employees', label: 'Employees', icon: Users },
            { id: 'products', label: 'Products', icon: Package },
            { id: 'marketing', label: 'Marketing', icon: Megaphone },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'competitors', label: 'Competitors', icon: Briefcase },
            { id: 'achievements', label: 'Achievements', icon: Award }
          ].map(tab => (
            <motion.button key={tab.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setActiveTab(tab.id as any)} className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-duolingo-green text-white shadow-duolingo' : 'text-duolingo-gray-600 hover:bg-duolingo-gray-100'}`}>
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>
      <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-card min-h-[400px]">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Strategic Overview</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-duolingo-green/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-green mb-2">Revenue Stream</h3>
                <p className="text-2xl font-bold text-duolingo-gray-800">{formatCurrency(currentSimulation.finances.revenue)}</p>
              </div>
              <div className="bg-duolingo-red/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-red mb-2">Operational Expenses</h3>
                <p className="text-2xl font-bold text-duolingo-gray-800">{formatCurrency(currentSimulation.finances.expenses)}</p>
              </div>
              <div className="bg-duolingo-blue/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-blue mb-2">Net Profit Margin</h3>
                <p className="text-2xl font-bold text-duolingo-gray-800">{formatCurrency(currentSimulation.finances.netProfit)}</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-duolingo-gray-800 mb-4">Core Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Business Model:</span><span className="font-medium capitalize">{currentSimulation.businessType.replace('-', ' ')}</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">HQ Location:</span><span className="font-medium capitalize">{currentSimulation.location.replace('-', ' ')}</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Enterprise Value:</span><span className="font-medium">{formatCurrency(currentSimulation.finances.marketValue)}</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Employee Morale:</span><span className="font-medium">{currentSimulation.employeeMorale.toFixed(1)}%</span></div>
                  <div className="flex justify-between"><span className="text-duolingo-gray-600">Customer Satisfaction:</span><span className="font-medium">{currentSimulation.customerSatisfaction.toFixed(1)}%</span></div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-duolingo-gray-800 mb-4">CEO Mastery</h3>
                <div className="space-y-2">
                  {Object.entries(currentSimulation.ceoSkills).map(([skill, level]) => (
                    <div key={skill} className="flex items-center justify-between">
                      <span className="text-duolingo-gray-600 capitalize text-sm">{skill}:</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-duolingo-gray-200 rounded-full h-2">
                          <div className="bg-duolingo-green h-2 rounded-full transition-all" style={{ width: `${level}%` }} />
                        </div>
                        <span className="text-sm font-medium w-8">{level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'finances' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Financial Command Center</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowInvestmentModal(true)} className="bg-duolingo-orange text-white px-4 py-2 rounded-xl font-medium">Make Investment</motion.button>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-duolingo-blue/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-blue mb-2">Liquid Assets</h3>
                <p className="text-2xl font-bold">{formatCurrency(currentSimulation.finances.cash)}</p>
              </div>
              <div className="bg-duolingo-green/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-green mb-2">Investment Portfolio</h3>
                <p className="text-2xl font-bold">{formatCurrency(currentSimulation.finances.investments)}</p>
              </div>
              <div className="bg-duolingo-red/10 rounded-xl p-4">
                <h3 className="font-bold text-duolingo-red mb-2">Outstanding Debt</h3>
                <p className="text-2xl font-bold">{formatCurrency(currentSimulation.finances.debt)}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between"><span>Product Sales:</span><span>{formatCurrency(currentSimulation.finances.productSales)}</span></div>
              <div className="flex justify-between"><span>Tax Liabilities:</span><span>{formatCurrency(currentSimulation.finances.taxes)}</span></div>
              <div className="flex justify-between"><span>Asset Base:</span><span>{formatCurrency(currentSimulation.finances.assets)}</span></div>
              <div className="flex justify-between"><span>Market Capitalization:</span><span>{formatCurrency(currentSimulation.finances.marketValue)}</span></div>
            </div>
          </div>
        )}
        {activeTab === 'employees' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Talent Forge</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={generateCandidates} className="bg-duolingo-green text-white px-4 py-2 rounded-xl font-medium">Recruit Talent</motion.button>
            </div>
            <div className="grid gap-4">
              {currentSimulation.employees.map(employee => (
                <div key={employee.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-duolingo-gray-800">{employee.name}</h3>
                      <p className="text-duolingo-gray-600 text-sm">{employee.position}</p>
                      <p className="text-duolingo-gray-500 text-xs capitalize">{employee.department}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-duolingo-green">{formatCurrency(employee.salary)}/mo</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <Star className="h-3 w-3 text-duolingo-yellow fill-current" />
                        <span className="text-xs">{employee.performance}/100</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mt-4">
                    {Object.entries(employee.skills).map(([skill, level]) => (
                      <div key={skill} className="text-center">
                        <p className="text-xs text-duolingo-gray-600 capitalize">{skill}</p>
                        <div className="w-full bg-duolingo-gray-200 rounded-full h-1 mt-1">
                          <div className="bg-duolingo-blue h-1 rounded-full" style={{ width: `${level}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex space-x-4 text-sm">
                    <span>Motivation: {employee.motivation}%</span>
                    <span>Loyalty: {employee.loyalty}%</span>
                    <span>Exp: {employee.experience.toFixed(1)}</span>
                  </div>
                  <motion.button whileHover={{ scale: 1.05 }} onClick={() => {setSelectedEmployee(employee); setShowTrainEmployeeModal(true);}} className="mt-2 bg-duolingo-purple text-white px-3 py-1 rounded-lg text-sm">Train</motion.button>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Innovation Lab</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowProductModal(true)} className="bg-duolingo-blue text-white px-4 py-2 rounded-xl font-medium">Ideate Product</motion.button>
            </div>
            {currentSimulation.products.length === 0 ? (
              <div className="text-center py-12">
                <Lightbulb className="h-16 w-16 text-duolingo-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-duolingo-gray-600 mb-2">No Innovations Yet</h3>
                <p className="text-duolingo-gray-500">Spark your first idea to revolutionize the market!</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {currentSimulation.products.map(product => (
                  <div key={product.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-duolingo-gray-800">{product.name}</h3>
                        <p className="text-duolingo-gray-600 text-sm">{product.category}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${product.phase === 'peak' ? 'bg-success-100 text-success-700' : product.phase === 'launch' ? 'bg-primary-100 text-primary-700' : product.phase === 'development' ? 'bg-warning-100 text-warning-700' : 'bg-gray-100 text-gray-700'}`}>{product.phase}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-duolingo-green">{formatCurrency(product.price)}</p>
                        <p className="text-duolingo-gray-600 text-sm">Quality: {product.quality}/100</p>
                        <p className="text-duolingo-gray-600 text-sm">Innovation: {product.innovationLevel.toFixed(1)}</p>
                        <p className="text-duolingo-gray-600 text-sm">Rev/mo: {formatCurrency(product.monthlyRevenue)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'marketing' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-duolingo-gray-800">Marketing Arsenal</h2>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowCampaignModal(true)} className="bg-duolingo-purple text-white px-4 py-2 rounded-xl font-medium">Deploy Campaign</motion.button>
            </div>
            {currentSimulation.marketingCampaigns.length === 0 ? (
              <div className="text-center py-12">
                <Megaphone className="h-16 w-16 text-duolingo-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-duolingo-gray-600 mb-2">No Campaigns Active</h3>
                <p className="text-duolingo-gray-500">Launch a targeted assault on the market!</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {currentSimulation.marketingCampaigns.map(campaign => (
                  <div key={campaign.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-duolingo-gray-800">{campaign.name}</h3>
                        <p className="text-duolingo-gray-600 text-sm capitalize">{campaign.type} - {campaign.targetAudience}</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${campaign.isActive ? 'bg-success-100 text-success-700' : 'bg-gray-100 text-gray-700'}`}>{campaign.isActive ? 'Deployed' : 'Concluded'}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-duolingo-green">{formatCurrency(campaign.budget)}</p>
                        <p className="text-duolingo-gray-600 text-sm">Duration: {campaign.duration} days</p>
                        <p className="text-duolingo-gray-600 text-sm">Impact: {campaign.effectiveness.toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'events' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Event Horizon</h2>
            {pendingEvents.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-16 w-16 text-duolingo-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-duolingo-gray-600 mb-2">Calm Waters</h3>
                <p className="text-duolingo-gray-500">No immediate disruptions - but stay vigilant</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingEvents.map(event => (
                  <div key={event.id} className={`border-2 rounded-xl p-4 ${event.type === 'positive' ? 'border-success-200 bg-success-50' : event.type === 'negative' ? 'border-error-200 bg-error-50' : event.type === 'opportunity' ? 'border-warning-200 bg-warning-50' : 'border-primary-200 bg-primary-50'}`}>
                    <h3 className="font-bold text-duolingo-gray-800 mb-2">{event.title}</h3>
                    <p className="text-duolingo-gray-600 mb-3">{event.description}</p>
                    <p className="text-xs text-duolingo-gray-500">{event.date.toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === 'competitors' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Rival Analysis</h2>
            <div className="grid gap-4">
              {currentSimulation.competitors.map(comp => (
                <div key={comp.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4">
                  <h3 className="font-bold text-duolingo-gray-800">{comp.name}</h3>
                  <p className="text-duolingo-gray-600 text-sm">Strategy: {comp.strategy}</p>
                  <div className="mt-2 space-y-1">
                    <div className="flex justify-between"><span>Market Share:</span><span>{comp.marketShare.toFixed(1)}%</span></div>
                    <div className="flex justify-between"><span>Strength:</span><span>{comp.strength.toFixed(0)}</span></div>
                    <div className="flex justify-between"><span>AI IQ:</span><span>{comp.aiIntelligence}</span></div>
                    <div><span>Products:</span> {comp.products.join(', ')}</div>
                    <div><span>Recent Moves:</span> {comp.recentActions.join(', ')}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-duolingo-gray-800">Hall of Triumphs</h2>
            <div className="grid gap-4">
              {currentSimulation.achievements.map(ach => (
                <div key={ach.id} className={`border-2 rounded-xl p-4 ${ach.unlocked ? 'border-success-200 bg-success-50' : 'border-gray-200 bg-gray-50'}`}>
                  <div className="flex items-center space-x-3">
                    <Award className={`h-6 w-6 ${ach.unlocked ? 'text-success-600' : 'text-gray-400'}`} />
                    <div>
                      <h3 className="font-bold text-duolingo-gray-800">{ach.name}</h3>
                      <p className="text-duolingo-gray-600 text-sm">{ach.description}</p>
                      {ach.unlocked && <p className="text-xs text-success-600">Unlocked: {ach.unlockDate?.toLocaleDateString()}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
      <AnimatePresence>
        {showEventModal && currentEvent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">{currentEvent.title}</h3>
              <p className="text-duolingo-gray-600 mb-6">{currentEvent.description}</p>
              {currentEvent.choices && (
                <div className="space-y-3">
                  {currentEvent.choices.map(choice => (
                    <motion.button key={choice.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleEventChoice(currentEvent, choice.id)} className="w-full p-4 text-left rounded-xl border-2 border-duolingo-gray-200 hover:border-duolingo-green hover:bg-duolingo-green/5 transition-all">
                      <p className="font-medium text-duolingo-gray-800">{choice.text}</p>
                      {choice.consequences.finances && <p className={`text-sm mt-1 ${choice.consequences.finances > 0 ? 'text-success-600' : 'text-error-600'}`}>{choice.consequences.finances > 0 ? '+' : ''}{formatCurrency(choice.consequences.finances)}</p>}
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showHireModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-2xl w-full overflow-y-auto">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Talent Acquisition</h3>
              <div className="grid gap-4">
                {candidatePool.map(candidate => (
                  <div key={candidate.id} className="border-2 border-duolingo-gray-200 rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold">{candidate.name} - {candidate.position}</h4>
                      <p className="text-sm">Salary: {formatCurrency(candidate.salary)}/mo</p>
                      <p className="text-sm">Experience: {candidate.experience} yrs</p>
                      <p className="text-sm">Fit: {candidate.cultureFit}%</p>
                    </div>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => hireEmployee(candidate)} className="bg-duolingo-green text-white px-4 py-2 rounded-xl">Acquire</motion.button>
                  </div>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowHireModal(false)} className="w-full mt-4 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Dismiss</motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showProductModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Conceive Innovation</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <input type="text" placeholder="Category" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <div>
                  <label>Quality (1-100)</label>
                  <input type="number" min={1} max={100} value={newProduct.quality} onChange={e => setNewProduct({...newProduct, quality: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Innovation (1-100)</label>
                  <input type="number" min={1} max={100} value={newProduct.innovationLevel} onChange={e => setNewProduct({...newProduct, innovationLevel: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Price (VND)</label>
                  <input type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Dev Cost (VND)</label>
                  <input type="number" value={newProduct.developmentCost} onChange={e => setNewProduct({...newProduct, developmentCost: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div className="flex space-x-4">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowProductModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Abort</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={createProduct} className="flex-1 bg-duolingo-green text-white py-3 rounded-xl font-bold">Initiate</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showCampaignModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Orchestrate Campaign</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Campaign Name" value={newCampaign.name} onChange={e => setNewCampaign({...newCampaign, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <select value={newCampaign.type} onChange={e => setNewCampaign({...newCampaign, type: e.target.value as any})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                  <option value="social">Social Media Blitz</option>
                  <option value="tv">TV Spectacle</option>
                  <option value="online">Digital Domination</option>
                  <option value="print">Print Legacy</option>
                  <option value="influencer">Influencer Alliance</option>
                </select>
                <select value={newCampaign.targetAudience} onChange={e => setNewCampaign({...newCampaign, targetAudience: e.target.value as any})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200">
                  <option value="local">Local Focus</option>
                  <option value="national">National Reach</option>
                  <option value="global">Global Conquest</option>
                </select>
                <div>
                  <label>Budget (VND)</label>
                  <input type="number" value={newCampaign.budget} onChange={e => setNewCampaign({...newCampaign, budget: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Duration (days)</label>
                  <input type="number" value={newCampaign.duration} onChange={e => setNewCampaign({...newCampaign, duration: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div>
                  <label>Projected Impact (1-100)</label>
                  <input type="number" min={1} max={100} value={newCampaign.effectiveness} onChange={e => setNewCampaign({...newCampaign, effectiveness: Number(e.target.value)})} className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                </div>
                <div className="flex space-x-4">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowCampaignModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Abort</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={createCampaign} className="flex-1 bg-duolingo-green text-white py-3 rounded-xl font-bold">Execute</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showInvestmentModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Strategic Investment</h3>
              <div className="space-y-4">
                <p>Available Cash: {formatCurrency(currentSimulation?.finances.cash || 0)}</p>
                <input type="number" value={investmentAmount} onChange={e => setInvestmentAmount(Number(e.target.value))} placeholder="Investment Amount" className="w-full px-4 py-3 rounded-xl border-2 border-duolingo-gray-200" />
                <p className="text-sm text-duolingo-gray-600">Expected ROI based on Finance skill: ~{(currentSimulation.ceoSkills.finance / 10).toFixed(1)}% annual</p>
                <div className="flex space-x-4">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowInvestmentModal(false)} className="flex-1 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Cancel</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={makeInvestment} disabled={investmentAmount <= 0 || investmentAmount > currentSimulation.finances.cash} className="flex-1 bg-duolingo-orange text-white py-3 rounded-xl font-bold">Invest</motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showTrainEmployeeModal && selectedEmployee && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-duolingo-gray-800 mb-4">Train {selectedEmployee.name}</h3>
              <p className="mb-4">Cost: 10M VND per skill boost</p>
              <div className="grid grid-cols-2 gap-4">
                {Object.keys(selectedEmployee.skills).map(skill => (
                  <motion.button key={skill} whileHover={{ scale: 1.02 }} onClick={() => trainEmployee(selectedEmployee, skill as keyof Employee['skills'])} className="p-4 rounded-xl bg-duolingo-purple/10 text-duolingo-purple font-medium capitalize">
                    Boost {skill}
                  </motion.button>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.02 }} onClick={() => setShowTrainEmployeeModal(false)} className="w-full mt-4 bg-duolingo-gray-200 text-duolingo-gray-700 py-3 rounded-xl font-bold">Close</motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BusinessSimulation;