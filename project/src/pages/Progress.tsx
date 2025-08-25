import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import {
  Trophy,
  Target,
  Calendar,
  Clock,
  TrendingUp,
  Award,
  Star,
  CheckCircle,
  BookOpen,
  Brain
} from 'lucide-react';

const Progress: React.FC = () => {
  // Mock data for charts
  const weeklyProgress = [
    { day: 'Mon', lessons: 2, quizzes: 1, time: 45 },
    { day: 'Tue', lessons: 3, quizzes: 2, time: 60 },
    { day: 'Wed', lessons: 1, quizzes: 1, time: 30 },
    { day: 'Thu', lessons: 4, quizzes: 2, time: 80 },
    { day: 'Fri', lessons: 2, quizzes: 3, time: 55 },
    { day: 'Sat', lessons: 3, quizzes: 1, time: 70 },
    { day: 'Sun', lessons: 2, quizzes: 2, time: 50 }
  ];

  const skillDistribution = [
    { name: 'Alphabet', value: 95, color: '#3B82F6' },
    { name: 'Numbers', value: 88, color: '#8B5CF6' },
    { name: 'Greetings', value: 92, color: '#10B981' },
    { name: 'Family', value: 75, color: '#F59E0B' },
    { name: 'Colors', value: 68, color: '#EF4444' }
  ];

  const monthlyTrend = [
    { month: 'Jan', score: 65 },
    { month: 'Feb', score: 72 },
    { month: 'Mar', score: 78 },
    { month: 'Apr', score: 85 },
    { month: 'May', score: 88 },
    { month: 'Jun', score: 92 }
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Complete your first lesson',
      earned: true,
      date: '2024-01-15',
      icon: Star,
      color: 'text-yellow-500'
    },
    {
      id: 2,
      title: 'Alphabet Master',
      description: 'Master all 26 letters of ASL alphabet',
      earned: true,
      date: '2024-01-20',
      icon: BookOpen,
      color: 'text-blue-500'
    },
    {
      id: 3,
      title: 'Quiz Champion',
      description: 'Score 90% or higher on 5 quizzes',
      earned: true,
      date: '2024-02-01',
      icon: Brain,
      color: 'text-purple-500'
    },
    {
      id: 4,
      title: 'Consistent Learner',
      description: 'Practice 7 days in a row',
      earned: false,
      date: null,
      icon: Calendar,
      color: 'text-gray-400'
    },
    {
      id: 5,
      title: 'Speed Demon',
      description: 'Complete 10 lessons in one day',
      earned: false,
      date: null,
      icon: TrendingUp,
      color: 'text-gray-400'
    }
  ];

  const stats = [
    {
      label: 'Lessons Completed',
      value: '42',
      change: '+8 this week',
      icon: BookOpen,
      color: 'bg-blue-500'
    },
    {
      label: 'Quiz Average',
      value: '87%',
      change: '+5% this month',
      icon: Brain,
      color: 'bg-purple-500'
    },
    {
      label: 'Study Time',
      value: '124h',
      change: '+12h this week',
      icon: Clock,
      color: 'bg-green-500'
    },
    {
      label: 'Current Streak',
      value: '15 days',
      change: 'Personal best!',
      icon: Trophy,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Your Progress
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Track your sign language learning journey
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {stat.label}
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">
                  {stat.change}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Activity Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Weekly Activity
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="lessons" fill="#3B82F6" name="Lessons" />
                <Bar dataKey="quizzes" fill="#8B5CF6" name="Quizzes" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Skills Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Skills Mastery
            </h3>
            <div className="space-y-4">
              {skillDistribution.map((skill, index) => (
                <div key={skill.name} className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {skill.name}
                  </span>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.value}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="h-2 rounded-full"
                        style={{ backgroundColor: skill.color }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 w-8">
                      {skill.value}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Monthly Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Performance Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
              <Award className="h-5 w-5 mr-2 text-yellow-500" />
              Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.id}
                    whileHover={{ scale: achievement.earned ? 1.02 : 1 }}
                    className={`flex items-center space-x-3 p-3 rounded-lg border-2 ${
                      achievement.earned
                        ? 'border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20'
                        : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/20'
                    }`}
                  >
                    <Icon className={`h-8 w-8 ${achievement.color}`} />
                    <div className="flex-1">
                      <h4 className={`font-semibold ${
                        achievement.earned 
                          ? 'text-gray-900 dark:text-white' 
                          : 'text-gray-500 dark:text-gray-400'
                      }`}>
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {achievement.description}
                      </p>
                      {achievement.earned && achievement.date && (
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                          Earned on {new Date(achievement.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    {achievement.earned && (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Progress;