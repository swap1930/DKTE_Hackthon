import React from "react";
import { motion } from "framer-motion";
import {
  Video,
  Brain,
  Users,
  Award,
  Clock,
  Smartphone,
  Target,
  Zap,
  Eye,
  BookOpen,
  Headphones,
  TrendingUp,
} from "lucide-react";

interface Feature {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  bgGradient: string;
}

const mainFeatures: Feature[] = [
  {
    id: 1,
    icon: <Video className="w-10 h-10" />,
    title: "HD Video Lessons",
    description:
      "Crystal clear demonstrations with native ASL signers showing proper hand movements, facial expressions, and body language for authentic learning.",
    color: "text-blue-600",
    bgGradient: "from-blue-500/20 to-blue-600/20",
  },
  {
    id: 2,
    icon: <Brain className="w-10 h-10" />,
    title: "AI-Powered Feedback",
    description:
      "Advanced artificial intelligence analyzes your signing in real-time and provides instant, personalized feedback to improve accuracy and fluency.",
    color: "text-purple-600",
    bgGradient: "from-purple-500/20 to-purple-600/20",
  },
  {
    id: 3,
    icon: <Eye className="w-10 h-10" />,
    title: "Visual Recognition",
    description:
      "Our computer vision technology recognizes your hand shapes and movements, providing detailed analysis and corrections for perfect signing.",
    color: "text-green-600",
    bgGradient: "from-green-500/20 to-green-600/20",
  },
  {
    id: 4,
    icon: <Users className="w-10 h-10" />,
    title: "Community Support",
    description:
      "Connect with fellow learners, native signers, and certified instructors in our supportive, inclusive learning community.",
    color: "text-indigo-600",
    bgGradient: "from-indigo-500/20 to-indigo-600/20",
  },
];

const additionalFeatures: Feature[] = [
  {
    id: 5,
    icon: <BookOpen className="w-6 h-6" />,
    title: "Structured Curriculum",
    description:
      "Follow our expertly designed progression from basic fingerspelling to advanced conversations.",
    color: "text-pink-600",
    bgGradient: "from-pink-500/10 to-pink-600/10",
  },
  {
    id: 6,
    icon: <Award className="w-6 h-6" />,
    title: "Certified Progress",
    description:
      "Earn certificates and badges as you master different levels of ASL proficiency.",
    color: "text-yellow-600",
    bgGradient: "from-yellow-500/10 to-yellow-600/10",
  },
  {
    id: 7,
    icon: <Clock className="w-6 h-6" />,
    title: "Learn Anytime",
    description:
      "Access lessons 24/7 from any device. Learn at your own pace, whenever convenient.",
    color: "text-red-600",
    bgGradient: "from-red-500/10 to-red-600/10",
  },
  {
    id: 8,
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile Optimized",
    description:
      "Seamlessly learn on your phone, tablet, or computer with our responsive platform.",
    color: "text-cyan-600",
    bgGradient: "from-cyan-500/10 to-cyan-600/10",
  },
  {
    id: 9,
    icon: <Target className="w-6 h-6" />,
    title: "Personalized Learning",
    description:
      "Adaptive learning paths that adjust to your progress and learning style.",
    color: "text-orange-600",
    bgGradient: "from-orange-500/10 to-orange-600/10",
  },
  {
    id: 10,
    icon: <Zap className="w-6 h-6" />,
    title: "Quick Practice",
    description:
      "Short, focused sessions that fit into your busy schedule and maximize retention.",
    color: "text-violet-600",
    bgGradient: "from-violet-500/10 to-violet-600/10",
  },
  {
    id: 11,
    icon: <Headphones className="w-6 h-6" />,
    title: "Audio Support",
    description:
      "Optional audio cues and descriptions for enhanced learning accessibility.",
    color: "text-teal-600",
    bgGradient: "from-teal-500/10 to-teal-600/10",
  },
  {
    id: 12,
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Progress Tracking",
    description:
      "Detailed analytics and progress reports to track your ASL learning journey.",
    color: "text-emerald-600",
    bgGradient: "from-emerald-500/10 to-emerald-600/10",
  },
];

const LandingFeatures: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%234f46e5' fill-opacity='0.05' fill-rule='evenodd'%3E%3Cpath d='m0 40l40-40h-40v40z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Why Choose SignLearn?
          </h2>

          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Learn Sign Language step by step with interactive lessons, visual
            demos, and fun quizzes. Track your progress and improve your skills
            through engaging practice and real-time feedback.
          </p>
        </motion.div>

        {/* Main Features - Large Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          {mainFeatures.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{
                scale: 1.01,
                transition: { duration: 0.2 },
              }}
              className="group"
            >
              <div
                className={`bg-gradient-to-br ${feature.bgGradient} dark:from-gray-800/50 dark:to-gray-700/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-3xl p-8 h-full hover:shadow-2xl dark:hover:shadow-2xl/20 transition-all duration-300`}
              >
                <div
                  className={`w-20 h-20 ${feature.bgGradient} dark:bg-gray-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className={feature.color}>{feature.icon}</div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Features - Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {additionalFeatures.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.2 },
              }}
              className="group"
            >
              <div
                className={`bg-gradient-to-br ${feature.bgGradient} dark:from-gray-800/30 dark:to-gray-700/30 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 rounded-2xl p-6 h-full hover:shadow-xl dark:hover:shadow-xl/20 transition-all duration-300`}
              >
                <div
                  className={`w-12 h-12 ${feature.bgGradient} dark:bg-gray-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className={feature.color}>{feature.icon}</div>
                </div>

                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                  {feature.title}
                </h4>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-3xl p-12 border border-blue-200/50 dark:border-gray-600/50">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Experience These Features?
            </h3>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of learners who are already mastering ASL with our
              comprehensive platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3"
              >
                <Video className="w-5 h-5" />
                Start Free Trial
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300"
              >
                View Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LandingFeatures;
