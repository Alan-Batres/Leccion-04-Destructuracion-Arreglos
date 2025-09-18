function CambioPila(){
  const deck = [5, 4, 7, 10];
  const chosen = [5, 4];
  const disregarded = [7, 10];

  function swapNamedPile(piles) {
    const {chosen, disregarded} = piles; //Tu codigo aqui  👈;
    let [a,b] = chosen;
    let [c,d] = disregarded;
    [a,c] = [c,a];
    [b,d] = [d,b];
    return {chosen: [a,b], disregarded: [c,d]};
  }

  console.log(swapNamedPile({ chosen, disregarded }));
  // => { chosen: [7, 10], disregarded: [5, 4] }
}