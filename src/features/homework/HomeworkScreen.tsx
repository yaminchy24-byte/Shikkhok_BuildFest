import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, CheckCircle, AlertCircle, RefreshCw, GraduationCap, Flame, ArrowRight } from 'lucide-react';
import { useStore } from '../../store/useStore';

interface HomeworkScreenProps {
  language: 'bn' | 'en';
}

export const HomeworkScreen: React.FC<HomeworkScreenProps> = ({ language }) => {
  const { profile, logStudyTime } = useStore();
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [showResult, setShowResult] = useState(false);

  if (!profile) return null;

  // Handle mock upload selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const previewUrl = URL.createObjectURL(file);
      setFilePreview(previewUrl);
      startScanning();
    }
  };

  const startScanning = () => {
    setIsScanning(true);
    setScanProgress(0);
    setShowResult(false);

    // Simulate progress scanning
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsScanning(false);
            setShowResult(true);
            logStudyTime(0, 3); // 3 MCQs/Exercises solved
          }, 600);
          return 100;
        }
        return prev + 10;
      });
    }, 250);
  };

  const handleReset = () => {
    setFilePreview(null);
    setShowResult(false);
    setScanProgress(0);
  };

  // Mock Homework AI feedback
  const mockFeedback = {
    score: 85,
    extractedText: '$$\\frac{1}{2} + 0.25 = \\frac{1}{2} + \\frac{1}{5} = \\frac{5+2}{10} = \\frac{7}{10} = 0.7$$',
    mistakeHighlight: language === 'bn' 
      ? 'লাইন ২: দশমিক সংখ্যা ০.২৫-কে ভুল করে ১/৫ লেখা হয়েছে। সঠিক রূপান্তর হবে ১/৪।' 
      : 'Line 2: The decimal 0.25 was incorrectly converted to 1/5. The correct fraction is 1/4.',
    encouragement: language === 'bn'
      ? 'চমৎকার চেষ্টা আরিয়ান! ভগ্নাংশের যোগ এবং হর নির্ণয়ে লসাগু ব্যবহারের চমৎকার দক্ষতা দেখিয়েছ। শুধু দশমিক থেকে ভগ্নাংশে প্রকাশের নিয়মটি আর একবার রিভিশন দাও!'
      : 'Incredible attempt! You displayed excellent mastery of common denominators and LCD calculations. Just make sure to double check decimal conversions next time!',
    tips: [
      language === 'bn' ? 'মনে রাখবে: ০.২৫ = ২৫/১০০ = ১/৪' : 'Remember: 0.25 = 25/100 = 1/4',
      language === 'bn' ? 'এআই শিক্ষককে "দশমিক রূপান্তর" নিয়ে কুইজ কড়তে বলো।' : 'Ask AI Tutor to test you on decimals and fractions.',
    ]
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 max-w-4xl mx-auto p-2 font-sans"
    >
      {/* Title */}
      <div className="flex items-center space-x-3">
        <UploadCloud className="w-6 h-6 text-indigo-500 animate-float" />
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
            {language === 'bn' ? 'হোমওয়ার্ক মূল্যায়ন' : 'AI Homework Helper'}
          </span>
          <h2 className="text-xl font-extrabold text-slate-800 dark:text-white mt-0.5">
            {language === 'bn' ? 'হাতের লেখার হোমওয়ার্ক অ্যানালাইসিস' : 'Handwritten Homework Evaluation'}
          </h2>
        </div>
      </div>

      {/* Grid: Upload & Scanning Panel / Result Output */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Upload Column */}
        <div className="md:col-span-6 flex flex-col space-y-4">
          <div className="rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex-1 flex flex-col">
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block mb-4">
              {language === 'bn' ? 'হোমওয়ার্ক জমা দিন' : 'Upload Student Work'}
            </span>

            {!filePreview ? (
              /* Drag Drop Field */
              <label className="flex-1 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl flex flex-col items-center justify-center p-8 text-center cursor-pointer hover:bg-slate-50 transition-colors group">
                <UploadCloud className="w-12 h-12 text-slate-300 group-hover:text-indigo-500 transition-colors mb-3" />
                <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  {language === 'bn' ? 'হাতের লেখার ছবি নির্বাচন করুন' : 'Select Homework Image'}
                </h4>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                  PNG, JPG (e.g. math workspace equations)
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            ) : (
              /* File Preview container */
              <div className="relative flex-1 rounded-2xl border border-slate-100 overflow-hidden bg-slate-50 flex items-center justify-center min-h-[220px]">
                <img
                  src={filePreview}
                  alt="Homework preview"
                  className="max-h-[260px] object-contain"
                />

                {/* Animated laser scanning line */}
                {isScanning && (
                  <div className="absolute inset-0 bg-indigo-500/10 flex flex-col justify-between">
                    <motion.div
                      initial={{ y: 0 }}
                      animate={{ y: [0, 240, 0] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      className="h-1 bg-indigo-500 shadow-md shadow-indigo-500/50 w-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-indigo-200 text-indigo-600 font-extrabold text-[10px] shadow-sm flex items-center space-x-1.5 animate-pulse">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>OCR Scanning... {scanProgress}%</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Clear file button */}
                {!isScanning && (
                  <button
                    onClick={handleReset}
                    className="absolute top-3 right-3 bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 p-2 rounded-xl text-xs font-bold shadow-sm duo-btn-push"
                  >
                    {language === 'bn' ? 'ছবি পরিবর্তন' : 'Clear Image'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* AI Analysis Column */}
        <div className="md:col-span-6">
          <AnimatePresence mode="wait">
            {!showResult ? (
              /* Empty state before uploading */
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border-2 border-slate-100 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 text-center flex flex-col items-center justify-center h-full min-h-[300px]"
              >
                <div className="text-5xl animate-bounce">🤖</div>
                <h4 className="text-sm font-extrabold text-slate-700 dark:text-white mt-4">
                  {language === 'bn' ? 'এআই হোমওয়ার্ক মূল্যায়নের অপেক্ষায়' : 'Awaiting AI OCR Homework Evaluation'}
                </h4>
                <p className="text-xs leading-relaxed text-slate-400 dark:text-slate-500 mt-2 max-w-xs font-semibold">
                  {language === 'bn'
                    ? 'হাতের লেখার সমীকরণ বা বিজ্ঞান হোমওয়ার্কের ছবি আপলোড করুন। এআই সাথে সাথে নির্ভুলতা এবং ভুলগুলো হাইলাইট করে দেবে!'
                    : 'Upload a picture of your completed paper worksheet. The smart OCR parser will extract and evaluate formulas in seconds!'}
                </p>
              </motion.div>
            ) : (
              /* Results dashboard card */
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4"
              >
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block border-b border-slate-100 dark:border-slate-800 pb-2">
                  {language === 'bn' ? 'স্মার্ট এআই ফিডব্যাক' : 'Smart AI Evaluation'}
                </span>

                {/* Score visualization circular progress ring */}
                <div className="flex items-center space-x-4 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
                    {/* SVG Progress Circle */}
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        stroke="#f1f5f9"
                        strokeWidth="5"
                        fill="transparent"
                      />
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="26"
                        stroke="#10b981"
                        strokeWidth="5"
                        fill="transparent"
                        strokeDasharray={163.3}
                        initial={{ strokeDashoffset: 163.3 }}
                        animate={{ strokeDashoffset: 163.3 - (163.3 * mockFeedback.score) / 100 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      />
                    </svg>
                    <span className="absolute text-sm font-black text-slate-800 dark:text-emerald-400">
                      {mockFeedback.score}%
                    </span>
                  </div>

                  <div className="leading-tight">
                    <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">
                      {language === 'bn' ? 'দারুণ স্কোর!' : 'Excellent Work!'}
                    </h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold mt-0.5">
                      {language === 'bn' ? '১টি ভুল ছাড়া বাকি হিসাব চমৎকার হয়েছে' : '1 Minor conversion error caught'}
                    </p>
                  </div>
                </div>

                {/* Extracted OCR Workspace */}
                <div className="space-y-1.5 p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20">
                  <span className="text-[9px] font-extrabold text-indigo-500 uppercase tracking-widest block">
                    {language === 'bn' ? 'নিষ্কাশিত সমীকরণ (OCR Preview)' : 'Extracted Formulas (OCR Preview)'}
                  </span>
                  <div className="text-center py-2 overflow-x-auto text-sm font-semibold">
                    {mockFeedback.extractedText}
                  </div>
                </div>

                {/* Mistake Highlighter alert */}
                <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-red-50/50 border border-red-100 dark:bg-red-950/10 dark:border-red-950/20">
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <p className="text-[10px] font-bold text-red-700 dark:text-red-400 leading-normal">
                    {mockFeedback.mistakeHighlight}
                  </p>
                </div>

                {/* Encouragement constructive reinforcement */}
                <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-indigo-50/20 border border-indigo-100/50 dark:border-indigo-950/20">
                  <Flame className="w-5 h-5 text-indigo-500 animate-float flex-shrink-0" />
                  <div className="leading-relaxed">
                    <p className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      {language === 'bn' ? 'পরামর্শ ও উৎসাহ' : 'Constructive Feedback'}
                    </p>
                    <p className="text-[10px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed mt-0.5">
                      {mockFeedback.encouragement}
                    </p>
                  </div>
                </div>

                {/* Improvement suggestions */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">
                    {language === 'bn' ? 'উন্নতির পরবর্তী পদক্ষেপসমূহ' : 'AI Next Steps'}
                  </span>
                  <div className="space-y-1.5 pl-3">
                    {mockFeedback.tips.map((tip, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-500">
                        <ArrowRight className="w-3.5 h-3.5 text-indigo-500" />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
