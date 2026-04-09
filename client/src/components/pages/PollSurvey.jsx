import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import Button from "../ui/button";

const polls = [
  {
    question: "Which event should we host next month?",
    options: ["Hackathon", "Cultural Fest", "Sports Meet", "Workshop"],
  },
  {
    question: "Do you want more internship opportunities shared here?",
    options: ["Yes", "No", "Maybe"],
  },
];

export default function PollSurveyPage() {
  const [responses, setResponses] = useState({});
  const [votes, setVotes] = useState(
    polls.map((poll) => poll.options.map(() => 0))
  );

  const handleVote = (pollIndex, optionIndex) => {
    if (responses[pollIndex] !== undefined) return; // prevent re-voting

    const newResponses = { ...responses, [pollIndex]: optionIndex };
    setResponses(newResponses);

    const newVotes = [...votes];
    newVotes[pollIndex][optionIndex] += 1;
    setVotes(newVotes);
  };

  const getPercentage = (pollIndex, optionIndex) => {
    const totalVotes = votes[pollIndex].reduce((a, b) => a + b, 0);
    if (totalVotes === 0) return 0;
    return ((votes[pollIndex][optionIndex] / totalVotes) * 100).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6 md:p-12">
      <h1 className="text-4xl font-bold text-center text-purple-400 mb-10">
        📊 Polls & Surveys
      </h1>

      <div className="grid gap-8 max-w-3xl mx-auto">
        {polls.map((poll, pollIndex) => (
          <Card key={pollIndex} className="bg-gray-800 rounded-2xl shadow p-6">
            <CardContent>
              <h2 className="text-xl font-semibold text-purple-300 mb-4">
                {poll.question}
              </h2>
              <div className="space-y-3">
                {poll.options.map((option, optionIndex) => {
                  const voted = responses[pollIndex] !== undefined;
                  const isSelected = responses[pollIndex] === optionIndex;
                  return (
                    <Button
                      key={optionIndex}
                      onClick={() => handleVote(pollIndex, optionIndex)}
                      disabled={voted}
                      className={`w-full justify-between flex px-4 py-2 rounded-lg transition-all duration-200 text-left text-white border ${
                        isSelected
                        ? "bg-purple-600 border-purple-500"
                        : "bg-gray-700 hover:bg-purple-700 border-gray-600"
                      } ${voted ? "opacity-70 cursor-not-allowed" : ""}`}
                    >
                      <span>{option}</span>
                      {voted && (
                        <span className="text-sm text-purple-200">
                          {getPercentage(pollIndex, optionIndex)}%
                        </span>
                      )}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
