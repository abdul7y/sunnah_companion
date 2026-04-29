/**
 * Seeds initial Sunnah data into PostgreSQL.
 * Must match the current in-memory datasource in src/datasources/sunnahDataSource.js
 */

import { getPostgresPool } from "../db/postgresPool.js";
import { logger } from "../utils/logger.js";

const seedData = [
  {
    context: {
      id: "eating-001",
      contextKey: "eating",
      contextName: "Eating"
    },
    actions: [
      {
        id: "action-eating-1",
        title: "Bismillah (Begin with the name of Allah)",
        description:
          "Always begin eating by saying 'Bismillah' (In the name of Allah). This is a Sunnah recommended by the Prophet Muhammad (PBUH) and shows gratitude to Allah for the sustenance provided."
      },
      {
        id: "action-eating-2",
        title: "Use your right hand",
        description:
          "The Sunnah is to eat with the right hand, as the right hand is reserved for eating and receiving blessings in Islamic culture."
      },
      {
        id: "action-eating-3",
        title: "Eat from what is nearest to you",
        description:
          "Eat from the portion of food that is closest to you rather than reaching across to distant portions."
      },
      {
        id: "action-eating-4",
        title: "Do not overeat",
        description:
          "The Prophet (PBUH) taught moderation in eating. Fill only one-third of your stomach with food, one-third with drink, and leave one-third empty."
      },
      {
        id: "action-eating-5",
        title: "Say Alhamdulillah after eating",
        description:
          "After finishing your meal, praise Allah by saying 'Alhamdulillah' (All praise is due to Allah) to show gratitude for the meal."
      }
    ],
    dua: {
      arabicText: "الحمد لله الذي أطعمنا وسقانا وجعلنا من المسلمين",
      translation:
        "All praise is due to Allah who has given us food and drink, and made us among the Muslims"
    }
  },

  {
    context: {
      id: "sleeping-001",
      contextKey: "sleeping",
      contextName: "Sleeping"
    },
    actions: [
      {
        id: "action-sleep-1",
        title: "Perform Wudhu before bed",
        description:
          "It is Sunnah to perform ablution (Wudhu) before sleeping as mentioned in authentic hadith, which ensures spiritual cleanliness."
      },
      {
        id: "action-sleep-2",
        title: "Sleep on your right side",
        description:
          "Sleep on your right side with your right hand as a pillow, facing the direction of the Qibla (towards Mecca) if possible."
      },
      {
        id: "action-sleep-3",
        title: "Read Quranic verses and protective surahs",
        description:
          "Read Ayat-ul-Kursi and the last three surahs of the Quran (Al-Ikhlas, Al-Falaq, and An-Nas) before sleep for spiritual protection."
      },
      {
        id: "action-sleep-4",
        title: "Recite Dhikr (remembrance of Allah)",
        description:
          "Perform Tasbih, Tahmid, and Takbir 33 times each as the Prophet (PBUH) taught, to remember Allah before sleep."
      },
      {
        id: "action-sleep-5",
        title: "Make dua for protection",
        description:
          "Recite the specific dua for sleep asking Allah for protection through the night and peaceful rest."
      }
    ],
    dua: {
      arabicText: "اللهم باسمك أموت وأحيا",
      translation: "O Allah, in Your name I die and I live"
    }
  },

  {
    context: {
      id: "traveling-001",
      contextKey: "traveling",
      contextName: "Traveling"
    },
    actions: [
      {
        id: "action-travel-1",
        title: "Perform Ghusl (full ablution) if possible",
        description:
          "Before embarking on a journey, perform Ghusl to start the journey in a state of ritual purity if circumstances permit."
      },
      {
        id: "action-travel-2",
        title: "Seek permission and inform others",
        description:
          "Inform family members about your journey, estimated time of return, and ensure they know your destination for safety."
      },
      {
        id: "action-travel-3",
        title: "Travel in pairs or groups",
        description:
          "The Sunnah encourages traveling in groups when possible, as the Prophet (PBUH) said 'One rider is a devil, two riders are both devils, and three are travelers.'"
      },
      {
        id: "action-travel-4",
        title: "Make dua for safe travel",
        description:
          "Recite the dua for traveling and ask Allah for safety, guidance, and blessings throughout your journey."
      },
      {
        id: "action-travel-5",
        title: "Maintain prayer during travel",
        description:
          "Continue praying on time during your journey. You may shorten Zuhr, Asr, and Isha prayers during travel (combining them if needed)."
      }
    ],
    dua: {
      arabicText:
        "اللهم إني أسألك في سفري هذا البر والتقوى ومن العمل ما ترضى اللهم هون علينا سفرنا هذا واطو عنا بعده",
      translation:
        "O Allah, I ask You for righteousness and piety in this journey, and I ask You for deeds that You are pleased with. O Allah, make this journey easy for us and shorten its distance for us"
    }
  },

  {
    context: {
      id: "gym-001",
      contextKey: "gym",
      contextName: "Gym / Physical Exercise"
    },
    actions: [
      {
        id: "action-gym-1",
        title: "Begin with Bismillah",
        description:
          "Start your workout with the intention to strengthen your body in order to serve Allah and His creation better."
      },
      {
        id: "action-gym-2",
        title: "Exercise in moderation",
        description:
          "The Sunnah teaches moderation in all affairs. Exercise regularly but avoid exhausting yourself excessively."
      },
      {
        id: "action-gym-3",
        title: "Maintain cleanliness",
        description:
          "Ensure you are clean before exercising. After workouts, perform Ghusl or Wudhu when needed, especially before prayer."
      },
      {
        id: "action-gym-4",
        title: "Do not waste time",
        description:
          "Use your time at the gym productively. The Prophet (PBUH) said that time is precious, so make your workouts purposeful."
      },
      {
        id: "action-gym-5",
        title: "Seek knowledge about fitness",
        description:
          "Learn proper exercise techniques and health practices. Gaining knowledge about maintaining health is part of Islamic teachings."
      }
    ],
    dua: {
      arabicText: "اللهم إني أسألك علماً نافعاً وعملاً صالحاً وقلباً خاشعاً",
      translation:
        "O Allah, I ask You for beneficial knowledge, righteous deeds, and a humble heart"
    }
  },

  {
    context: {
      id: "leaving-home-001",
      contextKey: "leaving_home",
      contextName: "Leaving Home"
    },
    actions: [
      {
        id: "action-leave-1",
        title: "Say Bismillah when leaving",
        description:
          "Recite 'Bismillah, tawakkaltu alallah' (In the name of Allah, I have put my trust in Allah) as you leave your home."
      },
      {
        id: "action-leave-2",
        title: "Close doors behind you",
        description:
          "The Sunnah is to close all doors properly when leaving home for security and to prevent harm from entering."
      },
      {
        id: "action-leave-3",
        title: "Turn off unnecessary lights",
        description:
          "Turn off lights and appliances that are not needed, as the Prophet (PBUH) encouraged not wasting resources."
      },
      {
        id: "action-leave-4",
        title: "Ensure family is safe",
        description:
          "Before leaving, ensure that family members are secure and know where you are going and when you will return."
      },
      {
        id: "action-leave-5",
        title: "Make dua for protection",
        description:
          "Recite the dua for leaving home, asking Allah to protect your family and property while you are away."
      }
    ],
    dua: {
      arabicText: "بسم الله توكلت على الله اللهم احفظ لي أهلي ومالي",
      translation:
        "In the name of Allah, I put my trust in Allah. O Allah, protect my family and possessions for me"
    }
  }
];

function toInsertContext({ id, contextKey, contextName }) {
  return [id, contextKey, contextName];
}

async function seed() {
  const pool = getPostgresPool();
  const client = await pool.connect();

  try {
    logger.info("Seeding Sunnah data into PostgreSQL...");

    await client.query("BEGIN");

    for (const item of seedData) {
      const [contextId, contextKey, contextName] = toInsertContext(item.context);

      await client.query(
        `
        INSERT INTO contexts (id, context_key, context_name)
        VALUES ($1, $2, $3)
        ON CONFLICT (id)
        DO UPDATE SET context_key = EXCLUDED.context_key, context_name = EXCLUDED.context_name
        `,
        [contextId, contextKey, contextName]
      );

      // Actions
      for (const action of item.actions) {
        await client.query(
          `
          INSERT INTO actions (id, context_id, title, description)
          VALUES ($1, $2, $3, $4)
          ON CONFLICT (id)
          DO UPDATE SET
            context_id = EXCLUDED.context_id,
            title = EXCLUDED.title,
            description = EXCLUDED.description
          `,
          [action.id, contextId, action.title, action.description]
        );
      }

      // Dua
      await client.query(
        `
        INSERT INTO duas (context_id, arabic_text, translation)
        VALUES ($1, $2, $3)
        ON CONFLICT (context_id)
        DO UPDATE SET
          arabic_text = EXCLUDED.arabic_text,
          translation = EXCLUDED.translation
        `,
        [contextId, item.dua.arabicText, item.dua.translation]
      );
    }

    await client.query("COMMIT");
    logger.info("Seed completed successfully.");
  } catch (err) {
    await client.query("ROLLBACK");
    logger.error({ err }, "Seed failed");
    throw err;
  } finally {
    client.release();
  }
}

seed()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
