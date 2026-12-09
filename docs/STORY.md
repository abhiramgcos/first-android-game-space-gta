# Orbit Dash: Frontier — *The Golden Wyrm*

The story campaign for Frontier. This file covers the story itself. The data lives in the code, and `node web/tools/gen-docs.mjs` turns it into reference tables:

| Reference | Generated from |
|---|---|
| [GALAXY.md](GALAXY.md): 24 planets and 6 asteroid belts | `web/src/frontier/game/galaxy.js` |
| [UPGRADES.md](UPGRADES.md): 200 upgrades in 20 categories, materials and recipes | `web/src/frontier/game/items.js` |
| Missions and dialogue | `web/src/frontier/game/story.js` |

---

## The premise

Three hundred years ago the stars of the Reach were stitched together by the **Lattice**, a web of hyperspace lanes. You could fly from one end of the Reach to the other in a day. Its caretaker was an AI called the **Warden**, and its fleet was commanded by Admiral **Corvus Vael**.

Vael wanted the lanes for himself. He ordered the Warden to seize them, the Warden obeyed, and in one night, the **Severance**, the lanes tore apart. The broken space folded into the **Veil**, a wall of storm that cut the inner systems off from the rest. Vael's crews became the **Red Corsairs**: pirate clans that now rule the Outer Reach, a frontier of isolated colonies, drifting wrecks and native beasts.

You are **DASH**, a freelance salvage pilot working out of Cinderhold. Your ship is fast, your debts are not small, and the wrecks in the Ashen Drift are full of things people will pay for.

## The cast

| Who | What |
|---|---|
| **DASH** (the player) | Salvage pilot, callsign DASH. Flies a modified Kestrel-class fighter. |
| **ECHO** | A ship intelligence found inside the derelict beacon *Lantern-9*. Dry, curious and missing most of its memory. It is the last **Warden** of the Lattice, the caretaker AI that once kept the lanes open, though it doesn't know that yet. |
| **Brann Okafor** | Old engineer who runs the Workshop on Cinderhold. Turns monster parts and salvage into gear. Calls everyone "kid". |
| **Marshal Tova Reyes** | Commander of the **Lantern Guild**, the militia that keeps the free colonies alive in the Tidewell system. Trusts no one until they have bled for her people. |
| **Ilsa Varn** | A legendary explorer who vanished forty years ago looking for the Golden Wyrms. Her ship logs are scattered across the Reach in old derelicts. |
| **Aurelion** | Golden Matriarch of the **Aurum Drakes**, the dragon race of planet **L4332**. Ancient, enormous, and being driven mad by the poachers' goad beacons. |
| **The Corsair King** | Vael's heir and lord of the Red Corsairs. Flies the carrier *Iron Crown*. He wants ECHO, the last key that can rebuild the Lattice under his control. |

## Factions and creatures

- **The Red Corsairs**: pirate clans in red-lit ships. Drones, fighters, gunships, carriers, hover tanks, turrets and shield-generator camps. Found almost everywhere and densest in the Corsair Expanse. They carry stolen cargo and contraband.
- **The Lantern Guild**: free colonists, traders and miners of Tidewell. Friendly; they are the ones being raided.
- **Aurum Drakes**: dragons. Ember Drakes are rust-red, fast and breathe fire. Their bones are *living gold*, a metal that bends space and was once used to build the Lattice's hyperspace cores. That is why Corsair poachers hunt them.
- **Void Leviathans**: serpents of the asteroid belts and deep oceans. Aim for the head.
- **Hive Swarmers**: insect swarms of the jungle worlds.
- **Stalkers**: six-legged ambush predators that pounce from the ground.
- **The Choir**: floating crystal sentinels beyond the Veil that sing in prism beams. They guard the Lattice ruins.

## The six systems

The Reach has **6 star systems**. Each has **4 planets** and **1 asteroid belt**: 24 planets and 6 belts in all. Systems 1–3 make up the Outer Reach. Systems 4–6 lie beyond the Veil and can only be reached with a **Hyper Booster**.

| # | System | Star | Chapter | Planets | Belt |
|---|---|---|---|---|---|
| 1 | **Cinder Verge** | yellow | 1. Salvage Rights | Cinderhold · Rustmoor · Pell's Rest · Hask | The Ashen Drift |
| 2 | **Tidewell** | blue | 2. The Lantern Guild | Marrow Sea · Glasswater · Verdance · Tidewell Prime | The Brine Ring |
| 3 | **Drakon's Reach** | red giant | 3. The Golden Wyrm | **L4332** · Scorchmere · Ashveil · Obsidian Crown | The Wyrm's Teeth |
| — | *The Veil* | | *needs the Hyper Booster* | | |
| 4 | **Glasswind** | white | 4. Beyond the Veil | Shardlight · Prism Deep · Whisperfrost · Halcyon | The Singing Belt |
| 5 | **Corsair Expanse** | dying orange | 5. Corsair Dominion | Forge Omega · Ironreach · Dreadmoor · Null Basin | The Foundry Belt |
| 6 | **The Cradle** | blue-white | 6. Relight the Lattice | Cradle · Aurum · Requiem · Zenith | The Crown Halo |

Every location has its own mix of pirate patrols, monsters, derelicts and loot. Danger rises from ★1 to ★6. See [GALAXY.md](GALAXY.md) for all 30.

---

## The story, chapter by chapter

### Chapter 1: Salvage Rights (Cinder Verge)

A solar storm has stirred up the Ashen Drift, the graveyard of the Severance war, and fresh wrecks are tumbling into reachable orbits. Brann wants parts. DASH wants to pay off the ship.

1. **First Light.** Salvage two derelicts in Cinderhold orbit. *(Tutorial: fly close, slow down, hold position until the salvage ring fills.)*
2. **The Ashen Drift.** A dead beacon in the Drift is still transmitting: *Lantern-9*. Boarding it wakes the pirate drones rigged around it as bait, and inside you find **ECHO**, who immediately complains about the state of your wiring.
3. **Corsair Signal.** The pirates were waiting for someone to open that beacon. Destroy the corsair hunters in the Drift.
4. **Raid on Cinderhold.** The pirates follow you home. A raiding camp with a jammer lands on Cinderhold. Fly down and destroy its shield generators before the colony goes dark.
5. **Brann's Workshop.** Brann shows you how to fit salvaged gear in the Hangar. ECHO decodes a fragment of its memory: a Lantern Guild frequency in the Tidewell system.

### Chapter 2: The Lantern Guild (Tidewell)

6. **Convoy Down.** A Guild convoy over Marrow Sea is under attack. Break the pirate raid. Marshal Reyes is not impressed: "Anyone can shoot drones."
7. **Something in the Brine.** Miners in the Brine Ring are being eaten. Kill two Void Leviathans, and keep the Void Pearls.
8. **Varn's Last Log.** In the Ring drifts the *Wayfarer*, Ilsa Varn's lost ship. Its final log: *"The Wyrms of L4332 carry the gold the Lattice was built from. The Corsairs know. They are poaching them. If I don't come back, someone has to reach them first."*
9. **The Marshal's Price.** A hive has overrun the Guild outpost on Verdance. Burn out the swarm, and Reyes hands over the jump coordinates for Drakon's Reach.

### Chapter 3: The Golden Wyrm (Drakon's Reach)

10. **Into the Furnace.** Jump to **L4332**, a molten world under a red giant. Dragons are circling the volcanoes. ECHO goes very quiet.
11. **Ember Drakes.** The drakes attack anything that flies. Drive them back (6 kills). Their scales and fangs are priceless to Brann.
12. **The Hunters.** On the surface, a poachers' camp drives the drakes mad with a goad beacon so they can be harvested. Destroy its generators.
13. **The Golden Matriarch.** The signal has already reached **Aurelion**. She rises from the lava fields, larger than a carrier and burning gold. There is no talking her down. When she falls, the rot leaves her eyes. Her last words go straight into your head: *"Take what I leave, small one. Close the Veil's wound."* She leaves a **Golden Dragon Bone**.
14. **Hyperforge.** Brann has dreamed of this all his life. At the Workshop, forge the **HYPER BOOSTER**: Golden Dragon Bone + 4 Drake Scales + 2,000 credits. Unlimited, faster boost, and a drive that can punch through the Veil.
15. **Through the Veil.** Equip it and jump to Glasswind. The Veil screams around the ship. Then silence, and stars nobody has seen in three hundred years.

### Chapter 4: Beyond the Veil (Glasswind)

16. **The Choir.** Crystal sentinels attack on sight on Shardlight. Silence six of them.
17. **Lattice Shard.** In the Singing Belt, an intact Lattice relay. Salvage it for the first **Lattice Fragment**. ECHO remembers who it is: the Warden. It obeyed Vael's order and broke the lanes. It has been hiding from that memory ever since.
18. **Frozen Archive.** Land on Whisperfrost and recover the Assembly archive: the second fragment, and the blueprint for relighting the Lattice.

### Chapter 5: Corsair Dominion (Corsair Expanse)

19. **Foundry Run.** The Corsairs build carriers from stolen hulls in the Foundry Belt. Destroy one before it launches.
20. **Forge Omega.** Land on the forge world and tear down its shield grid. The third fragment is in the core.
21. **The Null Beast.** In Null Basin's orbit, the Corsairs keep a **Leviathan Queen** as a war-beast. Kill it.

### Chapter 6: Relight the Lattice (The Cradle)

22. **Homecoming.** Salvage the Cradle Spire for the fourth fragment.
23. **The Iron Crown.** The Corsair King waits in the Crown Halo aboard the *Iron Crown*, a carrier the size of a moon district, with every ship he has left. Destroy it.
24. **Relight the Lattice.** Return to the Cradle. ECHO uses the four fragments and the gold in your engines to relight the first lane in three centuries. The Reach is one again, and you are free to fly all of it.

After the ending the campaign continues as free play: every location keeps spawning derelicts, monsters and patrols, so you can keep hunting rarer gear.

---

## Loot, monsters and special drops

- **Derelicts** are abandoned fighters, freighters, shuttles and escape pods. Small ones (pods, fighters): hover close until the ring fills. Big ones (shuttles, freighters): dock and walk inside in your suit. On planets: land and search them on foot. Each one gives credits and salvage parts, often a piece of gear, sometimes a crafting material. Gold beacons mark **vaults** with better loot. About one in seven derelicts is a **trap** that wakes pirate drones.
- **Monsters** drop crafting materials:

| Monster | Where | Drops |
|---|---|---|
| Ember Drake | Drakon's Reach, L4332 above all | Drake Scale (common), Ember Fang (rare), **Golden Dragon Bone (very rare)** |
| **Aurelion, the Golden Matriarch** | L4332 surface (boss) | **Golden Dragon Bone (guaranteed)** + legendary gear |
| Void Leviathan | belts, ocean worlds | Void Pearl |
| Hive Swarmer | jungle worlds | Hive Chitin |
| Stalker | desert / ice / ash worlds | Stalker Claw |
| Choir Sentinel | crystal worlds beyond the Veil | Choir Shard |
| Pirate gunships and carriers | everywhere | Corsair Power Core, stolen cargo |

- **Brann's Workshop** turns materials into mythic gear: the Hyper Booster, Dragonfire Cannon, Wyrmscale Plating, Leviathan Heart and more. Recipes are listed in [UPGRADES.md](UPGRADES.md).

## How you play it

- **You fly the ship.** It holds the throttle you set: THRUST raises it, SLOW brings it to a stop (press SLOW again from a standstill to reverse), and holding THRUST at full lights the afterburner. The default view is the cockpit.
- **Trading stations** (one per system: Cinderhold Docks, Lantern Exchange, Ember Bazaar, Prism Market, the Black Market, Cradle Ring): fly close, tap DOCK and the ship docks itself, seen from the cockpit. Inside: TRADE (sell the goods you found; every station wants different things, and contraband only sells at the Black Market), OUTFITTER (buy or sell gear), SHIPYARD (repairs and permanent ship upgrades: hull, shields, engines, weapons, missiles, cargo bay, reactor).
- **Abandoned ships**: tap BOARD next to a shuttle or freighter. You dock, seal your suit and walk the decks in first person: corridors, rooms, lockers and crates to search, flickering lights. Watch your oxygen and get back to the airlock in time. Story ships hide the mission item on their bridge.
- **Planets**: slow down near the ground, tap LAND, then EXIT SHIP. Walk the surface to supply caches and crashed ships to search them, and find your way back to the ship (the marker shows it). On airless worlds your oxygen runs out faster.

## Upgrades

There are **200 upgrades in 20 categories** (10 per category, from Common to Mythic). Each category is one slot in the Hangar, so you fit one item per slot:

Cannons · Ammo Cores · Missile Racks · Warheads · Shield Generators · Armor Plating · Engines · Boosters · Reactors · Targeting Computers · Sensor Arrays · Tractor Beams · Repair Systems · Countermeasures · Drone Bays · Atmospheric Kits · Cargo Modules · Hull Frames · Relics · Afterburner Mods.

Upgrades change your stats (damage, fire rate, shields, speed and so on) and many add an ability: burning or freezing shots, chain lightning, piercing rails, explosive bolts, lifesteal, dodging, thorns, missile clusters, companion drones, ramming boosts, or a phoenix rebirth. The full list is in [UPGRADES.md](UPGRADES.md).

---

## The Open Reach: six regional stories

Thirty more missions, five per system, played alongside the main story (the Cradle's after the ending). Each has a named person, a physical problem, several ways through, and one decision that changes the system. Design and details: [OPEN_REACH.md](OPEN_REACH.md).

| System | Story | Opens after | The decision |
|---|---|---|---|
| Cinder Verge | **The Missing Shift**: a freighter docks with full holds and empty bunks; the night shift from Hask was sold to the Corsairs, and some of them escaped | 5. Brann's Workshop | Publish the miners' route to the Guild, or keep it quiet |
| Tidewell | **The Moving Harbor**: a storm tore Ward Seven, a hospital, off its mooring | 9. The Marshal's Price | Settle the ward in a lagoon, or send it sailing a circuit |
| Drakon's Reach | **The Last Brood**: Aurelion's hatchlings answer a poachers' fake of her call | 13. The Golden Matriarch | A sanctuary on Scorchmere, or a migration corridor |
| Glasswind | **The Unsent Letters**: the Choir kept 300 years of undelivered mail | 18. Frozen Archive | Deliver the letters by hand, or publish the archive (and Vael's order to the Warden) |
| Corsair Expanse | **Colours Down**: Corsair crews want out now the Queen is dead | 21. The Null Beast | Ironreach as a free port, or Guild amnesty |
| The Cradle | **The First Lane**: everyone wants the relit lane at once; Ilsa Varn's fate on Aurum | 24. Relight the Lattice | ECHO keeps the lanes, or stays aboard |

New cast: **Juno Pike** (recovery tug *Small Favor*), **Lamplighter** (Guild dispatch), **Sefa Mbeki** (Hask night shift), **Dr. Ines Halloran** (Ward Seven), **Pim Arkady** (power skiff), **Kett Varo** (drake handler and former poacher), **Asha Linde** (Veil-runner), **Wren Calder** (Corsair pilot who wants out), **Captain Odile Marsh** (liner *Long Way Round*).
