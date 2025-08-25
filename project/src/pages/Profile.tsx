import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Calendar,
  Edit,
  Save,
  X,
  Trophy,
  BookOpen,
  Brain,
  Clock,
  Camera,
  Settings,
  Bell,
  Shield,
  Palette
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Profile: React.FC = () => {
  const { currentUser, userProfile } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: userProfile?.name || 'Test User',
    email: currentUser?.email || 'test@test.com',
    bio: 'Learning ASL to better communicate with the deaf community.',
    location: 'New York, USA',
    learningGoal: 'Become conversational in ASL within 6 months'
  });

  const stats = [
    {
      label: 'Lessons Completed',
      value: userProfile?.lessonsCompleted?.length || 3,
      icon: BookOpen,
      color: 'text-blue-500'
    },
    {
      label: 'Quizzes Taken',
      value: userProfile?.quizScores?.length || 3,
      icon: Brain,
      color: 'text-purple-500'
    },
    {
      label: 'Study Hours',
      value: 42,
      icon: Clock,
      color: 'text-green-500'
    },
    {
      label: 'Current Level',
      value: userProfile?.level || 2,
      icon: Trophy,
      color: 'text-yellow-500'
    }
  ];

  const achievements = [
    { name: 'First Steps', description: 'Completed your first lesson', earned: true },
    { name: 'Alphabet Master', description: 'Mastered the ASL alphabet', earned: true },
    { name: 'Quiz Champion', description: 'Scored 90%+ on 3 quizzes', earned: true },
    { name: 'Consistent Learner', description: 'Studied 7 days in a row', earned: false },
    { name: 'Speed Learner', description: 'Completed 10 lessons in one week', earned: false }
  ];

  const settings = [
    {
      category: 'Notifications',
      icon: Bell,
      options: [
        { label: 'Daily Reminders', checked: true },
        { label: 'Progress Updates', checked: true },
        { label: 'New Lessons', checked: false }
      ]
    },
    {
      category: 'Privacy',
      icon: Shield,
      options: [
        { label: 'Public Profile', checked: false },
        { label: 'Share Progress', checked: true },
        { label: 'Email Notifications', checked: true }
      ]
    },
    {
      category: 'Appearance',
      icon: Palette,
      options: [
        { label: 'Dark Mode', checked: isDark, action: toggleTheme },
        { label: 'Reduced Motion', checked: false },
        { label: 'High Contrast', checked: false }
      ]
    }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to Firebase
    console.log('Saving profile data:', profileData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original data
    setProfileData({
      name: userProfile?.name || 'Test User',
      email: currentUser?.email || 'test@test.com',
      bio: 'Learning ASL to better communicate with the deaf community.',
      location: 'New York, USA',
      learningGoal: 'Become conversational in ASL within 6 months'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Profile
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Manage your account and learning preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-6"
            >
              {/* Profile Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                      <User className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-2 rounded-full shadow-lg"
                    >
                      <Camera className="h-3 w-3" />
                    </motion.button>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {profileData.name}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 flex items-center">
                      <Mail className="h-4 w-4 mr-1" />
                      {profileData.email}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 flex items-center mt-1">
                      <Calendar className="h-4 w-4 mr-1" />
                      Joined {new Date().toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Edit className="h-4 w-4" />
                  <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
                </motion.button>
              </div>

              {/* Editable Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Display Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 dark:text-white">{profileData.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-600 dark:text-gray-400">{profileData.bio}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Location
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.location}
                      onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-600 dark:text-gray-400">{profileData.location}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Learning Goal
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profileData.learningGoal}
                      onChange={(e) => setProfileData({ ...profileData, learningGoal: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-600 dark:text-gray-400">{profileData.learningGoal}</p>
                  )}
                </div>

                {isEditing && (
                  <div className="flex space-x-3 pt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSave}
                      className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <Save className="h-4 w-4" />
                      <span>Save Changes</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCancel}
                      className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <X className="h-4 w-4" />
                      <span>Cancel</span>
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Settings */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center space-x-2 mb-6">
                <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Settings</h3>
              </div>

              <div className="space-y-6">
                {settings.map((setting) => {
                  const Icon = setting.icon;
                  return (
                    <div key={setting.category}>
                      <div className="flex items-center space-x-2 mb-3">
                        <Icon className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {setting.category}
                        </h4>
                      </div>
                      <div className="space-y-2 ml-6">
                        {setting.options.map((option) => (
                          <label
                            key={option.label}
                            className="flex items-center justify-between cursor-pointer"
                          >
                            <span className="text-gray-700 dark:text-gray-300">
                              {option.label}
                            </span>
                            <motion.input
                              whileTap={{ scale: 0.95 }}
                              type="checkbox"
                              checked={option.checked}
                              onChange={option.action || (() => {})}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Learning Stats
              </h3>
              <div className="space-y-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Icon className={`h-5 w-5 ${stat.color}`} />
                        <span className="text-gray-700 dark:text-gray-300">{stat.label}</span>
                      </div>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {stat.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <Trophy className="h-5 w-5 text-yellow-500 mr-2" />
                Achievements
              </h3>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-3 rounded-lg border ${
                      achievement.earned
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
                        : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className={`font-semibold ${
                          achievement.earned 
                            ? 'text-yellow-800 dark:text-yellow-300' 
                            : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {achievement.name}
                        </h4>
                        <p className={`text-sm ${
                          achievement.earned
                            ? 'text-yellow-700 dark:text-yellow-400'
                            : 'text-gray-500 dark:text-gray-500'
                        }`}>
                          {achievement.description}
                        </p>
                      </div>
                      {achievement.earned && (
                        <Trophy className="h-5 w-5 text-yellow-500" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;