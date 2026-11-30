import { createFileRoute } from "@tanstack/react-router";

import { headLanding, LandingServicio } from "@/components/site/LandingServicio";
import { landingPorRuta } from "@/content/landings";

/** Landing de especialidad: textos en `content/landings.ts`. */
const landing = landingPorRuta("/psicologa-autoestima-online");

export const Route = createFileRoute("/psicologa-autoestima-online")({
  head: () => headLanding(landing),
  component: () => <LandingServicio landing={landing} />,
});
