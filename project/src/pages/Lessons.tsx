import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Lock, 
  CheckCircle, 
  Clock, 
  Star, 
  ArrowRight,
  BookOpen,
  Users,
  Target
} from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  completed: boolean;
  locked: boolean;
  topics: string[];
  image: string;
}

const Lessons: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const lessons: Lesson[] = [
    {
      id: 1,
      title: 'ASL Alphabet Basics',
      description: 'Learn the 26 letters of the American Sign Language alphabet with proper hand shapes and movements.',
      duration: '15 min',
      difficulty: 'Beginner',
      completed: true,
      locked: false,
      topics: ['Alphabet', 'Hand shapes', 'Finger spelling'],
      image: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 2,
      title: 'Numbers 1-10',
      description: 'Master counting from 1 to 10 in ASL with clear demonstrations and practice exercises.',
      duration: '12 min',
      difficulty: 'Beginner',
      completed: true,
      locked: false,
      topics: ['Numbers', 'Counting', 'Practice'],
      image: 'https://images.pexels.com/photos/5699456/pexels-photo-5699456.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 3,
      title: 'Basic Greetings',
      description: 'Learn essential greeting signs including hello, goodbye, thank you, and please.',
      duration: '18 min',
      difficulty: 'Beginner',
      completed: true,
      locked: false,
      topics: ['Greetings', 'Politeness', 'Social signs'],
      image: 'https://images.pexels.com/photos/7176031/pexels-photo-7176031.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 4,
      title: 'Family Members',
      description: 'Discover how to sign family relationships including mother, father, sister, brother, and more.',
      duration: '20 min',
      difficulty: 'Beginner',
      completed: false,
      locked: false,
      topics: ['Family', 'Relationships', 'People'],
      image: 'https://images.pexels.com/photos/7176304/pexels-photo-7176304.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 5,
      title: 'Colors and Shapes',
      description: 'Learn to sign different colors and basic shapes used in everyday conversation.',
      duration: '16 min',
      difficulty: 'Beginner',
      completed: false,
      locked: false,
      topics: ['Colors', 'Shapes', 'Descriptive signs'],
      image: 'https://images.pexels.com/photos/7176325/pexels-photo-7176325.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 6,
      title: 'Food and Drinks',
      description: 'Master signs for common foods, drinks, and dining-related vocabulary.',
      duration: '22 min',
      difficulty: 'Intermediate',
      completed: false,
      locked: true,
      topics: ['Food', 'Drinks', 'Dining'],
      image: 'https://images.pexels.com/photos/7176027/pexels-photo-7176027.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 7,
      title: 'Time and Calendar',
      description: 'Learn to express time, days of the week, months, and calendar-related concepts.',
      duration: '25 min',
      difficulty: 'Intermediate',
      completed: false,
      locked: true,
      topics: ['Time', 'Calendar', 'Scheduling'],
      image: 'https://images.pexels.com/photos/7176305/pexels-photo-7176305.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    },
    {
      id: 8,
      title: 'Emotions and Feelings',
      description: 'Express emotions, feelings, and emotional states through sign language.',
      duration: '19 min',
      difficulty: 'Intermediate',
      completed: false,
      locked: true,
      topics: ['Emotions', 'Feelings', 'Expression'],
      image: 'https://images.pexels.com/photos/7176032/pexels-photo-7176032.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Lessons', icon: BookOpen },
    { id: 'beginner', name: 'Beginner', icon: Users },
    { id: 'intermediate', name: 'Intermediate', icon: Target },
    { id: 'advanced', name: 'Advanced', icon: Star }
  ];

  const filteredLessons = lessons.filter(lesson => {
    if (selectedCategory === 'all') return true;
    return lesson.difficulty.toLowerCase() === selectedCategory;
  });

  const completedLessons = lessons.filter(lesson => lesson.completed).length;
  const progressPercentage = (completedLessons / lessons.length) * 100;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'Advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400';
    }
  };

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
            Sign Language Lessons
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Master ASL through structured, interactive lessons
          </p>
        </motion.div>

        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 mb-8 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Your Progress
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {completedLessons} of {lessons.length} lessons completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {Math.round(progressPercentage)}%
              </div>
            </div>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
            />
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{category.name}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson, index) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ${
                lesson.locked ? 'opacity-60' : 'hover:shadow-xl'
              }`}
            >
              {/* Lesson Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={lesson.image}
                  alt={lesson.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20" />
                
                {/* Status Indicators */}
                <div className="absolute top-4 left-4 flex space-x-2">
                  {lesson.completed && (
                    <div className="bg-green-500 text-white p-2 rounded-full">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                  )}
                  {lesson.locked && (
                    <div className="bg-gray-500 text-white p-2 rounded-full">
                      <Lock className="h-4 w-4" />
                    </div>
                  )}
                </div>

                {/* Play Button */}
                {!lesson.locked && (
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="bg-white bg-opacity-90 hover:bg-opacity-100 p-4 rounded-full cursor-pointer transition-all">
                      <Play className="h-6 w-6 text-blue-600 ml-1" />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Lesson Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(lesson.difficulty)}`}>
                    {lesson.difficulty}
                  </span>
                  <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
                    <Clock className="h-4 w-4 mr-1" />
                    {lesson.duration}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {lesson.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {lesson.description}
                </p>

                {/* Topics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {lesson.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-md"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: lesson.locked ? 1 : 1.02 }}
                  whileTap={{ scale: lesson.locked ? 1 : 0.98 }}
                  disabled={lesson.locked}
                  className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                    lesson.locked
                      ? 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                      : lesson.completed
                      ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {lesson.locked ? (
                    <>
                      <Lock className="h-4 w-4" />
                      <span>Locked</span>
                    </>
                  ) : lesson.completed ? (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      <span>Review</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      <span>Start Lesson</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredLessons.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No lessons found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try selecting a different category to see available lessons.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Lessons;