import { Syllabus, Subject } from '../types';

export const mockSyllabus: Syllabus = {
  '5': [
    {
      id: 'math-5',
      name: 'Mathematics',
      nameBn: 'গণিত',
      icon: 'Calculator',
      color: 'indigo',
      accentColor: 'indigo-500',
      progress: 45,
      chapters: [
        {
          id: 'fractions',
          title: 'Fractions and Decimals',
          titleBn: 'ভগ্নাংশ ও দশমিক',
          summary: 'Fractions represent parts of a whole. A fraction consists of a numerator (top number) and a denominator (bottom number). Decimals are another way of representing parts of a whole using a base-10 system.',
          summaryBn: 'ভগ্নাংশ একটি সমূহের বা পূর্ণ অংশের অংশবিশেষ নির্দেশ করে। ভগ্নাংশের দুটি অংশ থাকে: লব (উপরের সংখ্যা) এবং হর (নিচের সংখ্যা)। দশমিক হলো ১০-ভিত্তিক সংখ্যা পদ্ধতি ব্যবহার করে ভগ্নাংশ প্রকাশের অন্য একটি মাধ্যম।',
          highlights: [
            'Proper fractions: Numerator is smaller than denominator (e.g., 2/3).',
            'Improper fractions: Numerator is larger than or equal to denominator (e.g., 5/4).',
            'Mixed numbers: Combinations of a whole number and a proper fraction (e.g., 1 1/2).',
            'Adding and subtracting fractions requires finding a Common Denominator.'
          ],
          highlightsBn: [
            'প্রকৃত ভগ্নাংশ: লব হর অপেক্ষা ছোট হয় (যেমন: ২/৩)।',
            'অপ্রকৃত ভগ্নাংশ: লব হর অপেক্ষা বড় বা সমান হয় (যেমন: ৫/৪)।',
            'মিশ্র ভগ্নাংশ: একটি পূর্ণ সংখ্যা এবং একটি প্রকৃত ভগ্নাংশের সমষ্টি (যেমন: ১ ১/২)।',
            'ভগ্নাংশের যোগ ও বিয়োগের জন্য একটি সমহর বা লসাগু বের করা প্রয়োজন।'
          ],
          formulas: [
            '\\text{Fraction} = \\frac{\\text{Numerator}}{\\text{Denominator}}',
            '\\frac{a}{b} + \\frac{c}{b} = \\frac{a + c}{b}',
            '\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}'
          ],
          mcqs: [
            {
              id: 'q1',
              question: 'Which of the following is a proper fraction? (নিচের কোনটি প্রকৃত ভগ্নাংশ?)',
              options: ['5/3', '3/4', '7/5', '9/4'],
              correctAnswer: 1,
              explanation: 'A proper fraction has a numerator smaller than its denominator. In 3/4, 3 is less than 4, so it is a proper fraction.'
            },
            {
              id: 'q2',
              question: 'What is 0.25 written as a fraction? (০.২৫-কে ভগ্নাংশে প্রকাশ করলে কত হবে?)',
              options: ['1/2', '1/5', '1/4', '3/4'],
              correctAnswer: 2,
              explanation: '0.25 = 25/100. Simplifying 25/100 by dividing both numerator and denominator by 25 gives 1/4.'
            }
          ],
          conceptCards: [
            {
              id: 'cc1',
              title: 'Visualizing Fractions',
              description: 'Think of a circular pizza cut into 4 equal slices. If you eat 1 slice, you have eaten 1/4 of the pizza, and 3/4 of the pizza is left.',
              illustrationType: 'math'
            },
            {
              id: 'cc2',
              title: 'The Role of Denominator',
              description: 'The denominator tells you how many equal parts the whole has been divided into. A larger denominator means each individual part is smaller.',
              illustrationType: 'math'
            }
          ],
          revisionTips: [
            'Always simplify your fractions to the lowest terms.',
            'Remember: 1/4 is equal to 0.25, 1/2 is equal to 0.5, and 3/4 is equal to 0.75.'
          ],
          revisionTipsBn: [
            'ভগ্নাংশকে সবসময় লঘিষ্ঠ আকারে (কাটাকাটি করে ছোট করা) প্রকাশ করবে।',
            'মনে রেখো: ১/৪ = ০.২৫, ১/২ = ০.৫, এবং ৩/৪ = ০.৭৫।'
          ]
        },
        {
          id: 'lcm-gcd',
          title: 'Multiples and Factors (LCM & GCD)',
          titleBn: 'গুণিতক ও গুণনীয়ক (লসাগু ও গসাগু)',
          summary: 'Factors are numbers we multiply together to get another number. Multiples are what we get after multiplying a number by an integer. LCM is the Least Common Multiple, and GCD is the Greatest Common Divisor.',
          summaryBn: 'গুণনীয়ক হলো এমন সংখ্যা যা দিয়ে অন্য একটি সংখ্যাকে নিঃশেষে ভাগ করা যায়। গুণিতক হলো একটি সংখ্যাকে অন্য যেকোনো পূর্ণসংখ্যা দিয়ে গুণ করে প্রাপ্ত মান। লসাগু হলো লঘিষ্ঠ সাধারণ গুণিতক এবং গসাগু হলো গরিষ্ঠ সাধারণ গুণনীয়ক।',
          highlights: [
            'Prime number: A number with exactly two factors (1 and itself).',
            'LCM is used to find common time periods or write fractions with common denominators.',
            'GCD is used to divide things into the largest possible equal groups.'
          ],
          highlightsBn: [
            'মৌলিক সংখ্যা: যে সংখ্যার কেবল দুটি গুণনীয়ক থাকে (১ এবং ঐ সংখ্যাটি নিজে)।',
            'লসাগু ব্যবহার করা হয় সাধারণ সময়কাল বের করতে কিংবা ভগ্নাংশের যোগ-বিয়োগের জন্য হর সমান করতে।',
            'গসাগু ব্যবহার করা হয় জিনিসপত্রকে সবচেয়ে বড় সমান দলে ভাগ করার জন্য।'
          ],
          formulas: [
            '\\text{LCM}(a, b) \\times \\text{GCD}(a, b) = a \\times b'
          ],
          mcqs: [
            {
              id: 'q1-lcm',
              question: 'What is the LCM of 4 and 6? (৪ এবং ৬ এর লসাগু কত?)',
              options: ['2', '12', '24', '10'],
              correctAnswer: 1,
              explanation: 'Multiples of 4 are 4, 8, 12, 16... Multiples of 6 are 6, 12, 18... The smallest multiple they have in common is 12.'
            }
          ],
          conceptCards: [
            {
              id: 'cc1-lcm',
              title: 'Prime Numbers',
              description: 'Numbers like 2, 3, 5, 7, 11, 13 have no divisors other than 1 and themselves. 2 is the only even prime number!',
              illustrationType: 'math'
            }
          ],
          revisionTips: [
            'To find the LCM, list the multiples of each number until you find the first match.',
            'To find the GCD, list the factors of each number and select the largest common factor.'
          ],
          revisionTipsBn: [
            'লসাগু বের করতে প্রতিটি সংখ্যার গুণিতকগুলো লিখে প্রথম মিলটি খুঁজে বের করো।',
            'গসাগু বের করতে গুণনীয়কগুলোর তালিকা করে সবচেয়ে বড় সাধারণ গুণনীয়কটি বেছে নাও।'
          ]
        }
      ]
    },
    {
      id: 'science-5',
      name: 'Science',
      nameBn: 'বিজ্ঞান',
      icon: 'Atom',
      color: 'emerald',
      accentColor: 'emerald-500',
      progress: 60,
      chapters: [
        {
          id: 'photosynthesis',
          title: 'Photosynthesis and Plants',
          titleBn: 'সালোকসংশ্লেষণ ও উদ্ভিদ',
          summary: 'Photosynthesis is the process by which green plants utilize sunlight, carbon dioxide from the air, and water from the soil to synthesize food (glucose) and release oxygen.',
          summaryBn: 'সালোকসংশ্লেষণ হলো এমন একটি জৈব-রাসায়নিক প্রক্রিয়া যার মাধ্যমে সবুজ উদ্ভিদ সূর্যালোক, বায়ুমণ্ডলের কার্বন ডাই-অক্সাইড এবং মাটি থেকে সংগৃহীত পানি ব্যবহার করে খাদ্য (গ্লুকোজ) তৈরি করে এবং উপজাত হিসেবে অক্সিজেন বাতাসে ছেড়ে দেয়।',
          highlights: [
            'Chlorophyll: The green pigment in plant leaves that absorbs solar energy.',
            'Stomata: Tiny pores on leaves where carbon dioxide enters and oxygen exits.',
            'Light reaction and dark reaction are the two primary phases.',
            'Plants act as the primary producers in the ecosystem.'
          ],
          highlightsBn: [
            'ক্লোরোফিল: উদ্ভিদের পাতার সবুজ রঞ্জক পদার্থ যা সৌরশক্তি শোষণ করে।',
            'পত্ররন্ধ্র: পাতার গায়ে থাকা অতি ক্ষুদ্র ছিদ্র যার মধ্য দিয়ে কার্বন ডাই-অক্সাইড প্রবেশ করে ও অক্সিজেন বের হয়।',
            'আলোক পর্যায় এবং অন্ধকার পর্যায় হলো সালোকসংশ্লেষণের দুটি প্রধান পর্যায়।',
            'উদ্ভিদ বাস্তুতন্ত্রে প্রাথমিক উৎপাদক হিসেবে কাজ করে।'
          ],
          formulas: [
            '6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{Light, Chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2'
          ],
          mcqs: [
            {
              id: 'q1-sc',
              question: 'Which gas is released during photosynthesis? (সালোকসংশ্লেষণের সময় কোন গ্যাসটি নির্গত হয়?)',
              options: ['Carbon Dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'],
              correctAnswer: 1,
              explanation: 'During photosynthesis, water and carbon dioxide react to produce glucose and oxygen. Oxygen (O2) is released as a byproduct into the atmosphere.'
            },
            {
              id: 'q2-sc',
              question: 'What is the green pigment in leaves called? (পাতার সবুজ রঞ্জক পদার্থকে কী বলা হয়?)',
              options: ['Hemoglobin', 'Chlorophyll', 'Melanin', 'Carotene'],
              correctAnswer: 1,
              explanation: 'Chlorophyll is the pigment inside chloroplasts that gives leaves their green color and traps light energy for photosynthesis.'
            }
          ],
          conceptCards: [
            {
              id: 'cc-ph1',
              title: 'The Food Factory of Plants',
              description: 'Leaves are called the food factories of plants because photosynthesis takes place entirely in the chloroplasts present in leaf cells.',
              illustrationType: 'science'
            },
            {
              id: 'cc-ph2',
              title: 'Curious Stomata',
              description: 'Under a microscope, stomata look like tiny lips. They open to breathe in Carbon Dioxide and close at night to prevent water loss!',
              illustrationType: 'science'
            }
          ],
          revisionTips: [
            'Memorize the chemical equation of photosynthesis. It is one of the most fundamental reactions in biology.',
            'Remember: Sunlight and Chlorophyll are essential catalysts, not reactants.'
          ],
          revisionTipsBn: [
            'সালোকসংশ্লেষণের রাসায়নিক সমীকরণটি মুখস্থ রাখবে। এটি জীববিজ্ঞানের অন্যতম মৌলিক বিক্রিয়া।',
            'মনে রেখো: সূর্যালোক এবং ক্লোরোফিল হলো প্রয়োজনীয় প্রভাবক, বিক্রিয়ক নয়।'
          ]
        }
      ]
    }
  ],
  '8': [
    {
      id: 'math-8',
      name: 'Mathematics',
      nameBn: 'গণিত',
      icon: 'Calculator',
      color: 'indigo',
      accentColor: 'indigo-500',
      progress: 30,
      chapters: [
        {
          id: 'algebra-8',
          title: 'Algebraic Formulas and Applications',
          titleBn: 'বীজগণিতীয় সূত্রাবলী ও প্রয়োগ',
          summary: 'Algebraic formulas represent standard relations between algebraic variables. These equations simplify complex calculations and help in expanding and factoring polynomials.',
          summaryBn: 'বীজগণিতীয় সূত্রাবলী বীজগণিতীয় চলকগুলোর মধ্যে নির্দিষ্ট সম্পর্ক প্রকাশ করে। এই সূত্রগুলো জটিল হিসাব সহজ করে এবং বহুপদী রাশির সম্প্রসারণ ও উৎপাদকে বিশ্লেষণে সাহায্য করে।',
          highlights: [
            'Square formulas: Used to find the squares of binomial expressions.',
            'Difference of squares formula: (a^2 - b^2) = (a - b)(a + b).',
            'Cube formulas are used for cubing binomial sums and differences.'
          ],
          highlightsBn: [
            'বর্গ সূত্রাবলী: দ্বিপদী রাশির বর্গের মান নির্ণয়ে ব্যবহৃত হয়।',
            'বর্গের অন্তরের সূত্র: (a^2 - b^2) = (a - b)(a + b)।',
            'ঘন সূত্রাবলী দ্বিপদী রাশির যোগ ও বিয়োগের ঘনফল নির্ণয়ে সাহায্য করে।'
          ],
          formulas: [
            '(a + b)^2 = a^2 + 2ab + b^2',
            '(a - b)^2 = a^2 - 2ab + b^2',
            'a^2 - b^2 = (a + b)(a - b)',
            '(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3'
          ],
          mcqs: [
            {
              id: 'q1-alg',
              question: 'If a+b=5 and ab=6, what is the value of a^2 + b^2? (যদি a+b=৫ এবং ab=৬ হয়, তবে a^2 + b^2 এর মান কত?)',
              options: ['13', '25', '19', '37'],
              correctAnswer: 0,
              explanation: 'Using the formula: a^2 + b^2 = (a+b)^2 - 2ab. Substituting values: (5)^2 - 2(6) = 25 - 12 = 13.'
            }
          ],
          conceptCards: [
            {
              id: 'cc-alg1',
              title: 'Visualizing (a+b)^2',
              description: 'Draw a large square of side (a+b). Divide it into four parts: one square of area a^2, one square of area b^2, and two rectangles of area ab. The sum of all four parts equals a^2 + 2ab + b^2!',
              illustrationType: 'math'
            }
          ],
          revisionTips: [
            'Practice converting algebraic terms back and forth using expansion and factorization.',
            'Pay close attention to signs (+ and -) when expanding cubic equations.'
          ],
          revisionTipsBn: [
            'সম্প্রসারণ এবং উৎপাদকে বিশ্লেষণ ব্যবহার করে বীজগণিতীয় রাশিসমূহ রূপান্তরের অনুশীলন করো।',
            'ঘন সমীকরণ সম্প্রসারণের সময় চিহ্নের (+ এবং -) প্রতি বিশেষ সতর্ক থাকো।'
          ]
        }
      ]
    }
  ],
  '10': [
    {
      id: 'physics-10',
      name: 'Physics',
      nameBn: 'পদার্থবিজ্ঞান',
      icon: 'Atom',
      color: 'emerald',
      accentColor: 'emerald-500',
      progress: 75,
      chapters: [
        {
          id: 'force-motion',
          title: 'Force and Laws of Motion',
          titleBn: 'বল ও গতিসূত্র',
          summary: 'Force is an external influence capable of changing the state of rest or motion of a body. Sir Isaac Newton formulated three fundamental laws of motion which describe the relation between a body and the forces acting upon it.',
          summaryBn: 'বল হলো এমন একটি বাহ্যিক প্রভাব যা কোনো স্থির বস্তুকে গতিশীল বা গতিশীল বস্তুকে স্থির করতে বা তার গতির পরিবর্তন করতে সাহায্য করে। স্যার আইজাক নিউটন তিনটি গতিসূত্র প্রণয়ন করেছেন যা বস্তুর গতি ও প্রযুক্ত বলের মধ্যকার সম্পর্ক ব্যাখ্যা করে।',
          highlights: [
            'Newton\'s 1st Law (Inertia): A body remains at rest or moves in a straight line with constant speed unless acted upon by a net force.',
            'Newton\'s 2nd Law (F=ma): Acceleration is proportional to force and inversely proportional to mass.',
            'Newton\'s 3rd Law: For every action, there is an equal and opposite reaction.',
            'Momentum: Product of mass and velocity (p = mv).'
          ],
          highlightsBn: [
            'নিউটনের ১ম সূত্র (জড়তা): বাহ্যিক বল প্রয়োগ না করলে স্থির বস্তু চিরকাল স্থির এবং গতিশীল বস্তু সুষম দ্রুতিতে সরলরেখায় চলতে থাকে।',
            'নিউটনের ২য় সূত্র (F=ma): বস্তুর ভরবেগের পরিবর্তনের হার তার উপর প্রযুক্ত বলের সমানুপাতিক।',
            'নিউটনের ৩য় সূত্র: প্রত্যেক ক্রিয়ারই একটি সমান ও বিপরীত প্রতিক্রিয়া আছে।',
            'ভরবেগ: বস্তুর ভর ও বেগের গুণফল (p = mv)।'
          ],
          formulas: [
            'F = ma',
            'p = mv',
            'F = G \\frac{m_1 m_2}{d^2}',
            'v = u + at',
            's = ut + \\frac{1}{2}at^2'
          ],
          mcqs: [
            {
              id: 'q1-phy',
              question: 'Which law of Newton gives the qualitative definition of force (Inertia)? (নিউটনের কোন সূত্রটি বলের গুণগত সংজ্ঞা বা জড়তা প্রদান করে?)',
              options: ['First Law', 'Second Law', 'Third Law', 'Law of Gravitation'],
              correctAnswer: 0,
              explanation: 'Newton\'s First Law of Motion states that an object will remain at rest or in uniform motion unless acted upon by an external force. This introduces the concept of inertia and provides a qualitative definition of force.'
            },
            {
              id: 'q2-phy',
              question: 'A force of 10N is applied to a mass of 2kg. What is the acceleration? (২ কেজি ভরের বস্তুতে ১০ নিউটন বল প্রয়োগ করা হলো। ত্বরণ কত?)',
              options: ['20 m/s^2', '5 m/s^2', '0.2 m/s^2', '12 m/s^2'],
              correctAnswer: 1,
              explanation: 'Using F = ma, we get a = F/m. Substituting values: a = 10N / 2kg = 5 m/s^2.'
            }
          ],
          conceptCards: [
            {
              id: 'cc-phy1',
              title: 'What is Inertia?',
              description: 'Inertia is the inherent tendency of an object to resist changes in its state of motion. Passengers falling forward when a moving bus brakes suddenly is a classic example of inertia of motion!',
              illustrationType: 'science'
            },
            {
              id: 'cc-phy2',
              title: 'Action and Reaction',
              description: 'When you release a blown balloon, the air rushes downwards (action), pushing the balloon upwards (reaction). This is how rockets blast off into space!',
              illustrationType: 'science'
            }
          ],
          revisionTips: [
            'Be careful with units: Force is in Newtons (N), mass in kilograms (kg), acceleration in m/s^2.',
            'Remember: Acceleration is always in the direction of the net force.'
          ],
          revisionTipsBn: [
            'এককগুলোর প্রতি খেয়াল রাখবে: বল নিউটন (N), ভর কিলোগ্রাম (kg), এবং ত্বরণ m/s^2 এককে মাপা হয়।',
            'মনে রেখো: ত্বরণ সবসময় প্রযুক্ত বলের দিকেই ঘটে থাকে।'
          ]
        }
      ]
    }
  ]
};

// Fallback generator for unconfigured grades to prevent application crashes
export function getSubjectsForGrade(grade: string): Subject[] {
  if (mockSyllabus[grade]) {
    return mockSyllabus[grade];
  }

  // Generate sensible standard subjects for other grades
  return [
    {
      id: `math-${grade}`,
      name: 'Mathematics',
      nameBn: 'গণিত',
      icon: 'Calculator',
      color: 'indigo',
      accentColor: 'indigo-500',
      progress: 10,
      chapters: [
        {
          id: `intro-math-${grade}`,
          title: 'Numbers and Equations',
          titleBn: 'সংখ্যা ও সমীকরণ',
          summary: 'Introduction to foundational mathematics, counting systems, and standard operational laws.',
          summaryBn: 'মৌলিক গণিত, গণনা পদ্ধতি এবং সাধারণ প্রক্রিয়াগত নিয়মাবলীর পরিচিতি।',
          highlights: ['Basic numeric operations', 'Order of operations (BODMAS)', 'Simple equation systems'],
          highlightsBn: ['মৌলিক গাণিতিক প্রক্রিয়া', 'সরল করার নিয়ম (BODMAS)', 'সহজ সমীকরণ পদ্ধতি'],
          formulas: ['a + b = b + a', 'a \\times (b + c) = a \\times b + a \\times c'],
          mcqs: [
            {
              id: 'q1-gen',
              question: 'What is 5 + 3 * 2? (৫ + ৩ * ২ এর মান কত?)',
              options: ['16', '11', '13', '10'],
              correctAnswer: 1,
              explanation: 'Following BODMAS, multiplication comes first. 3 * 2 = 6. Then addition: 5 + 6 = 11.'
            }
          ],
          conceptCards: [
            {
              id: 'cc-gen1',
              title: 'BODMAS Rule',
              description: 'BODMAS stands for Brackets, Orders, Division/Multiplication, Addition/Subtraction. Perform operations left to right in this order!',
              illustrationType: 'math'
            }
          ],
          revisionTips: ['Always perform calculations step-by-step', 'Check the multiplication signs carefully'],
          revisionTipsBn: ['সবসময় ধাপে ধাপে হিসাব করবে', 'গুণ ও ভাগের চিহ্নের প্রতি বিশেষ সতর্ক থাকো']
        }
      ]
    },
    {
      id: `science-${grade}`,
      name: 'Science',
      nameBn: 'বিজ্ঞান',
      icon: 'Atom',
      color: 'emerald',
      accentColor: 'emerald-500',
      progress: 0,
      chapters: [
        {
          id: `intro-sci-${grade}`,
          title: 'The World Around Us',
          titleBn: 'আমাদের চারপাশের বিশ্ব',
          summary: 'An exploration of natural sciences, living organisms, and the environment.',
          summaryBn: 'প্রাকৃতিক বিজ্ঞান, জীবজগৎ এবং আমাদের চারপাশের পরিবেশ সম্পর্কে একটি সাধারণ অনুসন্ধান।',
          highlights: ['Living vs non-living things', 'Basics of climate and weather', 'The environment'],
          highlightsBn: ['জীব ও জড় বস্তুর পার্থক্য', 'আবহাওয়া ও জলবায়ু পরিচিতি', 'পরিবেশের উপাদান'],
          formulas: ['\\text{Water} = \\text{H}_2\\text{O}'],
          mcqs: [
            {
              id: 'q1-gen-sc',
              question: 'Which of the following is a living thing? (নিচের কোনটি জীব?)',
              options: ['Stone (পাথর)', 'Tree (গাছ)', 'Water (পানি)', 'Car (গাড়ি)'],
              correctAnswer: 1,
              explanation: 'Trees are living things as they can grow, breathe, and reproduce. Water, stones, and cars are non-living.'
            }
          ],
          conceptCards: [
            {
              id: 'cc-gen-sc1',
              title: 'What makes something living?',
              description: 'Living things grow, respond to stimulus, breathe, reproduce, and require energy to survive.',
              illustrationType: 'science'
            }
          ],
          revisionTips: ['Observe plants and animals around you to connect with biological concepts!'],
          revisionTipsBn: ['বাস্তব জীবজগতের সাথে বিজ্ঞানের তত্ত্ব মেলানোর জন্য চারপাশের গাছপালা ও পশুপাখি পর্যবেক্ষণ করো!']
        }
      ]
    }
  ];
}
