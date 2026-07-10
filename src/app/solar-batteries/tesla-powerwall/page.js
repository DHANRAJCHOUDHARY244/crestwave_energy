import ResourcePage from "@/components/ResourcePage";
import { teslaPowerwall } from "@/data/solar-content";

export const metadata = {
  title: `$teslaPowerwall.tag — CrestWave Energy`,
  description: teslaPowerwall.description,
};

export default function Page() {
  return <ResourcePage {...teslaPowerwall} />;
}
