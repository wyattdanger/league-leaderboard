import { normalizeDeckName } from '../src/utils/archetypeAliases';
import { readFileSync } from 'fs';
import { join } from 'path';
import * as yaml from 'js-yaml';

const decks = yaml.load(readFileSync(join(__dirname, '..', 'decks.yml'), 'utf-8')) as Record<
  string,
  Record<string, string> | null
>;
const allDeckNames = [
  ...new Set(
    Object.values(decks).flatMap((players) => Object.values(players || {}).filter((d) => d && d !== '_'))
  ),
];

describe('normalizeDeckName', () => {
  it.each([
    ['Gro', 'Gro'],
    ['Sligh splash G', 'Burn'],
    ['Mono White Control', 'White Control'],
    ['4C Rector Control', 'Rector Control'],
    ['UB Zombie Infestation', 'Zombie Infestation'],
    ['Ubw Zombie Infestation', 'Zombie Infestation'],
    ['GAT', 'Gro'],
    ['GAT w/Angel', 'Gro'],
    ['Gro-a-Tog', 'Gro'],
    ['Psychatog', 'Psychatog'],
    ['UB Tog', 'Psychatog'],
    ['Esper Tog', 'Psychatog'],
    ['EsperTog', 'Psychatog'],
    ['Samaluren', 'Aluren'],
    ['Chromatic Predict', 'Chromatic Control'],
    ['4C Chromatic Control', 'Chromatic Control'],
    ['Moneyball Black', 'Moneyball'],
    ['Moneyball Red', 'Moneyball'],
    ['Moneyball black', 'Moneyball'],
    ['UG Threshnought', 'Threshnought'],
    ['WUG Threshnought', 'Threshnought'],
    ['Stiflenought', 'Dreadnought'],
    ['UW Stiflenought', 'Dreadnought'],
    ['GW Oath Ponza', 'Oath'],
    ['4c oath ponza', 'Oath'],
    ['GW Ponza Oath', 'Oath'],
    ['Mono Red Ponza', 'Ponza'],
    ['Terra Oath', 'Oath'],
    ['Lan D Hoath', 'Oath'],
    ['BG Survival', 'Survival'],
    ['Survival Madness', 'Survival'],
    ['Welder Prison', 'Welder'],
    ['Mono White Tokens', 'Tokens'],
    ['Femeref Enchantress', 'Enchantress'],
    ['UB ZI', 'Zombie Infestation'],
    ['UZI', 'Zombie Infestation'],
    ['ZIMS', 'Zombie Infestation'],
    ['Red Ponza', 'Ponza'],
    ['RecSur Rock', 'Survival'],
    ['RecSur NO Bombardment', 'Survival'],
    ['Metalworker MUD', 'MUD'],
    ['UW Wizards', 'Wizards'],
    ['GR Survival Madness Ponza', 'Survival'],
    ['RG Oath', 'Oath'],
    ['Cradle Control', 'Elves'],
    ['Food Chain Elves', 'Elves'],
    ['RG Burn', 'Burn'],
    ['RG Madness Burn', 'Burn'],
    // Alias lookup ignores case
    ['4c Terrageddon', 'Terrageddon'],
    ['RG zoo', 'Zoo'],
    ['white WEENIE', 'White Weenie'],
    ['rg goblins', 'Goblins'],
    ['Terraclysm', 'Oath'],
    ['Oath Spec', 'Oath'],
    ['Oath Ponza', 'Oath'],
  ])('maps %s to %s', (deck, archetype) => {
    expect(normalizeDeckName(deck)).toBe(archetype);
  });

  it('keeps TerraDreams separate from Terrageddon', () => {
    expect(normalizeDeckName('TerraDreams')).toBe('TerraDreams');
  });

  it('returns unknown deck names unchanged', () => {
    expect(normalizeDeckName('Pattern Rector')).toBe('Pattern Rector');
  });

  it('never folds a deck with "oath" in its name into Terrageddon', () => {
    const offenders = allDeckNames.filter(
      (d) => /oath/i.test(d) && normalizeDeckName(d) === 'Terrageddon'
    );
    expect(offenders).toEqual([]);
  });

  it('has no deck names with a slash between colors', () => {
    const offenders = allDeckNames.filter((d) => /\b[WUBRG]{1,2}\/[WUBRG]{1,2}\b/i.test(d));
    expect(offenders).toEqual([]);
  });
});
