import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Play,
  // BookOpen,
  // Award,
  // Users,
  ArrowRight,
  CheckCircle,
  Star,
  Hand,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import FAQItem from "../components/FAQItem";
import FeedbackMarquee from "../components/FeedbackMarquee";
import LandingFeatures from "../components/Feature";
import NewsletterSignup from "../components/News";

const Home: React.FC = () => {
  const { currentUser } = useAuth();

  const stats = [
    { number: "10,000+", label: "Active Learners" },
    { number: "500+", label: "Lessons Available" },
    { number: "95%", label: "Success Rate" },
    { number: "24/7", label: "Learning Support" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Master
                <span className="text-blue-600 dark:text-blue-400">
                  {" "}
                  Sign Language{" "}
                </span>
                with Confidence
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Learn American Sign Language through interactive lessons,
                real-time practice, and comprehensive progress tracking. Start
                your journey today!
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {currentUser ? (
                  <Link to="/lessons">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
                    >
                      Continue Learning
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </motion.button>
                  </Link>
                ) : (
                  <>
                    <Link to="/signup">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
                      >
                        Start Learning Free
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </motion.button>
                    </Link>
                    <Link to="/login">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center px-8 py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        <Play className="mr-2 h-5 w-5" />
                        Watch Demo
                      </motion.button>
                    </Link>
                  </>
                )}
              </div>

              {/* Social Proof */}
              <div className="mt-12 flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 border-2 border-white dark:border-gray-800 flex items-center justify-center text-white font-semibold"
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Trusted by 10,000+ learners
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
                <div className="absolute -top-6 -left-6 w-72 h-72 bg-blue-200 dark:bg-blue-900 rounded-full blur-3xl opacity-30"></div>
                <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-purple-200 dark:bg-purple-900 rounded-full blur-3xl opacity-30"></div>

                <div className="relative">
                  <div className="flex items-center justify-center w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-2xl mb-6 mx-auto">
                    <Hand className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                  </div>

                  <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-4">
                    Interactive Learning
                  </h3>

                  <div className="space-y-3">
                    {[
                      "Visual demonstrations",
                      "Practice exercises",
                      "Real-time feedback",
                    ].map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center space-x-3"
                      >
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-gray-600 dark:text-gray-300">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <LandingFeatures />
      <FeedbackMarquee />
      <FAQItem />
      <NewsletterSignup />
    </div>
  );
};

export default Home;
