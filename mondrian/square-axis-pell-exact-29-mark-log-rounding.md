# An exact 29-adic deletion on the minimum-gap Pell orbit
Use the unit and seeds in the [finite recurrent frontier](https://github.com/eliottcassidy2000/each-problem/blob/42affcd1d1aa18322d12c3874617438dd55ef3f5/mondrian/square-axis-pell-finite-recurring-record-frontier.md). Mark v₂₉(x)=1 and v₂₉(y)=0 for square **roots**, equivalent to v₂₉(x²)=2 and v₂₉(y²)=0 for the actual multipliers. A valuation-one condition on a square multiplier is impossible.

For the gap −32 seed (87,136), the Pell transfer matrix modulo 841 is the identity plus 29 times a nonzero matrix. The first coordinate of Tʲ(87,136), divided by 29 and reduced modulo 29, is 3+12j mod 29. The slope and its sign can be checked by the replay below. It vanishes only at j=7 mod 29. The second coordinate is 136 mod 29 throughout. Thus the record clock **within this one orbit** deletes exactly one stage in 29. Other orbits are a separate comparison.

Let L=4log λ and let A(X) be log X minus the log budget of this marked orbit's latest affordable board. Since log Bⱼ = jL+C+o(1), the cyclic spacings tend to 27 copies of L and one of 2L. Under logarithmically uniform budgets the limiting survival function is
```
Pr(A>t) = [27(L−t)₊ + (2L−t)₊]/(29L),   t≥0.
```
The mean is 31L/58, versus L/2 without the mark. The all-orbit frontier theorem still applies with the mark by using T²⁹ as the integral period; it may add orbit competition, so the displayed tail is not the global marked optimum's law.

Replay (JS, BigInt):
```js
const M=841n,R=202119548401n,S=470172621n;
let x=87n,y=136n; const miss=[];
for(let j=0n;j<29n;j++){
  if(x%29n!==0n||y%29n!==136n%29n||(x/29n-(3n+12n*j))%29n!==0n)throw Error("clock");
  if(x===0n)miss.push(Number(j));
  [x,y]=[(R*x+275n*S*y)%M,(672n*S*x+R*y)%M];
}
if(x!==87n||y!==136n||JSON.stringify(miss)!=="[7]")throw Error("period");
```
