import ResourcePage from "@/components/ResourcePage";
import { installationProcess } from "@/data/solar-content";

export const metadata = {
  title: `$installationProcess.tag — Aussieenergreen`,
  description: installationProcess.description,
};

export default function Page() {
  return <ResourcePage {...installationProcess} />;
}
