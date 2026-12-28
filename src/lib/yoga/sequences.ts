export type SequenceStep = {
  name: string;
  sanskrit: string;
  seconds: number;
  cue: string;
};

export type YogaSequence = {
  id: string;
  name: string;
  line: string;
  minutes: number;
  steps: SequenceStep[];
};

export const YOGA_SEQUENCES: YogaSequence[] = [
  {
    id: "house",
    name: "House short",
    line: "Stand, fold, dog, warrior both sides, child, happy baby, rest.",
    minutes: 6,
    steps: [
      { name: "Mountain", sanskrit: "Tadasana", seconds: 30, cue: "Feet under hips. Soften the jaw. Stand as if the crown is lifted." },
      { name: "Forward fold", sanskrit: "Uttanasana", seconds: 40, cue: "Hinge at the hips. Knees soft. Let the head hang." },
      { name: "Down dog", sanskrit: "Adho Mukha Svanasana", seconds: 40, cue: "Hands root. Hips high. Pedal the heels if you need to." },
      { name: "Warrior II", sanskrit: "Virabhadrasana II", seconds: 35, cue: "Front knee over ankle. Gaze over the front hand." },
      { name: "Warrior II, other side", sanskrit: "Virabhadrasana II", seconds: 35, cue: "Same shape, other leg. Shoulders heavy." },
      { name: "Child", sanskrit: "Balasana", seconds: 40, cue: "Hips toward heels. Forehead rests. This is restore." },
      { name: "Happy baby", sanskrit: "Ananda Balasana", seconds: 40, cue: "On the back. Grab the outer feet or big toes. Knees toward the armpits." },
      { name: "Rest", sanskrit: "Savasana", seconds: 45, cue: "Lie down or sit. This is the pose." },
    ],
  },
  {
    id: "stress",
    name: "Stress land",
    line: "Floor work. Soft effort. For a nervous system that is loud.",
    minutes: 8,
    steps: [
      { name: "Mountain", sanskrit: "Tadasana", seconds: 25, cue: "Feel both feet. Unclench the hands." },
      { name: "Forward fold", sanskrit: "Uttanasana", seconds: 45, cue: "Hang. Bend the knees a lot if the back is shouting." },
      { name: "Child", sanskrit: "Balasana", seconds: 50, cue: "Forehead down. Long exhales." },
      { name: "Bound angle", sanskrit: "Baddha Konasana", seconds: 40, cue: "Soles together. Sit on a cushion if the hips float." },
      { name: "Reclined twist", sanskrit: "Jathara Parivartanasana", seconds: 35, cue: "Knees to the right. Both shoulders heavy." },
      { name: "Reclined twist, other side", sanskrit: "Jathara Parivartanasana", seconds: 35, cue: "Knees to the left. Soft jaw." },
      { name: "Happy baby", sanskrit: "Ananda Balasana", seconds: 40, cue: "Hold the feet. Rock a little if it helps." },
      { name: "Legs up the wall", sanskrit: "Viparita Karani", seconds: 60, cue: "Hips near a wall. Legs rest. If no wall, lie with calves on a chair." },
      { name: "Rest", sanskrit: "Savasana", seconds: 50, cue: "Nothing to improve." },
    ],
  },
  {
    id: "hips",
    name: "Hips",
    line: "Open and sit into the hip. Pad anything that floats.",
    minutes: 8,
    steps: [
      { name: "Mountain", sanskrit: "Tadasana", seconds: 20, cue: "Feet under hips. Soft knees." },
      { name: "Chair", sanskrit: "Utkatasana", seconds: 30, cue: "Sit into empty air. Weight in the heels." },
      { name: "Warrior II", sanskrit: "Virabhadrasana II", seconds: 35, cue: "Front knee tracks the second toe." },
      { name: "Warrior II, other side", sanskrit: "Virabhadrasana II", seconds: 35, cue: "Same work, other hip." },
      { name: "Bound angle", sanskrit: "Baddha Konasana", seconds: 40, cue: "Soles together. Do not shove the knees." },
      { name: "Pigeon", sanskrit: "Eka Pada Rajakapotasana", seconds: 40, cue: "Front shin across. Pad the hip if it floats." },
      { name: "Pigeon, other side", sanskrit: "Eka Pada Rajakapotasana", seconds: 40, cue: "Other shin. Same padding." },
      { name: "Happy baby", sanskrit: "Ananda Balasana", seconds: 40, cue: "Knees toward armpits. Tailbone heavy." },
      { name: "Child", sanskrit: "Balasana", seconds: 40, cue: "Hips toward heels." },
      { name: "Rest", sanskrit: "Savasana", seconds: 40, cue: "Let the hips be done." },
    ],
  },
  {
    id: "morning",
    name: "Morning stand",
    line: "Wake the legs and the breath. Not a workout class.",
    minutes: 7,
    steps: [
      { name: "Mountain", sanskrit: "Tadasana", seconds: 30, cue: "Stand before you reach for the phone." },
      { name: "Chair", sanskrit: "Utkatasana", seconds: 25, cue: "Sit back. Arms can rest at your sides." },
      { name: "Forward fold", sanskrit: "Uttanasana", seconds: 30, cue: "Hang. Shake the head no." },
      { name: "Down dog", sanskrit: "Adho Mukha Svanasana", seconds: 35, cue: "Pedal. This is wake, not performance." },
      { name: "Plank", sanskrit: "Phalakasana", seconds: 20, cue: "Knees down is still plank." },
      { name: "Down dog", sanskrit: "Adho Mukha Svanasana", seconds: 25, cue: "Hips high again." },
      { name: "Warrior II", sanskrit: "Virabhadrasana II", seconds: 30, cue: "Gaze over the front hand." },
      { name: "Warrior II, other side", sanskrit: "Virabhadrasana II", seconds: 30, cue: "Other side. Soft shoulders." },
      { name: "Mountain", sanskrit: "Tadasana", seconds: 25, cue: "Return. Feel the heat you made." },
      { name: "Rest", sanskrit: "Savasana", seconds: 30, cue: "Sit or lie for half a minute." },
    ],
  },
  {
    id: "evening",
    name: "Evening down",
    line: "Toward sleep. Pair with the dream sentence after.",
    minutes: 8,
    steps: [
      { name: "Child", sanskrit: "Balasana", seconds: 40, cue: "Lights low if you can." },
      { name: "Bound angle", sanskrit: "Baddha Konasana", seconds: 40, cue: "Sit on a cushion. Fold if the back likes it." },
      { name: "Forward fold", sanskrit: "Uttanasana", seconds: 35, cue: "Soft knees. Head heavy." },
      { name: "Reclined twist", sanskrit: "Jathara Parivartanasana", seconds: 40, cue: "Right side. Long exhales." },
      { name: "Reclined twist, other side", sanskrit: "Jathara Parivartanasana", seconds: 40, cue: "Left side." },
      { name: "Happy baby", sanskrit: "Ananda Balasana", seconds: 40, cue: "Easy hold. No yank." },
      { name: "Legs up the wall", sanskrit: "Viparita Karani", seconds: 70, cue: "Stay. This is the work." },
      { name: "Rest", sanskrit: "Savasana", seconds: 60, cue: "Then write tonight’s sentence in Dreams." },
    ],
  },
  {
    id: "strength",
    name: "Stay",
    line: "Muscle that holds. Stop if anything hurts.",
    minutes: 7,
    steps: [
      { name: "Mountain", sanskrit: "Tadasana", seconds: 20, cue: "Stand tall. Soft jaw." },
      { name: "Chair", sanskrit: "Utkatasana", seconds: 30, cue: "Heels heavy. Chest open." },
      { name: "Plank", sanskrit: "Phalakasana", seconds: 25, cue: "One line. Knees down as needed." },
      { name: "Down dog", sanskrit: "Adho Mukha Svanasana", seconds: 30, cue: "Push the floor. Hips high." },
      { name: "Warrior II", sanskrit: "Virabhadrasana II", seconds: 35, cue: "Front thigh works. Back leg long." },
      { name: "Warrior II, other side", sanskrit: "Virabhadrasana II", seconds: 35, cue: "Other leg. Same length." },
      { name: "Boat", sanskrit: "Navasana", seconds: 25, cue: "Sit bones. Knees bent is fine." },
      { name: "Plank", sanskrit: "Phalakasana", seconds: 20, cue: "Second pass. Quality over shaking." },
      { name: "Child", sanskrit: "Balasana", seconds: 35, cue: "Land." },
      { name: "Rest", sanskrit: "Savasana", seconds: 40, cue: "The hold is over." },
    ],
  },
  {
    id: "hamstrings",
    name: "Back of the legs",
    line: "Fold and lengthen. Soft knees beat a proud stretch.",
    minutes: 7,
    steps: [
      { name: "Mountain", sanskrit: "Tadasana", seconds: 20, cue: "Stand. Unlock the knees." },
      { name: "Forward fold", sanskrit: "Uttanasana", seconds: 45, cue: "Hinge. Head hangs. Knees as bent as they need." },
      { name: "Down dog", sanskrit: "Adho Mukha Svanasana", seconds: 40, cue: "Pedal one heel, then the other." },
      { name: "Triangle", sanskrit: "Trikonasana", seconds: 30, cue: "Hand to shin or a block. Open the chest." },
      { name: "Triangle, other side", sanskrit: "Trikonasana", seconds: 30, cue: "Other leg. Soft neck." },
      { name: "Wide-legged fold", sanskrit: "Prasarita Padottanasana", seconds: 40, cue: "Feet wide. Crown heavy." },
      { name: "Happy baby", sanskrit: "Ananda Balasana", seconds: 40, cue: "On the back. Outer feet or big toes." },
      { name: "Legs up the wall", sanskrit: "Viparita Karani", seconds: 50, cue: "Let the legs rest." },
      { name: "Rest", sanskrit: "Savasana", seconds: 40, cue: "Done." },
    ],
  },
  {
    id: "spine",
    name: "Spine",
    line: "Bend, lift, twist. Soft throat in bridge.",
    minutes: 7,
    steps: [
      { name: "Child", sanskrit: "Balasana", seconds: 30, cue: "Round the back gently." },
      { name: "Sphinx", sanskrit: "Salamba Bhujangasana", seconds: 30, cue: "Forearms down. Chest forward. Soft glutes." },
      { name: "Down dog", sanskrit: "Adho Mukha Svanasana", seconds: 30, cue: "Long back body." },
      { name: "Cobra-low", sanskrit: "Bhujangasana", seconds: 25, cue: "Hands under shoulders. Little lift. This is not a crunch." },
      { name: "Child", sanskrit: "Balasana", seconds: 25, cue: "Counter the lift." },
      { name: "Bridge", sanskrit: "Setu Bandhasana", seconds: 30, cue: "Feet under knees. Lift. Soft throat." },
      { name: "Reclined twist", sanskrit: "Jathara Parivartanasana", seconds: 30, cue: "Right." },
      { name: "Reclined twist, other side", sanskrit: "Jathara Parivartanasana", seconds: 30, cue: "Left." },
      { name: "Rest", sanskrit: "Savasana", seconds: 50, cue: "Spine quiet." },
    ],
  },
];

export function sequenceById(id: string) {
  return YOGA_SEQUENCES.find((s) => s.id === id) ?? YOGA_SEQUENCES[0];
}

export function sequenceSeconds(seq: YogaSequence) {
  return seq.steps.reduce((n, s) => n + s.seconds, 0);
}
