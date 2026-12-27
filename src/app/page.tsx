import { HomeHero } from "@/components/sections/HomeHero";
import { HomeProjects } from "@/components/sections/HomeProjects";
import { HomeAbout } from "@/components/sections/HomeAbout";
import { HomeExperience } from "@/components/sections/HomeExperience";
import { HomeCertifications } from "@/components/sections/HomeCertifications";
import { HomeContactCta } from "@/components/sections/HomeContactCta";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeProjects />
      <HomeAbout />
      <HomeExperience />
      <HomeCertifications />
      <HomeContactCta />
    </>
  );
}
