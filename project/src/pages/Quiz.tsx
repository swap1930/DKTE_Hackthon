import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  ArrowLeft,
  Trophy,
  RotateCcw,
  Play,
  Target
} from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  image?: string;
  explanation: string;
}

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "Which hand shape represents the letter 'A' in ASL?",
      options: [
        "Closed fist with thumb on the side",
        "Open palm facing forward",
        "Index finger pointing up",
        "Peace sign with two fingers"
      ],
      correctAnswer: 0,
      image: "https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?auto=compress&cs=tinysrgb&w=400",
      explanation: "The letter 'A' is signed with a closed fist and the thumb positioned along the side of the index finger."
    },
    {
      id: 2,
      question: "How do you sign 'Thank you' in ASL?",
      options: [
        "Point to yourself then to the person",
        "Touch your chin and move your hand forward",
        "Wave your hand back and forth",
        "Make a peace sign"
      ],
      correctAnswer: 1,
      image: "https://images.pexels.com/photos/7176031/pexels-photo-7176031.jpeg?auto=compress&cs=tinysrgb&w=400",
      explanation: "To sign 'thank you', place your fingertips near your chin and move your hand forward and slightly down."
    },
    {
      id: 3,
      question: "What is the correct way to sign the number '5'?",
      options: [
        "Hold up index finger only",
        "Hold up all five fingers with palm facing out",
        "Make a fist",
        "Hold up three fingers"
      ],
      correctAnswer: 1,
      image: "https://images.pexels.com/photos/5699456/pexels-photo-5699456.jpeg?auto=compress&cs=tinysrgb&w=400",
      explanation: "The number '5' is signed by holding up all five fingers with your palm facing outward."
    },
    {
      id: 4,
      question: "How do you sign 'Hello' in ASL?",
      options: [
        "Wave your hand side to side",
        "Touch your forehead and move hand forward",
        "Point to the person",
        "Make a thumbs up gesture"
      ],
      correctAnswer: 1,
      image: "https://images.pexels.com/photos/7176304/pexels-photo-7176304.jpeg?auto=compress&cs=tinysrgb&w=400",
      explanation: "To sign 'hello', place your hand near your forehead (like a salute) and move it forward."
    },
    {
      id: 5,
      question: "Which sign represents 'family' in ASL?",
      options: [
        "Point to multiple people",
        "Make two 'F' handshapes and move them in a circle",
        "Hold hands together",
        "Point to yourself repeatedly"
      ],
      correctAnswer: 1,
      image: "https://images.pexels.com/photos/7176325/pexels-photo-7176325.jpeg?auto=compress&cs=tinysrgb&w=400",
      explanation: "The sign for 'family' uses two 'F' handshapes that start together and move apart in a circular motion."
    }
  ];

  useEffect(() => {
    setAnswers(new Array(questions.length).fill(null));
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (quizStarted && !showResult && timeLeft > 0 && !quizCompleted) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && quizStarted && !showResult) {
      handleNext();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, showResult, quizCompleted]);

  const startQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(30);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1]);
      setTimeLeft(30);
    } else {
      setQuizCompleted(true);
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1]);
      setTimeLeft(30);
    }
  };

  const calculateScore = () => {
    return answers.reduce((score, answer, index) => {
      return score + (answer === questions[index].correctAnswer ? 1 : 0);
    }, 0);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers(new Array(questions.length).fill(null));
    setShowResult(false);
    setTimeLeft(30);
    setQuizStarted(false);
    setQuizCompleted(false);
  };

  const getScoreColor = (score: number, total: number) => {
    const percentage = (score / total) * 100;
    if (percentage >= 80) return 'text-green-500';
    if (percentage >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 text-center"
        >
          <div className="mb-8">
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="h-10 w-10 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              ASL Knowledge Quiz
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Test your American Sign Language skills with {questions.length} questions
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-4">
              Quiz Rules
            </h3>
            <ul className="text-blue-800 dark:text-blue-400 space-y-2 text-left">
              <li className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                30 seconds per question
              </li>
              <li className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2" />
                {questions.length} multiple choice questions
              </li>
              <li className="flex items-center">
                <Trophy className="h-4 w-4 mr-2" />
                Score 80% or higher to pass
              </li>
            </ul>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startQuiz}
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            <Play className="h-5 w-5 mr-2" />
            Start Quiz
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (showResult) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 80;

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 text-center"
        >
          <div className="mb-8">
            <div className={`w-20 h-20 ${passed ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'} rounded-full flex items-center justify-center mx-auto mb-6`}>
              {passed ? (
                <Trophy className="h-10 w-10 text-green-600 dark:text-green-400" />
              ) : (
                <XCircle className="h-10 w-10 text-red-600 dark:text-red-400" />
              )}
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {passed ? 'Congratulations!' : 'Good Effort!'}
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              {passed 
                ? 'You passed the quiz with flying colors!' 
                : 'Keep practicing and you\'ll improve!'
              }
            </p>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 mb-6">
              <div className={`text-6xl font-bold mb-2 ${getScoreColor(score, questions.length)}`}>
                {percentage}%
              </div>
              <div className="text-gray-600 dark:text-gray-400">
                {score} out of {questions.length} correct
              </div>
            </div>

            {/* Question Review */}
            <div className="text-left mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Review Your Answers
              </h3>
              <div className="space-y-3">
                {questions.map((question, index) => {
                  const userAnswer = answers[index];
                  const isCorrect = userAnswer === question.correctAnswer;
                  
                  return (
                    <div key={question.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        Question {index + 1}
                      </span>
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetQuiz}
              className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Retake Quiz
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Back to Lessons
              <ArrowRight className="h-4 w-4 ml-2" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Question {currentQuestion + 1} of {questions.length}
            </h1>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                className="bg-blue-600 h-2 rounded-full"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className={`flex items-center px-3 py-1 rounded-full ${
              timeLeft <= 10 ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
            }`}>
              <Clock className="h-4 w-4 mr-1" />
              {timeLeft}s
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
          >
            {/* Question Image */}
            {currentQ.image && (
              <div className="mb-8">
                <img
                  src={currentQ.image}
                  alt="Question visual"
                  className="w-full h-64 object-cover rounded-xl"
                />
              </div>
            )}

            {/* Question */}
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              {currentQ.question}
            </h2>

            {/* Options */}
            <div className="space-y-4 mb-8">
              {currentQ.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 text-left rounded-xl border-2 transition-colors ${
                    selectedAnswer === index
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                      selectedAnswer === index
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}>
                      {selectedAnswer === index && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="font-medium">{String.fromCharCode(65 + index)}.</span>
                    <span className="ml-2">{option}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-colors ${
                  currentQuestion === 0
                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-500'
                }`}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                disabled={selectedAnswer === null}
                className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-colors ${
                  selectedAnswer === null
                    ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Quiz;