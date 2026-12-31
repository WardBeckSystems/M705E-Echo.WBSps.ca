# MIDI 2.0 profile: Echo.WBSps.ca

Draft, under the development manufacturer identifier 7D. Written by `midi2_profiles.py` of the site building tools; do not edit by hand.

## Profile messages (universal System Exclusive sub-ID 2)

| Sub-ID | Message |
|---|---|
| `20` | Profile Inquiry |
| `21` | Reply to Profile Inquiry |
| `22` | Set Profile On |
| `23` | Set Profile Off |
| `24` | Profile Enabled Report |
| `25` | Profile Disabled Report |

## racks (bucket CONTROL, 19)

Profile `7D 00 00 13 01`. Resources: ResourceList, DeviceInfo, X-State, X-ParameterList.

The order is that of every control protocol of the Tap: the inputs, then the named parameters, then bare numbered controls.

### Inputs (source connected, signal state, level)

| Parameter | Kind |
|---|---|
| `inputs/racks/aec-N-read-N/source` | text |
| `inputs/racks/aec-N-read-N/state` | enum |
| `inputs/racks/aec-N-read-N/level_db` | number |
| `inputs/racks/ctc-N-read-N/source` | text |
| `inputs/racks/ctc-N-read-N/state` | enum |
| `inputs/racks/ctc-N-read-N/level_db` | number |

### Parameters

| Parameter | Kind |
|---|---|
| `racks/aec/adapt` | number |
| `racks/aec/insert` | bool |
| `racks/aec/key_ms` | number |
| `racks/aec/on` | bool |
| `racks/aec/out_db` | number |
| `racks/aec/out_drive` | number |
| `racks/aec/pre_drive` | number |
| `racks/aec/pre_gain_db` | number |
| `racks/aec/reset` | action |
| `racks/aec/suppress_db` | number |
| `racks/aec/tail_ms` | number |
| `racks/ctc/depth` | number |
| `racks/ctc/dist_m` | number |
| `racks/ctc/head_m` | number |
| `racks/ctc/insert` | bool |
| `racks/ctc/low_hz` | number |
| `racks/ctc/on` | bool |
| `racks/ctc/out_db` | number |
| `racks/ctc/out_drive` | number |
| `racks/ctc/pre_drive` | number |
| `racks/ctc/pre_gain_db` | number |
| `racks/ctc/room` | enum |
| `racks/ctc/spkr_m` | number |

An input reads `null` when nothing is connected, `connected` when the Tap does not measure it, `silent` or `active` when it does. A level is given only while the state is `active`.

A further copy of a rack module is `racks/<module>-<number>/...`, with the same parameters.
