# M705E-Echo.WBSps.ca

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **M705E Echo Canceller** | TAKES THE ROOM'S ECHO OUT OF A MICROPHONE | [#echo](https://xtm.wbsps.ca/#echo) | new; from [M705](https://github.com/WardBeckSystems/MODULES.COMMUNICATION.M705-Hybrid-Network) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
| **M705C Crosstalk Canceller** | LOUDSPEAKERS THAT PLAY AS HEADPHONES DO | [#echo](https://xtm.wbsps.ca/#echo) | new; from [M705](https://github.com/WardBeckSystems/MODULES.COMMUNICATION.M705-Hybrid-Network) | [wbs-inserts](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src) |
<!-- /made:top -->

The ECHO bucket of the Ward-Beck XTM (FILTERS → ECHO): echo and crosstalk cancellers as inserts on any flow. The first bucket holds
ten modules: six M705E and four M705C. A second bucket holds ten M401F feedback suppressors
([Feedback-Suppressor](https://github.com/WardBeckSystems/M401F-Feedback-Suppressor.WBSps.ca), its own repository).
The M705E and M705C take their numbers from the family of the M705 Hybrid Network.

| Module | | Use it when |
|---|---|---|
| **M705E** | Echo Canceller (2026\|59) | a far end hears itself come back: its sound leaves a loudspeaker and enters your microphone |
| **M705C** | Crosstalk Canceller (2026\|59) | a binaural recording must play on two loudspeakers as it does on headphones |

Until 2026-12-17 the faces read AEC-1 and CTC-1. The ids did not change: the insert ids, the API, the parameters and the
saved settings still say `AEC-1` and `CTC-1` (a second copy is `AEC-1.2`).

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

### M705E Echo Canceller

#### What it is for

The M705E removes the echo of a far talker from a microphone. The echo occurs when the microphone hears the loudspeaker that plays the far talker. Use it for interviews and conferences.

#### How it works

The Audio Tap runs the M705E as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .EchoFree at the end; the source flow does not change. KEY is the sound that goes to the loudspeaker. The module learns how the room changes that sound on its way to the microphone, and takes the result away. The output is late by 256 samples, which is 5.3 ms at 48 kHz.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .EchoFree, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **KEY** | In the drawer under the bottom screw. Selects the flow that goes to the loudspeaker, which is the far talker. Without it, the microphone goes straight through. |
| 3 | **FAR** | The green lamp lights while the far talker speaks. |
| 4 | **TALK** | The amber lamp lights while somebody in the room speaks over the far talker. The module then stops learning. |
| 5 | **6** | The green lamp lights when the echo is more than 6 dB lower. |
| 6 | **20** | The green lamp lights when the echo is more than 20 dB lower. |
| 7 | **ADAPT** | Sets how fast the module learns the room, from 0 to 100 %. It starts at 70 %. At 0 it keeps what it learned. |
| 8 | **TAIL ms** | Sets how long an echo the module can remove, from 20 to 500 ms. It starts at 200 ms. A change makes the module learn again. |
| 9 | **SUPPRESS** | Turns the rest of the echo down while only the far talker speaks, from 0 to 40 dB. It starts at 12 dB. |
| 10 | **KEY DLY** | Makes the KEY late, from 0 to 1000 ms. It starts at 0 ms. Use it when the loudspeaker sound comes much later than the KEY. |
| 11 | **VU meter** | Shows the level of the output. 0 VU is −20 dBFS. |
| 12 | **RESET** | The black key makes the module forget the room and learn again. |
| 13 | **IN lamp** | The red lamp lights while the module is in. |
| 14 | **AEC** | The red key puts the module in or out. It starts in. When it is out, the sound goes straight through. |

#### How to stop the far talker from hearing an echo

1. Push the bottom screw.
2. Pick the microphone at RECEIVER.
3. Pick the flow of the loudspeaker at KEY, then push the screw again.
4. Push AEC until the IN lamp lights.
5. Let the far talker speak alone for some seconds.
6. Look that FAR lights, and then 6 and 20.

**Result:** The lamp 20 lights, and the far talker does not hear the echo in the .EchoFree flow.

#### How to set the module for a big room

1. Turn TAIL ms up to 400.
2. Push RESET.
3. Let the far talker speak alone until the lamp 6 lights.
4. Turn SUPPRESS up when a weak echo is left.

**Result:** The long echo of the room is gone.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| FAR never lights. | KEY has no flow, or the far talker is silent. | Open the drawer and pick the loudspeaker flow at KEY. |
| FAR lights, but 6 stays dark. | The echo comes later than TAIL ms permits. | Turn KEY DLY or TAIL ms up. |
| The echo comes back after somebody moved the microphone. | The module still has the old place. | Push RESET and let the far talker speak. |
| The room talker gets quiet when both speak. | SUPPRESS is high, and the module does not know the room yet. | Let the far talker speak alone until 6 lights, or turn SUPPRESS down. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- The module learns only while the far talker speaks and nobody speaks in the room.

### M705C Crosstalk Canceller

#### What it is for

The M705C makes two loudspeakers sound wide, like headphones. Each ear normally hears both loudspeakers. The module removes the sound of the wrong loudspeaker at each ear.

#### How it works

The Audio Tap runs the M705C as an insert on one flow of 1 to 64 channels. The result goes into a new flow, named after the source with .Transaural at the end; the source flow does not change. It works on pairs of channels: 1 and 2, 3 and 4, and so on. It uses the distances that you set, so the effect is correct at one listening place. A last single channel goes straight through.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **RECEIVER** | In the drawer under the bottom screw. Selects the flow that the module takes. The drawer also shows the name of the output flow, which ends in .Transaural, and the level bars. The IN bars are above and the OUT bars are below, one bar for each channel. |
| 2 | **Plan** | Shows the two loudspeakers and the head from above, to scale, with the letter of the room. |
| 3 | **SPKR m** | Sets the distance between the two loudspeakers, from 0.1 to 5 m. It starts at 0.3 m. |
| 4 | **DIST m** | Sets your distance from the line between the loudspeakers, from 0.2 to 5 m. It starts at 0.56 m. |
| 5 | **HEAD cm** | Sets the distance between the ears, from 12 to 30 cm. It starts at 21.5 cm. It must be less than SPKR m. |
| 6 | **DEPTH** | Sets how much of the wrong sound the module removes, from 0 to 100 %. It starts at 70 %. |
| 7 | **ROOM** | Marks the room of the loudspeakers with a letter from A to E. It starts at A. It does not change the sound. |
| 8 | **LOW CUT Hz** | Sets the frequency below which the module does not work, from 20 to 1000 Hz. It starts at 200 Hz. |
| 9 | **Lamp** | The red lamp lights while the module removes the wrong sound. |
| 10 | **CTC** | The red key puts the module in or out. It starts in. When it is out, the sound goes straight through. |

#### How to make small loudspeakers sound wide

1. Push the bottom screw, pick the source at RECEIVER, then push the screw again.
2. Push CTC in.
3. Measure the distance between the loudspeakers and set SPKR m.
4. Measure your distance from them and set DIST m.
5. Sit in the middle and listen to the .Transaural flow.
6. Turn DEPTH up until the sound is wide but natural.

**Result:** Sounds come from places beside the loudspeakers.

#### How to play a recording made for headphones

1. Pick the recording at RECEIVER.
2. Set SPKR m, DIST m and HEAD cm.
3. Turn DEPTH to 100 %.
4. Sit exactly in the middle and do not turn your head.

**Result:** The recording sounds around you, as it does on headphones.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The effect disappears when you move. | The distances are correct for one place only. | Sit in the middle, or set DIST m for the new place. |
| SPKR m does not go lower. | The loudspeakers must be farther apart than the ears. | Turn HEAD cm down first. |
| The lamp is dark while CTC is in. | The sound is silent, or DEPTH is at 0. | Look at the IN bars in the drawer, and turn DEPTH up. |
| The face is dark and nothing moves. | The Audio Tap does not run on this computer. | Start the Ward-Beck Audio Tap. |

#### Good to know

- Do not send the .Transaural flow to a transmitter. It is correct only for the listening place.
<!-- /made:manual -->

## Front

<!-- made:front -->
<img src="docs/front.png" alt="The front of the M705E Echo Canceller" height="420">
<img src="docs/front-m705c.png" alt="The front of the M705C Crosstalk Canceller" height="420">
<!-- /made:front -->

## In its bucket

<!-- made:bucket -->
<img src="docs/bucket.png" alt="The whole bucket: ECHO in the XTM" width="100%">
<!-- /made:bucket -->

## Its board

<!-- made:board -->
Hold the model number M705E for 0.6 s: the board opens.

<img src="docs/pcb.png" alt="The board: IN, GUIDE, CIRCUIT, SETTINGS, OUT" width="100%">
<!-- /made:board -->

## How to use

<!-- made:use -->
Open the XTM at [#echo](https://xtm.wbsps.ca/#echo). The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) must run on the same computer.

**M705E Echo Canceller**

1. PUSH the bottom screw.
2. PICK the microphone at RECEIVER.
3. PICK the loudspeaker's flow at KEY, below it.
4. PUSH the screw again to close it.
5. TURN TAIL up for a big room.
6. WATCH FAR light when the far end plays.
7. WATCH 6, then 20 light: the echo falls.

**M705C Crosstalk Canceller**

1. PUSH the bottom screw.
2. PICK a stereo source at RECEIVER.
3. PUSH the screw again to close it.
4. TURN SPKR to the distance between the speakers.
5. TURN DIST to your distance from them.
6. TURN DEPTH up to cancel more crosstalk.
7. LISTEN to .Transaural at an M470W: wider.
<!-- /made:use -->

**M705E.** Put it on the microphone, before the microphone goes to the far end. Give its KEY the same feed that the loudspeaker plays.
Send its output, `<source>.EchoFree`, to the far end in place of the microphone. Let the far end talk alone for a few
seconds first: that is how it learns the room. Push RESET after you move the microphone or the loudspeaker.

**M705C.** Put it on a stereo flow, and send its output, `<source>.Transaural`, to the two loudspeakers. Measure the two
distances: the plan on the face follows SPKR, DIST and HEAD. Sit in the middle: the effect is only there. DEPTH at 0 is plain stereo.

## Controls

**M705E Echo Canceller**

| Control | |
|---|---|
| FAR | green: the far end talks, so there is something to cancel |
| TALK | amber: the room talks over the far end: learning holds, nothing is suppressed |
| 6, 20 | green: the echo is down more than 6 dB, more than 20 dB |
| ADAPT | how fast it learns, 0 … 100 % (70); 0: it keeps the room that it knows |
| TAIL ms | how long a room it can cancel, 20 … 500 ms (200); a change starts the learning again |
| SUPPRESS | takes what is left further down while only the far end talks, 0 … 40 dB (12) |
| KEY DLY | holds the KEY back when it arrives before its echo, 0 … 1000 ms (0) |
| VU | the output (0 VU = −20 dBFS) |
| RESET | forgets the room |
| IN (red key, AEC) | in or out (out: straight through, not late) |

**M705C Crosstalk Canceller**

| Control | |
|---|---|
| the plan | from above: the loudspeakers, the head, the near paths (white), the crosstalk that it cancels (red, dashed), the ROOM badge |
| SPKR m | the loudspeakers apart, 0.1 … 5 m |
| DIST m | the listener from the line between them, 0.2 … 5 m |
| HEAD cm | the ears apart, 12 … 30 cm (21.5) |
| DEPTH | how much of the crosstalk it cancels, 0 … 100 % (70) |
| ROOM | which room the loudspeakers are in, A … E: a label, it does not change the sound |
| LOW CUT Hz | under it nothing is cancelled, 20 … 1000 Hz (200) |
| IN (red key, CTC) | in or out (out: straight through) |

## Ins and outs

<!-- made:io -->
| Module |  | Flow | Channels | Rate |
|---|---|---|---|---|
| AEC-1 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| AEC-1 | key | any MXL flow (KEY); none: its own input | 1 … 64 | the rate of the flow |
| AEC-1 | out | `wbs-rack-aec-1`, named `<source>.EchoFree` | as the input | as the input |
| CTC-1 | in | any MXL flow (RECEIVER) | 1 … 64 | the rate of the flow |
| CTC-1 | out | `wbs-rack-ctc-1`, named `<source>.Transaural` | as the input | as the input |

Control by a protocol: each line of [Parameters](#parameters) has the same path in NMOS IS-12, NMOS IS-07 (a tally), Ember+ and SMPTE ST 2138. By RPC, `racks/aec-1/adapt` is `GetRacksAec1Adapt` and `SetRacksAec1Adapt`; by OSC, the address `/racks/aec-1/adapt`.
<!-- /made:io -->

## API

<!-- made:api -->
The Tap answers on `http://localhost:8467`. The inserts of this repo (`AEC-1` and `CTC-1`) share one route; the example is the AEC-1.

**`GET /api/racks`** gives each insert that runs: `{ "modules": […], "racks": { "<id>": { … } }, "max_channels": 64 }`. One entry of `racks`:

```json
{
  "id": "AEC-1",
  "module": "AEC-1",
  "on": true,
  "source": "wbs-flow-ref-tone",
  "source_label": "Ward-Beck POD-33 Precision Tone Flow (Float32 5.1)",
  "keyed": true,
  "key": "",
  "key_label": "",
  "key_dbfs": [],
  "key_db": 0,
  "channels": 6,
  "rate": 48000,
  "settings": {
    "insert": true,
    "adapt": 70,
    "tail_ms": 200,
    "suppress_db": 12,
    "key_ms": 0,
    "reset": false,
    "pre_gain_db": 0,
    "pre_drive": 0,
    "…": "2 more keys"
  },
  "…": "7 more keys",
  "in_dbfs": ["…"],
  "out_dbfs": ["…"]
}
```

**`POST /api/racks`** changes one module. The answer is its entry of `racks`.

```sh
curl -s localhost:8467/api/racks -d '{"id":"AEC-1","source":"wbs-flow-ref-tone"}'   # the source
curl -s localhost:8467/api/racks -d '{"id":"AEC-1","settings":{"adapt":70}}'
curl -s localhost:8467/api/racks -d '{"id":"AEC-1","on":false}'   # out: straight through
```
<!-- /made:api -->

The M705E also takes the far end as its KEY:

```sh
curl -s localhost:8467/api/racks -d '{"id":"AEC-1","key":"<flow id>"}'    # the far end; "" removes it
curl -s localhost:8467/api/racks -d '{"id":"AEC-1","key_db":-3}'          # KEY level, −20 to +20 dB
curl -s localhost:8467/api/racks -d '{"id":"AEC-1","settings":{"reset":true}}'   # learn the room again
```

- `GET /api/racks/flows` lists the flows that a module can take.
- The ids of this bucket are `AEC-1`, `AEC-1.2` to `AEC-1.6`, `CTC-1` and `CTC-1.2` to `CTC-1.4`.

## Parameters

<!-- made:params -->
<details>
<summary>AEC-1: 11 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/aec-1/on` | M705E · IN | bool | true, false | – | – | get, set |
| `racks/aec-1/insert` | M705E · INSERT | bool | true, false | – | – | get, set |
| `racks/aec-1/adapt` | M705E · ADAPT | number | 0 … 100 | % | 1 | get, set |
| `racks/aec-1/tail_ms` | M705E · TAIL | number | 20 … 500 | ms | 1 | get, set |
| `racks/aec-1/suppress_db` | M705E · SUPPRESS | number | 0 … 40 | dB | 0.5 | get, set |
| `racks/aec-1/key_ms` | M705E · KEY DELAY | number | 0 … 1000 | ms | 1 | get, set |
| `racks/aec-1/reset` | M705E · RESET | action | – | – | – | fire |
| `racks/aec-1/pre_gain_db` | M705E · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/aec-1/pre_drive` | M705E · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/aec-1/out_drive` | M705E · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/aec-1/out_db` | M705E · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

<details>
<summary>CTC-1: 12 parameters</summary>

| Path | Label | Kind | Range | Unit | Step |  |
|---|---|---|---|---|---|---|
| `racks/ctc-1/on` | M705C · IN | bool | true, false | – | – | get, set |
| `racks/ctc-1/insert` | M705C · INSERT | bool | true, false | – | – | get, set |
| `racks/ctc-1/room` | M705C · ROOM | enum | A, B, C, D, E | – | – | get, set |
| `racks/ctc-1/spkr_m` | M705C · SPKR | number | 0.1 … 5 | m | 0.01 | get, set |
| `racks/ctc-1/dist_m` | M705C · DIST | number | 0.2 … 5 | m | 0.01 | get, set |
| `racks/ctc-1/head_m` | M705C · HEAD | number | 0.12 … 0.3 | m | 0.005 | get, set |
| `racks/ctc-1/depth` | M705C · DEPTH | number | 0 … 100 | % | 1 | get, set |
| `racks/ctc-1/low_hz` | M705C · LOW CUT | number | 20 … 1000 | Hz | 1 | get, set |
| `racks/ctc-1/pre_gain_db` | M705C · PRE GAIN | number | −20 … 40 | dB | 0.5 | get, set |
| `racks/ctc-1/pre_drive` | M705C · PRE DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/ctc-1/out_drive` | M705C · OUT DRIVE | number | 0 … 100 | % | 1 | get, set |
| `racks/ctc-1/out_db` | M705C · OUT | number | −20 … 20 | dB | 0.5 | get, set |

</details>

The same names, without `racks/<id>/`, are the keys of `settings` in `POST /api/racks` (`on` is beside them). A range that is not here is not stated by the registry; the DSP refuses a value that is out of its range and says why.

All of them, with their values now: `GET /api/params`.
<!-- /made:params -->

## Hooks and handles

<!-- made:hooks -->
### DSP and engine

Crate [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src). The code states no latency.

<details>
<summary>65 public items</summary>

| Public item | What it does |
|---|---|
| `trait Dsp: Send` | One module's DSP behind a common face. |
| `struct ModuleDef` | A module that can be inserted. |
| `const MODULES: &[ModuleDef]` | – |
| `const RETIRED: &[(&str, &str)] = &[("M807", "redundant with the AUTOFADER (P1 …` | Modules that were retired with nothing in their place: a saved one loads as nothing (the audio passes) and says so. |
| `fn modules_json() -> Value` | – |
| `struct Insert` | – |
| `fn new(module: &str) -> Option<Insert>` (`Insert`) | – |
| `fn json(&self, meters: bool) -> Value` (`Insert`) | – |
| `struct Chains` | Chains of inserts by slot name. |
| `type Change = String` | What a `Chains::post` did, for a host's log. |
| `fn new(slots: &[&str]) -> Chains` (`Chains`) | – |
| `fn active(&self, slot: &str) -> bool` (`Chains`) | – |
| `fn process(&mut self, slot: &str, sample_rate: u32, chans: &mut [&mut [f32]])` (`Chains`) | – |
| `fn status(&self) -> Value` (`Chains`) | Every slot's chain, with meters, and the modules on offer. |
| `fn meters(&self) -> Value` (`Chains`) | Every slot's meters only (cheap to poll). |
| `fn save(&self) -> Value` (`Chains`) | The chains without meters: what a host saves. |
| `fn load(&mut self, saved: &Value)` (`Chains`) | Chains as `Chains::save` wrote them; unknown modules and bad settings are skipped, a retired one (RETIRED) with a line on stderr. |
| `fn post(&mut self, d: &Map<String, Value>) -> Result<Change, String>` (`Chains`) | Applies one command (the grammar above). |
| `struct Pre` | The preamp in front of every module and the trim after it: GAIN into the module, DRIVE IN a soft clip (tanh(k·x) / tanh(k), k = 10 × drive: none at 0, its … |
| `fn new(inner: Box<dyn Dsp>) -> Pre` (`Pre`) | – |
| `const C: f64 = 343.2` (`xtc`) | The speed of sound the Python uses, m/s. |
| `const THRESHOLD_DB: f64 = -70.0` (`xtc`) | `recursive_cancel`'s stop: a copy's peak under this, dB from the channel's peak. |
| `struct Geometry` (`xtc`) | Where the speakers and the listener are, metres (the Python's -s, -l, -e). |
| `const PYTHON: Geometry = Geometry` (`xtc`, `Geometry`) | The Python's defaults: laptop speakers a foot apart, 22 in away, a 21.5 cm head. |
| `struct Paths` (`xtc`) | What the geometry gives (`compute_geometry` and `cancel_crosstalk`'s first lines). |
| `fn delta_d(&self) -> f64` (`xtc`, `Paths`) | Δd, the extra path round the head, m |
| `fn delay_s(&self) -> f64` (`xtc`, `Paths`) | the crosstalk's delay, s |
| `fn attenuation(&self) -> f64` (`xtc`, `Paths`) | the crosstalk's level (inverse distance), as a gain |
| `fn geometry(g: Geometry) -> Paths` (`xtc`) | The Python's `compute_geometry`. |
| `fn headshadow(azimuth: f64, r: f64, sr: f64) -> (f64, f64, f64)` (`xtc`) | The Python's `headshadow_filter_coefficients` (Zölzer, DAFX 2011, pp. |
| `struct SpatialIntercom` (`xtc`) | Spatial Intercom's per-user XTC settings (`XTCSettings`, Admin › Users › user › XTC), centimetres. |
| `fn to_geometry(&self) -> Geometry` (`xtc`, `SpatialIntercom`) | – |
| `const ROOMS: [(&str, &str); 5] = [("A", "red"), ("B", "blue"), ("C", "green") …` (`xtc`) | The rooms, as Spatial Intercom names them, and their badge colours (its `roomcolors`). |
| `struct Room` (`xtc`) | One of Spatial Intercom's rooms (`RoomData`, Admin › Rooms › ROOM A … E; `rooms_defs.ts` `defaultRoom`). |
| `const WALLS: [&str; 6] = ["front", "back", "left", "right", "ceiling", "f …` (`xtc`) | The attenuation keys, in `Room::attn`'s order. |
| `fn new(letter: &str) -> Option<Room>` (`xtc`, `Room`) | `defaultRoom(letter)`; None for a letter that is not A … E. |
| `fn colour(&self) -> &'static str` (`xtc`, `Room`) | The badge colour (A red, B blue, C green, D pink, E amber). |
| `fn to_json(&self) -> serde_json::Value` (`xtc`, `Room`) | As Spatial Intercom sends it (`node.rooms`, `-rooms.modify`). |
| `fn set_json(&mut self, v: &serde_json::Value) -> Result<(), String>` (`xtc`, `Room`) | Changes from a Spatial Intercom `RoomData` (whole or in part), each value checked against its slider's range. |
| `fn filtfilt(b0: f64, b1: f64, a1: f64, x: &[f64]) -> Vec<f64>` (`xtc`) | scipy `filtfilt(b, a, x)` for a first-order filter: odd padding of 3 × max(len a, len b) = 6 samples, the steady-state start (`lfilter_zi`) scaled by the edge … |
| `fn cancel_crosstalk(signal: &[f64], p: Paths, hs: (f64, f64, f64), sr: f64) -> (Vec<f64>, Vec<f64>, usize)` (`xtc`) | `cancel_crosstalk`: (near-ear copies summed, far-ear copies summed) for one channel, and how many passes it took. |
| `fn cancel_file(left: &[f64], right: &[f64], sr: f64, g: Geometry) -> [Vec<f64>; 2]` (`xtc`) | The whole of the Python's `process_file` between reading and writing: a binaural pair in, the speaker feeds out (longer than the input by the cancelling tail … |
| `const HEAT_LIT: f32 = -60.0` (`sonic`) | dBFS of the distortion mixed in over which the HEAT lamp lights |
| `struct Sonic` (`sonic`) | – |
| `fn new() -> Sonic` (`sonic`, `Sonic`) | – |
| `fn set_magic(&mut self, m: f32)` (`sonic`, `Sonic`) | MAGIC, 0 … 1 (clamped) |
| `fn set_insert(&mut self, on: bool)` (`sonic`, `Sonic`) | – |
| `fn heat(&self) -> f32` (`sonic`, `Sonic`) | the distortion mixed in, dBFS (−120: none) |
| `fn heat_lit(insert: bool, heat: f32) -> bool` (`sonic`, `Sonic`) | the HEAT lamp: IN, and the distortion mixed in above HEAT_LIT dBFS (the plugin panel and the XTM face alike) |
| `const COEF: [[f32; 12]; 4]` (`truepeak`) | The 48 coefficients: `COEF[p][k]` = phase p, tap k (tap k multiplies the sample k back). |
| `const SPAN: usize = 12` (`truepeak`) | The span of one true peak, in samples: the samples n − SPAN + 1 … n make the peak found at n. |
| `struct TruePeak` (`truepeak`) | The interpolator of one channel: the last 12 samples, written twice so a window is always contiguous. |
| `fn step(&mut self, x: f32) -> f32` (`truepeak`, `TruePeak`) | Pushes one sample and gives its true peak magnitude (linear). |
| `fn dbtp(x: &[f32]) -> f64` (`truepeak`) | The true peak of a whole signal in dBTP (−200 at silence). |
| `const CEILING_DBTP: (f32, f32) = (-12.0, 0.0)` (`truepeak`) | The ranges of the controls. |
| `const LOOKAHEAD_MS: (f32, f32) = (0.5, 5.0)` (`truepeak`) | – |
| `const RELEASE_MS: (f32, f32) = (10.0, 1000.0)` (`truepeak`) | – |
| `const DRIVE_DB: (f32, f32) = (0.0, 20.0)` (`truepeak`) | – |
| `struct TpLimiter` (`truepeak`) | The true-peak look-ahead limiter of the M466L (TP in): its controls, the delay line, the detectors and the meters. |
| `fn new() -> TpLimiter` (`truepeak`, `TpLimiter`) | In, CEILING −1 dBTP (the usual delivery rule), LOOK-AHEAD 1.5 ms, RELEASE 100 ms, DRIVE 0, LINK in. |
| `fn lookahead_samples(&self, rate: u32) -> usize` (`truepeak`, `TpLimiter`) | The look-ahead in samples at `rate`: LOOK-AHEAD to the sample, at least one true peak's span. |
| `fn process(&mut self, sample_rate: u32, chans: &mut [&mut [f32]])` (`truepeak`, `TpLimiter`) | Limits `chans` in place (planar). |
| `fn settings(&self) -> Value` (`truepeak`, `TpLimiter`) | The controls as JSON. |
| `fn set(&mut self, c: &Map<String, Value>) -> Result<(), String>` (`truepeak`, `TpLimiter`) | Changes the controls named in `c`, each checked; nothing changes when one is wrong. |
| `fn meters(&self) -> Value` (`truepeak`, `TpLimiter`) | The meters: IN lamp, gain reduction (held, falling 20 dB/s), LIM (1 dB or more), the output's true peak, and the latency (the look-ahead, to the sample; 0 when out). |

</details>

Insert id: `AEC-1` and `CTC-1`, in the list `MODULES` of [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts). Each one has the same hooks there (`Dsp`): `process`, `settings`, `set`, `meters`.

### Face

| Export | File | What it is |
|---|---|---|
| `const AEC1` | [web/AEC1.ts](web/AEC1.ts) | – |
| `const CTC1` | [web/CTC1.ts](web/CTC1.ts) | – |
| `const ECHO_FACES` | [web/index.ts](web/index.ts) | – |
| `class EchoView` | [web/index.ts](web/index.ts) | – |

The bucket shell of the XTM (`src/modules/insert-rack.ts`) draws the panel and puts `data-ir-mod="<id>"` and `data-ir-key="<setting>"` on each control. The settings on this face: `adapt`, `tail_ms`, `suppress_db`, `key_ms`, `reset`, `insert`, `spkr_m`, `dist_m`, `head_m`, `depth`, `room`, `low_hz`.
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
In `Cargo.toml`:

```toml
[dependencies]
wbs-inserts = { git = "https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core" }
serde_json = "1"
```

The example [docs/example.rs](docs/example.rs):

```rust
//! A microphone that hears only the loudspeaker: the M705E learns the room and takes the echo out.
use serde_json::json;
use wbs_inserts::Insert;

fn main() {
    let mut echo_canceller = Insert::new("AEC-1").unwrap().dsp; // the M705E; "CTC-1" is the M705C
    echo_canceller.set(json!({"tail_ms": 100.0, "suppress_db": 0.0}).as_object().unwrap()).unwrap();
    let mut noise_state = 7u32; // noise for the far end
    let far: Vec<f32> = (0..48000 * 4)
        .map(|_| {
            noise_state ^= noise_state << 13;
            noise_state ^= noise_state >> 17;
            noise_state ^= noise_state << 5;
            (noise_state as f32 / u32::MAX as f32 - 0.5) * 0.6
        })
        .collect();
    for block_start in (480..far.len()).step_by(480) {
        let key = &far[block_start..][..480];
        // 3 milliseconds late, 6 decibels down
        let mut microphone: Vec<f32> = far[block_start - 144..][..480].iter().map(|sample| sample * 0.5).collect();
        echo_canceller.process_keyed(48000, &mut [&mut microphone], &[key]);
    }
    println!("the echo is {} dB down", echo_canceller.meters()["erle_db"]);
    assert_eq!(echo_canceller.meters()["cancel20"], true);
}
```

Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a crate**: the DSP is [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts/src), in its own repo.
- **As an insert**: `AEC-1` and `CTC-1` are ids of [`wbs-inserts`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/inserts). The Audio Tap runs it on any flow (`/api/racks`), and the same DSP runs in a browser as WebAssembly ([`web-dsp`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/tree/main/web-dsp)).
- **As a face**: the XTM mounts this repo as `Echo.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/app.ts`):

  ```ts
  mountLazy(echoStageElement, () => Promise.all([import('../Echo.WBSps.ca/web'), import('../Feedback-Suppressor.WBSps.ca/web/M401F')]), ([loaded, faces], element) => new loaded.EchoView(element, faces.makeFeedbackSuppressorFaces(10)).build());
  ```
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md). From the XTM's folder:

```sh
node tools/module-test.mjs Echo.WBSps.ca
```
<!-- /made:test -->

## How the M705E works

Its program is a microphone, its KEY (the second receiver) the far end: what that room's loudspeaker plays.
It learns the path from the speaker to the microphone and takes that echo out, leaving the talker in the room. A
partitioned block frequency-domain adaptive filter (blocks of 256, 512-point FFT (Fast Fourier Transform), NLMS
(normalised least mean squares), 20 … 500 ms of TAIL); learning
holds while the room talks over the far end (TALK) and while the far end is silent; SUPPRESS takes the residual further
down while only the far end talks; KEY DLY holds the KEY back when it arrives before its echo. 256 samples late. Every
channel its own filter, one KEY for all. Without a KEY: straight through. Out flow `<source>.EchoFree`.

## How the M705C works

A pair of loudspeakers played as headphones (binaural recordings, after
[Curly-Mo/crosstalk_cancellation](https://github.com/Curly-Mo/crosstalk_cancellation)): each speaker is sent the other's
feed upside down, as late and as dark (the head shadow) as the crosstalk that reaches the far ear, so they cancel there.
The geometry sets the delay and the level: SPKR apart, DIST away, HEAD (the ears apart). The Python's recursive sum is run
as a cross-coupled feedback loop, sample by sample; LOW CUT keeps the bass (where the ears hear alike) out of it, DEPTH
scales it. Channels in pairs. Out flow `<source>.Transaural`.
ROOM: every M705C says which room its speakers are in, A … E, its badge in the room's colour (A red, B blue, C green,
D pink, E amber, as Spatial Intercom's); it also keeps the five rooms' settings (simulation, reflections, shape, surface
attenuation, shelves). It takes Spatial Intercom's per-user XTC settings as they are (centimetres). The library under it
(`inserts/src/xtc.rs`: the geometry, the rooms, and Colin Fahy's Python rewritten in Rust, bit-exact) and the notes on
both XTCs ([`inserts/reference/XTC.md`](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core/blob/main/inserts/reference/XTC.md))
are in Plugin-Core.

## Install

The DSP (Digital Signal Processing) is part of the Audio Tap (through Plugin-Core `inserts`), and the face is part of
the XTM (Ward-Beck XTM console). There is no separate install for this module.

1. Install the Audio Tap. See [Quick Start](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap#-quick-start).
2. Open https://xtm.wbsps.ca on the same computer.

To test the DSP, run `cargo test -p wbs-inserts` in
[Ward-Beck-Plugin-Core](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core).

## MIDI 2.0

The draft profile is in [midi/README.md](midi/README.md) and [midi/profile.json](midi/profile.json). It is one profile
for the `racks` engine of the Tap, so it also lists the other inserts. The parameters of this bucket start with
`racks/aec-1/` and `racks/ctc-1/`. The tool `tools/midi2_profiles.py` of the WBSps.ca workspace writes these files. Do
not edit them by hand.

## Where the code is

The DSP is Rust in [Ward-Beck-Plugin-Core](https://github.com/WardBeckSystems/Ward-Beck-Plugin-Core) `inserts/src/aec.rs`
and `ctc.rs` (unit tests and golden files there), run by the
[Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) (`apps/racks`, `/api/racks`). One file per
module describes its face (`web/AEC1.ts`, `web/CTC1.ts`), the bucket in `web/index.ts`; the XTM's
`src/modules/insert-rack.ts` draws and drives them.

## Licence

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
