function PrimerValor(){
  const deck = [5, 9, 7, 1, 8];

  function getFirstCard(deck) {
    const [a, ...b] = deck;
    return a;//Tu codigo aqui  👈;
  }

  console.log(getFirstCard(deck));
}