import { existsSync, readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { routes, stops } from '../src/music-atlas/catalog';
import { project } from '../src/music-atlas/art';
import { frequency, noteName } from '../src/music-atlas/audio';

describe('Music Atlas', () => {
  it('exposes a standalone Vite entry and a hub departure', () => {
    expect(readFileSync('music-atlas.html', 'utf8')).toContain('/src/music-atlas/main.ts');
    expect(readFileSync('vite.config.ts', 'utf8')).toContain("'music-atlas.html'");
    expect(readFileSync('src/hub/main.ts', 'utf8')).toContain('href="music-atlas.html?lang=');
  });

  it('places unique, chronological, bilingual stops inside the borderless map', () => {
    expect(routes.length).toBeGreaterThanOrEqual(3);
    expect(new Set(routes.map(route => route.id)).size).toBe(routes.length);
    expect(new Set(stops.map(stop => stop.id)).size).toBe(stops.length);
    for (const route of routes) {
      expect(route.stops.length).toBeGreaterThanOrEqual(3);
      expect(route.stops.map(stop => stop.year)).toEqual(route.stops.map(stop => stop.year).sort((a, b) => a - b));
      for (const stop of route.stops) {
        const [x, y] = project(stop.location);
        expect(x).toBeGreaterThanOrEqual(20);
        expect(x).toBeLessThanOrEqual(780);
        expect(y).toBeGreaterThanOrEqual(0);
        expect(y).toBeLessThanOrEqual(330);
        expect(stop.dialogue.length).toBeGreaterThan(0);
        for (const field of [route.title, route.subtitle, stop.place, stop.title, stop.story, stop.figure, stop.instrument, stop.date, ...stop.dialogue.flatMap(item => [item.question, item.answer])]) {
          expect(field.zh.trim()).not.toBe('');
          expect(field.en.trim()).not.toBe('');
        }
        expect(stop.motif.length).toBeGreaterThan(1);
        expect(new Set(stop.motif).size).toBeLessThanOrEqual(9);
        expect(stop.motif.every(note => Number.isInteger(note) && note >= 0 && note <= 127)).toBe(true);
      }
    }
  });

  it('connects distinct routes and resolves shipped, credited media', () => {
    expect(routes.some(route => route.stops.some(stop => stop.cross && routes.some(other => other !== route && other.stops.some(destination => destination.id === stop.cross?.to))))).toBe(true);
    const media = stops.flatMap(stop => stop.media);
    expect(media.some(item => item.local && item.kind === 'audio')).toBe(true);
    expect(media.some(item => item.kind === 'score')).toBe(true);
    for (const route of routes) for (const stop of route.stops) {
      if (stop.cross) expect(stops.some(destination => destination !== stop && destination.id === stop.cross!.to)).toBe(true);
      if (stop.portrait) expect(stop.media.some(item => item.local && item.kind === 'photo' && item.url === stop.portrait)).toBe(true);
    }
    for (const item of media) {
      expect(item.credit.zh.trim()).not.toBe('');
      expect(item.credit.en.trim()).not.toBe('');
      if (item.local) {
        const asset = resolve('public', item.url);
        expect(asset.startsWith(resolve('public', 'music-atlas') + sep)).toBe(true);
        expect(existsSync(asset)).toBe(true);
      } else expect(new URL(item.url).protocol).toBe('https:');
    }
  });

  it('labels and tunes the echo keys by MIDI pitch', () => {
    expect(noteName(60)).toBe('C4');
    expect(noteName(70)).toBe('B♭4');
    expect(frequency(69)).toBe(440);
    expect(frequency(81)).toBe(880);
  });
});
