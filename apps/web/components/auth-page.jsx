"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";

import walkingAnimation from "./walking.json"; // person walking with bag
import standingAnimation from "./standing.json"; // person standing after putting bag

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [animationDone, setAnimationDone] = useState(false);

  const handleAnimationComplete = () => {
    setAnimationDone(true);
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-96">
        {!animationDone ? (
          <Lottie
            animationData={isLogin ? walkingAnimation : standingAnimation}
            loop={false}
            onComplete={handleAnimationComplete}
          />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login" : "register"}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold mb-6 text-center">
                {isLogin ? "Login" : "Register"}
              </h2>

              <form className="space-y-4">
                {!isLogin && (
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                )}
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 border rounded-lg"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 border rounded-lg"
                />
                {!isLogin && (
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                )}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  {isLogin ? "Login" : "Register"}
                </button>
              </form>

              <p className="text-center mt-4 text-sm">
                {isLogin
                  ? "Don't have an account?"
                  : "Already have an account?"}{" "}
                <button
                  onClick={() => {
                    setAnimationDone(false);
                    setIsLogin(!isLogin);
                  }}
                  className="text-blue-600 font-semibold"
                >
                  {isLogin ? "Register" : "Login"}
                </button>
              </p>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
