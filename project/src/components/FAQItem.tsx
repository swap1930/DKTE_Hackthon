import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "How long does it take to learn ASL basics?",
    answer:
      "With consistent practice using our interactive lessons, most learners can master basic ASL communication within 3-6 months. Our structured approach helps you progress at your own pace.",
  },
  {
    id: 2,
    question: "Do I need any special equipment to learn?",
    answer:
      "No special equipment needed! Our platform works on any device with a camera and internet connection. We recommend good lighting for the best learning experience.",
  },
  {
    id: 3,
    question: "Are the lessons suitable for complete beginners?",
    answer:
      "Absolutely! Our curriculum starts from the very basics - fingerspelling and simple gestures - and gradually builds up to complex conversations and grammar.",
  },
  {
    id: 4,
    question: "Can I learn at my own pace?",
    answer:
      "Yes! Our platform is designed for self-paced learning. You can repeat lessons, practice exercises, and take as much time as you need to master each concept.",
  },
  {
    id: 5,
    question: "Is there a mobile app available?",
    answer:
      "Our platform is fully responsive and works seamlessly on mobile devices. A dedicated mobile app is currently in development and will be available soon.",
  },
  {
    id: 6,
    question: "What makes SignLearn different from other ASL courses?",
    answer:
      "SignLearn combines AI-powered real-time feedback, interactive practice sessions, visual demonstrations, and a supportive community - all in one comprehensive platform.",
  },
];

const FAQ: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Find answers to common questions about learning ASL with SignLearn
          </p>
        </motion.div>

        <div className="space-y-6">
          {faqData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                  {item.question}
                </h3>
                <motion.div
                  animate={{ rotate: openItems.includes(item.id) ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  {openItems.includes(item.id) ? (
                    <ChevronUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  )}
                </motion.div>
              </button>

              <AnimatePresence>
                {openItems.includes(item.id) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6">
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
