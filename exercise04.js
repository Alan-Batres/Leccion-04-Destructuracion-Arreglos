function CambioTresCartasAlrededor(){
  const deck = [2, 6, 10];

  function shiftThreeCardsAround(deck) {
    const [a,b,c] = deck; //Tu codigo aqui  👈;
    const shiftlist = [b,c,a];
    return shiftlist;
  }

  console.log(shiftThreeCardsAround(deck));
}