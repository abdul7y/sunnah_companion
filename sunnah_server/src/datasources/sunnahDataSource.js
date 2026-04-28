/**
 * In-memory data source for Sunnah guidance
 * This serves as a simple data store for Sprint 1
 * Can be easily replaced with MongoDB or other databases in future sprints
 */

export const sunnahDataSource = {
  eating: {
    id: "eating-001",
    contextName: "Eating",
    actions: [
      {
        id: "action-eating-1",
        title: "Bismillah (Begin with the name of Allah)",
        description: "Always begin eating by saying 'Bismillah' (In the name of Allah). This is a Sunnah recommended by the Prophet Muhammad (PBUH) and shows gratitude to Allah for the sustenance provided."
      },
      {
        id: "action-eating-2",
        title: "Use your right hand",
        description: "The Sunnah is to eat with the right hand, as the right hand is reserved for eating and receiving blessings in Islamic culture."
      },
      {
        id: "action-eating-3",
        title: "Eat from what is nearest to you",
        description: "Eat from the portion of food that is closest to you rather than reaching across to distant portions."
      },
      {
        id: "action-eating-4",
        title: "Do not overeat",
        description: "The Prophet (PBUH) taught moderation in eating. Fill only one-third of your stomach with food, one-third with drink, and leave one-third empty."
      },
      {
        id: "action-eating-5",
        title: "Say Alhamdulillah after eating",
        description: "After finishing your meal, praise Allah by saying 'Alhamdulillah' (All praise is due to Allah) to show gratitude for the meal."
      }
    ],
    dua: {
      arabicText: "الحمد لله الذي أطعمنا وسقانا وجعلنا من المسلمين",
      translation: "All praise is due to Allah who has given us food and drink, and made us among the Muslims"
    }
  },

  sleeping: {
    id: "sleeping-001",
    contextName: "Sleeping",
    actions: [
      {
        id: "action-sleep-1",
        title: "Perform Wudhu before bed",
        description: "It is Sunnah to perform ablution (Wudhu) before sleeping as mentioned in authentic hadith, which ensures spiritual cleanliness."
      },
      {
        id: "action-sleep-2",
        title: "Sleep on your right side",
        description: "Sleep on your right side with your right hand as a pillow, facing the direction of the Qibla (towards Mecca) if possible."
      },
      {
        id: "action-sleep-3",
        title: "Read Quranic verses and protective surahs",
        description: "Read Ayat-ul-Kursi and the last three surahs of the Quran (Al-Ikhlas, Al-Falaq, and An-Nas) before sleep for spiritual protection."
      },
      {
        id: "action-sleep-4",
        title: "Recite Dhikr (remembrance of Allah)",
        description: "Perform Tasbih, Tahmid, and Takbir 33 times each as the Prophet (PBUH) taught, to remember Allah before sleep."
      },
      {
        id: "action-sleep-5",
        title: "Make dua for protection",
        description: "Recite the specific dua for sleep asking Allah for protection through the night and peaceful rest."
      }
    ],
    dua: {
      arabicText: "اللهم باسمك أموت وأحيا",
      translation: "O Allah, in Your name I die and I live"
    }
  },

  traveling: {
    id: "traveling-001",
    contextName: "Traveling",
    actions: [
      {
        id: "action-travel-1",
        title: "Perform Ghusl (full ablution) if possible",
        description: "Before embarking on a journey, perform Ghusl to start the journey in a state of ritual purity if circumstances permit."
      },
      {
        id: "action-travel-2",
        title: "Seek permission and inform others",
        description: "Inform family members about your journey, estimated time of return, and ensure they know your destination for safety."
      },
      {
        id: "action-travel-3",
        title: "Travel in pairs or groups",
        description: "The Sunnah encourages traveling in groups when possible, as the Prophet (PBUH) said 'One rider is a devil, two riders are both devils, and three are travelers.'"
      },
      {
        id: "action-travel-4",
        title: "Make dua for safe travel",
        description: "Recite the dua for traveling and ask Allah for safety, guidance, and blessings throughout your journey."
      },
      {
        id: "action-travel-5",
        title: "Maintain prayer during travel",
        description: "Continue praying on time during your journey. You may shorten Zuhr, Asr, and Isha prayers during travel (combining them if needed)."
      }
    ],
    dua: {
      arabicText: "اللهم إني أسألك في سفري هذا البر والتقوى ومن العمل ما ترضى اللهم هون علينا سفرنا هذا واطو عنا بعده",
      translation: "O Allah, I ask You for righteousness and piety in this journey, and I ask You for deeds that You are pleased with. O Allah, make this journey easy for us and shorten its distance for us"
    }
  },

  gym: {
    id: "gym-001",
    contextName: "Gym / Physical Exercise",
    actions: [
      {
        id: "action-gym-1",
        title: "Begin with Bismillah",
        description: "Start your workout with the intention to strengthen your body in order to serve Allah and His creation better."
      },
      {
        id: "action-gym-2",
        title: "Exercise in moderation",
        description: "The Sunnah teaches moderation in all affairs. Exercise regularly but avoid exhausting yourself excessively."
      },
      {
        id: "action-gym-3",
        title: "Maintain cleanliness",
        description: "Ensure you are clean before exercising. After workouts, perform Ghusl or Wudhu when needed, especially before prayer."
      },
      {
        id: "action-gym-4",
        title: "Do not waste time",
        description: "Use your time at the gym productively. The Prophet (PBUH) said that time is precious, so make your workouts purposeful."
      },
      {
        id: "action-gym-5",
        title: "Seek knowledge about fitness",
        description: "Learn proper exercise techniques and health practices. Gaining knowledge about maintaining health is part of Islamic teachings."
      }
    ],
    dua: {
      arabicText: "اللهم إني أسألك علماً نافعاً وعملاً صالحاً وقلباً خاشعاً",
      translation: "O Allah, I ask You for beneficial knowledge, righteous deeds, and a humble heart"
    }
  },

  leaving_home: {
    id: "leaving-home-001",
    contextName: "Leaving Home",
    actions: [
      {
        id: "action-leave-1",
        title: "Say Bismillah when leaving",
        description: "Recite 'Bismillah, tawakkaltu alallah' (In the name of Allah, I have put my trust in Allah) as you leave your home."
      },
      {
        id: "action-leave-2",
        title: "Close doors behind you",
        description: "The Sunnah is to close all doors properly when leaving home for security and to prevent harm from entering."
      },
      {
        id: "action-leave-3",
        title: "Turn off unnecessary lights",
        description: "Turn off lights and appliances that are not needed, as the Prophet (PBUH) encouraged not wasting resources."
      },
      {
        id: "action-leave-4",
        title: "Ensure family is safe",
        description: "Before leaving, ensure that family members are secure and know where you are going and when you will return."
      },
      {
        id: "action-leave-5",
        title: "Make dua for protection",
        description: "Recite the dua for leaving home, asking Allah to protect your family and property while you are away."
      }
    ],
    dua: {
      arabicText: "بسم الله توكلت على الله اللهم احفظ لي أهلي ومالي",
      translation: "In the name of Allah, I put my trust in Allah. O Allah, protect my family and possessions for me"
    }
  }
};

/**
 * Get Sunnah guidance by context key
 * @param {string} context - The context key (e.g., 'eating', 'sleeping')
 * @returns {Object|null} - The Sunnah guidance object or null if not found
 */
export function getSunnahByContext(context) {
  const normalizedContext = context.toLowerCase().trim();
  return sunnahDataSource[normalizedContext] || null;
}

/**
 * Get all available contexts
 * @returns {Array<string>} - List of available context keys
 */
export function getAvailableContexts() {
  return Object.keys(sunnahDataSource);
}
