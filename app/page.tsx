import RosterGrid from "./components/RosterGrid";

const LEAGUE_ID = "1316871651899502592";

import { cacheLife } from "next/cache";

export default async function Home() {
  "use cache";
  // TODO (you): fetch /rosters and /users for LEAGUE_ID,
  // match owner_id to user_id, and build this array.

  const res = await fetch(`https://api.sleeper.app/v1/league/${LEAGUE_ID}/rosters`);
  const rosters = await res.json();

  const userRes = await fetch(
    `https://api.sleeper.app/v1/league/${LEAGUE_ID}/users`
  );
  const users = await userRes.json();

  let userNames: { [key: number]: string } = {};

  // Map owner_id to owner name
  for (const user of users) {
    const userId = user.user_id;
    const ownerName = user.display_name;
    userNames[userId] = ownerName;

  }


  const teams = rosters.map((roster: any) => ({
    ownerName: userNames[roster.owner_id] || "Unknown Owner",
    players: roster.players,
  }));


  return (
    <main className="min-h-screen bg-gray-950 p-8">
      <h1 className="mb-6 text-3xl font-bold text-white">Harpers Scholars</h1>
      <RosterGrid teams={teams} />
    </main>
  );
}