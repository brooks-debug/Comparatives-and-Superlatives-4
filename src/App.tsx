import React, { useState } from "react";

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
// PASTE YOUR NEW WEBHOOK URL HERE:
const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwlx2Zi7_7hHRA5hxetXkEuqYC-fNp0VtayjB3c82UOXG118Ea1GIIS3pWRHq-gthcu/exec';
const APP_NAME = 'Comparatives & Superlatives Practice';
// ==========================================

type Question = {
  id: number;
  sentence: string;
  bold: string;
  answers: string[];
  explanation: string;
};

export default function ComparativesSuperlativesApp() {
  const questions: Question[] = [
    {
      id: 1,
      sentence: "I take the bus to work because it’s more quickly than going by car.",
      bold: "more quickly",
      answers: ["quicker"],
      explanation:
        "Use the comparative adjective 'quicker' after 'it’s'. We compare two ways of travelling: 'It’s quicker than going by car', not 'more quickly'.",
    },
    {
      id: 2,
      sentence: "Olga drives more carefully than Bill.",
      bold: "more carefully",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'Carefully' is an adverb, so the comparative form is 'more carefully'.",
    },
    {
      id: 3,
      sentence: "I prefer visiting Paris in winter. It’s less crowded than in summer.",
      bold: "less crowded",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'Less crowded' is the right comparative form for comparing winter and summer.",
    },
    {
      id: 4,
      sentence:
        "Now I’ve tried them on, these shoes are more comfortable that I thought they were going to be.",
      bold: "more comfortable that",
      answers: ["more comfortable than", "than"],
      explanation:
        "Use 'than' after a comparative adjective: 'more comfortable than'. 'That' is incorrect here.",
    },
    {
      id: 5,
      sentence: "In this photo, you look more young than your sister.",
      bold: "more young than",
      answers: ["younger than", "younger"],
      explanation:
        "'Young' is a short adjective, so we usually use '-er': 'younger than', not 'more young than'.",
    },
    {
      id: 6,
      sentence: "Black cabs in London are more expensive than other taxis.",
      bold: "more expensive than",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'Expensive' is a longer adjective, so we use 'more expensive than'.",
    },
    {
      id: 7,
      sentence: "Anne’s not as tall as Susie, but she’s thinner.",
      bold: "not as tall as",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'Not as ... as' is the right structure for this comparison.",
    },
    {
      id: 8,
      sentence: "German trains are moderner than British ones.",
      bold: "moderner than",
      answers: ["more modern than", "more modern"],
      explanation:
        "With 'modern', we normally use 'more modern', not 'moderner'.",
    },
    {
      id: 9,
      sentence: "I love riding my scooter, it’s more better than driving a car.",
      bold: "more better than",
      answers: ["better than", "better"],
      explanation:
        "'Better' is already the comparative form of 'good', so we do not say 'more better'.",
    },
    {
      id: 10,
      sentence:
        "Can you say that again more slowly, please? I didn’t understand a word!",
      bold: "more slowly",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'Slowly' is an adverb, so the comparative form is 'more slowly'.",
    },
    {
      id: 11,
      sentence:
        "It’s the most beautiful beach I’ve never been to. The sea looks amazing.",
      bold: "the most beautiful beach I’ve never been to",
      answers: ["the most beautiful beach i've ever been to", "i've ever been to", "ever"],
      explanation:
        "Use 'ever', not 'never'. The meaning is positive: 'the most beautiful beach I’ve ever been to'.",
    },
    {
      id: 12,
      sentence: "Sean’s the worse actor in the group, but he’s the best singer.",
      bold: "the worse actor",
      answers: ["the worst actor", "worst"],
      explanation:
        "Use the superlative 'the worst' here. 'Worse' is comparative; 'worst' is superlative.",
    },
    {
      id: 13,
      sentence: "What’s the nicest thing anyone’s ever said to you?",
      bold: "the nicest thing anyone’s ever said",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'The nicest' is the right superlative form here.",
    },
    {
      id: 14,
      sentence: "Personally, I think that Barcelona is the best city of the world.",
      bold: "the best city of the world",
      answers: ["the best city in the world", "in the world"],
      explanation:
        "We usually say 'the best ... in the world', not 'of the world'.",
    },
    {
      id: 15,
      sentence: "Which sofa is more cheaper? The blue one or the red one?",
      bold: "more cheaper",
      answers: ["cheaper", "which sofa is cheaper"],
      explanation:
        "Do not use 'more' with 'cheaper'. 'Cheaper' is already the comparative form.",
    },
    {
      id: 16,
      sentence: "I think we should take this case. It’s the biggest one that we have.",
      bold: "the biggest",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'The biggest' is the right superlative form for comparing all the cases.",
    },
    {
      id: 17,
      sentence: "It’s usually hoter here in June than it is in May.",
      bold: "hoter",
      answers: ["hotter"],
      explanation:
        "With short vowel + consonant spelling, we double the final consonant: 'hot' → 'hotter'.",
    },
    {
      id: 18,
      sentence: "Did you go to the same school than your brother?",
      bold: "the same school than",
      answers: ["the same school as", "as"],
      explanation:
        "Use 'the same ... as', not 'the same ... than'.",
    },
    {
      id: 19,
      sentence:
        "That restaurant over there is fantastic. It’s cheap and you can eat as much food as you like.",
      bold: "as much food as",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'As much ... as' is the right structure with the uncountable noun 'food'.",
    },
    {
      id: 20,
      sentence: "It took me ages to walk there. It was further than I thought.",
      bold: "further than",
      answers: ["OK", "ok", "Ok", "Okay", "okay", "correct", "check"],
      explanation:
        "This is correct. 'Further than I thought' is acceptable here when talking about distance.",
    },
  ];

  const normalize = (text: string) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[’']/g, "'")
      .replace(/\s+/g, " ")
      .replace(/^it is /, "")
      .replace(/^it's /, "")
      .replace(/^its /, "")
      .replace(/^the answer is /, "")
      .replace(/^answer: /, "")
      .replace(/^\u2713$/, "ok")
      .replace(/^okay$/, "ok")
      .replace(/^ok$/, "ok");

  const [responses, setResponses] = useState<Record<number, string>>(
    Object.fromEntries(questions.map((q) => [q.id, ""]))
  );
  
  const [started, setStarted] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [group, setGroup] = useState("");
  
  // Webhook submission states
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const isCorrect = (question: Question, value: string) => {
    const user = normalize(value);
    if (!user) return false;
    return question.answers.some((answer: string) => normalize(answer) === user);
  };

  const score = questions.filter((q: Question) => isCorrect(q, responses[q.id])).length;
  const answeredCount = questions.filter((q: Question) => responses[q.id].trim() !== "").length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  const fillExample = "Focus only on the highlighted phrase. Write OK if it is correct. Do not rewrite the whole sentence.";

  // Function to handle checking answers and sending data to the spreadsheet
  const handleCheckAnswers = async () => {
    setIsSubmitting(true);
    const finalScore = questions.filter((q: Question) => isCorrect(q, responses[q.id])).length;
    const percentage = ((finalScore / questions.length) * 100).toFixed(0) + '%';

    // Only attempt to send if the Webhook URL has been configured
    if (GOOGLE_WEBHOOK_URL && !GOOGLE_WEBHOOK_URL.includes('YOUR_NEW_SCRIPT_ID_HERE')) {
      const formData = new FormData();
      formData.append('appName', APP_NAME);
      formData.append('studentName', studentName);
      formData.append('group', group || 'N/A');
      formData.append('score', String(finalScore));
      formData.append('total', String(questions.length));
      formData.append('percentage', percentage);

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { 
          method: 'POST', 
          mode: 'no-cors', 
          body: formData 
        });
        setSubmitStatus('success');
      } catch (e) {
        setSubmitStatus('error');
      }
    }
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900 p-4 md:p-8">
        <div className="max-w-3xl mx-auto pt-8 md:pt-16">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-200 bg-slate-50 px-6 md:px-8 py-6">
              <div className="inline-block rounded-full bg-slate-800 text-white px-3 py-1 text-sm font-medium mb-3">
                Grammar Practice
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                Comparatives and Superlatives
              </h1>
              <p className="mt-3 text-base md:text-lg text-slate-600 max-w-2xl leading-7">
                Read each sentence carefully. Look only at the highlighted phrase. Write <span className="font-semibold text-slate-800">OK</span> if it is correct, or type the corrected phrase only.
              </p>
            </div>

            <div className="px-6 md:px-8 py-6 md:py-8 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h2 className="text-lg font-semibold mb-3">Example</h2>
                <div className="space-y-3 text-base leading-7 text-slate-700">
                  <p>
                    I take the bus to work because it’s <mark className="bg-yellow-200 px-1 rounded font-semibold text-slate-900">more quickly</mark> than going by car.
                  </p>
                  <p><span className="font-medium">Your answer:</span> quicker</p>
                  <p>
                    Olga drives <mark className="bg-yellow-200 px-1 rounded font-semibold text-slate-900">more carefully</mark> than Bill.
                  </p>
                  <p><span className="font-medium">Your answer:</span> OK</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Student name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Type your full name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Class / Group <span className="text-slate-400 normal-case font-normal ml-2 text-xs">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={group}
                    onChange={(e) => setGroup(e.target.value)}
                    placeholder="e.g. Embraer 3"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-slate-400"
                  />
                </div>
              </div>

              <div className="flex justify-start mt-6">
                <button
                  onClick={() => setStarted(true)}
                  disabled={!studentName.trim()}
                  className="rounded-xl bg-slate-800 text-white px-6 py-3 font-medium hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Start Practice
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 md:mb-8">
          <div className="inline-block rounded-full bg-slate-800 text-white px-3 py-1 text-sm font-medium mb-3">
            Grammar Practice
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Comparatives and Superlatives
              </h1>
              <p className="mt-3 text-base md:text-lg text-slate-600 max-w-3xl leading-7">
                Read each sentence. Write <span className="font-semibold">OK</span> if the highlighted phrase is correct, or write the corrected phrase only.
              </p>
              <p className="mt-2 text-sm text-slate-500">{fillExample}</p>
            </div>
            <div className="text-sm text-slate-600 md:text-right">
              <div className="font-bold text-slate-800 text-base">{studentName.trim()}</div>
              {group && <div className="text-slate-500">{group}</div>}
              <div className="mt-1">{answeredCount} of {questions.length} answered</div>
            </div>
          </div>

          <div className="rounded-full bg-slate-200 h-3 overflow-hidden border border-slate-300">
            <div
              className="h-full bg-slate-700 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="mt-2 text-sm text-slate-600">Progress: {progressPercent}%</div>
        </div>

        <div className="grid gap-4">
          {questions.map((q: Question) => {
            const correct = isCorrect(q, responses[q.id]);
            const showFeedback = submitted;

            return (
              <div
                key={q.id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 md:p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-semibold">
                    {q.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-base md:text-lg leading-7">
                      {q.sentence.includes(q.bold) ? (
                        <>
                          {q.sentence.split(q.bold)[0]}
                          <mark className="bg-yellow-200 px-1 rounded font-semibold text-slate-900">
                            {q.bold}
                          </mark>
                          {q.sentence.split(q.bold).slice(1).join(q.bold)}
                        </>
                      ) : (
                        q.sentence
                      )}
                    </p>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Your answer
                      </label>
                      <input
                        type="text"
                        value={responses[q.id]}
                        onChange={(e) =>
                          setResponses((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        disabled={submitted}
                        placeholder="Type OK or the correction"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:ring-2 focus:ring-slate-400 disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>

                    {showFeedback && (
                      <div
                        className={`mt-4 rounded-xl p-4 border ${
                          correct
                            ? "bg-green-50 border-green-200"
                            : "bg-red-50 border-red-200"
                        }`}
                      >
                        <div className="font-semibold mb-2 flex items-center gap-2">
                          {correct ? "✅ Correct" : "❌ Not quite"}
                        </div>
                        {!correct && (
                          <p className="text-sm md:text-base mb-2">
                            <span className="font-medium">Expected answer:</span>{" "}
                            {q.answers[0] === "OK" ? "OK" : q.answers[0]}
                          </p>
                        )}
                        <p className="text-sm md:text-base text-slate-700">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="sticky bottom-4 mt-8">
          <div className="bg-white/95 backdrop-blur rounded-2xl border border-slate-200 shadow-lg p-4 md:p-5 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div>
              <div className="text-sm text-slate-500">Final Score</div>
              <div className="text-2xl font-bold flex items-center gap-3">
                {submitted ? `${score} / ${questions.length}` : "—"}
                {submitStatus === 'success' && (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-300 px-2 py-1 rounded-full shadow-sm">
                    ✓ Saved to Gradebook
                  </span>
                )}
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={handleCheckAnswers}
                disabled={isSubmitting || submitted}
                className="rounded-xl bg-slate-800 text-white px-5 py-3 font-medium hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Saving Results...' : 'Check answers & Submit'}
              </button>
              <button
                onClick={() => {
                  setResponses(Object.fromEntries(questions.map((q) => [q.id, ""])));
                  setSubmitted(false);
                  setSubmitStatus(null);
                }}
                className="rounded-xl border border-slate-300 px-5 py-3 font-medium bg-white hover:bg-slate-50"
              >
                Reset answers
              </button>
              <button
                onClick={() => {
                  setStarted(false);
                  setSubmitted(false);
                  setSubmitStatus(null);
                }}
                className="rounded-xl border border-slate-300 px-5 py-3 font-medium bg-white hover:bg-slate-50"
              >
                Back to start
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}