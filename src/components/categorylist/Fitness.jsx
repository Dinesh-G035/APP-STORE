import React, { useState } from "react";
import Header from "../Header";
import Footer from "../Footer";

const Fitness = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const fitness = [
    {
      name: "Workout Tracker",
      description: "Track your exercises and progress.",
      details1:
        "The Workout Tracker app is designed to help you log every exercise session, set achievable fitness goals, and monitor your progress through detailed charts and analytics. It allows you to record workout types, durations, and intensities, providing insights into your performance over time. With features like exercise libraries, you can explore new routines and get personalized recommendations based on your fitness level. The app syncs with wearable devices to automatically track steps, heart rate, and calories burned, making it easier to stay motivated and consistent in your fitness journey.",
      details2:
        "Beyond basic tracking, it includes progress tracking with visual graphs showing improvements in strength, endurance, and overall health. You can set reminders for workouts, join challenges, and share achievements with friends. The app also offers educational content on proper form to prevent injuries, nutritional tips, and recovery strategies. Whether you're a beginner or an advanced athlete, the Workout Tracker adapts to your needs, helping you build sustainable habits for a healthier lifestyle.",
    },
    {
      name: "Diet Planner",
      description: "Plan healthy meals and nutrition.",
      details1:
        "Diet Planner is your ultimate tool for creating balanced meal plans tailored to your nutritional needs and preferences. It helps you track daily calorie intake, macronutrients, and micronutrients to ensure you're meeting your dietary goals. The app features a vast database of foods with detailed nutritional information, allowing you to log meals easily. You can set goals for weight loss, muscle gain, or maintenance, and the app provides personalized recommendations based on your activity level, age, and health conditions. With recipe suggestions from professional chefs, you can discover new healthy dishes that are both delicious and nutritious.",
      details2:
        "In addition to meal planning, it generates grocery lists automatically from your selected recipes, saving you time at the store. The app includes meal prep guides, portion control tips, and integration with fitness trackers to correlate diet with exercise. It also offers educational resources on nutrition science, helping you understand the impact of different foods on your body. Whether you're vegan, keto, or following a specific diet, Diet Planner supports various dietary restrictions and preferences, making healthy eating accessible and enjoyable.",
    },
    {
      name: "Meditation App",
      description: "Relax and meditate with guided sessions.",
      details1:
        "The Meditation App offers a serene space for relaxation and mindfulness through guided meditation sessions led by experienced instructors. It provides a wide range of sessions for beginners and advanced practitioners, covering topics like stress reduction, sleep improvement, and emotional well-being. Each session includes soothing music, nature sounds, or silence, with adjustable durations from 5 to 60 minutes. The app tracks your meditation streaks and progress, helping you build a consistent practice. You can choose from themed sessions such as morning energizers, evening wind-downs, or focus enhancers to suit your daily needs.",
      details2:
        "Beyond guided sessions, it features breathing exercises, body scans, and mindfulness reminders throughout the day. The app includes a community forum for sharing experiences and tips, as well as expert articles on meditation benefits. It integrates with health apps to monitor stress levels and sleep quality, providing personalized insights. Whether you're dealing with anxiety, seeking clarity, or simply wanting to unwind, the Meditation App empowers you with tools for mental health and inner peace, fostering a balanced and mindful lifestyle.",
    },
    {
      name: "Yoga Guide",
      description: "Learn yoga poses and routines for flexibility.",
      details1:
        "Yoga Guide is a comprehensive app for learning yoga poses, sequences, and routines to enhance flexibility, strength, and mental clarity. It offers video tutorials for various yoga styles, including Hatha, Vinyasa, and Yin, suitable for all levels from beginners to advanced practitioners. Each pose is demonstrated with clear instructions, modifications for different abilities, and cues for proper alignment to prevent injuries. The app includes full routines for specific goals like stress relief, energy boost, or deep stretching, with durations ranging from quick 10-minute sessions to longer 60-minute practices.",
      details2:
        "In addition to tutorials, it provides pose libraries with detailed descriptions, benefits, and contraindications. You can track your progress, set practice reminders, and join virtual classes. The app features relaxation techniques, breathing exercises, and meditation integrations. It also offers educational content on yoga philosophy, anatomy, and the science behind its benefits. Whether you're practicing at home or on the go, Yoga Guide supports your journey to physical and mental well-being, promoting harmony between body and mind.",
    },
    {
      name: "Running Tracker",
      description: "Monitor your runs and improve endurance.",
      details1:
        "Running Tracker is an essential app for runners of all levels, providing accurate tracking of distance, pace, and routes using GPS technology. It records your runs in real-time, displaying metrics like speed, elevation, and calories burned. The app offers customizable training plans for beginners, marathon prep, or speed improvement, with weekly schedules and progress milestones. You can set goals for distance, time, or frequency, and receive motivational notifications to keep you on track. It integrates with music apps for playlist control and weather forecasts for safe running conditions.",
      details2:
        "Beyond tracking, it analyzes your performance with detailed stats, graphs, and insights into your running patterns. The app includes social features to share runs, join challenges, and connect with a community of runners. It provides recovery tips, injury prevention advice, and nutrition suggestions tailored to runners. Whether you're training for a race or jogging for fun, Running Tracker helps you build endurance, achieve personal bests, and enjoy the sport with data-driven guidance and encouragement.",
    },
    {
      name: "Strength Training",
      description: "Build muscle with personalized workouts.",
      details1:
        "Strength Training app delivers personalized workout plans focused on building muscle, increasing strength, and improving overall fitness. It features a vast exercise library with video demonstrations, targeting major muscle groups like chest, back, legs, and arms. The app assesses your current fitness level and creates adaptive routines that progress as you get stronger. You can choose from bodyweight, free weights, or machine-based exercises, with options for home or gym workouts. Each session includes warm-ups, main sets, and cool-downs, with rest timers and form checks to ensure safety.",
      details2:
        "Progress tracking is a key feature, with logs of weights, reps, and sets, plus visual progress charts. The app offers nutritional guidance, recovery strategies, and integration with wearable devices. It includes challenges, streaks, and rewards to keep you motivated. Educational content covers training principles, anatomy, and the science of muscle growth. Whether you're a novice or experienced lifter, Strength Training adapts to your goals, helping you sculpt your body and boost confidence through consistent, effective training.",
    },
    {
      name: "Cardio Coach",
      description: "Boost heart health with cardio exercises.",
      details1:
        "Cardio Coach is designed to enhance cardiovascular health through diverse and engaging cardio exercises. It offers a variety of routines including HIIT (High-Intensity Interval Training), cycling, running, and dance workouts, each with adjustable intensity levels. The app tracks heart rate in real-time using device sensors or wearables, ensuring you stay in optimal zones for fat burning or endurance building. Sessions range from quick 15-minute blasts to full 45-minute classes, with instructor-led videos and music playlists to keep you energized. You can set personal goals for heart health improvement and monitor progress over time.",
      details2:
        "In addition to workouts, it provides recovery tips, such as stretching and hydration advice, and integrates with health apps for comprehensive tracking. The app features community challenges, leaderboards, and social sharing to foster motivation. Educational resources explain the benefits of cardio for heart health, weight management, and mental well-being. Whether you're recovering from a sedentary lifestyle or training for athletic performance, Cardio Coach guides you with variety, science-backed methods, and fun, making cardio a sustainable part of your routine.",
    },
    

    {
      name: "Sleep Tracker",
      description: "Analyze sleep patterns for better rest.",
      details1:
        "Sleep Tracker analyzes your sleep patterns to help you achieve better rest and overall health. Using smartphone sensors or connected wearables, it monitors sleep duration, quality, and stages like deep, light, and REM sleep. The app records bedtime routines, environmental factors like noise and light, and provides detailed reports on your nightly rest. It identifies patterns such as sleep disruptions or inefficiencies, offering insights into how lifestyle affects sleep. With gentle wake-up alarms that sync with your sleep cycles, you avoid groggy mornings and start your day refreshed.",
      details2:
        "Beyond analysis, it suggests personalized improvement tips, such as relaxation techniques, optimal bedroom environments, and dietary adjustments. The app includes sleep stories, white noise, and meditation for better wind-down. It tracks daytime naps, caffeine intake, and exercise correlations. Educational content covers sleep science, disorders, and hygiene. Whether you're struggling with insomnia or optimizing rest, Sleep Tracker empowers you with data and strategies for restorative sleep, enhancing energy, mood, and productivity.",
    },
    {
      name: "Nutrition Analyzer",
      description: "Track calories and nutrients intake.",
      details1:
        "Nutrition Analyzer is a powerful tool for tracking calories and nutrient intake to support informed dietary choices. It features a barcode scanner for quick food logging, a comprehensive database of over 1 million foods, and manual entry options. The app calculates daily macronutrients (proteins, carbs, fats) and micronutrients (vitamins, minerals), comparing them to recommended daily allowances. You can set goals for weight management, muscle building, or health conditions, with personalized meal suggestions. It integrates with fitness apps to correlate nutrition with activity levels and provides visual charts for trends.",
      details2:
        "In addition to tracking, it offers meal planning tools, recipe analysis, and grocery list generation. The app educates on nutritional science, food labels, and healthy eating habits. It includes features for tracking water intake, supplements, and allergies. Community forums allow sharing recipes and tips. Whether you're managing diabetes, building muscle, or simply eating healthier, Nutrition Analyzer provides detailed breakdowns, insights, and guidance for balanced nutrition and long-term wellness.",
    },
  ];

  return (
    <>
      <Header />
      <div className="category-page">
        <h1>Fitness</h1>
        <p>Stay healthy and fit with fitness apps.</p>
        <div className="list">
          {fitness.map((fit, index) => (
            <div key={index} className="item-list">
              <div className="item" onClick={() => setSelectedItem(fit)}>
                <h3>{fit.name}</h3>
                <p>{fit.description}</p>
              </div>
            </div>
          ))}
        </div>
        {selectedItem && (
          <div className="popup-overlay" onClick={() => setSelectedItem(null)}>
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedItem.name}</h2>
              <p>{selectedItem.details1}</p>
              <p>{selectedItem.details2}</p>
              <button onClick={() => setSelectedItem(null)}>Close</button>
            </div>
          </div>
        )}
      </div>
      <div className="category-footer">
        <Footer />
      </div>
    </>
  );
};

export default Fitness;
