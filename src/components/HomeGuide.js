import Link from 'next/link';

// Homepage long-form content for the "geometry dash unblocked" query.
// Rendered statically (not lazy) so it is in the prerendered HTML.

const H2 = ({ id, children }) => (
  <h2 id={id} className="text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4 text-left scroll-mt-24">
    {children}
  </h2>
);

const P = ({ children }) => (
  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{children}</p>
);

const Table = ({ head, rows }) => (
  <div className="overflow-x-auto my-4">
    <table className="min-w-full text-sm border border-gray-200 dark:border-slate-600">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} className="px-3 py-2 text-left font-semibold bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-gray-900 dark:text-white">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j} className="px-3 py-2 align-top border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300">
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const A = ({ href, children }) => (
  <Link href={href} className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline">
    {children}
  </Link>
);

const faqs = [
  {
    q: 'Where can I play Geometry Dash unblocked?',
    a: 'Right here, in your browser. The game at the top of this page runs inside the tab, so there is no download, no APK and no account. It works on school Chromebooks, laptops and desktop PCs.',
  },
  {
    q: 'How do I unblock Geometry Dash at school?',
    a: "You don't need to install anything. Browser versions like this one usually load on networks that block app downloads. If your school's filter blocks the page itself, that's the school's decision. No site can promise to get past every filter, so play it at home or on a break instead.",
  },
  {
    q: 'Is this the full Geometry Dash game?',
    a: "No. The main game here is a fan-made Scratch remake with three levels (Golden Haze, Stereo Madness 2 and Space Battle). RobTop's full game has 21 official main levels plus millions of player-made levels, and it's sold on Steam, iOS and Android.",
  },
  {
    q: 'Is Geometry Dash safe for a 10-year-old?',
    a: 'The browser versions on this site have no chat, no sign-up and no downloads, just abstract shapes and music. The full game adds online player-made levels and comments, so parents may want to look at those settings.',
  },
  {
    q: 'What are the controls?',
    a: 'Press Space, W, the Up Arrow or click to jump. Hold the button to fly up in ship sections and let go to drop. Press R to restart a run quickly, and use the Left/Right arrows (or A/D) on the menu to pick a level.',
  },
  {
    q: 'Which version should I play first?',
    a: 'Start with the game at the top of this page. If you want harder official-style levels, try Geometry Dash SubZero or Meltdown. Wave Unblocked is the toughest one on the site.',
  },
];

export default function HomeGuide() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section className="mt-8 bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 text-left">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-left">
        Geometry Dash Unblocked: Play Free in Your Browser
      </h2>
      <P>
        <strong>Geometry Dash unblocked</strong> just means a version of Geometry Dash that runs in a normal browser tab. You don&apos;t install an app or a launcher, so it usually loads on school and work computers that block downloads. That&apos;s what the game at the top of this page is: press play and you&apos;re in, on a Chromebook, a laptop or a desktop PC.
      </P>
      <P>
        To be clear about what you&apos;re playing: the main game here is a <strong>fan-made Scratch remake</strong> by NormanTheGamer, based on RobTop Games&apos; original. It has three levels, <strong>Golden Haze</strong>, <strong>Stereo Madness 2</strong> and <strong>Space Battle</strong>, and switches between the cube and the ship, including upside-down gravity sections. The paid full game is much bigger. We cover the differences, and nine other versions you can play on this site, below.
      </P>

      <H2 id="controls">Controls</H2>
      <Table
        head={['Action', 'Keyboard', 'Mouse / touch']}
        rows={[
          ['Jump (cube)', 'Space, W or Up Arrow', 'Click / tap'],
          ['Fly up (ship)', 'Hold Space, W or Up Arrow', 'Hold click'],
          ['Drop (ship)', 'Let go', 'Let go'],
          ['Restart run', 'R', '-'],
          ['Pick a level (menu)', 'Left / Right arrows, or A / D', 'Click the arrows'],
        ]}
      />
      <P>
        Your icon moves forward on its own and never stops. The only thing you control is <em>when</em> you press, and for how long. Most early crashes in ship sections come from holding too long, so try short taps first.
      </P>

      <H2 id="versions">Every Geometry Dash version on this site</H2>
      <P>Each one runs in the browser with no download. Here&apos;s how they differ, so you can pick the right one:</P>
      <Table
        head={['Version', "What's different", 'Best for']}
        rows={[
          [<A key="a" href="/games/geometry-dash-subzero/">Geometry Dash SubZero</A>, 'Icy remake of the SubZero spin-off: Press Start, Nock Em, Power Trip', 'Official-style levels, a real challenge'],
          [<A key="b" href="/games/geometry-dash-subzero-hacked/">SubZero Hacked</A>, "The same three SubZero levels, but you can't die", 'Learning a level, seeing the ending'],
          [<A key="c" href="/games/geometry-dash-meltdown/">Geometry Dash Meltdown</A>, 'Fire-themed spin-off levels', 'A step up after the main game'],
          [<A key="d" href="/games/geometry-dash-world-toxic-factory/">Geometry Dash World: Toxic Factory</A>, 'Industrial-themed level in the World style', 'Short sessions'],
          [<A key="e" href="/games/geometry-dash-wave-unblocked/">Geometry Dash Wave</A>, 'Wave mode only: hold to go up diagonally, release to go down', 'Hardcore practice, the hardest on the site'],
          [<A key="f" href="/games/geometry-dash-2-2-unblocked/">Geometry Dash 2.2 Unblocked</A>, 'Levels with 2.2-era ideas', 'Players who already know the basics'],
          [<A key="g" href="/games/geometry-dash-cadenza/">Geometry Dash Cadenza</A>, 'Music-focused levels with tight rhythm timing', 'Rhythm fans'],
          [<A key="h" href="/games/geometry-dash-unblocked-76/">Geometry Dash Unblocked 76</A>, 'The version Unblocked Games 76 searchers look for, with a full strategy guide', 'School-network players'],
          [<A key="i" href="/games/geometry-dash-unblocked-66/">Geometry Dash Unblocked 66</A>, 'The version Unblocked Games 66 searchers look for', 'A different set of levels'],
        ]}
      />
      <P>
        Want them all in one list? See <A href="/all-games/">All Games</A>.
      </P>

      <H2 id="forms">The game forms</H2>
      <P>
        Portals switch your icon into a different form mid-level, and each form moves differently. The game above uses the cube and the ship. The other versions on this site, and the full game, add the rest:
      </P>
      <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-1 mb-4">
        <li><strong>Cube</strong>: tap to jump. One tap, one arc, no double jumps.</li>
        <li><strong>Ship</strong>: hold to climb, release to sink.</li>
        <li><strong>Ball</strong>: tap to flip gravity and roll on the ceiling.</li>
        <li><strong>UFO</strong>: each tap is a small flap upward.</li>
        <li><strong>Wave</strong>: hold for a diagonal climb, release for a diagonal drop. Very little room for error.</li>
        <li><strong>Robot</strong>: hold longer to jump higher.</li>
        <li><strong>Spider</strong>: tap to snap instantly between floor and ceiling.</li>
        <li><strong>Swing</strong> (added in 2.2): flips gravity in mid-air on every click.</li>
      </ul>

      <H2 id="full-game">Browser version vs. the full game</H2>
      <P>
        RobTop&apos;s full Geometry Dash, on Steam, iOS and Android, has <strong>21 official main levels</strong>. They run from Stereo Madness and Back On Track up to Demon levels like Clubstep, Theory of Everything 2 and Deadlocked, and the full game adds a level editor and millions of player-made levels. The free <em>Geometry Dash Lite</em> app has a smaller set. The browser versions here are fan remakes, so they are shorter. They&apos;re still a good way to learn the timing before you buy the real thing.
      </P>

      <H2 id="difficulty">Difficulty ratings, explained</H2>
      <P>
        Official levels are rated <strong>Auto, Easy, Normal, Hard, Harder, Insane</strong> and <strong>Demon</strong>. Demon levels are split again into Easy, Medium, Hard, Insane and Extreme Demon. Extreme Demons are the hardest player-made levels and are cleared by only a small number of players. On this site, the main game and Meltdown are the gentlest, SubZero and 2.2 are harder, and Wave is the hardest.
      </P>

      <H2 id="tips">Tips that actually help</H2>
      <ol className="list-decimal pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
        <li><strong>Play with the sound on.</strong> Obstacles are placed on the beat. Once you follow the music rather than the spikes, your timing gets far more consistent.</li>
        <li><strong>Watch your icon, not the background.</strong> The flashing colours are there to distract you. Look at the gap right in front of you.</li>
        <li><strong>Use short taps in the ship.</strong> Holding too long and hitting the ceiling is the most common crash.</li>
        <li><strong>Learn one section at a time.</strong> Notice where you die, restart with R, and repeat that spot until it feels automatic.</li>
        <li><strong>Practise a level with no deaths first.</strong> <A href="/games/geometry-dash-subzero-hacked/">SubZero Hacked</A> lets you see an entire level without crashing.</li>
        <li><strong>Take a break when you tilt.</strong> After a dozen fails in a row your timing gets worse, not better.</li>
      </ol>

      <H2 id="school">If it won&apos;t load at school</H2>
      <P>
        Each game loads in a single go, music included, so the first load can take several seconds on busy Wi-Fi. Wait for the progress bar, then click the green flag or the play button. If the page itself is blocked by your network, that&apos;s the filter doing its job, and we don&apos;t offer ways around it. The game will be here when you&apos;re at home.
      </P>

      <H2 id="faq">Frequently asked questions</H2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 text-left">{f.q}</h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
