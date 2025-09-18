function CambioDosCartas(){
  const deck = [10, 7];

  function swapTwoCards(deck) {
    let [a,b] = deck; //Tu codigo aqui  👈;
    [a,b]=[b,a];
    deck = [a,b]
    return deck;
  }

  console.log(swapTwoCards(deck));
  // => [7, 10]
}