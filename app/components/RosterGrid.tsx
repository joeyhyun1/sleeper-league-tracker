type TeamRoster = {
  ownerName: string;
  players: string[];
};

export default function RosterGrid({ teams }: { teams: TeamRoster[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {teams.map((team) => (
        <div
          key={team.ownerName}
          className="rounded-lg border border-gray-700 bg-gray-900 p-4"
        >
          <h2 className="mb-2 text-lg font-semibold text-white">
            {team.ownerName}
          </h2>
          <ul className="space-y-1 text-sm text-gray-300">
            {team.players.map((player) => (
              <li key={player}>{player}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}