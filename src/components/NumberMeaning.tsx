interface NumberMeaningProps {
  number: number;
}

const MEANINGS: Record<number, { title: string; traits: string[] }> = {
  1: {
    title: "The Leader",
    traits: ["Independent", "Original", "Ambitious", "Self-reliant", "Pioneering"]
  },
  2: {
    title: "The Peacemaker",
    traits: ["Diplomatic", "Sensitive", "Intuitive", "Cooperative", "Harmonious"]
  },
  3: {
    title: "The Communicator",
    traits: ["Creative", "Expressive", "Optimistic", "Social", "Artistic"]
  },
  4: {
    title: "The Builder",
    traits: ["Practical", "Organized", "Hardworking", "Disciplined", "Stable"]
  },
  5: {
    title: "The Freedom Seeker",
    traits: ["Adventurous", "Versatile", "Dynamic", "Progressive", "Curious"]
  },
  6: {
    title: "The Nurturer",
    traits: ["Responsible", "Loving", "Compassionate", "Family-oriented", "Harmonious"]
  },
  7: {
    title: "The Seeker",
    traits: ["Analytical", "Spiritual", "Introspective", "Wise", "Mystical"]
  },
  8: {
    title: "The Powerhouse",
    traits: ["Ambitious", "Authoritative", "Successful", "Materialistic", "Efficient"]
  },
  9: {
    title: "The Humanitarian",
    traits: ["Compassionate", "Selfless", "Generous", "Universal", "Romantic"]
  },
  11: {
    title: "Master Illuminator",
    traits: ["Intuitive", "Inspirational", "Idealistic", "Spiritual", "Visionary"]
  },
  22: {
    title: "Master Builder",
    traits: ["Powerful", "Practical", "Visionary", "Disciplined", "Ambitious"]
  },
  33: {
    title: "Master Teacher",
    traits: ["Nurturing", "Selfless", "Healing", "Compassionate", "Protective"]
  }
};

export function NumberMeaning({ number }: NumberMeaningProps) {
  const meaning = MEANINGS[number];
  
  if (!meaning) return null;

  return (
    <div className="bg-blue-50 rounded-xl p-4">
      <h3 className="font-semibold text-blue-800 mb-2">
        {number} - {meaning.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {meaning.traits.map((trait) => (
          <span
            key={trait}
            className="px-2 py-1 bg-white rounded-full text-xs text-blue-700"
          >
            {trait}
          </span>
        ))}
      </div>
    </div>
  );
}