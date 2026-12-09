// Open Reach content: six regional campaigns (30 missions), repeatable jobs, cruise signals, consequences, souvenirs,
// regional reward gear. Pure data (no three.js). Design: docs/OPEN_REACH.md §7–9. Step vocabulary: game/orrunner.js.
import { ITEMS, ITEM } from './items.js';

// ---------------- people ----------------
export const PEOPLE = {
  juno: { name: 'Juno Pike', role: 'Recovery tug Small Favor', region: 'cinder' },
  lamplighter: { name: 'Orrin Lamb, "Lamplighter"', role: 'Lantern Guild dispatch', region: 'cinder' },
  sefa: { name: 'Sefa Mbeki', role: 'Shift foreman, Hask Deep', region: 'cinder' },
  ines: { name: 'Dr. Ines Halloran', role: 'Surgeon, Ward Seven', region: 'tidewell' },
  pim: { name: 'Pim Arkady', role: 'Power skiff engineer', region: 'tidewell' },
  kett: { name: 'Kett Varo', role: 'Drake handler, Ember Bazaar', region: 'drakon' },
  asha: { name: 'Asha Linde', role: 'Veil-runner, Prism Market', region: 'glasswind' },
  wren: { name: 'Wren Calder', role: 'Corsair pilot who wants out', region: 'hollow' },
  marsh: { name: 'Captain Odile Marsh', role: 'Liner Long Way Round', region: 'cradle' }
};

// ---------------- regions ----------------
// opensAfter: original mission number (1-based) that must be done; 24 = the original ending
export const REGIONS = [
  { id: 'cinder', sys: 'cinder', title: 'THE MISSING SHIFT', opensAfter: 5, giver: 'BRANN', color: '#ffb347',
    intro: [['BRANN', 'Kid. A freighter just docked with a full hold and nobody in the bunks. The whole night shift from Hask is gone. Come see.']] },
  { id: 'tidewell', sys: 'tidewell', title: 'THE MOVING HARBOR', opensAfter: 9, giver: 'REYES', color: '#6dff9a',
    intro: [['REYES', 'Pilot. The storm took Ward Seven off its mooring last night. A hospital, adrift. I need eyes on the berth.']] },
  { id: 'drakon', sys: 'drakon', title: 'THE LAST BROOD', opensAfter: 13, giver: 'KETT', color: '#ff6a3c',
    intro: [['KETT', 'You killed their mother. I used to sell her children\'s scales. Neither of us gets to feel clean. The young ones are still answering her roost. Something is calling them.']] },
  { id: 'glasswind', sys: 'glasswind', title: 'THE UNSENT LETTERS', opensAfter: 18, giver: 'ASHA', color: '#c77dff',
    intro: [['ASHA', 'You brought the archive out of Whisperfrost. Did you see what was behind it? Mail. Three hundred years of it. Nobody ever got their letters.']] },
  { id: 'hollow', sys: 'hollow', title: 'COLOURS DOWN', opensAfter: 21, giver: 'WREN', color: '#ff4a5a',
    intro: [['WREN', 'Kestrel, this is the gunboat Second Thoughts. We\'re Corsairs. Were. With the Queen dead, the King\'s leash is slipping. Some of us want out. Help us?']] },
  { id: 'cradle', sys: 'cradle', title: 'THE FIRST LANE', opensAfter: 24, giver: 'MARSH', color: '#5fe3ff',
    intro: [['ECHO', 'The lane is lit, DASH. And everyone in the Reach wants to use it at once.'], ['MARSH', 'Captain Marsh, liner Long Way Round. We are stuck in your lane mouth with nine hundred passengers. Help, please.']] }
];
export const REGION = {};
for (const r of REGIONS) REGION[r.id] = r;

// ---------------- missions ----------------
const M = [];
function mission(region, n, id, title, brief, steps, reward) { M.push({ region, n, id, title, brief, steps, reward: reward || {} }); }

// === System 1 — Cinder Verge: The Missing Shift ===
mission('cinder', 1, 'or1', 'The Empty Berth', 'A freighter docked at Cinderhold with a full hold and empty bunks. Walk it with Brann.', [
  { type: 'dock', at: 'cinderhold', text: 'Dock at Cinderhold Docks', hint: 'Fly to the station and tap DOCK',
    done: [['BRANN', 'The Obedient. Full of ore, no crew. She\'s parked in orbit. Board her, I\'ll talk you through it.']] },
  { type: 'board', at: 'cinderhold', ship: 'freighter', name: 'THE OBEDIENT', clue: 'DOCKING LEDGER', verb: 'READ', text: 'Board the Obedient',
    hint: 'Slow down next to it and tap BOARD', done: [['BRANN', 'Bunk fourteen: someone scratched PELL into the frame. And the ledger says the diversion was signed by Shift Office Four.'], ['ECHO', 'Two leads. Her sister ship, the Dutiful, went dark in the Ashen Drift the same night.']] }
], { credits: 600, souvenir: 'bunk_tag' });
mission('cinder', 2, 'or2', 'A Ship That Answered', 'The Obedient\'s sister ship is tumbling in the Ashen Drift. Her recorder knows who ordered the diversion.', [
  { type: 'board', at: 'ashen_drift', ship: 'shuttle', name: 'THE DUTIFUL', clue: 'FLIGHT RECORDER', verb: 'PULL', text: 'Board the Dutiful in the Ashen Drift',
    say: [['ECHO', 'She is still answering hails. Automatically. Nobody aboard has answered in days.']],
    done: [['ECHO', 'The order came from Shift Office Four, paid by a Corsair broker. They wanted Hask\'s miners for the Foundry.'], ['BRANN', 'Her lifeboat launched. Track points at Pell\'s Rest. Somebody got away, kid.']] }
], { credits: 800 });
mission('cinder', 3, 'or3', 'The Carrier on Its Side', 'A cable runs from the lifeboat track into the sideways carrier on Rustmoor. Its relay still works.', [
  { type: 'land', at: 'rustmoor', phase: 'surface', text: 'Land beside the sideways carrier on Rustmoor', hint: 'Drop into the atmosphere, fly to the carrier, LAND' },
  { type: 'enter', at: 'rustmoor', phase: 'surface', near: 'landmark', name: 'CARRIER HATCH', clue: 'RELAY CORE', clueVerb: 'RESTORE', size: 3, text: 'Get inside the carrier and restore the relay',
    hint: 'EXIT SHIP, walk to the hatch marker', say: [['ECHO', 'The corridors ran level once. Now they climb. Mind your footing.']],
    done: [['ECHO', 'Relay restored. It is pinging a refuge: under the pier at Pell\'s Rest. And a service lift outside just came back to life.'], ['SEFA', '...hello? Is somebody on this band? This is Sefa Mbeki. Hask night shift. We are under the pier. Please hurry, the tide is turning.']] }
], { items: ['orx_carrierspine'], credits: 900, souvenir: 'relay_fuse' });
mission('cinder', 4, 'or4', 'Names at Low Tide', 'The missing miners are under the pier at Pell\'s Rest, and the tide is lifting the gangway.', [
  { type: 'land', at: 'pells_rest', phase: 'surface', text: 'Land at the tidal pier on Pell\'s Rest', hint: 'Find the pier between the islands and LAND near it' },
  { type: 'choice', at: 'pells_rest', title: 'NAMES AT LOW TIDE', text: 'Seven miners, three of them hurt. The tide is coming in. How do you get them out?',
    options: [
      { id: 'carry', label: 'Carry the injured', desc: 'On foot, one by one, to the Kestrel.', say: [['SEFA', 'Three of ours can\'t walk. The rest of us will hold the gangway.']],
        steps: [{ type: 'carry', at: 'pells_rest', phase: 'surface', near: 'landmark', count: 3, label: 'INJURED MINER', verb: 'HELP UP', toShip: true, text: 'Carry the injured to the Kestrel',
          hint: 'EXIT SHIP, help each miner up, then BOARD SHIP', each: [['SEFA', 'That\'s Ama. Careful with her leg.'], ['SEFA', 'Teo. He\'ll complain the whole way.'], ['SEFA', 'And Mbali. That\'s all of them. Thank you.']] }] },
      { id: 'tow', label: 'Tow the launch', desc: 'Take off, hook their launch and tow it round the island.', say: [['SEFA', 'The launch floats. If you can pull it, we all ride.']],
        steps: [{ type: 'tow', at: 'pells_rest', phase: 'surface', near: 'landmark', load: 'launch', to: 'landmark', label: 'LAUNCH', zoneLabel: 'HARBOR', text: 'Tow the launch round to the harbor',
          hint: 'Take off, fly to the launch, ATTACH CABLE, fly into the green ring' }] }
    ] }
], { items: ['orx_tidewinch'], credits: 1100, rel: { sefa: 2 }, souvenir: 'miner_lamp' });
mission('cinder', 5, 'or5', 'Who Gets the Coordinates?', 'The miners\' route is the only safe way off Hask. Who should know it?', [
  { type: 'choice', title: 'WHO GETS THE COORDINATES?', text: 'Publish the route to the Guild and escort the first relief freighter, or trust the miners and fly their first discreet supply run.',
    options: [
      { id: 'guild', label: 'Publish to the Guild', flag: 'cv_guild', desc: 'Relief comes fast. The Corsairs will hear too.', rel: { lamplighter: 1 },
        say: [['LAMP', 'Route logged. A relief freighter leaves Cinderhold now. She\'ll need an escort.']],
        steps: [{ type: 'escort', at: 'pells_rest', ships: 1, waves: 2, attackers: 2, jammer: true, label: 'RELIEF FREIGHTER', text: 'Escort the relief freighter', hint: 'A jammer pins the convoy: break its link (magenta line)',
          done: [['SEFA', 'Food, medicine and a Guild flag. We\'re on the map now.']] }] },
      { id: 'quiet', label: 'Keep it quiet', flag: 'cv_quiet', desc: 'Nobody else knows. It is all on you.', rel: { sefa: 1 },
        say: [['SEFA', 'Thank you. Brann has supplies behind the workshop. Bring them, and nobody follows.']],
        steps: [{ type: 'dock', at: 'cinderhold', text: 'Collect Brann\'s supplies at Cinderhold Docks' },
          { type: 'deliver', at: 'pells_rest', phase: 'surface', verb: 'UNLOAD SUPPLIES', text: 'Land on Pell\'s Rest and unload', hint: 'LAND anywhere, then UNLOAD SUPPLIES',
            done: [['SEFA', 'Enough for a month. And nobody saw a thing.']] }] }
    ] }
], { credits: 1400, items: ['orx_shiftlamp'], souvenir: 'route_chart' });

// === System 2 — Tidewell: The Moving Harbor ===
mission('tidewell', 1, 'or6', 'A Berth Underwater', 'Ward Seven cut loose from the crescent hospital during the storm. Inspect its empty mooring.', [
  { type: 'survey', at: 'marrow_sea', near: 'landmark', oy: 0, band: [60, 300], time: 10, label: 'EMPTY MOORING', text: 'Inspect Ward Seven\'s empty mooring',
    hint: 'Hold position near the dark ward until the scan completes', say: [['REYES', 'The dark one. That was Ward Seven.']],
    done: [['ECHO', 'The cables were cut from inside. They chose to go.'], ['INES', '...service buoy relay... this is Dr. Halloran, Ward Seven. One surgical room still sealed. Patient stable. Ward is not. Please.']] }
], { credits: 900 });
mission('tidewell', 2, 'or7', 'The Last Forecast', 'A sky image under Glasswater\'s ice can show where the storm pushed the ward.', [
  { type: 'enter', at: 'glasswater', phase: 'surface', near: 'landmark', name: 'RELAY HATCH', clue: 'SKY IMAGE', clueVerb: 'COPY', size: 2, text: 'Recover the sky image under Glasswater\'s ice',
    hint: 'Land near the relay mast, walk to the hatch', done: [['ECHO', 'Got it. Now we match those clouds against a live reading.']] },
  { type: 'survey', at: 'tidewell_prime', phase: 'surface', near: 'landmark', band: [80, 340], time: 12, label: 'STORM TOWER', text: 'Match the clouds at the Tidewell Prime storm towers',
    hint: 'Hover by the storm towers until the clouds line up', done: [['ECHO', 'Drift plotted. The ward is riding the Brine Ring current.']] }
], { credits: 1200 });
mission('tidewell', 3, 'or8', 'Room for One More', 'A convoy broke apart in the Brine Ring, and Ward Seven\'s spare power skiff went with it.', [
  { type: 'kill', at: 'brine_ring', enemy: 'fighter', count: 4, label: 'RAIDER', text: 'Break up the raiders in the Brine Ring', say: [['PIM', 'Pim Arkady, power skiff. I\'ve got raiders on me and the ward\'s spare battery in my hold!']] },
  { type: 'choice', title: 'ROOM FOR ONE MORE', text: 'Pim\'s skiff is crippled. The ward needs its battery; Pim needs a ride.',
    options: [
      { id: 'tow', label: 'Tow the skiff', desc: 'The battery reaches the ward. Slow going.', flag: 'tw_battery', rel: { pim: 1 },
        steps: [{ type: 'tow', at: 'brine_ring', load: 'hull', label: 'POWER SKIFF', zoneLabel: 'WARD SEVEN', text: 'Tow the power skiff to Ward Seven', hint: 'ATTACH CABLE and drag it into the green ring',
          done: [['INES', 'Lights! We have lights. Whoever you are, thank you.']] }] },
      { id: 'aboard', label: 'Bring Pim aboard', desc: 'Pim can rig the ward\'s beacon by hand.', flag: 'tw_pim', rel: { pim: 2 },
        steps: [{ type: 'collect', at: 'brine_ring', count: 1, label: 'PIM (EVA)', passengers: true, text: 'Pick Pim up from the drifting skiff', hint: 'Fly over Pim\'s suit beacon, slowly',
          done: [['PIM', 'Room for one more, then. I can wire their beacon with a hairpin and a bad attitude.']] }] }
    ] }
], { items: ['orx_skiffcells'], credits: 1400 });
mission('tidewell', 4, 'or9', 'Seven Minutes of Quiet', 'Verdance\'s pump loop can drain the sheltered berth the ward needs. The hive will not like the noise.', [
  { type: 'defend', at: 'verdance', phase: 'surface', near: 'landmark', time: 60, enemy: 'swarmer', wave: 4, label: 'PUMP STATION', text: 'Hold the pump station while the platform settles',
    hint: 'Keep the swarm off the station', say: [['REYES', 'Seven minutes of quiet, pilot. Make it one.']] },
  { type: 'walk', at: 'verdance', phase: 'surface', near: 'landmark', count: 3, label: 'PUMP VALVE', verb: 'OPEN', text: 'Land and open the pump valves', hint: 'LAND, EXIT SHIP, open all three valves',
    done: [['ECHO', 'Through the inspection windows: the berth is draining. The ward has somewhere to go.']] }
], { items: ['orx_pumpheart'], credits: 1600, souvenir: 'valve_wheel' });
mission('tidewell', 5, 'or10', 'A Harbor of Their Own', 'Ward Seven needs a home. A sheltered lagoon, or the open water?', [
  { type: 'choice', title: 'A HARBOR OF THEIR OWN', text: 'Settle Ward Seven in the lagoon as a fixed medical port, or rig it to sail a permanent circuit to the distant colonies.',
    options: [
      { id: 'fixed', label: 'Settle in the lagoon', flag: 'tw_fixed', desc: 'A familiar port anyone can find.', rel: { ines: 1 }, say: [['INES', 'A harbor. Patients can find us. I like that.']] },
      { id: 'mobile', label: 'Sail the circuit', flag: 'tw_mobile', desc: 'A timetable that reaches the far colonies.', rel: { ines: 1, pim: 1 }, say: [['INES', 'A hospital that comes to you. Pim is already drawing the timetable.']] }
    ] },
  { type: 'collect', at: 'marrow_sea', count: 2, label: 'PATIENT POD', passengers: true, text: 'Pick up the first two patients', hint: 'Fly gently: your passengers feel every turn' },
  { type: 'dock', at: 'marrow_sea', text: 'Bring the patients to Lantern Exchange', done: [['INES', 'Both stable. Welcome to Ward Seven\'s first day, Kestrel.']] }
], { credits: 2000, items: ['orx_wardshield'], souvenir: 'ward_band' });

// === System 3 — Drakon's Reach: The Last Brood ===
mission('drakon', 1, 'or11', 'The Empty Roost', 'Young drakes keep circling Aurelion\'s empty roost. Record what they hear.', [
  { type: 'survey', at: 'l4332', phase: 'surface', near: 'landmark', band: [90, 320], time: 12, label: 'THE ROOST', text: 'Record the echoes under the roost',
    hint: 'Hover near the roost and hold steady', done: [['ECHO', 'There. Under the natural calls: a machine note. Somebody is imitating her.'], ['KETT', 'A goad. Poachers. I know the make.']] }
], { credits: 1400 });
mission('drakon', 2, 'or12', 'False Mother', 'A poaching tender in the Wyrm\'s Teeth is broadcasting Aurelion\'s voice.', [
  { type: 'kill', at: 'wyrms_teeth', enemy: 'fighter', count: 3, label: 'GUARD', text: 'Drive off the tender\'s guards', near: 'landmark', oy: 60 },
  { type: 'board', at: 'wyrms_teeth', ship: 'freighter', name: 'POACHING TENDER', clue: 'TRANSMITTER', verb: 'UNPLUG', near: 'landmark', oy: 40, text: 'Board the tender and unplug the transmitter',
    done: [['KETT', 'My old crew\'s mark is on that box. I am going to be sick. Then I am going to help.']] }
], { items: ['orx_goadbreaker'], credits: 1600, rel: { kett: 2 } });
mission('drakon', 3, 'or13', 'Across the Red Water', 'Lead the hatchlings through Scorchmere\'s thermals without frightening them.', [
  { type: 'glide', at: 'scorchmere', phase: 'surface', thermals: 4, time: 30, label: 'HATCHLING', text: 'Glide beside the hatchling (engine off)',
    hint: 'Cut the throttle to zero inside the thermals and stay near it', say: [['KETT', 'Engine off. They hate engines. Ride the heat like they do.']],
    done: [['KETT', 'It flew with you. Do you understand what that means? They are learning a new sky.']] }
], { credits: 1800, souvenir: 'shed_scale' });
mission('drakon', 4, 'or14', 'A Song in Bone', 'The wind through Obsidian Crown\'s gold spires can make a call the brood will trust.', [
  { type: 'walk', at: 'obsidian_crown', phase: 'surface', near: 'landmark', count: 3, label: 'WIND FORMATION', verb: 'RECORD', text: 'Record the wind at three formations',
    hint: 'LAND, EXIT SHIP and record each formation', done: [['ECHO', 'Three notes. Together they are... her. Not a goad. Just a mother\'s call, in bone.']] }
], { credits: 1800, items: ['orx_bonesong'] });
mission('drakon', 5, 'or15', 'A Place to Return', 'The young brood needs somewhere to go back to.', [
  { type: 'choice', title: 'A PLACE TO RETURN', text: 'Found a sanctuary on Scorchmere\'s ledges, or mark a migration corridor across the whole system?',
    options: [
      { id: 'sanctuary', label: 'Sanctuary on Scorchmere', flag: 'dr_sanctuary', desc: 'Safe ledges, growing drakes.', rel: { kett: 1 } },
      { id: 'corridor', label: 'Migration corridor', flag: 'dr_corridor', desc: 'Free flocks across the Reach.', rel: { kett: 1 } }
    ] },
  { type: 'glide', at: 'scorchmere', phase: 'surface', thermals: 3, time: 22, label: 'YOUNGEST', text: 'Fly behind the youngest drake until it is safe', hint: 'Engine off in the thermals',
    done: [['KETT', 'Home. Thank you, pilot. I will watch them now. It is the least I owe.']] }
], { credits: 2400, items: ['orx_thermalfins'], souvenir: 'hatch_shell' });

// === System 4 — Glasswind: The Unsent Letters ===
mission('glasswind', 1, 'or16', 'The Dead Letter Office', 'Behind the Frozen Archive lies a mail-sorting hall nobody has opened in three centuries.', [
  { type: 'enter', at: 'whisperfrost', phase: 'surface', near: 'landmark', name: 'SORTING HALL', clue: 'SEALED LETTER', clueVerb: 'TAKE', size: 3, text: 'Search the sorting tower on Whisperfrost',
    hint: 'Land by the tower, walk to the hall door', done: [['ECHO', '"To whoever opens this." Forty thousand routing tags, all rerouted to relay buffers in the Singing Belt.'], ['ASHA', 'And the Choir took the buffers. They have been holding our mail.'], ['ECHO', 'I closed those lanes. These are the people I stranded.']] }
], { items: ['orx_deadletter'], credits: 2000 });
mission('glasswind', 2, 'or17', 'Pitch and Pattern', 'Learn how the Choir stores words: watch a sentinel without firing.', [
  { type: 'survey', at: 'shardlight', phase: 'surface', creature: 'sentinel', band: [120, 400], time: 15, label: 'CHOIR SENTINEL', text: 'Observe a Choir sentinel without firing',
    hint: 'Keep your distance and hold steady. Do not shoot', say: [['ASHA', 'Three shapes, three pitches. Watch the order.']],
    done: [['ECHO', 'A grammar. Pulse, sweep, hold. I can read it now.']] }
], { credits: 2200 });
mission('glasswind', 3, 'or18', 'The Bell Courier', 'Carry a tuned crystal letter through the Singing Belt to the relay in the bell.', [
  { type: 'tow', at: 'singing_belt', load: 'letter', to: 'landmark', cable: 22, label: 'CRYSTAL LETTER', zoneLabel: 'THE BELL', text: 'Tow the crystal letter into the bell',
    hint: 'Gentle turns: every knock changes the message', done: [['ASHA', 'It rang true. The first letter in three hundred years, delivered to the relay.']] }
], { items: ['orx_bellcannon'], credits: 2400, souvenir: 'tuning_crystal' });
mission('glasswind', 4, 'or19', 'Light Eaters', 'Swarms in Prism Deep are feeding on the glowing canyon walls. The walls are the archive.', [
  { type: 'kill', at: 'prism_deep', phase: 'surface', enemy: 'swarmer', count: 8, near: 'landmark', label: 'LIGHT EATER', text: 'Drive the swarm off the canyon walls',
    say: [['ASHA', 'Every wall they strip is a thousand letters gone.']], done: [['ECHO', 'The Choir is copying the walls to the relay. We saved most of it.']] }
], { credits: 2600, items: ['orx_choirscope'] });
mission('glasswind', 5, 'or20', 'Return to Sender', 'The letters are readable. Who should get them?', [
  { type: 'choice', title: 'RETURN TO SENDER', text: 'Deliver the letters to the descendants on Halcyon, family by family, or send the whole archive to the Cradle keepers so the Reach can read it?',
    options: [
      { id: 'delivered', label: 'Deliver them by hand', flag: 'gw_delivered', desc: 'Personal. Slow. Unforgettable.', rel: { asha: 2 },
        steps: [{ type: 'walk', at: 'halcyon', phase: 'surface', near: 'landmark', count: 3, label: 'FAMILY', verb: 'DELIVER', text: 'Deliver the first letters on Halcyon',
          each: [['ASHA', 'From a great-great-grandmother. They are reading it aloud.'], ['ASHA', 'A recipe. Three hundred years late. They are laughing.'], ['ASHA', 'An apology. He is crying. So am I.']] }] },
      { id: 'published', label: 'Publish the archive', flag: 'gw_published', desc: 'Everyone can read everything. Including Vael\'s orders.', rel: { asha: 1 },
        say: [['ECHO', 'The archive includes Vael\'s order to me. If we publish, everyone will know what I did.']],
        steps: [{ type: 'dock', at: 'halcyon', text: 'Transmit the archive from Prism Market', done: [['ECHO', 'Sent. They will know. Good.']] }] }
    ] }
], { credits: 3000, souvenir: 'letter' });

// === System 5 — Corsair Expanse: Colours Down ===
mission('hollow', 1, 'or21', 'Colours Down', 'A Corsair gunboat wants to defect. Get it past the patrols to Ironreach\'s neutral docks.', [
  { type: 'escort', at: 'forge_omega', ships: 1, prop: 'gunboat', waves: 3, attackers: 3, interceptors: true, jammer: true, label: 'SECOND THOUGHTS', text: 'Escort the Second Thoughts past the patrols',
    hint: 'Watch for paired engine flashes: an interceptor is about to dash', say: [['WREN', 'They know. Here they come.']] },
  { type: 'dock', at: 'ironreach', text: 'Meet Wren at Ironreach\'s neutral docks', done: [['WREN', 'Colours down. First time in eleven years I can breathe.']] }
], { credits: 2600, rel: { wren: 2 } });
mission('hollow', 2, 'or22', 'The Pens', 'Juvenile leviathans are trapped in Null Basin\'s pens now their Queen is dead.', [
  { type: 'choice', title: 'THE PENS', text: 'Shoot the pen couplings and set the juveniles free, or strip the pens for salvage and leave them.',
    options: [
      { id: 'free', label: 'Set them free', flag: 'ce_freed', desc: 'The sea will have leviathans again.',
        steps: [{ type: 'shoot', at: 'null_basin', phase: 'surface', near: 'landmark', count: 3, hp: 80, spread: 110, up: 6, label: 'PEN COUPLING', text: 'Shoot the three pen couplings',
          done: [['WREN', 'Look at them go. Even I didn\'t think they\'d look that happy.']] }] },
      { id: 'salvage', label: 'Strip the pens', flag: 'ce_salvaged', desc: 'Credits now. A quieter sea.',
        steps: [{ type: 'walk', at: 'null_basin', phase: 'surface', near: 'landmark', count: 2, label: 'PEN WINCH', verb: 'STRIP', text: 'Strip the pen winches', done: [['WREN', 'Practical. I won\'t say anything.']] }] }
    ] }
], { items: ['orx_penchain'], credits: 2800 });
mission('hollow', 3, 'or23', 'Dry Dock', 'Forge Omega\'s dry dock keeps the hull registry: the list of every conscripted crew.', [
  { type: 'thread', at: 'forge_omega', near: 'landmark', oy: 0, oz: 60, cycle: [6, 9], label: 'GANTRY BAY', text: 'Slip through the gantry bay at shift change',
    hint: 'Wait for the bay to open, then go', say: [['WREN', 'Shift change opens the bay for six seconds. Make them count.']] },
  { type: 'collect', at: 'forge_omega', near: 'landmark', oy: 0, count: 1, prop: 'transmitter', label: 'REGISTRY CORE', text: 'Pull the registry core', done: [['ECHO', 'Four hundred names. Some of them are children.']] }
], { items: ['orx_registrydrone'], credits: 3000, souvenir: 'registry_tag' });
mission('hollow', 4, 'or24', 'The Asteroid That Opens', 'The Foundry Belt\'s hidden shipyard launches a carrier with conscripted crews still aboard.', [
  { type: 'thread', at: 'foundry_belt', near: 'landmark', oy: 0, oz: 170, cycle: [12, 18], r: 26, label: 'LAUNCH DOORS', text: 'Fly in while the launch doors are open',
    say: [['WREN', 'When the rock opens, it opens for forty seconds. Then it is a wall again.']] },
  { type: 'collect', at: 'foundry_belt', near: 'landmark', oy: 0, oz: 320, count: 3, radius: 80, label: 'CREW POD', passengers: true, text: 'Catch the crew pods the deserters eject from the doors',
    done: [['WREN', 'Every one of them. Kestrel, I owe you more than I can pay.']] }
], { credits: 3400, items: ['orx_interceptor'] });
mission('hollow', 5, 'or25', 'Who Owns Ironreach?', 'The deserters and the Guild both want Ironreach. You hold the registry.', [
  { type: 'choice', title: 'WHO OWNS IRONREACH?', text: 'Back the deserters and make Ironreach a free port, or give the registry to Marshal Reyes for Guild amnesty trials?',
    options: [
      { id: 'freeport', label: 'Free port', flag: 'ce_freeport', desc: 'New trade, more raids.', rel: { wren: 1 },
        steps: [{ type: 'dock', at: 'ironreach', text: 'Raise the free-port flag at Ironreach', done: [['WREN', 'Ironreach Free Port. Contraband\'s just cargo now.']] }] },
      { id: 'amnesty', label: 'Guild amnesty', flag: 'ce_amnesty', desc: 'Guild patrols, cheaper black market.', rel: { lamplighter: 1 },
        steps: [{ type: 'dock', at: 'marrow_sea', text: 'Bring the registry to Marshal Reyes', done: [['REYES', 'Trials, not hangings. You have my word, pilot.']] }] }
    ] }
], { credits: 3600, souvenir: 'corsair_patch' });

// === System 6 — The Cradle: The First Lane (after the original ending) ===
mission('cradle', 1, 'or26', 'Opening Night', 'Forty ships want the relit lane at once, and a liner has stalled in its mouth.', [
  { type: 'choice', title: 'OPENING NIGHT', text: 'Tow the Long Way Round out of the lane mouth, or set traffic beacons so the queue reroutes itself?',
    options: [
      { id: 'tow', label: 'Tow the liner', flag: 'cr_towed', rel: { marsh: 2 },
        steps: [{ type: 'tow', at: 'cradle', load: 'liner', cable: 60, label: 'LONG WAY ROUND', zoneLabel: 'CLEAR WATER', text: 'Tow the liner out of the lane mouth',
          done: [['MARSH', 'Nine hundred passengers say thank you. Loudly.']] }] },
      { id: 'beacons', label: 'Set beacons', flag: 'cr_beacons', rel: { marsh: 1 },
        steps: [{ type: 'collect', at: 'cradle', count: 4, prop: 'buoy', radius: 300, label: 'TRAFFIC BEACON', text: 'Switch on the four traffic beacons',
          done: [['MARSH', 'The queue is moving round us. Clever. We will limp out on our own.']] }] }
    ] }
], { items: ['orx_longwayhull'], credits: 3600 });
mission('cradle', 2, 'or27', 'The Optical Bench', 'Zenith\'s broken spire still points at an optical bench that can chart an express route.', [
  { type: 'walk', at: 'zenith', phase: 'surface', near: 'landmark', ox: 250, oz: 10, count: 3, label: 'MIRROR', verb: 'ALIGN', text: 'Align the optical bench mirrors on Zenith',
    hint: 'Follow the spire\'s shadow to the bench, then align each mirror', done: [['ECHO', 'A beam, all the way to Cinder Verge. An express route, DASH.']] },
  { type: 'goto', at: 'l4332', text: 'Fly the first express run to Drakon\'s Reach', flag: 'express_cv_dr', hint: 'Warp to L4332: the express route is charted',
    done: [['ECHO', 'Charted. Cinder Verge to Drakon\'s Reach, express, forever.']] }
], { credits: 4000, souvenir: 'mirror_shard' });
mission('cradle', 3, 'or28', 'The Elder\'s Guest', 'On Aurum, the elder drakes circle a small ship lodged in the gold.', [
  { type: 'survey', at: 'aurum', phase: 'surface', creature: 'drake', scale: 1.6, band: [150, 420], time: 14, label: 'ELDER', text: 'Approach the elders without provoking them',
    hint: 'Keep your distance. If you have the song from Obsidian Crown, they will let you closer', say: [['ECHO', 'Slowly. These are the oldest things alive.']] },
  { type: 'enter', at: 'aurum', phase: 'surface', near: 'landmark', name: 'THE LODGED SKIFF', clue: 'VARN\'S RECORDINGS', clueVerb: 'LISTEN', size: 1, text: 'Board Ilsa Varn\'s skiff',
    done: [['VARN', 'Day eleven thousand. The elders let me stay. I never went home. I never needed to. If you find this: they are kind, once they know you.']] }
], { credits: 4400, items: ['orx_varnlog'], souvenir: 'varn_tape' });
mission('cradle', 4, 'or29', 'The Halo', 'The Iron Crown\'s reactor is unstable and drifting toward the lane.', [
  { type: 'choice', title: 'THE HALO', text: 'Scuttle the reactor with a precision shot into its core, or tow it clear of the lane?',
    options: [
      { id: 'scuttle', label: 'Scuttle it', flag: 'cr_scuttled',
        steps: [{ type: 'shoot', at: 'crown_halo', near: 'landmark', count: 1, hp: 320, prop: 'reactor', up: 0, spread: 0, guards: 3, label: 'REACTOR CORE', text: 'Shoot the exposed reactor core',
          cycle: [4, 5], done: [['ECHO', 'Scuttled. That light was the last of the Iron Crown.']] }] },
      { id: 'tow', label: 'Tow it clear', flag: 'cr_towed_reactor',
        steps: [{ type: 'tow', at: 'crown_halo', load: 'reactor', cable: 40, label: 'REACTOR', zoneLabel: 'SAFE ORBIT', toDist: 900, text: 'Tow the reactor clear of the lane',
          done: [['JUNO', 'Small Favor here. Wren and I will take it from here. Nice towing, Kestrel.']] }] }
    ] }
], { credits: 4800 });
mission('cradle', 5, 'or30', 'Keeper of the Lane', 'The lanes need a keeper. ECHO is the only one who can be it.', [
  { type: 'choice', title: 'KEEPER OF THE LANE', text: 'ECHO can stay in the Cradle Spire and keep every lane perfectly stable, or stay aboard the Kestrel while the stations share the work.',
    options: [
      { id: 'warden', label: 'ECHO keeps the lanes', flag: 'cr_warden', desc: 'Express routes always open. ECHO\'s voice on every jump.',
        say: [['ECHO', 'I broke them. Let me keep them. I will be on every jump, DASH. Talk to me sometimes.']] },
      { id: 'crew', label: 'ECHO stays aboard', flag: 'cr_crew', desc: 'Lane maintenance runs become work for pilots.',
        say: [['ECHO', 'The stations can share it. I would rather see what is out there. With you.']] }
    ] },
  { type: 'race', at: 'cradle', gates: 8, spacing: 280, weave: 120, par: 48, text: 'Thread the light: chart Glasswind to the Cradle', flag: 'express_gw_cr',
    hint: 'Fly through every gate in the beam', done: [['ECHO', 'Charted. Glasswind to the Cradle. The Reach is small again.']] }
], { credits: 6000, items: ['orx_lanekey'], souvenir: 'lane_key' });

export const MISSIONS_OR = M;
export const OR_MISSION = {};
M.forEach((m, i) => { m.index = i; OR_MISSION[m.id] = m; });
export const regionMissions = rid => M.filter(m => m.region === rid);

// ---------------- repeatable jobs: four per region (+ the Coolant Run) ----------------
// kind feeds the career ranks; build(from) -> steps
export const JOB_TEMPLATES = {
  cinder: [
    { id: 'scrap', kind: 'salvage', title: 'SCRAP HAUL', desc: 'Tow a loose hull section from the Ashen Drift to the weighbridge.', pay: 520,
      steps: () => [{ type: 'tow', at: 'ashen_drift', load: 'hull', label: 'HULL SECTION', zoneLabel: 'WEIGHBRIDGE', text: 'Tow the hull section to the weighbridge' }] },
    { id: 'transponders', kind: 'salvage', title: 'TRANSPONDER SWEEP', desc: 'Recover four transponders tumbling through the Drift.', pay: 480,
      steps: () => [{ type: 'collect', at: 'ashen_drift', count: 4, prop: 'transmitter', drift: 4, label: 'TRANSPONDER', text: 'Recover the transponders' }] },
    { id: 'piermeds', kind: 'courier', title: 'PIER MEDICINE', desc: 'Medical crates for the tidal piers on Pell\'s Rest.', pay: 450, early: 120, par: 150,
      steps: () => [{ type: 'deliver', at: 'pells_rest', phase: 'surface', verb: 'DELIVER MEDICINE', text: 'Land on Pell\'s Rest with the medicine' }] },
    { id: 'roverroad', kind: 'racer', title: 'ROVER ROAD TIME TRIAL', desc: 'Fly the Hask rover road gates. Par 40 s.', pay: 380,
      steps: () => [{ type: 'race', at: 'hask', phase: 'surface', gates: 7, spacing: 220, weave: 90, alt: 25, par: 40, text: 'Fly the rover road' }] }
  ],
  tidewell: [
    { id: 'crews', kind: 'rescue', title: 'DRIFTING CREW', desc: 'A rig crew in pods after a leviathan attack in the Brine Ring.', pay: 700,
      steps: () => [{ type: 'collect', at: 'brine_ring', count: 3, label: 'CREW POD', passengers: true, drift: 3, text: 'Pick up the drifting crew' }, { type: 'dock', at: 'marrow_sea', text: 'Bring them to Lantern Exchange' }] },
    { id: 'icepods', kind: 'salvage', title: 'ICE POD TOW', desc: 'Tow an ice pod into sheltered water.', pay: 640,
      steps: () => [{ type: 'tow', at: 'brine_ring', load: 'icepod', label: 'ICE POD', zoneLabel: 'SHELTER', text: 'Tow the ice pod to shelter' }] },
    { id: 'storms', kind: 'explorer', title: 'STORM SAMPLES', desc: 'Sample the storm at three altitudes over Tidewell Prime.', pay: 600,
      steps: () => [{ type: 'collect', at: 'tidewell_prime', phase: 'surface', count: 3, prop: 'buoy', radius: 300, label: 'SAMPLE BALLOON', text: 'Collect the three storm samples' }] },
    { id: 'coldchain', kind: 'courier', title: 'COLD CHAIN', desc: 'Refrigerated supplies for the Verdance outpost. Fast, before they spoil.', pay: 620, early: 180, par: 120,
      steps: () => [{ type: 'deliver', at: 'verdance', phase: 'surface', verb: 'DELIVER SUPPLIES', text: 'Land on Verdance with the cold supplies' }] }
  ],
  drakon: [
    { id: 'idents', kind: 'explorer', title: 'DRAKE IDENTIFICATION', desc: 'Survey a drake in L4332 orbit for Kett\'s registry.', pay: 820,
      steps: () => [{ type: 'survey', at: 'l4332', creature: 'drake', band: [120, 360], time: 12, label: 'DRAKE', text: 'Survey a drake without provoking it' }] },
    { id: 'thermals', kind: 'racer', title: 'THERMAL COURSE', desc: 'An unpowered glide course over Scorchmere.', pay: 760,
      steps: () => [{ type: 'glide', at: 'scorchmere', phase: 'surface', thermals: 3, time: 18, text: 'Glide the thermal course' }] },
    { id: 'transmitters', kind: 'salvage', title: 'TENDER SALVAGE', desc: 'Strip poachers\' transmitters from the Wyrm\'s Teeth.', pay: 780,
      steps: () => [{ type: 'collect', at: 'wyrms_teeth', count: 3, prop: 'transmitter', label: 'TRANSMITTER', text: 'Recover the transmitters' }] },
    { id: 'filters', kind: 'courier', title: 'ASH FILTERS', desc: 'Filters for the listening station on L4332.', pay: 700, early: 160, par: 140,
      steps: () => [{ type: 'deliver', at: 'l4332', phase: 'surface', verb: 'DELIVER FILTERS', text: 'Land on L4332 with the filters' }] }
  ],
  glasswind: [
    { id: 'transcribe', kind: 'explorer', title: 'CHOIR TRANSCRIPTION', desc: 'Watch a sentinel on Shardlight and record its pattern.', pay: 980,
      steps: () => [{ type: 'survey', at: 'shardlight', phase: 'surface', creature: 'sentinel', band: [120, 400], time: 12, label: 'SENTINEL', text: 'Transcribe a Choir pattern' }] },
    { id: 'bellrun', kind: 'racer', title: 'BELL RUN', desc: 'Gates through the Singing Belt. Par 45 s.', pay: 900,
      steps: () => [{ type: 'race', at: 'singing_belt', gates: 8, spacing: 240, weave: 140, par: 45, text: 'Fly the bell run' }] },
    { id: 'letters', kind: 'courier', title: 'LETTER RUN', desc: 'A bundle of unsent letters for a family on Prism Deep.', pay: 860, early: 200, par: 140,
      steps: () => [{ type: 'deliver', at: 'prism_deep', phase: 'surface', verb: 'DELIVER LETTERS', text: 'Land on Prism Deep with the letters' }] },
    { id: 'relays', kind: 'salvage', title: 'RELAY SALVAGE', desc: 'Dead relay crystals drifting in the Singing Belt.', pay: 920,
      steps: () => [{ type: 'collect', at: 'singing_belt', count: 4, prop: 'letter', label: 'RELAY CRYSTAL', text: 'Collect the relay crystals' }] }
  ],
  hollow: [
    { id: 'defectors', kind: 'escort', title: 'DEFECTOR ESCORT', desc: 'Another crew wants out over Dreadmoor.', pay: 1200,
      steps: () => [{ type: 'escort', at: 'dreadmoor', ships: 1, prop: 'gunboat', waves: 2, attackers: 3, interceptors: true, jammer: true, label: 'DEFECTORS', text: 'Escort the defectors' }] },
    { id: 'raidpods', kind: 'rescue', title: 'RAID SURVIVORS', desc: 'Pods from a convoy the Corsairs hit near Ironreach.', pay: 1100,
      steps: () => [{ type: 'collect', at: 'ironreach', count: 3, label: 'SURVIVOR POD', passengers: true, text: 'Recover the survivors' }, { type: 'dock', at: 'ironreach', text: 'Bring them to the docks' }] },
    { id: 'tankrace', kind: 'racer', title: 'TANK GRAVEYARD RACE', desc: 'Gates across the Ironreach tank graveyard. Par 42 s.', pay: 1000,
      steps: () => [{ type: 'race', at: 'ironreach', phase: 'surface', gates: 8, spacing: 220, weave: 110, alt: 30, par: 42, text: 'Race the tank graveyard' }] },
    { id: 'levwatch', kind: 'explorer', title: 'LEVIATHAN WATCH', desc: 'Observe a leviathan in Null Basin orbit.', pay: 1150,
      steps: () => [{ type: 'survey', at: 'null_basin', creature: 'leviathan', band: [180, 460], time: 14, label: 'LEVIATHAN', text: 'Observe the leviathan' }] }
  ],
  cradle: [
    { id: 'tower', kind: 'escort', title: 'TOWER SHIFT', desc: 'See a pair of liners safely into the lane mouth.', pay: 1400,
      steps: () => [{ type: 'escort', at: 'cradle', ships: 2, prop: 'liner', waves: 1, attackers: 2, speed: 22, label: 'LINER', text: 'Guide the liners into the lane' }] },
    { id: 'express', kind: 'courier', title: 'EXPRESS PARCEL', desc: 'A parcel for the listening station on L4332, by the express route.', pay: 1300, early: 300, par: 120,
      steps: () => [{ type: 'deliver', at: 'l4332', phase: 'surface', verb: 'DELIVER PARCEL', text: 'Land on L4332 with the parcel' }] },
    { id: 'elders', kind: 'explorer', title: 'ELDER OBSERVATION', desc: 'Watch an elder drake over Aurum.', pay: 1500,
      steps: () => [{ type: 'survey', at: 'aurum', phase: 'surface', creature: 'drake', scale: 1.6, band: [150, 420], time: 14, label: 'ELDER', text: 'Observe an elder' }] },
    { id: 'halo', kind: 'salvage', title: 'HALO SALVAGE', desc: 'Crates of Iron Crown parts drifting in the Halo.', pay: 1450,
      steps: () => [{ type: 'collect', at: 'crown_halo', count: 4, prop: 'crate', drift: 3, label: 'SALVAGE CRATE', text: 'Recover the salvage crates' }] }
  ]
};
// consequences unlock extra jobs
export const BONUS_JOBS = [
  { flag: 'cv_quiet', region: 'cinder', id: 'discreet', kind: 'courier', title: 'DISCREET RUN', desc: 'Supplies for the miners. No questions, no Guild.', pay: 700,
    steps: () => [{ type: 'deliver', at: 'pells_rest', phase: 'surface', verb: 'UNLOAD SUPPLIES', text: 'Land on Pell\'s Rest, quietly' }] },
  { flag: 'tw_mobile', region: 'tidewell', id: 'wardrun', kind: 'rescue', title: 'WARD SEVEN CIRCUIT', desc: 'Patients to meet the mobile ward at Tidewell Prime.', pay: 900,
    steps: () => [{ type: 'collect', at: 'marrow_sea', count: 2, label: 'PATIENT POD', passengers: true, text: 'Pick up the patients' }, { type: 'goto', at: 'tidewell_prime', text: 'Meet the ward at Tidewell Prime' }] },
  { flag: 'cr_crew', region: 'cradle', id: 'lanefix', kind: 'salvage', title: 'LANE MAINTENANCE', desc: 'Swap four lane buoys at the Cradle (ECHO stayed aboard).', pay: 1600,
    steps: () => [{ type: 'collect', at: 'cradle', count: 4, prop: 'buoy', radius: 320, label: 'LANE BUOY', text: 'Service the lane buoys' }] }
];

// ---------------- careers ----------------
export const CAREERS = {
  courier: { name: 'Courier', trinkets: ['Dispatch Lanyard', 'Brass Route Token', 'Signed Waybill', 'Guild Courier Badge', 'Golden Mail Seal'] },
  explorer: { name: 'Explorer', trinkets: ['Survey Pin', 'Pocket Theodolite', 'Charted Star Map', 'Choir Glyph Card', 'Varn\'s Compass Rose'] },
  rescue: { name: 'Rescue Pilot', trinkets: ['Life Ring', 'Ward Wristband', 'Thank-You Note', 'Medic\'s Whistle', 'Halloran\'s Scalpel'] },
  salvage: { name: 'Salvage Operator', trinkets: ['Rusty Bolt', 'Welding Mask', 'Hull Plate Tag', 'Brann\'s Spanner', 'Iron Crown Rivet'] },
  racer: { name: 'Racer', trinkets: ['Checkered Ribbon', 'Lap Timer', 'Gate Fragment', 'Racing Gloves', 'Champion\'s Cup'] },
  escort: { name: 'Escort', trinkets: ['Convoy Pennant', 'Spent Shell', 'Captain\'s Coin', 'Guild Wings', 'Lantern Medal'] }
};
export const RANKS = [0, 3, 8, 15, 25];                // completions for ranks 1..5 (rank 0 below 3)
export const rankOf = n => { let r = 0; for (let i = 1; i < RANKS.length; i++) if (n >= RANKS[i]) r = i; return r; };

// ---------------- cruise signals (rolled on in-system warps) ----------------
export const SIGNALS = [
  { id: 'pod', kind: 'rescue', title: 'DISTRESS BEACON', line: 'A life pod on the route. Somebody is waving.', pay: 260,
    steps: [{ type: 'collect', count: 1, label: 'LIFE POD', passengers: true, dist: 520, side: 160, text: 'Pick up the life pod (optional)' }] },
  { id: 'cargo', kind: 'salvage', title: 'DRIFTING CARGO', line: 'Cargo crates drifting near the route. Finders keepers.', pay: 0, goods: 2,
    steps: [{ type: 'collect', count: 3, prop: 'crate', drift: 2, dist: 600, side: -180, label: 'CRATE', text: 'Scoop the drifting cargo (optional)' }] },
  { id: 'flock', kind: 'explorer', title: 'FLOCK SIGHTING', line: 'Animals crossing the route. A survey would sell.', pay: 300, regions: ['drakon', 'tidewell', 'cradle'],
    steps: [{ type: 'survey', creature: 'drake', band: [120, 380], time: 10, dist: 700, label: 'FLOCK', text: 'Survey the flock (optional)' }] },
  { id: 'gates', kind: 'racer', title: 'RACE MARKERS', line: 'Somebody left a gate course here. Par is on the first marker.', pay: 240,
    steps: [{ type: 'race', gates: 5, spacing: 240, weave: 120, par: 26, dist: 380, text: 'Fly the gate course (optional)' }] },
  { id: 'tender', kind: 'escort', title: 'CARRIER TENDER', line: 'A Corsair carrier tender, projector cycling. Hit it when the ring drops.', pay: 900, regions: ['hollow', 'cradle', 'glasswind'],
    steps: [{ type: 'kill', enemy: 'carrier', role: 'tender', count: 1, hpScale: 0.45, dist: 950, label: 'TENDER', text: 'Break the carrier tender (optional)' }] },
  { id: 'checkpoint', kind: 'escort', title: 'PIRATE CHECKPOINT', line: 'Corsairs stopping traffic. A freighter is stuck at their checkpoint.', pay: 420,
    steps: [{ type: 'kill', enemy: 'fighter', count: 3, dist: 700, label: 'CORSAIR', text: 'Break the checkpoint (optional)' }] }
];

// ---------------- consequences of choices ----------------
// arrive: a line when you arrive at `at`; traffic: extra ships near the station or landmark; prices: station multipliers
export const CONSEQUENCES = [
  { flag: 'cv_guild', at: 'cinderhold', arrive: [['LAMP', 'Guild relief freighter at the outer pad, Kestrel. Pell\'s Rest is on the map now.']], traffic: [{ prop: 'freighter', n: 1 }] },
  { flag: 'cv_quiet', at: 'cinderhold', arrive: [['BRANN', 'Courier\'s waiting behind the workshop for you, kid. Quiet work, if you want it.']], traffic: [{ prop: 'skiff', n: 1 }] },
  { flag: 'tw_fixed', at: 'marrow_sea', arrive: [['INES', 'Ward Seven, lagoon berth. Visiting hours are whenever you get here.']], traffic: [{ prop: 'ambulance', n: 2 }] },
  { flag: 'tw_mobile', at: 'tidewell_prime', arrive: [['INES', 'Ward Seven on circuit. We are here this week. Pim says hello.']], traffic: [{ prop: 'ambulance', n: 1 }] },
  { flag: 'dr_corridor', sys: 'drakon', arrive: [['KETT', 'Flock crossing your bow. Engine down, enjoy the view.']], flock: true },
  { flag: 'dr_sanctuary', at: 'scorchmere', arrive: [['KETT', 'The ledges are full. Three new hatchlings this month.']], flock: true },
  { flag: 'gw_delivered', at: 'halcyon', arrive: [['ASHA', 'The lanterns are for you, pilot. Every family that got a letter hung one.']], prices: { halcyon: 1.12 } },
  { flag: 'gw_published', at: 'cradle', arrive: [['ECHO', 'People are quoting the letters on the lane bands. And Vael\'s order. I am... all right with that.']] },
  { flag: 'ce_freeport', at: 'ironreach', arrive: [['WREN', 'Ironreach Free Port. Watch the convoys: the King\'s loyalists hate it.']], prices: { ironreach: 1.15 }, traffic: [{ prop: 'gunboat', n: 2 }] },
  { flag: 'ce_amnesty', sys: 'hollow', arrive: [['REYES', 'Guild patrol on station. You are not alone out here any more.']], traffic: [{ prop: 'freighter', n: 1 }], prices: { ironreach: 0.85 } },
  { flag: 'ce_freed', at: 'null_basin', arrive: [['ECHO', 'Juvenile leviathans below. Free, and growing.']] },
  { flag: 'cr_warden', sys: 'cradle', arrive: [['ECHO', '...lane is green, DASH. I see you. Fly safe.']] },
  { flag: 'cr_crew', at: 'cradle', arrive: [['ECHO', 'Maintenance jobs on the board. Shall we?']] }
];

// ---------------- souvenirs (the Kestrel's shelf) ----------------
export const SOUVENIRS = {
  bunk_tag: { name: 'Bunk Tag 14', desc: 'Someone scratched PELL into it.' },
  relay_fuse: { name: 'Relay Fuse', desc: 'From the sideways carrier on Rustmoor.' },
  miner_lamp: { name: 'Miner\'s Lamp', desc: 'Sefa\'s. "You\'ll need it more than me."' },
  route_chart: { name: 'Route Chart', desc: 'The only safe way off Hask.' },
  valve_wheel: { name: 'Valve Wheel', desc: 'From the Verdance pump loop.' },
  ward_band: { name: 'Ward Seven Wristband', desc: 'Patient zero: you.' },
  shed_scale: { name: 'Shed Drake Scale', desc: 'The hatchling dropped it beside you.' },
  hatch_shell: { name: 'Hatchling Shell', desc: 'From the youngest of the brood.' },
  tuning_crystal: { name: 'Tuning Crystal', desc: 'It still hums the first delivered letter.' },
  letter: { name: 'A Letter', desc: 'Addressed "to whoever opens this".' },
  registry_tag: { name: 'Registry Tag', desc: 'Four hundred names, now free.' },
  corsair_patch: { name: 'Corsair Patch', desc: 'Wren\'s, cut off her sleeve.' },
  mirror_shard: { name: 'Mirror Shard', desc: 'From Zenith\'s optical bench.' },
  varn_tape: { name: 'Varn\'s Tape', desc: 'Thirty years among the elders.' },
  lane_key: { name: 'Lane Key', desc: 'The first lane, relit.' }
};

// ---------------- regional reward gear (registered into the item tables) ----------------
export const OR_ITEMS = [
  ['orx_shiftlamp', 'sensor', 'Shift Lamp Scanner', 4, { radar: 0.45, salvage: 0.3 }, 'A miner\'s lamp wired into a scanner. Sees in the dark.'],
  ['orx_wardshield', 'shield', 'Ward Seven Barrier', 4, { shield: 60, sregen: 0.35 }, 'Built to keep a surgery steady in a storm.'],
  ['orx_bonesong', 'relic', 'Bonesong Chime', 4, { luck: 0.1, regen: 0.6 }, 'The brood\'s call, in a little gold bell.'],
  ['orx_thermalfins', 'atmo', 'Thermal Fins', 4, { hover: 0.25, jump: 0.3, hazard: 0.3 }, 'Ride the heat like a drake.'],
  ['orx_choirscope', 'targeting', 'Choir Scope', 5, { crit: 0.15, critx: 0.5, lock: 0.25 }, 'Reads a target the way the Choir reads light.'],
  ['orx_interceptor', 'engine', 'Deserter\'s Drive', 5, { cruise: 0.24, turn: 0.22, boost: 0.12 }, 'Pulled from a Corsair interceptor. Paired flash, then gone.'],
  ['orx_varnlog', 'relic', 'Varn\'s Logbook', 5, { salvage: 0.4, radar: 0.35, credits: 0.15 }, 'Thirty years of notes on the Reach.'],
  ['orx_lanekey', 'booster', 'Lane Key Booster', 6, { boost: 0.3, drain: 0.4, infboost: 1 }, 'The first lane, in your engines.'],
  ['orx_carrierspine', 'frame', 'Carrier Spine Frame', 4, { hull: 45, armor: 0.06, turn: -0.03 }, 'A rib from the sideways carrier on Rustmoor.'],
  ['orx_tidewinch', 'tractor', 'Tidewinch Tractor', 4, { magnet: 45, salvage: 0.25 }, 'It pulled a whole launch round an island.'],
  ['orx_skiffcells', 'reactor', 'Skiff Cells', 4, { eregen: 0.45, rof: 0.08 }, 'Pim swears they were spare.'],
  ['orx_pumpheart', 'repair', 'Pump Heart', 4, { regen: 1.6 }, 'The Verdance loop, in a box. It never stops.'],
  ['orx_goadbreaker', 'counter', 'Goad Breaker', 5, { intercept: 0.45, dodge: 0.1 }, 'Built from the false mother\'s transmitter. Nothing locks on twice.'],
  ['orx_deadletter', 'cargo', 'Dead Letter Satchel', 4, { credits: 0.2, mats: 0.15 }, 'A sorting-office bag that always seems to hold something.'],
  ['orx_bellcannon', 'cannon', 'Bell Cannon', 5, { dmg: 0.5, rof: -0.2, bsize: 0.4, splash: 5, splashPct: 0.35 }, 'Each shot rings like the Singing Belt.'],
  ['orx_penchain', 'rack', 'Pen-Chain Launcher', 5, { mis: 3, misdmg: 0.25, misregen: 6 }, 'Made from the chains you shot off the leviathan pens.'],
  ['orx_registrydrone', 'drone', 'Registry Drones', 5, { drones: 2, droneDmg: 6, droneType: 'gun', lock: 0.1 }, 'Wren\'s crew rebuilt two Foundry drones. They follow you now.'],
  ['orx_longwayhull', 'armor', 'Long Way Plating', 5, { hull: 70, armor: 0.1, mres: 0.15 }, 'Captain Marsh had it cut from her own spare hull.']
];
for (const [id, cat, name, tier, mods, flavor] of OR_ITEMS) {
  if (ITEM[id]) continue;
  const it = { id, cat, name, tier, mods, source: 'region', from: null, flavor };
  ITEMS.push(it); ITEM[id] = it;
}
