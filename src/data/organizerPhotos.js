import jacobAnderson from "../assets/organizers/jacob_anderson-1.png";
import joshJones from "../assets/organizers/josh_jones.png";
import emmaJackson from "../assets/organizers/emmaline_jackson-e1773103369839.jpg";
import kandonCarter from "../assets/organizers/kandon_carter-2048x1362.png";
import michelleFuzari from "../assets/organizers/michelle_fuzari-768x1024.jpg";

const byName = new Map(
  [
    ["jacob anderson", jacobAnderson],
    ["josh jones", joshJones],
    ["emma jackson", emmaJackson],
    ["kandon carter", kandonCarter],
    ["michelle fuzari", michelleFuzari],
  ].map(([k, v]) => [k, v]),
);

export function getOrganizerPhoto(name) {
  if (!name || typeof name !== "string") return undefined;
  return byName.get(name.trim().toLowerCase());
}
