import Portfolio from "../components/Portfolio";
import content from "../data/content";
import services from "../data/services";

export default function Page() {
  return <Portfolio content={{ ...content, services: services.map(({ slug, keyword }) => ({ slug, keyword })) }} />;
}
