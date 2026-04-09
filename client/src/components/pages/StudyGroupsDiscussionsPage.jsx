import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import Button from "../ui/button";

export default function StudyGroupsDiscussionsPage() {
  const [groups, setGroups] = useState([
    {
      id: 1,
      title: "UPSC Prep Group",
      description: "Let's discuss strategies, resources, and doubts!",
      replies: ["Start with NCERT!", "Anyone using Vision IAS notes?"],
    },
    {
      id: 2,
      title: "Web Dev Learners",
      description: "Beginner to Pro – HTML, CSS, JS, React & beyond!",
      replies: ["Tailwind or Bootstrap?", "Best YouTube channels?"],
    },
  ]);

  const [newGroup, setNewGroup] = useState({ title: "", description: "" });
  const [replyText, setReplyText] = useState("");
  const [activeGroupId, setActiveGroupId] = useState(null);

  const handleCreateGroup = () => {
    if (!newGroup.title || !newGroup.description) return;
    const newEntry = {
      ...newGroup,
      id: groups.length + 1,
      replies: [],
    };
    setGroups([newEntry, ...groups]);
    setNewGroup({ title: "", description: "" });
  };

  const handleReply = (groupId) => {
    if (!replyText.trim()) return;

    const updatedGroups = groups.map((group) =>
      group.id === groupId
        ? { ...group, replies: [...group.replies, replyText] }
        : group
    );

    setGroups(updatedGroups);
    setReplyText("");
    setActiveGroupId(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-12">
      <h1 className="text-4xl font-bold text-center text-purple-400 mb-10">
        📚 Study Groups & Discussions
      </h1>

      {/* Create Group */}
      <div className="max-w-2xl mx-auto mb-12 bg-gray-800 p-6 rounded-xl shadow space-y-4">
        <h2 className="text-xl font-semibold text-purple-300">Create New Group</h2>
        <input
          type="text"
          placeholder="Group Title"
          className="w-full p-2 rounded bg-gray-700 text-white"
          value={newGroup.title}
          onChange={(e) => setNewGroup({ ...newGroup, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="w-full p-2 rounded bg-gray-700 text-white"
          rows={3}
          value={newGroup.description}
          onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
        />
        <Button
          onClick={handleCreateGroup}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white"
        >
          Create Group
        </Button>
      </div>

      {/* Groups Display */}
      <div className="grid gap-6 max-w-4xl mx-auto">
        {groups.map((group) => (
          <Card
            key={group.id}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-md transform transition-transform hover:scale-105"
          >
            <CardContent className="p-6">
              <h3 className="text-2xl font-semibold text-purple-300 mb-2">
                {group.title}
              </h3>
              <p className="text-gray-400 mb-4">{group.description}</p>

              <div className="bg-gray-700 p-4 rounded mb-4">
                <p className="text-sm text-gray-300 mb-2">Replies:</p>
                {group.replies.length > 0 ? (
                  <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                    {group.replies.map((reply, index) => (
                      <li key={index}>{reply}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500">No replies yet.</p>
                )}
              </div>

              {activeGroupId === group.id ? (
                <div className="space-y-2">
                  <textarea
                    rows={2}
                    className="w-full bg-gray-700 p-2 rounded text-white"
                    placeholder="Type your reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleReply(group.id)}
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      Post Reply
                    </Button>
                    <Button
                      onClick={() => {
                        setReplyText("");
                        setActiveGroupId(null);
                      }}
                      className="bg-gray-600 text-white"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  onClick={() => setActiveGroupId(group.id)}
                  className="text-sm bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Join & Discuss
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
