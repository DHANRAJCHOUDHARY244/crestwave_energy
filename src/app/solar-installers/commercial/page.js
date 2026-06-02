import ResourcePage from "@/components/ResourcePage";
import { installersCommercial } from "@/data/solar-content";

export const metadata = {
  title: `Commercial — Aussieenergreen`,
  description: installersCommercial.description,
};

export default function Page() {
  return <ResourcePage {...installersCommercial} />;
}
