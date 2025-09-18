function SegundoValor(){  
  const deck = [3, 2, 10, 6, 7];

  function getSecondCard(deck) {
    const [,b, ...c] = deck;
    return b;//Tu codigo aqui  👈;
  }

  console.log(getSecondCard(deck));
}