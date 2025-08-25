import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Teacher",
    content:
      "SignLearn transformed how I teach ASL. The interactive features make learning so much more engaging!",
    rating: 5,
    avatar: "SJ",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Student",
    content:
      "I went from knowing nothing to having basic conversations in just 4 months. Amazing platform!",
    rating: 5,
    avatar: "MC",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Parent",
    content:
      "My daughter loves the visual demonstrations. It's made learning ASL fun and accessible.",
    rating: 5,
    avatar: "ER",
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Professional",
    content:
      "The real-time feedback feature is incredible. I can practice and improve instantly.",
    rating: 5,
    avatar: "DT",
  },
  {
    id: 5,
    name: "Lisa Park",
    role: "Student",
    content:
      "Best ASL learning platform I've used. The community support is fantastic too!",
    rating: 5,
    avatar: "LP",
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Interpreter",
    content:
      "Perfect for brushing up on skills. The progress tracking keeps me motivated.",
    rating: 5,
    avatar: "JW",
  },
];

const FeedbackMarquee: React.FC = () => {
  return (
    <section className="py-0 pt-20 bg-white dark:bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Learners Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Join thousands of satisfied learners mastering ASL with confidence
          </p>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="relative p-16">
        {/* First Row - Moving Right */}
        <motion.div
          className="flex gap-6 mb-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={`${testimonial.id}-${index}`}
              className="flex-shrink-0 w-96 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </motion.div>

        {/* Second Row - Moving Left */}
        <motion.div
          className="flex gap-6"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {[...testimonials.slice(0, 4), ...testimonials.slice(0, 4)].map(
            (testimonial, index) => (
              <div
                key={`second-${testimonial.id}-${index}`}
                className="flex-shrink-0 w-96 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-indigo-600 dark:bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>
            )
          )}
        </motion.div>

        {/* Left Gradient Overlay */}
        <div className="absolute top-0 left-0 w-40 h-full bg-gradient-to-r from-blue-50 via-blue-50/80 via-blue-50/40 to-transparent dark:from-gray-900 dark:via-gray-900/80 dark:via-gray-900/40 dark:to-transparent pointer-events-none z-10"></div>

        {/* Right Gradient Overlay */}
        <div className="absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-blue-50 via-blue-50/80 via-blue-50/40 to-transparent dark:from-gray-900 dark:via-gray-900/80 dark:via-gray-900/40 dark:to-transparent pointer-events-none z-10"></div>
      </div>
    </section>
  );
};

export default FeedbackMarquee;
