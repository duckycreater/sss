/*
  # Create pitches table for Mini Shark Tank

  1. New Tables
    - `pitches`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to profiles)
      - `title` (text, not null)
      - `description` (text, not null)
      - `category` (text, not null)
      - `target_audience` (text, not null)
      - `problem_solved` (text, not null)
      - `solution` (text, not null)
      - `unique_feature` (text, not null)
      - `revenue_projection` (text, not null)
      - `operations_cost` (text, not null)
      - `benefits` (text, not null)
      - `points_requested` (integer, default 1000)
      - `scores` (jsonb, default empty array)
      - `total_score` (integer)
      - `average_score` (decimal)
      - `detailed_analysis` (jsonb)
      - `is_prototype` (boolean, default false)
      - `author_name` (text)
      - `points_earned` (integer)
      - `rejected` (boolean, default false)
      - `rejection_reason` (text)
      - `images` (jsonb, default empty array)
      - `video` (text)
      - `funding_goal` (integer)
      - `current_funding` (integer, default 0)
      - `investors` (jsonb, default empty array)
      - `created_at` (timestamptz, default now)
      - `updated_at` (timestamptz, default now)

  2. Security
    - Enable RLS on `pitches` table
    - Add policies for authenticated users to view all pitches
    - Add policies for users to manage their own pitches

  3. Sample Data
    - Insert prototype pitches for demonstration
*/

-- Create pitches table
CREATE TABLE IF NOT EXISTS pitches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  target_audience text NOT NULL,
  problem_solved text NOT NULL,
  solution text NOT NULL,
  unique_feature text NOT NULL,
  revenue_projection text NOT NULL,
  operations_cost text NOT NULL,
  benefits text NOT NULL,
  points_requested integer NOT NULL DEFAULT 1000,
  scores jsonb DEFAULT '[]'::jsonb,
  total_score integer,
  average_score decimal,
  detailed_analysis jsonb,
  is_prototype boolean DEFAULT false,
  author_name text,
  points_earned integer,
  rejected boolean DEFAULT false,
  rejection_reason text,
  images jsonb DEFAULT '[]'::jsonb,
  video text,
  funding_goal integer,
  current_funding integer DEFAULT 0,
  investors jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE pitches ENABLE ROW LEVEL SECURITY;

-- Create policies for pitches table
CREATE POLICY "Users can view all pitches"
  ON pitches
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own pitches"
  ON pitches
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pitches"
  ON pitches
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own pitches"
  ON pitches
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create function to update updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create updated_at trigger for pitches
CREATE TRIGGER update_pitches_updated_at
  BEFORE UPDATE ON pitches
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert prototype pitches for demonstration
INSERT INTO pitches (
  id,
  user_id,
  title,
  description,
  category,
  target_audience,
  problem_solved,
  solution,
  unique_feature,
  revenue_projection,
  operations_cost,
  benefits,
  points_requested,
  is_prototype,
  author_name,
  images,
  funding_goal,
  current_funding,
  investors,
  scores,
  total_score,
  average_score
) VALUES 
(
  '550e8400-e29b-41d4-a716-446655440001'::uuid,
  NULL,
  'EcoBottle - Smart Water Bottle with Plant Growth Tracker',
  'A smart water bottle that tracks your hydration while growing a small plant in its base, promoting both personal health and environmental awareness.',
  'Environment',
  'Health-conscious teens and young adults',
  'Many people struggle to stay hydrated and feel disconnected from nature in urban environments. Traditional water bottles are wasteful and don''t provide motivation for consistent use.',
  'EcoBottle combines hydration tracking with plant care. The bottle has sensors that monitor water intake and a special compartment at the base where users can grow small plants. An app connects to show both hydration stats and plant growth progress.',
  'The bottle''s base doubles as a mini greenhouse with LED grow lights powered by kinetic energy from carrying the bottle. The more you move and drink, the better your plant grows.',
  'Projected revenue of $2M in year 1, $8M in year 2, and $20M in year 3. Revenue streams include bottle sales ($89 each), plant seed subscriptions ($9.99/month), and premium app features ($4.99/month). Target 50,000 units sold in year 1.',
  'Manufacturing costs: $35 per unit, app development: $200K, marketing: $500K annually, staff: $800K annually, operations: $300K annually. Total first-year costs estimated at $2.8M.',
  'Health benefits: Improved hydration habits, stress reduction through plant care. Environmental benefits: Reduced plastic waste, increased environmental awareness. Social benefits: Community challenges and shared plant growth experiences.',
  5000,
  true,
  'Alex Chen',
  '["https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
  10000,
  3500,
  '["user1", "user2", "user3"]'::jsonb,
  '[{"sharkId": "1", "score": 78, "feedback": "Innovative concept with strong environmental angle!"}]'::jsonb,
  78,
  78.0
),
(
  '550e8400-e29b-41d4-a716-446655440002'::uuid,
  NULL,
  'StudyBuddy AI - Personalized Learning Companion',
  'An AI-powered study companion that adapts to individual learning styles and creates personalized study plans, quizzes, and progress tracking.',
  'Education',
  'Students aged 13-25',
  'Students struggle with one-size-fits-all education approaches and lack personalized guidance for effective studying. Many feel overwhelmed by the amount of material and don''t know how to study efficiently.',
  'StudyBuddy AI analyzes how each student learns best through initial assessments and ongoing performance tracking. It creates customized study schedules, generates practice questions, and provides real-time feedback and encouragement.',
  'The AI learns from each study session, adapting not just to what you''re learning, but how you learn best - visual, auditory, kinesthetic, or reading-based. It also gamifies the experience with achievement badges and study streaks.',
  'Freemium model: Free basic features, $9.99/month premium, $49.99/year family plan. Projected 100K users year 1 (10% premium), 500K users year 2 (15% premium), 2M users year 3 (20% premium). Revenue: $1.2M, $9M, $48M respectively.',
  'AI development and maintenance: $2M annually, cloud infrastructure: $500K annually, content creation: $800K annually, marketing: $1.5M annually, team of 25: $3M annually. Total annual costs: $7.8M.',
  'Educational benefits: Improved learning outcomes, reduced study time, increased retention. Personal benefits: Reduced stress, increased confidence, better grades. Social benefits: Democratized access to personalized education.',
  8000,
  true,
  'Maya Patel',
  '["https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
  15000,
  8200,
  '["user4", "user5", "user6", "user7"]'::jsonb,
  '[{"sharkId": "1", "score": 85, "feedback": "Excellent use of AI technology!"}]'::jsonb,
  85,
  85.0
),
(
  '550e8400-e29b-41d4-a716-446655440003'::uuid,
  NULL,
  'FoodRescue - Community Food Waste Reduction App',
  'A mobile app connecting restaurants, grocery stores, and bakeries with local community members to rescue surplus food before it goes to waste.',
  'Social Impact',
  'Environmentally conscious consumers and local businesses',
  'Millions of tons of perfectly good food are wasted daily while many people struggle with food insecurity. Small businesses lose money on unsold inventory, and communities lack efficient systems to redistribute surplus food.',
  'FoodRescue creates a real-time marketplace where businesses can list surplus food at discounted prices. Users get notifications about available food nearby, can reserve items, and pick them up before closing time.',
  'The app uses predictive analytics to help businesses better forecast demand and reduce waste proactively. It also gamifies food rescue with community challenges and impact tracking.',
  'Commission-based model: 15% commission on food sales, $2.99/month premium subscriptions for priority access, $99/month business analytics dashboard. Projected revenue: $500K year 1, $2.5M year 2, $8M year 3.',
  'App development and maintenance: $400K annually, marketing and user acquisition: $800K annually, operations team: $600K annually, payment processing: 3% of revenue, insurance and legal: $200K annually.',
  'Environmental benefits: Reduced food waste and carbon footprint. Economic benefits: Savings for consumers, reduced losses for businesses. Social benefits: Increased food access for low-income communities.',
  3000,
  true,
  'Jordan Kim',
  '["https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
  6000,
  4800,
  '["user8", "user9", "user10"]'::jsonb,
  '[{"sharkId": "4", "score": 88, "feedback": "Outstanding social impact potential!"}]'::jsonb,
  88,
  88.0
),
(
  '550e8400-e29b-41d4-a716-446655440004'::uuid,
  NULL,
  'GameFit - Fitness Gaming Platform',
  'A VR fitness platform that turns workouts into epic gaming adventures, making exercise fun and addictive for teens and young adults.',
  'Health',
  'Gamers and fitness enthusiasts aged 16-30',
  'Traditional fitness is boring and hard to maintain. 67% of gym memberships go unused after 3 months. Young people spend hours gaming but struggle to find time for exercise.',
  'GameFit combines VR gaming with full-body workouts. Players fight dragons, climb mountains, and explore worlds while burning calories. AI tracks form and adjusts difficulty.',
  'Revolutionary haptic feedback suit that provides resistance training while you play. The harder you work out, the more powerful your character becomes in-game.',
  'Hardware sales: $299 VR headset, $199 haptic suit. Software: $19.99/month subscription. Projected 10K users year 1, 100K year 2, 500K year 3. Revenue: $8M, $60M, $240M respectively.',
  'Hardware manufacturing: $150 per unit, game development: $5M annually, cloud infrastructure: $2M annually, marketing: $10M annually, team of 50: $8M annually. Total costs: $25M annually.',
  'Health benefits: Increased fitness levels, weight loss, improved cardiovascular health. Mental benefits: Reduced stress, increased motivation, better mood.',
  12000,
  true,
  'Sam Rodriguez',
  '["https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
  20000,
  5600,
  '["user11", "user12"]'::jsonb,
  '[{"sharkId": "1", "score": 82, "feedback": "Cutting-edge technology with huge potential!"}]'::jsonb,
  82,
  82.0
),
(
  '550e8400-e29b-41d4-a716-446655440005'::uuid,
  NULL,
  'MindSpace - Mental Health Support Platform',
  'A comprehensive mental health platform that connects teens with peer support groups, professional counselors, and personalized wellness tools.',
  'Health',
  'Teenagers and young adults aged 13-25',
  'Teen mental health crisis is at an all-time high with 1 in 5 teens experiencing depression. Many lack access to affordable mental health resources and feel isolated in their struggles.',
  'MindSpace provides 24/7 access to peer support groups, licensed therapists via video chat, mood tracking tools, guided meditation, and crisis intervention resources.',
  'Anonymous peer support circles with AI moderation to ensure safety, plus integration with school counseling services and parent/guardian dashboards for appropriate oversight.',
  'Subscription model: $14.99/month individual, $39.99/month family plan, $199/year school licenses. Projected 50K users year 1, 200K year 2, 800K year 3. Revenue: $9M, $36M, $144M respectively.',
  'Licensed therapist network: $5M annually, platform development: $2M annually, AI moderation: $1M annually, marketing: $3M annually, compliance and legal: $1M annually. Total costs: $12M annually.',
  'Mental health benefits: Reduced anxiety and depression, improved coping skills. Social benefits: Reduced isolation, peer connection. Educational benefits: Better academic performance.',
  15000,
  true,
  'Riley Thompson',
  '["https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
  25000,
  12000,
  '["user13", "user14", "user15"]'::jsonb,
  '[{"sharkId": "4", "score": 92, "feedback": "Addresses critical social need with compassion!"}]'::jsonb,
  92,
  92.0
)
ON CONFLICT (id) DO NOTHING;