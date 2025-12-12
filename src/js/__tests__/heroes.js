import sortedHeroes from '../heroes';

const testHeroes = [
  {name: 'мечник', health: 10},
  {name: 'маг', health: 100},
  {name: 'лучник', health: 80},
];

const expectedResult = [
  {name: 'маг', health: 100},
  {name: 'лучник', health: 80},
  {name: 'мечник', health: 10},
];

test('should be the same', () => {
    const result = sortedHeroes(testHeroes);
    expect(result).toEqual(expectedResult);
});

test('should not be the same', () => {
    const result = sortedHeroes(testHeroes);
    expect(sortedHeroes).not.toBe(expectedResult);
});
