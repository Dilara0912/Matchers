const heroes = [
  {name: 'мечник', health: 10},
  {name: 'маг', health: 100},
  {name: 'лучник', health: 80},
]

export default function sortedHeroes (heroes) {
    return heroes.sort((heroeA, heroeB) => heroeB.health - heroeA.health);
}

