import CareerTimeline from "../components/CareerTimeline/CareerTimeline";
import { fetchConfigs } from "../actions/fetchConfigs";
import { careerRoles, careerSource, learningNotes } from "@/lib/career";

export const metadata = {
  title: "Career | Rakshit Nayak",
  description: "Rakshit Nayak’s software engineering experience and notes on what he’s learning.",
};

export default async function CareerPage() {
  const configs = await fetchConfigs();
  const career = configs.career ?? { source: careerSource, roles: careerRoles };
  return <CareerTimeline career={{ ...career, learning: career.learning ?? learningNotes }} />;
}
