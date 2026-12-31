/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * M705C, the crosstalk canceller (was CTC-1 (Crosstalk Canceller), which stays the id of its DSP (Digital Signal
 * Processing) and its flows; user, 2026-12-12, after github.com/Curly-Mo/crosstalk_cancellation): a pair of
 * loudspeakers made to play as headphones do. Each loudspeaker's sound also reaches the far ear, late and darker; the
 * canceller sends each loudspeaker the other's feed upside down, as late and as dark, and the two meet at the far ear
 * and cancel
 * (Ward-Beck-Plugin-Core inserts/src/ctc.rs). Channels in pairs: 1/2, 3/4 …
 *
 *   the plan   the two loudspeakers, the listener's head, the near paths (white) and the crosstalk it cancels (red,
 *              dashed)
 *   `SPKR`     the loudspeakers apart, metres
 *   `DIST`     the listener's distance from the line between them, metres
 *   HEAD       the ears apart, centimetres
 *   DEPTH      how much of the crosstalk it cancels, percent
 *   LOW CUT    under it the ears hear alike: nothing cancelled, hertz
 *   ROOM       which room the loudspeakers are in, A … E (user, 2026-12-12: "its important that there is a room designation
 *              there"), its badge on the plan in the room's colour as Spatial Intercom draws it (room A red, room B
 *              blue, room C green, room D pink, room E amber); the module keeps the five rooms' settings too (`rooms`,
 *              `xtc::Room`)
 *   IN         the red key, its lamp lit while cancelling
 */

import type { InsertFace, Panel, Setting } from '../../src/modules/insert-rack';
import { keyName } from '../../src/modules/insert-kit';

const PANEL_WIDTH = 55.49, LEFT_COLUMN = 14, RIGHT_COLUMN = 41.5;

const PANEL: Panel = {
  width: PANEL_WIDTH, top: 196, bottom: 20,
  items: [
    { kind: 'html', key: 'plan', at: [PANEL_WIDTH / 2, 170], width: 50 },
    { kind: 'knob', cap: 'white', key: 'spkr_m', label: 'SPKR', at: [LEFT_COLUMN, 136], diameter: 11, minimum: 0.1, maximum: 5, step: 0.01, log: true, unit: 'm', scale: [[0.1, '.1'], [1, '1'], [5, '5']] },
    { kind: 'text', at: [LEFT_COLUMN, 123], text: 'SPKR m' },
    { kind: 'knob', cap: 'white', key: 'dist_m', label: 'DIST', at: [RIGHT_COLUMN, 136], diameter: 11, minimum: 0.2, maximum: 5, step: 0.01, log: true, unit: 'm', scale: [[0.2, '.2'], [1, '1'], [5, '5']] },
    { kind: 'text', at: [RIGHT_COLUMN, 123], text: 'DIST m' },
    { kind: 'knob', cap: 'white', key: 'head_m', label: 'HEAD', at: [LEFT_COLUMN, 110], diameter: 11, minimum: 0.12, maximum: 0.3, step: 0.005, fmt: (metres) => `${(metres * 100).toFixed(1)} cm`, scale: [[0.12, '12'], [0.21, '21'], [0.3, '30']] },
    { kind: 'text', at: [LEFT_COLUMN, 97], text: 'HEAD cm' },
    { kind: 'knob', cap: 'green', key: 'depth', label: 'DEPTH', at: [RIGHT_COLUMN, 110], diameter: 11, minimum: 0, maximum: 100, step: 1, unit: '%', scale: [[0, '0'], [50, '50'], [100, '100']] },
    { kind: 'text', at: [RIGHT_COLUMN, 97], text: 'DEPTH' },
    { kind: 'knob', cap: 'black', key: 'room', label: 'ROOM', values: ['A', 'B', 'C', 'D', 'E'], at: [LEFT_COLUMN, 80], diameter: 11, minimum: 0, maximum: 4, step: 1, ticks: 5, scale: [[0, 'A'], [2, 'C'], [4, 'E']] },
    { kind: 'text', at: [LEFT_COLUMN, 67], text: 'ROOM' },
    { kind: 'knob', cap: 'yellow', key: 'low_hz', label: 'LOW CUT', at: [RIGHT_COLUMN, 80], diameter: 11, minimum: 20, maximum: 1000, step: 1, log: true, unit: 'Hz', scale: [[20, '20'], [200, '200'], [1000, '1k']] },
    { kind: 'text', at: [RIGHT_COLUMN, 67], text: 'LOW CUT Hz' },
    { kind: 'led', label: 'cancelling', at: [PANEL_WIDTH / 2, 48], colour: 'red', meter: 'active' },
    { kind: 'wire', from: [PANEL_WIDTH / 2, 48], to: [PANEL_WIDTH / 2, 34] },
    { kind: 'push', key: 'insert', label: 'IN (lit: cancelling)', at: [PANEL_WIDTH / 2, 34], diameter: 9, colour: 'red' },
    // its short name letter over letter beside the key (user, 2026-12-13: every on key named as the M466's `EQ` / `INS`)
    keyName('CTC', [PANEL_WIDTH / 2, 34]),
  ],
};

/** The plan, from above, to scale: the loudspeakers `SPKR` apart, the head `DIST` from them, its ears HEAD apart. */
function plan(settings: Record<string, Setting>): string {
  const speakersApart = +(settings.spkr_m ?? 0.3048), distance = +(settings.dist_m ?? 0.5588), head = +(settings.head_m ?? 0.215);
  const room = /^[A-E]$/.test(String(settings.room)) ? String(settings.room) : 'A';
  const VIEW_WIDTH = 100, VIEW_HEIGHT = 56, padding = 9;
  const scale = Math.min((VIEW_WIDTH - 2 * padding) / Math.max(speakersApart, head * 2), (VIEW_HEIGHT - 2 * padding) / (distance + head / 2));
  const speakerTop = padding, headCentre = padding + distance * scale, centre = VIEW_WIDTH / 2;
  const speakerLeft = centre - (speakersApart / 2) * scale, speakerRight = centre + (speakersApart / 2) * scale, headRadius = Math.max(2.5, (head / 2) * scale);
  const earLeft = centre - headRadius, earRight = centre + headRadius;
  const line = (from: number, to: number, className: string) => `<line x1="${from.toFixed(1)}" y1="${(speakerTop + 3).toFixed(1)}" x2="${to.toFixed(1)}" y2="${headCentre.toFixed(1)}" class="${className}"/>`;
  const box = (middle: number) => `<rect x="${(middle - 3.5).toFixed(1)}" y="${(speakerTop - 4).toFixed(1)}" width="7" height="7" rx="1" class="ctc-spk"/>`;
  return `<svg class="ctc-plan" viewBox="0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}" role="img" aria-label="room ${room}: speakers ${speakersApart} m apart, listener ${distance} m away, ears ${(head * 100).toFixed(1)} cm apart">`
    + line(speakerLeft, earLeft, 'ctc-near') + line(speakerRight, earRight, 'ctc-near') + line(speakerLeft, earRight, 'ctc-cross') + line(speakerRight, earLeft, 'ctc-cross')
    + box(speakerLeft) + box(speakerRight)
    + `<circle cx="${centre}" cy="${headCentre.toFixed(1)}" r="${headRadius.toFixed(1)}" class="ctc-head"/>`
    + `<path d="M${(centre - 1.6).toFixed(1)} ${(headCentre - headRadius + 0.4).toFixed(1)} L${centre} ${(headCentre - headRadius - 2).toFixed(1)} L${(centre + 1.6).toFixed(1)} ${(headCentre - headRadius + 0.4).toFixed(1)}" class="ctc-nose"/>`
    + `<rect x="${VIEW_WIDTH - 25}" y="${VIEW_HEIGHT - 10}" width="23" height="8" rx="1.2" class="ctc-room ctc-room-${room}"/>`
    + `<text x="${VIEW_WIDTH - 13.5}" y="${VIEW_HEIGHT - 4.3}" class="ctc-room-ink">ROOM ${room}</text>`
    + '</svg>';
}

export const CTC1: InsertFace = {
  id: 'CTC-1', model: 'M705C', label: 'Crosstalk Canceller', groups: [], panel: PANEL,
  html: (settings) => ({ plan: plan(settings) }),
};
