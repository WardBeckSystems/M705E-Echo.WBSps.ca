/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The ECHO rack (FILTERS; user, 2026-12-12: "i would like an echo cancelation … these should be in the process
 * rack"): echo and crosstalk cancellers as inserts on any flow, their DSP (Digital Signal Processing) in
 * Ward-Beck-Plugin-Core/inserts (aec.rs, ctc.rs) run by the Audio Tap (/api/racks). One rack of ten (the ids of the DSP
 * stay AEC-1 (Acoustic Echo Canceller) and CTC-1 (Crosstalk Canceller)):
 *
 *   M705E ×6  the echo canceller: a microphone in, its KEY the far end, the room's echo of the far end taken out
 *   M705C ×4  the crosstalk canceller: a pair of loudspeakers made to play binaural as headphones do
 *
 * and a second rack of ten (DSP Modules Audit 2026-12-13, 2026|59, XTM (Ward-Beck XTM console) issue 120: "a second
 * ECHO rack"):
 *
 *   M401F ×10 the feedback suppressor: a howl found and notched, one per PA (Public Address) zone, press room, wedge
 *             or talkback loudspeaker. Its face is in its own repository (Feedback-Suppressor.WBSps.ca); a module
 *             repository may not import
 *             another (tools/modular-check.mjs), so the shell (src/app.ts) hands its faces in as `more`.
 */

import { InsertRack, type InsertFace } from '../../src/modules/insert-rack';
import { AEC1 } from './AEC1';
import { CTC1 } from './CTC1';

const at = (id: string, instance: number) => (instance === 1 ? id : `${id}.${instance}`);
export const ECHO_FACES: InsertFace[] = [
  ...[1, 2, 3, 4, 5, 6].map((instance) => ({ ...AEC1, id: at('AEC-1', instance) })),
  ...[1, 2, 3, 4].map((instance) => ({ ...CTC1, id: at('CTC-1', instance) })),
];

export class EchoView {
  /** `more`: the faces of the racks after the first (rack 2: the M401Fs), each list starting a rack. */
  constructor(private element: HTMLElement, private more: InsertFace[] = []) {}
  build(): this {
    new InsertRack(this.element, [...ECHO_FACES, ...this.more.map((face, index) => (index ? face : { ...face, rackBreak: true }))], 'ECHO').build();
    return this;
  }
}
