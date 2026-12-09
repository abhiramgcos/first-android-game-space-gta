# Orbit Dash — *The Open Reach*

A design plan for a single-player expansion of **Frontier**, for Android and the browser.

**Status: built** (all milestones M1–M7 on branch `feature/open-reach`; see [What is built](#13-what-is-built)). The sections below are the design; section 13 lists where the build differs from it. Where the repository already defines something (the cast, the 24 original missions, the 30 locations, the 200 upgrades, the controls, the engine), the repository wins:

| Source of truth | File |
|---|---|
| Story, cast, original missions | [STORY.md](STORY.md), `web/src/frontier/game/story.js` |
| 24 planets and 6 belts | [GALAXY.md](GALAXY.md), `game/galaxy.js` |
| 200 upgrades, materials, recipes | [UPGRADES.md](UPGRADES.md), `game/items.js` |
| Controls and stations | [HOW_TO_PLAY.md](HOW_TO_PLAY.md), `game/trade.js` |
| Engine, budgets, module contracts | [ARCHITECTURE.md](ARCHITECTURE.md) |

Expansion missions are numbered **1–30** on their own, separate from the original 24. Names of new characters, ships and places are proposals.

---

## Contents

1. [The goal](#1-the-goal)
2. [Reasons to fly: careers and session lengths](#2-reasons-to-fly)
3. [Maps, orbits and travel](#3-maps-orbits-and-travel)
4. [The Kestrel: cockpit, docking, berths and the ship's interior](#4-the-kestrel)
5. [Weapons and builds](#5-weapons-and-builds)
6. [Enemies and encounters](#6-enemies-and-encounters)
7. [The six regional campaigns (30 missions)](#7-the-six-regional-campaigns)
8. [Jobs, familiar pilots and consequences](#8-jobs-familiar-pilots-and-consequences)
9. [Economy and progression](#9-economy-and-progression)
10. [Phone, accessibility and comfort](#10-phone-accessibility-and-comfort)
11. [How to build it in this codebase](#11-how-to-build-it)
12. [Open questions](#12-open-questions)
13. [What is built](#13-what-is-built)

---

## 1. The goal

> I take a job because I need credits, change my plan because I see something interesting, and come home with a story that could only have happened on that trip.

### The fifteen-minute test

Every system in this plan is judged against one scene:

1. DASH takes a delivery of two coolant drums at Cinderhold. It pays enough to fix the Kestrel's hull.
2. Crossing the Ashen Drift, ECHO picks up a distress call from **Juno Pike** in the tug ***Small Favor***. She is fine. Her tow cable has wrapped around a rotating ore drum, and every turn winds it tighter.
3. There are three readable ways to help:
   - **Fly close, match the rotation** and take the weight off the cable with the tractor.
   - **Shoot the glowing release coupling** from range with a precision weapon.
   - **Tag the wreck** and pass the coordinates to the Guild dispatcher, then fly on.
4. Help in person and Juno offers a shortcut *through* the hollow drum. The opening comes round once per rotation. Clean pass: the coolant arrives early. Clip it: a drum comes loose. Chase it, ask Juno to catch it, or deliver one drum for part pay.
5. Two sessions later, DASH limps home with a damaged engine. *"Small Favor to Kestrel. Leave the throttle alone. I've got you."* The tug brings the ship in over the last hundred metres.

### The encounter recipe

Build the expansion out of encounters this size:

| Ingredient | Rule |
|---|---|
| **A person** | Someone with a name, a ship and a voice. They can come back. |
| **A physical problem** | Something you can see from the cockpit: a spinning drum, a drifting ward, a tide lifting a gangway. Never only a timer. |
| **Several readable solutions** | Usually three: a piloting solution, an equipment solution, and a cheap or hands-off one. Each is visible before you commit. |
| **A different outcome per solution** | Different reward, different follow-up, different line later. No solution is a "fail". |
| **Sometimes, a callback** | A world flag that a later scene can use. At most one callback per session, so they stay special. |

### Design rules

- **Every required step can be done with ordinary campaign gear.** Specialist builds earn a shortcut, an extra rescue, better salvage or a faster time.
- **Failure moves the story forward.** A lost civilian ship becomes a pod recovery. A missed scan opens a second observation site. A lost race records a time and offers a retry on the spot.
- **Save before set pieces.** Never make the player repeat a quiet transfer to retry a hard maneuver.
- **Physical evidence counts.** Find the scratched bunk before you take the mission, and the journal already knows.
- **The original 24 missions stay as they are.** The expansion adds regional campaigns between them and a post-ending campaign in the Cradle. The only changes to the original game are ambient (Juno's tug can appear in the background of original missions, for example).

---

## 2. Reasons to fly

### Six careers, one world

The careers share the same map, ship and gear. Nothing is locked behind a class choice; you are what you have been doing lately.

| Career | Core loop | Gear that helps | Feeds into |
|---|---|---|---|
| **Courier** | Pick up, fly, deliver intact and on time | Cargo Modules, Engines, Atmospheric Kits | Captains who later offer discreet runs |
| **Explorer / surveyor** | Find landmarks, scan sites and creatures, chart routes | Sensor Arrays, Boosters, Atmospheric Kits | Racing shortcuts, express routes, new job sites |
| **Rescue pilot** | Recover pods, carry patients, tow disabled ships | Tractor Beams, Shield Generators, Repair Systems | Familiar pilots who repay the favour |
| **Salvage operator** | Board, search, cut free and tow valuable parts | Tractor Beams, precision Cannons, Sensor Arrays | Workshop parts, ships returned to local traffic |
| **Racer** | Fly timed sector courses and canyon runs | Engines, Afterburner Mods, Boosters | Prize money, racing rivals, hidden routes |
| **Escort / fighter** | Protect convoys, break raids, clear pirate camps | Cannons, Countermeasures, Drone Bays | Guild standing, convoy captains |

Careers feed each other on purpose. A good canyon survey reveals a racing line. A successful escort introduces a captain who later needs a quiet delivery. A salvaged engine can be sold, turned into a Workshop part, or fitted back into a grounded ship so it rejoins local traffic.

**Career ranks** (1–5 per career) track what you have done, not what you chose. Each rank unlocks better-paying jobs of that kind and one cosmetic or cockpit trinket. Ranks never gate story missions.

### Three session lengths

| Length | What the player can finish |
|---|---|
| **5–10 min** | One local job, one landmark, one racing sector time, one pod recovery, or one compact wreck. |
| **15–25 min** | One regional story mission, a larger interior, or a two-stop contract with an optional detour. |
| **30–45 min** | A trade circuit, a multi-stage regional operation, testing a specialised build, or a mystery across several locations. |

The job board labels every job with its expected length (⏱ short, medium, long), measured in active play.

### Pins

The player can pin **one story lead** and **one personal objective** at a time:

- A story lead: *"Find the missing shift."*
- A personal objective: *"Save 3,400 credits for Cargo Bay level 3,"* or *"Beat 1:12 on the Hask rover road."*

Both show as small markers on all three map layers. When they point to the same body, the map draws them together with a short line: *"Both your pins lead to Pell's Rest."* That moment is the hook for changing plans.

---

## 3. Maps, orbits and travel

### Three map layers

| Layer | Shows | Used for |
|---|---|---|
| **Galaxy** | The six systems, the Veil, access requirements (chapter, Hyper Booster), jump routes, express routes once charted | Choosing a system; interstellar jumps |
| **System** | Planets and the belt **moving on their orbits**, stations, convoy departures, predicted positions at arrival, job and pin markers | Planning transfers; seeing close approaches |
| **Local** | One body: high orbit, low orbit, atmosphere, surface regions, landing pads and sites | Picking where to arrive, land or search |

Each layer has its own activity:

| Altitude band | What happens there |
|---|---|
| **High orbit** | Convoy assembly, transfer cruise in and out, long-range scans |
| **Low orbit** | Docking, interception, salvage, boarding |
| **Atmosphere** | Weather, flight challenges, glides, spotting landmarks |
| **Surface** | Park, walk, drive (where there is a road), repair, trade, meet people |

### Silhouettes before labels

Every named place gets a shape the pilot recognises before its label appears. The brief's examples are the standard: Rustmoor's carrier on its side, Tidewell's crescent hospital with one dark ward, the Foundry Belt shipyard that looks like an asteroid until a carrier slides out of it, the shadow of Zenith's broken spire pointing across the dunes at its optical bench. Section 7 gives each of the 30 destinations its silhouette.

Rule: **one silhouette per destination, readable at 1,500 m against the sky.** Labels fade in only when the shape is already on screen.

### Moving planets

Each system runs an orbital clock that advances **only during active play**. Closing or pausing the game stops it, along with ordinary contract timers.

- **Periods:** 24 minutes for the innermost body up to 84 minutes for the outermost (prototype values). The belt is a ring; its "position" is the arc where the busiest rock field and its landmark sit.
- **Close approaches:** two bodies with periods of 24 and 36 minutes line up every 72 minutes of play. While they are close, the route board offers short, well-paid courier runs, an unusual convoy, or a sprint race between them.
- **Wide separations:** long-haul jobs pay more while the gap is large.
- **Predictions:** the system map shows where the destination will be on arrival, before you depart. Ordinary routes are always available; orbital timing only adds options.

### Travel methods

| Method | What it does | Target length |
|---|---|---|
| **Manual flight** | Full throttle, SLOW, reverse and afterburner near stations, wrecks, traffic and terrain | — |
| **Transfer cruise** | Body to body within a system. You can drop out for a signal, look, and resume the route | 30–90 s per leg |
| **Map warp** | To a safe orbit at an unlocked destination. Shows contract time used before you confirm | a few seconds |
| **Interstellar jump** | Between unlocked systems. Every route across the Veil checks for a fitted **Hyper Booster**, ferries and express routes included | short transition |
| **Atmospheric descent** | Choose a public pad, your own waypoint, or open ground that is safe to land on. The fastest way through a storm may be a bad idea with patients aboard | 15–40 s |
| **Ferries and recovery tugs** | Carry ship and pilot between eligible ports. A preview says what happens to passengers, freight and open jobs | instant + preview |

**Transfer cruise** is the main stage for surprises. Signals along the route are rolled from the region's encounter table (section 8): a distress call, a drifting cargo pod, a drake flock, a pirate checkpoint, a race marker. Dropping out costs nothing but contract time.

### Express routes (after the original ending)

After mission 24, the player can survey two express connections:

- **Cinder Verge → Drakon's Reach**
- **Glasswind → The Cradle**

The first trip on each is an expedition (missions 27 and 30). Afterwards it is a fast route on the galaxy map: the reward for having charted it.

---

## 4. The Kestrel

### The canopy comes first

The canopy is the most important instrument. Keep its centre clear enough to see the docking arm, the fighter coming in, or the hatchling trying to follow the ship. The central instrument changes with what the pilot is doing:

| Flight state | The cockpit shows |
|---|---|
| **Normal flight** | Throttle, direction of travel, selected contact, closing speed, shield, hull, next waypoint |
| **Combat** | Target silhouette, primary heat, missile lock, direction of incoming threats, condition of any ship you protect |
| **Towing** | The load's position behind you, cable tension, and an arrow for which way it will swing |
| **Rescue** | Passenger condition, pickup direction, nearest safe berth, and whether your flying is shaking the cabin |
| **Docking** | Assigned berth, relative speed, alignment rings, and one clearly placed **ABORT** |
| **Survey** | Signal strength and a visible waveform or shape. Every survey can be completed with the sound off |

The game picks the state from context (a tow cable attached means *Towing*), and the pilot can't get stuck in the wrong one.

### Controls stay the same

Steering, **FIRE**, **MISSILE**, **THRUST**, **SLOW** and the contextual **USE** pill cover everything. On a phone, **a new situation introduces at most one new thumb action**, and it appears in the USE pill, which already exists.

- **Power presets:** four one-tap presets on the cockpit — *Balanced*, *Acceleration*, *Weapon cooling*, *Shield recovery*. Each shifts reactor output, nothing more.
- **Detail lives on the pause panel:** power management, gear comparisons and the full journal.

### Docking you can learn

Today the ship docks itself. The expansion keeps that and adds a manual approach worth learning:

1. **First manual attempt:** the tower lights the correct lane and ECHO calls out closing speed.
2. **Later visits:** request a faster manual approach.
3. **Small reward** for a clean manual approach: a handling bonus, and intact or early delivery bonuses on time-sensitive cargo.
4. **Assisted docking stays at every public port** and gives full mission credit.
5. **A missed approach becomes a fly-around** with room to recover, never a crash or a fail.

### Walkable berths

Every main station gets a walkable berth with an observation window, a local counter and a short route back to the Kestrel. The same services stay available from the cockpit; both use the same inventory and transactions.

- Deliver a crate at the counter, and the gap in the ship's hold is visible when you walk back.
- The counter is where familiar pilots wait for you (section 8).

### The Kestrel's own interior

A small walkable cabin behind the cockpit:

- **A locker** that displays one favourite piece of gear.
- **A shelf** that holds one object from each completed regional story: a shed drake scale, a ward wristband, a tuning crystal.
- **The ship's terminal** replays important radio messages and shows where familiar pilots were last seen.
- **Letters and souvenirs:** a passenger's handwritten thank-you is worth more here than another percentage increase.

---

## 5. Weapons and builds

### Four parts of a loadout

The existing Hangar categories already divide the job well:

| Slot | Decides | Existing examples |
|---|---|---|
| **Cannon** | Firing rhythm | Pulse Blaster, Light Repeater, Scatter Blaster, Rail Driver, Plasma Repeater, Stormcaller Triad |
| **Ammo Core** | What a hit does | Cryo Core (slow), Ion Core (chain), Incendiary Core (burn), Void Core (pierce) |
| **Missile Rack** | How the secondary handles and reloads | Quick-Load Rack, Hunter Rack, Swarm Rack, Siege Rack |
| **Warhead** | What the payload does | EMP Warhead (stun), Cluster Warhead, Napalm Warhead |

Reactors, Sensor Arrays, Drone Bays, Countermeasures, Tractor Beams and Hull Frames support the build.

### Weapon families

| Family | Why it's fun | Where it struggles |
|---|---|---|
| **Pulse and repeater** | Track a fighter through a long turn. The visible bolt stream teaches leading the target | Heat builds under sustained fire; brief openings favour heavier guns |
| **Scatter** | One broad burst catches a close drone cluster. Rewards flying near terrain | Spread wastes damage in open space |
| **Precision rail** | Line up a shot through a rotating wreck opening and hit an exposed part | A miss means a long recovery |
| **Thermal and plasma** | Keep a big target burning, then break away while the burn finishes | Poor cooling and broken contact limit output |
| **Arc and ion** | Strip a shield, chain through clustered drones; the arc shows why the shot worked | Enemies that spread out break the chain |
| **Guided ordnance** | Hold a lock through a maneuver and pick the moment to spend a limited charge | Cover, decoys and broken locks waste launches |
| **Control** | Nets, tractor effects and disruption save a civilian ship or hold a target for inspection | Gives up damage compared with a combat fit |

### Prototype numbers (tuning hypotheses)

| Family | Damage | Interval | DPS | Effective range |
|---|---|---|---|---|
| Pulse | 10 | 0.25 s | 40 | ~450 m |
| Scatter | 5 × 5 pellets | 0.5 s | 50 (all pellets hit) | ~180 m |
| Precision | 54 | 1.5 s | 36 | ~900 m |
| Arc | 12 + 6 per chain jump | 0.4 s | 30 + 15 per jump | ~300 m |

**Calibration note:** today's base blaster does 10 damage at 7 shots per second (70 DPS) with about 765 m of bolt travel (`entities/player.js`). The figures above are about half that. Either scale them all up by ~1.75 or retune enemy health together with them; don't mix the two scales.

### Heat

A prototype heat gauge from 0 to 100:

- A pulse cannon adds 5 heat per shot and cools 12 per second. At 4 shots per second that is a net **+8 per second**: about 12 seconds of continuous fire from cold.
- **At 100 the primary vents down to 40** (about 5 seconds at 12 per second). Steering, MISSILE and USE stay available.
- Temporary power-ups (laser, nets, missile storm) show their remaining time and return cleanly to the fitted loadout.

### The hangar test range

Three exercises, picked from the Hangar:

1. **Weaver:** track a drone that weaves.
2. **Escort:** defend a slow freighter from three attackers.
3. **Window:** hit a node visible only briefly through a rotating ring.

Results show time, accuracy, heat downtime, and damage taken by the protected ship. The point is to show that the biggest damage number can still be a poor escort build.

### Three builds that feel different at once

| Build | Fit | Success looks like |
|---|---|---|
| **Escort pilot** | Pulse cannon, Cryo Core, Quick-Load Rack, a shield drone | The freighter reaches port with its cargo intact |
| **Wreck runner** | Rail Driver, strong Sensor Array, Tractor Beam | Opens a blocked salvage path, takes the valuable part, leaves before the wreck rotates shut |
| **Heavy breaker** | Heavy armor, Plasma or Sunlance, Siege Rack | Slow to turn, devastating when a big enemy exposes a weak section for a few seconds |

---

## 6. Enemies and encounters

### Behaviour you can read from the cockpit

| Enemy | Tell |
|---|---|
| **Interceptor** (new Corsair type) | Flashes paired engines just before a dash |
| **Jammer** (new) | Unfolds a dish and paints a line toward the ship it is disrupting |
| **Carrier tender** (new) | Closes its service bay while its projector is active |
| **Choir sentinel** (exists) | Repeats a visible rhythm before each prism burst |
| **Void leviathan** (exists) | Bends the debris field before it surfaces |
| **Hover tank** (exists) | Sends a ground wave you can see travelling along the terrain |

### Encounter templates

| Template | Setup | Ways through |
|---|---|---|
| **Wreck-field pursuit** | An interceptor slips behind a carrier rib | Chase it through the gap, or turn for the exit and meet it on the other side |
| **Convoy defense** | Three attackers threaten different ships | Break the jammer's link so the convoy can maneuver, or tow a disabled freighter behind cover |
| **Surface relay fight** | A hover tank's wave rolls toward you | Climb over it, drop behind a ridge, hit the exposed generator; then land and finish the repair on foot |
| **Capital ship** | A projector cycles, a service bay opens, a friendly skiff needs a way in | Destroy the tender, or get the skiff aboard: different victories, different rewards |
| **Wildlife** | A creature with a pattern | Read it, keep observation distance, finish the survey. Understanding it beats merely surviving it |

### Protect the player's time

- A lost civilian ship becomes a **pod recovery**.
- A missed scan opens a **second observation site**.
- A lost race records the time and offers an **immediate retry** at the start line.
- **Checkpoint saves** before every set piece. Retrying never replays a quiet transfer.

---

## 7. The six regional campaigns

Each region has:

- **5 story missions**
- **4 repeatable activities**
- **5 permanent destinations** (the system's 4 planets and its belt), each with a silhouette
- **1 major choice** that changes the region permanently
- **1 signature sequence**

The player can find a mission's physical evidence before formally taking the mission; the journal recognises it.

### Where the regions fit in the original story

| Region | Opens after original mission | Missions |
|---|---|---|
| 1. Cinder Verge — *The Missing Shift* | 5, Brann's Workshop | 1–5 |
| 2. Tidewell — *The Moving Harbor* | 9, The Marshal's Price | 6–10 |
| 3. Drakon's Reach — *The Last Brood* | 13, The Golden Matriarch | 11–15 |
| 4. Glasswind — *The Unsent Letters* | 18, Frozen Archive | 16–20 |
| 5. Corsair Expanse — *Colours Down* | 21, The Null Beast | 21–25 |
| 6. The Cradle — *The First Lane* | 24, Relight the Lattice (the original ending) | 26–30 |

A region never blocks the main story, and the main story never closes a region.

### New recurring characters

| Who | Where | Role |
|---|---|---|
| **Juno Pike** | Cinder Verge | Recovery-tug pilot, ***Small Favor***. Calm, funny, owed favours by half the Verge |
| **Orrin Lamb, "Lamplighter"** | Cinder Verge, Tidewell | Lantern Guild dispatcher. The voice on the job board |
| **Sefa Mbeki** | Cinder Verge | Shift foreman of the missing miners |
| **Dr. Ines Halloran** | Tidewell | Surgeon who stayed aboard Ward Seven |
| **Pim Arkady** | Tidewell | Engineer of a convoy power skiff |
| **Kett Varo** | Drakon's Reach | Drake handler at the Ember Bazaar; former poacher |
| **Asha Linde** | Glasswind | Veil-runner at Prism Market; reads Choir light better than anyone |
| **Wren Calder** | Corsair Expanse | Corsair pilot who wants out, along with her crew |
| **Captain Odile Marsh** | The Cradle | Captain of the liner *Long Way Round*, first through the relit lane |

---

### System 1 — Cinder Verge: *The Missing Shift*

**Regional character.** An industrial frontier where pilots know each other by call sign. Opens after original mission 5.

**Destinations (proposed orbital order) and silhouettes**

| Destination | Silhouette | What's there |
|---|---|---|
| **Cinderhold** | Horseshoe landing yard under Cinderhold Docks | Brann's Workshop, a walkable berth |
| **Rustmoor** | A carrier lying on its side | A walkable spine |
| **The Ashen Drift** | A rotating ore ship beside a broken mast | The *Small Favor* scene |
| **Pell's Rest** | Fishing islands joined by a tidal pier | The miners' refuge |
| **Hask** | A glacier mine, a warming hut, a rover road | Fragile-sample runs |

**Missions**

| # | Mission | What happens | Ways through | Leaves behind |
|---|---|---|---|---|
| 1 | **The Empty Berth** | A freighter docks with a full hold and empty bunks. Walk it with Brann | A scratched bunk number and an odd docking-ledger entry: two independent leads | Either lead advances mission 2 |
| 2 | **A Ship That Answered** | Match rotation with the freighter's sister ship in the Ashen Drift, board, find the recorder | Either airlock (one through a spinning hull section, one via a cut-open cargo door) | Who authorised the diversion; a lifeboat track toward Pell's Rest |
| 3 | **The Carrier on Its Side** | Land on Rustmoor, follow a cable through the tilted carrier. A corridor that ran level is now a climb | Restore the relay | The refuge's location (independently of mission 2), and an exterior lift back to the ship |
| 4 | **Names at Low Tide** | The missing miners are under a fishing pier. The tide starts lifting the gangway | Carry the injured to the Kestrel on foot, or tow the whole launch round the island | How many arrive fit to work (affects mission 5's convoy) |
| 5 | **Who Gets the Coordinates?** | **Major choice** | Publish the route and escort the first Guild relief freighter, or trust the miners and fly the first discreet supply run | **Guild path** or **Quiet path** |

**Repeatables:** tow scrap through a weighbridge · recover transponders from rotating wrecks · deliver medicine to the tidal piers · carry fragile mine samples along Hask's rover road.

**Signature sequence:** tow a hull section out through the ribs of the sideways carrier while sunlight sweeps across the opening.

**Payoff:** next time at Cinderhold, either a Guild freighter at the outer pad (*Guild path*) or a courier waiting behind Brann's workshop (*Quiet path*), each with its own job line.

---

### System 2 — Tidewell: *The Moving Harbor*

**Regional character.** A blue-star system where a storm decides which settlements can reach medical care. Opens after original mission 9.

| Destination | Silhouette | What's there |
|---|---|---|
| **Verdance** | A canopy pump station over a flooded turbine hall | The pump loop |
| **Marrow Sea** | A crescent hospital (one dark ward) beneath Lantern Exchange | Guild capital |
| **The Brine Ring** | Tethered ice rigs | Ice-pod towing |
| **Glasswater** | A relay under transparent lake ice | The last forecast |
| **Tidewell Prime** | A chain of storm towers with sheltered landing decks | Storm sampling |

| # | Mission | What happens | Ways through | Leaves behind |
|---|---|---|---|---|
| 6 | **A Berth Underwater** | Ward Seven's mooring is empty. Its crew cut the hospital loose to survive a storm | Inspect the mooring on foot or scan it from the cockpit | A service buoy reports one surgical room still occupied (Dr. Halloran) |
| 7 | **The Last Forecast** | Walk under Glasswater's ice to recover a sky image | Match its cloud shape to a live tower reading (visual survey) | The ward's likely drift path |
| 8 | **Room for One More** | Fly a Guild ambulance into a convoy breakup | Tow Pim's power skiff, or take Pim aboard | How the ward gets its beacon back (skiff power vs Pim's repair) |
| 9 | **Seven Minutes of Quiet** | Land at Verdance while another pilot holds the platform steady | Restore the pump loop on foot. Through the windows, watch the berth drain | The berth the ward will use |
| 10 | **A Harbor of Their Own** | **Major choice** | Settle the hospital in a sheltered lagoon, or rig it to serve distant colonies on a permanent circuit. Fly its first patient transfer | **Fixed ward** or **Mobile ward** |

**Repeatables:** rescue drifting crews · tow ice pods into sheltered water · sample storms at three altitudes · deliver refrigerated supplies without letting them spoil.

**Signature sequence:** dock an ambulance with the moving hospital while both drift past a storm tower.

**Payoff:** a **fixed ward** becomes a familiar medical port with a walkable berth. A **mobile ward** publishes a timetable on the system map, and later trips can be planned around where it will be.

---

### System 3 — Drakon's Reach: *The Last Brood*

**Regional character.** Under a red giant, young drakes keep answering a call from Aurelion's empty roost. Opens after original mission 13.

| Destination | Silhouette | What's there |
|---|---|---|
| **L4332** | A basalt roost; a lava-tube listening station | Aurelion's roost |
| **Scorchmere** | Three thermal chimneys and a hatchery ledge | Possible sanctuary |
| **The Wyrm's Teeth** | A poaching tender wedged between volcanic shards | The false mother |
| **Ashveil** | Ember Bazaar in orbit; a shaded handlers' market below | Kett Varo |
| **Obsidian Crown** | Gold spires and walkable terraces | The song in bone |

| # | Mission | What happens | Ways through | Leaves behind |
|---|---|---|---|---|
| 11 | **The Empty Roost** | Record echoes under Aurelion's roost | ECHO separates a mechanical note from the natural calls | The false signal's bearing |
| 12 | **False Mother** | Find the tender, match its rotation, board it | Recover the transmitter that imitates Aurelion (or destroy it from outside with a precision shot through the open bay, losing the data) | The transmitter, and Kett's old crew name in its logs |
| 13 | **Across the Red Water** | Fly a survey skiff beside the brood; learn which arch the hatchlings recognise; lead them through the thermals | A frightened juvenile lands on a marked ledge, where you can try again | How many follow you |
| 14 | **A Song in Bone** | Walk the gold spires; record the wind through three formations | Rebuild a call the brood recognises without poachers' gear | The call, as a playable cockpit tone |
| 15 | **A Place to Return** | **Major choice** | Found a sanctuary on Scorchmere, or mark a migration corridor; fly behind the youngest drake until it is safe | **Sanctuary** or **Corridor** |

**Repeatables:** identify individual drakes · unpowered glides through thermal courses · salvage tender transmitters · deliver filters to ash-buried settlements.

**Signature sequence:** cut the skiff's engine inside a thermal and glide beside a juvenile long enough that it stops treating the ship as a threat.

**Payoff:** a **sanctuary** fills Scorchmere's ledges with growing drakes. A **corridor** sends flocks across your canopy on later flights through the system.

---

### System 4 — Glasswind: *The Unsent Letters*

**Regional character.** The Choir stores information as light, pitch and motion. When the Severance cut the lanes, millions of messages were waiting in the Lattice relays. They were never delivered. The Choir has been keeping them for three hundred years. ECHO, who now remembers being the Warden, is the one who stranded them. Opens after original mission 18.

| Destination | Silhouette | What's there |
|---|---|---|
| **Shardlight** | Violet plateaus around a ring of standing crystals that pulse in sequence | The Choir's "reading circle" |
| **Prism Deep** | A green canyon whose walls glow in bands at dusk | The living archive |
| **Whisperfrost** | A sorting tower half-buried in violet ice, conveyors frozen mid-air | The Dead Letter Office |
| **Halcyon** | Prism Market in orbit; lantern platforms in a blue jungle | The Veil-runners, Asha Linde |
| **The Singing Belt** | A crystal asteroid shaped like a bell, with the Lattice relay inside its mouth | Bell runs |

| # | Mission | What happens | Ways through | Leaves behind |
|---|---|---|---|---|
| 16 | **The Dead Letter Office** | Behind the Frozen Archive lies a mail-sorting hall. Walk it: frozen conveyors, 40,000 routing tags, one sealed message marked *"to whoever opens this"* | ECHO reads the tags on foot, or the player traces the conveyor power by flying the outside of the tower | Most letters were rerouted to relay buffers in the Singing Belt, and the Choir took them |
| 17 | **Pitch and Pattern** | Observe a Choir sentinel at Shardlight without firing | Hold observation distance and survey (sound-off friendly waveform), or tap a resonator with a precision shot to make it repeat, or let ECHO mimic it and risk a fight | The Choir's three-shape "grammar", shown as cockpit glyphs from now on |
| 18 | **The Bell Courier** | Carry a tuned crystal "letter" through the Singing Belt. Every bump rings it and changes the message | Fly clean, tow it in a tractor cradle (slow, steady), or split it into three smaller shards (easier, but one letter is lost) | How complete the first letter is |
| 19 | **Light Eaters** | Swarms in Prism Deep feed on the canyon's light, and the canyon walls are the archive | Fight the swarm, lure it away with a light decoy (Countermeasures or a flare drop), or shade the walls with nets while the Choir copies its record to the relay | How much of the archive survives |
| 20 | **Return to Sender** | **Major choice** | Deliver the letters to the descendants at Halcyon, one family at a time, or give the whole archive to the Cradle keepers so it can be read across the Reach. Fly the first delivery | **Delivered** or **Published** |

**Repeatables:** transcribe Choir patterns (survey) · bell runs through the Singing Belt (time trials, no bumps) · courier letters to Veil-runner families · salvage dead relays for crystal parts.

**Signature sequence:** *Reading the canyon.* At dusk, fly Prism Deep at the right altitude so the glowing bands on both walls line up across the canopy into one readable message. Too high or too low and it smears. It works with the sound off.

**Payoff:** **Delivered**: lanterns hang on Halcyon's platforms, a family sends a letter to the Kestrel's shelf, and Veil-runners give you better Prism Market prices. **Published**: the archive opens at Cradle Ring after the ending, and characters across the Reach quote letters from it; Vael's original order to the Warden becomes public, and ECHO has a quiet scene about it.

---

### System 5 — Corsair Expanse: *Colours Down*

**Regional character.** The pirates' home. With the Leviathan Queen dead, the Corsair King's grip is slipping. Some crews were conscripted; some want out. Opens after original mission 21.

| Destination | Silhouette | What's there |
|---|---|---|
| **Forge Omega** | A dry-dock gantry shaped like a closed fist over cold cyan fire | The hull registry |
| **Ironreach** | The bow of a sand-buried dreadnought beside the Black Market | Neutral docks |
| **Dreadmoor** | A lab dome with a shattered greenhouse roof in a purple jungle | Smugglers' dens |
| **Null Basin** | Ring-shaped leviathan pens, half under a dark sea | The pens |
| **The Foundry Belt** | A shipyard disguised as an asteroid, until a carrier slides out of its side | The open asteroid |

| # | Mission | What happens | Ways through | Leaves behind |
|---|---|---|---|---|
| 21 | **Colours Down** | A Corsair gunboat broadcasts surrender: Wren Calder and her crew want out | Escort it past the patrols to Ironreach's neutral docks, jam its transponder (Sensor Arrays / Countermeasures), or hide it inside a scrap convoy | Wren as a familiar pilot |
| 22 | **The Pens** | Juvenile leviathans are trapped in Null Basin's pens now the Queen is gone | Shoot the pen couplings (precision), open the sluice on foot in the pump house, or leave them and salvage the pens for credits | Free leviathans in Null Basin, or none |
| 23 | **Dry Dock** | Get the hull registry from Forge Omega: the list of who was conscripted | On foot during a shift change, timing the gantry cranes, or fly through the gantry bays and pull the registry core with the tractor | The registry |
| 24 | **The Asteroid That Opens** | The disguised shipyard opens to launch a carrier. Conscripted crew are still aboard | Fly in during the 40-second launch window and bring them out, or plant the registry transmitter and let them walk out later | How many crews come home |
| 25 | **Who Owns Ironreach?** | **Major choice** | Back the deserters and make Ironreach a **free port**, or hand the registry to Marshal Reyes for **Guild amnesty** | **Free port** or **Amnesty** |

**Repeatables:** escort defectors · recover pods after Corsair raids · salvage races across the tank graveyards of Ironreach · leviathan watch in Null Basin (survey only).

**Signature sequence:** *The asteroid that opens.* The rock face of the Foundry Belt splits, a carrier slides out, and for forty seconds the inside of the shipyard is a lit tunnel you can fly into against the outgoing traffic.

**Payoff:** **Free port**: the Black Market becomes a free port with new goods and deserter pilots running cargo, but Corsair raids on convoys increase. **Amnesty**: Guild patrols appear in the Corsair Expanse, deserters fly escort on your convoys, and Black Market prices fall.

---

### System 6 — The Cradle: *The First Lane*

**Regional character.** The ending relit the first lane in three centuries. Now everyone wants to use it, at once. ECHO is the lane's Warden again, and DASH is its first pilot. Opens after original mission 24.

| Destination | Silhouette | What's there |
|---|---|---|
| **Cradle** | The Cradle Spire over blue seas; Cradle Ring above | The lane mouth |
| **Aurum** | Elder drakes circling a gold mountain with a small ship lodged in it | Ilsa Varn's skiff |
| **Requiem** | A fortress gate in rose ice, its doors frozen open | The King's last plan |
| **Zenith** | A broken spire whose shadow points across the dunes at an optical bench | The survey instrument |
| **The Crown Halo** | The wreck of the *Iron Crown*, its reactor still glowing | The reactor |

| # | Mission | What happens | Ways through | Leaves behind |
|---|---|---|---|---|
| 26 | **Opening Night** | Forty ships try to use the lane at once. Captain Marsh's liner has stalled in the lane mouth | Tow the liner out, clear the queue by escorting ships through in order, or set beacons so traffic reroutes itself | Marsh as a familiar captain; lane traffic for the rest of the game |
| 27 | **The Optical Bench** | At Zenith, follow the spire's shadow at the right time of day to the optical bench. Realign its mirrors on foot | First expedition along the new **Cinder Verge → Drakon's Reach** express route | The first express route |
| 28 | **The Elder's Guest** | On Aurum the elder drakes circle a ship in the gold: Ilsa Varn's skiff | Land without provoking the elders (use the call from mission 14 if you have it, or approach on foot from far away) | Varn's last thirty years, in her own recordings: she lived among the elders |
| 29 | **The Halo** | The *Iron Crown*'s reactor is unstable and drifting toward the lane | Scuttle it with a precision shot into the exposed core, or tow it out of the lane with help from Juno and Wren (if you have them) | Salvage, or a safer lane |
| 30 | **Keeper of the Lane** | **Major choice** | ECHO stays in the Cradle Spire and keeps the lanes perfectly stable, or ECHO stays aboard the Kestrel and the stations share the job (lanes need maintenance runs). Then fly the second expedition: **Glasswind → The Cradle** | **Warden** or **Crew** |

**Repeatables:** tower shifts at the lane mouth (guide traffic) · express-route courier runs · elder-drake observation at Aurum · salvage contracts in the Crown Halo.

**Signature sequence:** *Thread the light.* Fly the express survey through the old Veil scar inside the optical bench's sweeping beam. Stay in the beam and the route is charted; slip out and the beam waits for you to come back.

**Payoff:** **Warden**: ECHO's voice comes from the Cradle on every lane jump, and express routes are always open. **Crew**: ECHO stays in your cockpit, and lane-maintenance jobs become a new repeatable career line.

---

## 8. Jobs, familiar pilots and consequences

### The job board

Jobs come from three places: the station board, the radio, and signals found in transfer cruise.

| Job template | Variables |
|---|---|
| Courier | Cargo (fragile, cold, time-sensitive, passengers), pickup, drop-off, deadline in active minutes |
| Tow | Load mass, route, swing hazards |
| Rescue | Pods or a disabled ship, number of people, condition, distance to a safe berth |
| Survey | Target (landmark, creature, storm, route), sample count, observation distance |
| Salvage | Wreck size, rotation, part to recover, boarding or cutting |
| Race | Course, par time, ghost of your best run, rival times |
| Escort | Convoy size, threat, route |

**Pay** = base × distance × region danger × urgency × orbital bonus (close approach or wide gap), plus bonuses for intact, early, or extra rescues. Each region has its own encounter table for transfer-cruise signals, weighted toward its repeatables.

### Familiar pilots

Each recurring character keeps a small relationship state: *stranger → known → trusted → owes you*. The state rises with jobs done together and choices that favour them.

- Familiar pilots appear on the job board, in transfer-cruise signals, and at station counters.
- **Callbacks** are short scenes triggered by a flag and a situation: Juno's docking assist fires when you arrive with engine damage and she is *trusted*.
- At most one callback per session, and a callback never blocks anything.

### World flags

Every major choice, and many small outcomes, set a flag in the save. The world reads them:

| Kind | Example |
|---|---|
| Something new in the world | The Guild freighter at Cinderhold's outer pad |
| A changed timetable | The mobile ward's route on the system map |
| Living spectacle | Drake flocks crossing the canopy; free leviathans in Null Basin |
| Different prices | Veil-runner discount at Prism Market; Black Market changes |
| A line of dialogue | Reyes on the miners; ECHO on Vael's published order |
| A shelf souvenir | One object per finished region |

---

## 9. Economy and progression

- **Credits** pay for the Shipyard, the Outfitter, the Workshop, repairs, ferries and recovery tugs. Repairs and recovery stay cheap enough never to trap a player.
- **Career ranks** unlock better jobs of that kind and one trinket each.
- **Gear** stays the 200-item catalogue. The expansion adds a few region rewards per system (about 3 each, ~18 items), all built from regional materials (for example a Choir-tuned Sensor Array, a Tidewell ambulance Shield, a deserter's Interceptor engine).
- **New ship modules** that the expansion's verbs need, added to existing categories:
  - **Tow Cable** (Tractor Beams): turns USE near a loose load into "attach".
  - **Survey Scanner** (Sensor Arrays): shows the survey waveform.
  - **Passenger Cabin** (Cargo Modules): carries rescued people; trades cargo space.
- **No grinding gates.** Every story mission can be done with the gear the story has already given you.

---

## 10. Phone, accessibility and comfort

- **One new thumb action per new situation**, always in the USE pill.
- **Every survey works with the sound off**: waveforms and shapes, never pitch alone.
- **Colour is never the only signal**: shapes and icons for friend, foe, objective and hazard.
- **Readable timers**: a time-limited job shows its remaining active minutes on the HUD and the pause panel.
- **No twitch requirement for story completion**: precision solutions are always optional.
- **Assist options** in the menu: assisted docking (default on for new players), aim assist strength, slower orbital clock, "no fail" timers for deliveries.
- **Saves**: on every dock, landing, mission step and before every set piece.

---

## 11. How to build it

### What the engine does today, and the gap

| The plan needs | Today (`web/src/frontier/`) | Proposed approach |
|---|---|---|
| Moving planets, system map | One location = one sector (`world/space.js`), 2,500 m radius, one planet; travel by warp from the galaxy map (`ui/panels.js`) | **Keep per-body sectors** (phone budget). Add an orbital clock in data (`game/orbits.js`: angle = f(active time, period)), a system-map panel that draws it, and backdrops placed from it |
| Transfer cruise | Warp transition only | A short **cruise sector**: a streamed corridor built from `space.js` with a "cruise" plan, 30–90 s long, with signals rolled from the region table. Dropping out = spawning the encounter in that sector |
| Friendly traffic, convoys, tugs | Enemies only (`entities/enemies.js`) | New `entities/traffic.js`: friendly ships on an `InstancedPool`, lane-following AI, cyan markers. Reuses the enemy models, recoloured, at first |
| Towing | Tractor = pickup magnet | `entities/tow.js`: a 10–12 node verlet cable from the ship to a load sphere; tension and swing for the Towing cockpit state |
| Rotating wrecks, timing windows | Static derelicts (`entities/derelicts.js`) | Spin and rotation-matching for big derelicts; opening windows as timed colliders |
| Manual docking | Scripted flight (`main.js beginDock`) | Keep it as "assisted". Add a manual mode: lane lights, alignment rings, closure-speed callout, ABORT |
| Walkable berths, Kestrel cabin | Procedural derelict decks (`world/interior.js`) and the walker (`entities/astronaut.js`) | Hand-authored room kits on the same interior system: berth, counter, observation window, Kestrel cabin |
| Landmarks with silhouettes | Battlefield props (`world/props.js`) | One builder per landmark (30), low-poly, inside the 30-draw-call world budget |
| Heat, power presets | Energy for boost only | Heat on primary fire (`entities/weapons.js` / `player.js`), presets as small stat offsets |
| Missions with choices and flags | Linear steps (`game/story.js`) | New step types: `deliver`, `tow`, `survey`, `rescue`, `race`, `escort`, `walkTo`, `choice`; a `flags` map in the save |
| Jobs and familiar pilots | — | `game/jobs.js` (templates + generator), `game/people.js` (relationship states, callbacks) |
| Save | `fr_campaign_v1` in localStorage | `fr_campaign_v2` with a migration: flags, people, pins, orbital clock, careers, active jobs |

Every new per-frame system follows the performance rules in ARCHITECTURE.md §5: no allocations in update loops, instanced pools, spheres for collision, and a 9 ms JS frame on the Redmi Note 9 Pro Max.

### Example: the *Small Favor* encounter as data

```js
// game/encounters.js (proposed)
{
  id: 'small_favor', region: 'cinder', where: 'cruise:ashen_drift', once: true,
  person: 'juno', setup: 'Tow cable wrapped round a rotating ore drum',
  props: [{ kind: 'oreDrum', spin: 0.35, hollow: true }, { kind: 'tug', id: 'small_favor' }],
  solutions: [
    { id: 'tractor', verb: 'HOLD THE DRUM', needs: { near: 60, matchSpin: true }, flag: 'juno_helped', rel: { juno: +2 } },
    { id: 'shoot',   verb: null, needs: { hit: 'coupling' }, flag: 'juno_shot_free', rel: { juno: +1 } },
    { id: 'tag',     verb: 'TAG FOR THE GUILD', needs: {}, flag: 'juno_tagged', rel: { lamplighter: +1 } }
  ],
  after: { juno_helped: 'drum_shortcut' }        // offers the once-per-rotation shortcut
}
// later: callbacks fire when a flag and a situation meet
{ id: 'juno_docking_assist', when: { flag: 'juno_helped', rel: { juno: 'trusted' }, arriving: true, engineDamaged: true } }
```

### Milestones

Build a vertical slice first, then widen.

| # | Milestone | Proves |
|---|---|---|
| **M1** ✅ | **The *Small Favor* slice** (built: `game/openreach.js`, `entities/smallfavor.js`; transfer cruise is stood in for by rerouting the warp through the Ashen Drift): one courier job at Cinderhold, a transfer cruise across the Ashen Drift, Juno's tug, the rotating drum, tow/tractor, the shortcut, and the docking-assist callback two sessions later | Encounters, traffic, towing, flags and callbacks all together. If this fifteen minutes is fun, the rest is content |
| M2 | Orbital clock, system map, pins, job board with 3 templates | Planning and "change my plan" moments |
| M3 | Cinder Verge region complete (missions 1–5, four repeatables, five landmarks), manual docking, walkable berth, Kestrel cabin | One full region at final quality |
| M4 | Weapon families, heat, power presets, the hangar test range | Build variety |
| M5 | Tidewell and Drakon's Reach (missions 6–15): moving dock target, glides and thermals | Moving targets, wildlife surveys |
| M6 | Glasswind and the Corsair Expanse (16–25) | Light surveys, defection escorts, capital-ship set piece |
| M7 | The Cradle (26–30), express routes, final choice | Post-ending content |

After each milestone: performance check on the phone, a save-migration test, and the existing Endless run and Arena checked unchanged.

### Content size (estimate)

| Item | Count |
|---|---|
| Story missions | 30 |
| Repeatable activities | 24 |
| Landmarks with silhouettes | 30 |
| New characters | 9 |
| Major choices | 6 (12 outcomes) |
| New enemy types | 3 (interceptor, jammer, carrier tender) |
| Region reward items | ~18 |
| Dialogue | ~1,200 lines (≈40 per mission plus jobs and callbacks) |

---

## 12. Open questions

1. **The brief was cut off at System 4** (*"Begin after original mission 18, Fr…"*). Systems 4, 5 and 6 in section 7 are designed here from the repository's locations and the brief's pattern. If the brief had specific plans for them, they should replace these.
2. **Driving.** The brief mentions driving on surfaces and Hask's rover road. Is a rover a separate vehicle, or the Kestrel's hover mode locked to the ground? The second is far cheaper.
3. **Damage scale.** Keep today's ~70 DPS base and scale the prototype numbers up, or rebalance everything down to the brief's ~40 DPS?
4. **Orbital clock speed.** 24–84 minutes per orbit means a close approach every hour or so of play. Is that the right rhythm, or should close approaches be more frequent?
5. **ECHO's final choice.** Is "ECHO leaves the cockpit" an acceptable outcome, or should both endings keep ECHO's voice in the ship?

---

## 13. What is built

Everything in milestones M1–M7 is playable. Module map: [ARCHITECTURE.md §13.1](ARCHITECTURE.md). Player guide: [HOW_TO_PLAY.md](HOW_TO_PLAY.md).

| Plan | Built |
|---|---|
| 30 regional missions, 6 major choices | All 30, with choices that branch into different steps and set lasting flags. Every mission was completed by an automated playthrough and spot-checked by hand |
| 24 repeatable activities | 24 job templates (4 per system) + 3 unlocked by choices + close-approach sprint runs; career ranks 1–5 with trinkets |
| Maps and moving planets | Orbital clock (24–84 min, active play only), orbit diagram on the map with pins and close approaches, haul pay factor, sprint jobs |
| Transfer cruise | Built (6.0): CRUISE on the map flies a 30–90 s leg (longer when the bodies are far apart) with a route bar; signals appear on the way, DROP OUT to deal with one, RESUME CRUISE after. WARP is still there and advances the clock by the same time. The cruise runs in the sector you leave (no extra sector, for the phone budget) |
| Express routes | Cinder Verge ↔ Drakon's Reach (mission 27), Glasswind ↔ Cradle (mission 30), all routes if ECHO keeps the lanes; ordinary interstellar jumps cost 40 credits per system crossed |
| Cockpit | Instrument for survey, tow, rescue, escort, race, window, glide and docking; power presets; weapon heat (base pulse ≈ 12 s to vent, 5 s venting) |
| Docking | Assisted (as before) + manual with lit lanes, closing speed, alignment rings, go-around; Juno's assist callback |
| Berths and cabin | Walkable berth (counter, job board, observation window) and the Kestrel's cabin (locker, shelf of keepsakes, terminal with the radio log) |
| Enemies | Interceptor, jammer, carrier tender as behaviour overlays on existing ships; calm wildlife for surveys |
| Test range | Weaver, escort and window exercises with time, accuracy, heat downtime and freighter damage |
| Consequences | Arrival lines, extra traffic, flocks, price changes at stations, bonus jobs |
| Options | Slow orbits, relaxed timers, easy manual docking |

**Differences from the design, on purpose:**

- **Damage scale:** the prototype weapon numbers were not imposed; heat is calibrated to the existing ~70 DPS base so the original campaign stays balanced.
- **Escorts** (6.0): pirates really attack convoy ships: each attacker is given a ship as its target and its bolts hit it; shooting an attacker can make it turn on you.
- **Rover road:** flown as a surface race in hover mode; there is no separate ground vehicle.
- **Regional gear** (6.0): 18 reward items, three per system, each from a regional mission.
- **Juno's docking assist** fires in any later session (the plan said "two sessions later").
- **Express routes** are a fuel saving; there is no separate expedition sector.
