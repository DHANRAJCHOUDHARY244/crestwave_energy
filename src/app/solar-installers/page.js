import ResourcePage from "@/components/ResourcePage";
import { localInstallers } from "@/data/solar-content";

export const metadata = {
  title: `$localInstallers.tag — Aussieenergreen`,
  description: localInstallers.description,
};

export default function Page() {
  return <ResourcePage {...localInstallers} />;
}
