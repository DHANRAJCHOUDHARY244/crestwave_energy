import ResourcePage from "@/components/ResourcePage";
import { greenEnergyFuture } from "@/data/solar-content";

export const metadata = {
  title: `Energy Future — Aussieenergreen`,
  description: greenEnergyFuture.description,
};

export default function Page() {
  return <ResourcePage {...greenEnergyFuture} />;
}
