import {useState} from "react";
import {quizQuestion} from "../data/fakeData";

export default function MCQQuestion() {
    const [selected, setSelected] = useState<number | null>(null);
    const [submitted, setSubmitted] = useState(false);

    const isCorrect = submitted && selected === quizQuestion.correctIndex;
    const isWrong = submitted && selected !== quizQuestion.correctIndex;

    const handleSubmit = () => {
        if (selected !== null) setSubmitted(true);
    };

    const handleReset = () => {
        setSelected(null);
        setSubmitted(false);
    };

    return (
        <section
            className="max-w-xl mx-auto rounded-2xl border border-gray-200 bg-white shadow-sm p-5"
        >
            <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                    {quizQuestion.question}
                </h2>
                <p className="text-xs text-gray-500 mt-1">Выбери один вариант</p>
            </div>

            <fieldset className="space-y-2" aria-describedby="mcq-desc">
                <legend id="mcq-desc" className="sr-only">
                    Варианты ответа
                </legend>

                {quizQuestion.options.map((opt, index) => {
                    const isSelected = selected === index;
                    const isRightAnswer = submitted && index === quizQuestion.correctIndex;
                    const isSelectedWrong = isWrong && isSelected;

                    return (
                        <label
                            key={index}
                            className={[
                                "flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition",
                                "hover:border-cyan-300 hover:bg-cyan-50/50",
                                isSelected ? "ring-2 ring-cyan-300 border-cyan-300 bg-cyan-50" : "",
                                isRightAnswer ? "border-green-400 bg-green-50" : "",
                                isSelectedWrong ? "border-red-400 bg-red-50" : "",
                            ].join(" ")}
                        >
                            <input
                                type="radio"
                                name="mcq"
                                className="sr-only"
                                checked={isSelected}
                                onChange={() => {
                                    setSelected(index);
                                    setSubmitted(false);
                                }}
                            />
                            <span
                                className={[
                                    "grid place-items-center w-5 h-5 rounded-full border",
                                    isSelected ? "bg-cyan-600 border-cyan-600" : "border-gray-300",
                                ].join(" ")}
                            >
                {isSelected ? (
                    <svg viewBox="0 0 24 24" className="w-3 h-3 fill-white">
                        <circle cx="12" cy="12" r="10"/>
                    </svg>
                ) : null}
              </span>

                            <span className="flex-1 text-sm text-gray-900">{opt}</span>

                            {isRightAnswer && (
                                <span
                                    className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800"
                                >
                  Верно
                </span>
                            )}
                            {isSelectedWrong && (
                                <span
                                    className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700"
                                >
                  Неверно
                </span>
                            )}
                        </label>
                    );
                })}
            </fieldset>

            <div className="mt-4 flex items-center gap-3">
                <button
                    onClick={handleSubmit}
                    disabled={selected === null || submitted}
                    className={[
                        "px-4 py-2 rounded-lg text-white font-medium transition",
                        "bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed",
                    ].join(" ")}
                >
                    Проверить
                </button>

                <button
                    onClick={handleReset}
                    disabled={selected === null && !submitted}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Сбросить
                </button>

                <span
                    className="ml-auto text-sm font-semibold"
                >
          {submitted &&
              (isCorrect ? (
                  <span className="text-green-600">Верно 🎉</span>
              ) : (
                  <span className="text-red-600">
                Неверно. Правильный ответ:{" "}
                      <b>{quizQuestion.options[quizQuestion.correctIndex]}</b>
              </span>
              ))}
        </span>
            </div>
        </section>
    );
}
