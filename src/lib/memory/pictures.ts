import {
  Anchor, Apple, Banana, Bell, Bike, Bird, Camera, Car, Carrot, Cat, Cherry, Clock, Cloud, Coffee,
  Crown, Dog, Feather, Fish, Flame, Flower2, Gem, Ghost, Gift, Guitar, Hammer, Heart, House,
  IceCreamCone, Key, Leaf, Lightbulb, Moon, Mountain, Pizza, Plane, Rabbit, Rocket, Sailboat,
  Scissors, Snail, Snowflake, Star, Sun, Tent, TreePine, Turtle, Umbrella, type LucideIcon,
} from "lucide-react";

export type Picture = { name: string; Icon: LucideIcon; color: string };

const RED = "#c0322b";
const ORANGE = "#c65a0a";
const GOLD = "#a87400";
const GREEN = "#1f7a4d";
const BLUE = "#1f63b5";
const PURPLE = "#6b3fc0";
const PINK = "#b82e78";
const SLATE = "#3d4a5c";

/** Pictures for the Pairs game. Colors help, but every shape is different too. */
export const PICTURES: Picture[] = [
  { name: "anchor", Icon: Anchor, color: SLATE },
  { name: "apple", Icon: Apple, color: RED },
  { name: "banana", Icon: Banana, color: GOLD },
  { name: "bell", Icon: Bell, color: GOLD },
  { name: "bike", Icon: Bike, color: BLUE },
  { name: "bird", Icon: Bird, color: BLUE },
  { name: "camera", Icon: Camera, color: SLATE },
  { name: "car", Icon: Car, color: RED },
  { name: "carrot", Icon: Carrot, color: ORANGE },
  { name: "cat", Icon: Cat, color: ORANGE },
  { name: "cherries", Icon: Cherry, color: PINK },
  { name: "clock", Icon: Clock, color: PURPLE },
  { name: "cloud", Icon: Cloud, color: BLUE },
  { name: "coffee", Icon: Coffee, color: ORANGE },
  { name: "crown", Icon: Crown, color: GOLD },
  { name: "dog", Icon: Dog, color: SLATE },
  { name: "feather", Icon: Feather, color: PURPLE },
  { name: "fish", Icon: Fish, color: BLUE },
  { name: "flame", Icon: Flame, color: ORANGE },
  { name: "flower", Icon: Flower2, color: PINK },
  { name: "gem", Icon: Gem, color: PURPLE },
  { name: "ghost", Icon: Ghost, color: SLATE },
  { name: "gift", Icon: Gift, color: PINK },
  { name: "guitar", Icon: Guitar, color: RED },
  { name: "hammer", Icon: Hammer, color: SLATE },
  { name: "heart", Icon: Heart, color: RED },
  { name: "house", Icon: House, color: GREEN },
  { name: "ice cream", Icon: IceCreamCone, color: PINK },
  { name: "key", Icon: Key, color: GOLD },
  { name: "leaf", Icon: Leaf, color: GREEN },
  { name: "light bulb", Icon: Lightbulb, color: GOLD },
  { name: "moon", Icon: Moon, color: PURPLE },
  { name: "mountain", Icon: Mountain, color: GREEN },
  { name: "pizza", Icon: Pizza, color: RED },
  { name: "plane", Icon: Plane, color: BLUE },
  { name: "rabbit", Icon: Rabbit, color: PINK },
  { name: "rocket", Icon: Rocket, color: PURPLE },
  { name: "sailboat", Icon: Sailboat, color: BLUE },
  { name: "scissors", Icon: Scissors, color: RED },
  { name: "snail", Icon: Snail, color: ORANGE },
  { name: "snowflake", Icon: Snowflake, color: BLUE },
  { name: "star", Icon: Star, color: GOLD },
  { name: "sun", Icon: Sun, color: ORANGE },
  { name: "tent", Icon: Tent, color: GREEN },
  { name: "tree", Icon: TreePine, color: GREEN },
  { name: "turtle", Icon: Turtle, color: GREEN },
  { name: "umbrella", Icon: Umbrella, color: PURPLE },
];
