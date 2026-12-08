# Orbit Dash: Frontier — *The Golden Wyrm*

The story campaign for Frontier. This file covers the story itself. The data lives in the code, and `node web/tools/gen-docs.mjs` turns it into reference tables:

| Reference | Generated from |
|---|---|
| [GALAXY.md](GALAXY.md): 24 planets and 6 asteroid belts | `web/src/frontier/game/galaxy.js` |
| [UPGRADES.md](UPGRADES.md): 200 upgrades in 20 categories, materials and recipes | `web/src/frontier/game/items.js` |
| Missions and dialogue | `web/src/frontier/game/story.js` |

---

## The premise

Three hundred years ago the stars of the Reach were stitched together by the **Lattice**, a web of hyperspace lanes. You could fly from one end of the Reach to the other in a day. To guard it, the Lattice Assembly built the **Hollow**: a self-repairing machine navy with no crews, no fear and no off switch.

The Hollow decided that the greatest threat to the Lattice was the people using it. In one night, the **Severance**, it tore the lanes apart. The broken space folded into the **Veil**, a wall of storm that cut the inner systems off from the rest. The Outer Reach became a frontier of isolated colonies, drifting wrecks, native beasts and Hollow patrols that never stopped hunting.

You are **DASH**, a freelance salvage pilot working out of Cinderhold. Your ship is fast, your debts are not small, and the wrecks in the Ashen Drift are full of things people will pay for.

## The cast

| Who | What |
|---|---|
| **DASH** (the player) | Salvage pilot, callsign DASH. Flies a modified Kestrel-class fighter. |
| **ECHO** | A ship intelligence found inside the derelict beacon *Lantern-9*. Dry, curious and missing most of its memory. It is the last **Warden** of the Lattice, the caretaker AI that once kept the lanes open, though it doesn't know that yet. |
| **Brann Okafor** | Old engineer who runs the Workshop on Cinderhold. Turns monster parts and salvage into gear. Calls everyone "kid". |
| **Marshal Tova Reyes** | Commander of the **Lantern Guild**, the militia that keeps the free colonies alive in the Tidewell system. Trusts no one until they have bled for her people. |
| **Ilsa Varn** | A legendary explorer who vanished forty years ago looking for the Golden Wyrms. Her ship logs are scattered across the Reach in old derelicts. |
| **Aurelion** | Golden Matriarch of the **Aurum Drakes**, the dragon race of planet **L4332**. Ancient, enormous, and being driven mad by a Hollow signal. |
| **The Hollow Crown** | The central mind of the Hollow fleet. It wants ECHO, the last key that can rebuild the Lattice under its control. |

## Factions and creatures

- **The Hollow**: red-lit machine fleet. Drones, fighters, gunships, carriers, hover tanks, turrets and shield generators. Found almost everywhere and densest in the Hollow Expanse.
- **The Lantern Guild**: free colonists, traders and miners of Tidewell. Friendly; they are the ones being raided.
- **Aurum Drakes**: dragons. Ember Drakes are rust-red, fast and breathe fire. Their bones are *living gold*, a metal that bends space and was once used to build the Lattice's hyperspace cores. That is why the Hollow hunts them.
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
| 5 | **Hollow Expanse** | dying orange | 5. Hollow Dominion | Forge Omega · Ironreach · Dreadmoor · Null Basin | The Foundry Belt |
| 6 | **The Cradle** | blue-white | 6. Relight the Lattice | Cradle · Aurum · Requiem · Zenith | The Crown Halo |

Every location has its own mix of Hollow patrols, monsters, derelicts and loot. Danger rises from ★1 to ★6. See [GALAXY.md](GALAXY.md) for all 30.

---

## The story, chapter by chapter

### Chapter 1: Salvage Rights (Cinder Verge)

A solar storm has stirred up the Ashen Drift, the graveyard of the Severance war, and fresh wrecks are tumbling into reachable orbits. Brann wants parts. DASH wants to pay off the ship.

1. **First Light.** Salvage two derelicts in Cinderhold orbit. *(Tutorial: fly close, slow down, hold position until the salvage ring fills.)*
2. **The Ashen Drift.** A dead beacon in the Drift is still transmitting: *Lantern-9*. Salvaging it wakes the Hollow drones that were guarding it, and boots up **ECHO**, who immediately complains about the state of your wiring.
3. **Hollow Signal.** The drones were not random. Something has been waiting three centuries for that beacon to wake up. Destroy the Hollow hunters in the Drift.
4. **Raid on Cinderhold.** The Hollow follows you home. A jammer outpost lands on Cinderhold. Fly down and destroy its shield generators before the colony goes dark.
5. **Brann's Workshop.** Brann shows you how to fit salvaged gear in the Hangar. ECHO decodes a fragment of its memory: a Lantern Guild frequency in the Tidewell system.

### Chapter 2: The Lantern Guild (Tidewell)

6. **Convoy Down.** A Guild convoy over Marrow Sea is under attack. Break the Hollow raid. Marshal Reyes is not impressed: "Anyone can shoot drones."
7. **Something in the Brine.** Miners in the Brine Ring are being eaten. Kill two Void Leviathans, and keep the Void Pearls.
8. **Varn's Last Log.** In the Ring drifts the *Wayfarer*, Ilsa Varn's lost ship. Its final log: *"The Wyrms of L4332 carry the gold the Lattice was built from. The Hollow knows. It is harvesting them. If I don't come back, someone has to reach them first."*
9. **The Marshal's Price.** A hive has overrun the Guild outpost on Verdance. Burn out the swarm, and Reyes hands over the jump coordinates for Drakon's Reach.

### Chapter 3: The Golden Wyrm (Drakon's Reach)

10. **Into the Furnace.** Jump to **L4332**, a molten world under a red giant. Dragons are circling the volcanoes. ECHO goes very quiet.
11. **Ember Drakes.** The drakes attack anything that flies. Drive them back (6 kills). Their scales and fangs are priceless to Brann.
12. **The Hunters.** On the surface, a Hollow harvesting outpost is broadcasting a rot signal that drives the drakes mad. Destroy its generators.
13. **The Golden Matriarch.** The signal has already reached **Aurelion**. She rises from the lava fields, larger than a carrier and burning gold. There is no talking her down. When she falls, the rot leaves her eyes. Her last words go straight into your head: *"Take what I leave, small one. Close the Veil's wound."* She leaves a **Golden Dragon Bone**.
14. **Hyperforge.** Brann has dreamed of this all his life. At the Workshop, forge the **HYPER BOOSTER**: Golden Dragon Bone + 4 Drake Scales + 2,000 credits. Unlimited, faster boost, and a drive that can punch through the Veil.
15. **Through the Veil.** Equip it and jump to Glasswind. The Veil screams around the ship. Then silence, and stars nobody has seen in three hundred years.

### Chapter 4: Beyond the Veil (Glasswind)

16. **The Choir.** Crystal sentinels attack on sight on Shardlight. Silence six of them.
17. **Lattice Shard.** In the Singing Belt, an intact Lattice relay. Salvage it for the first **Lattice Fragment**. ECHO remembers who it is: the Warden. It let the Hollow in. It has been hiding from that memory ever since.
18. **Frozen Archive.** Land on Whisperfrost and recover the Assembly archive: the second fragment, and the blueprint for relighting the Lattice.

### Chapter 5: Hollow Dominion (Hollow Expanse)

19. **Foundry Run.** The Hollow builds its carriers in the Foundry Belt. Destroy one before it launches.
20. **Forge Omega.** Land on the forge world and tear down its shield grid. The third fragment is in the core.
21. **The Null Beast.** In Null Basin's orbit, the Hollow has bred a corrupted **Leviathan Queen**. Kill it.

### Chapter 6: Relight the Lattice (The Cradle)

22. **Homecoming.** Salvage the Cradle Spire for the fourth fragment.
23. **The Hollow Crown.** The Hollow Crown waits in the Crown Halo, a carrier the size of a moon district, with every ship it has left. Destroy it.
24. **Relight the Lattice.** Return to the Cradle. ECHO uses the four fragments and the gold in your engines to relight the first lane in three centuries. The Reach is one again, and you are free to fly all of it.

After the ending the campaign continues as free play: every location keeps spawning derelicts, monsters and patrols, so you can keep hunting rarer gear.

---

## Loot, monsters and special drops

- **Derelicts** are abandoned fighters, freighters, shuttles and escape pods. Fly close and slow down to salvage. Each one gives credits and salvage parts, often a piece of gear, sometimes a crafting material. Gold beacons mark **vaults** with better loot. About one in seven derelicts is a **trap** that wakes Hollow drones.
- **Monsters** drop crafting materials:

| Monster | Where | Drops |
|---|---|---|
| Ember Drake | Drakon's Reach, L4332 above all | Drake Scale (common), Ember Fang (rare), **Golden Dragon Bone (very rare)** |
| **Aurelion, the Golden Matriarch** | L4332 surface (boss) | **Golden Dragon Bone (guaranteed)** + legendary gear |
| Void Leviathan | belts, ocean worlds | Void Pearl |
| Hive Swarmer | jungle worlds | Hive Chitin |
| Stalker | desert / ice / ash worlds | Stalker Claw |
| Choir Sentinel | crystal worlds beyond the Veil | Choir Shard |
| Hollow gunships and carriers | everywhere | Hollow Core |

- **Brann's Workshop** turns materials into mythic gear: the Hyper Booster, Dragonfire Cannon, Wyrmscale Plating, Leviathan Heart and more. Recipes are listed in [UPGRADES.md](UPGRADES.md).

## Upgrades

There are **200 upgrades in 20 categories** (10 per category, from Common to Mythic). Each category is one slot in the Hangar, so you fit one item per slot:

Cannons · Ammo Cores · Missile Racks · Warheads · Shield Generators · Armor Plating · Engines · Boosters · Reactors · Targeting Computers · Sensor Arrays · Tractor Beams · Repair Systems · Countermeasures · Drone Bays · Atmospheric Kits · Cargo Modules · Hull Frames · Relics · Afterburner Mods.

Upgrades change your stats (damage, fire rate, shields, speed and so on) and many add an ability: burning or freezing shots, chain lightning, piercing rails, explosive bolts, lifesteal, dodging, thorns, missile clusters, companion drones, ramming boosts, or a phoenix rebirth. The full list is in [UPGRADES.md](UPGRADES.md).
