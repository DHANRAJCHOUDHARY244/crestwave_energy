import ResourcePage from "@/components/ResourcePage";
import { installersCommercial } from "@/data/solar-content";

export const metadata = {
  title: `Commercial — CrestWave Energy`,
  description: installersCommercial.description,
};

export default function Page() {
  return <ResourcePage {...installersCommercial} />;
}
