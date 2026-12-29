# Exact physical cap-three run cutoff: at most 24 consecutive primes globally, 19 above 13

This is a physical prime-adjacency restriction on the [cap-three first-arrival model](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-cap-three-single-contact-dyadic-delay.md), inspired by the [peer's finite high-mark clock](https://github.com/eliottcassidy2000/each-problem/commit/1fa21220d2f47faa16f860523a54a2bc8594a755). A cap-three half-gap tape has all literal consecutive-prime gaps ≤6. Arbitrarily long synthetic cap-three tapes cannot occur without intervening higher gaps. This note gives a uniform exact finite bound even arbitrarily high on the number line; it does NOT control how higher gaps interact.

Let W=2·3·5·7·11·13=30030. List reduced residues a modulo W in increasing cyclic order and cut at each cyclic gap greater than 6. Every consecutive-prime run of gaps ≤6 whose primes are >13 lies in one such component: actual primes are among these residues and skipping a residue cannot bridge a gap >6. Exact finite wheel replay gives maximum component size 19, attained at six components in the W wheel. Hence at most 19 consecutive primes (18 half-gaps) above 13 can belong to a cap-three run. Runs starting at or below 13 are bounded by the actual prime pair 89,97 with gap 8. All primes 2 through 89 do have successive gaps ≤6, and there are exactly 24 of them. Therefore the global maximum is **24 consecutive primes**, attained by the initial run. For the strictly odd tail the global maximum is 23 (3 through 89). The wheel also proves cap 1 (gap≤2) component size 2 above 3 and cap 2 (gap≤4) component size 6 above 5; the actual initial runs 2,3,5,7 and 2 through 23 attain global maxima 4 and 9 respectively.

## Sharp conditional tail bound and six possible patterns

Refining the wheel by primes 17,19 gives W'=9699690, still maximum 19 (32 maximal components). Their entire gap words (half-gaps) are only six, three reversal pairs:

323331332123132121;
212313212331321323;
323123133323132121;
121231323331321323;
323123133212313212;
121231321233133323.

Multiplicities are 4,4,8,8,4,4 in this wheel, respectively. A run of 19 primes above 19 must use every wheel site in one such component, without skipping. For any fixed such component, the 19-offset tuple is admissible: at primes ≤19 the fixed wheel address omits 0; at primes >19 there are fewer offsets than residue classes. Dickson's prime-tuple conjecture applied to the 19 affine forms W't+a gives infinitely many simultaneous primes, and each in-between integer is already eliminated by the fixed wheel, so the run is literally consecutive. Thus 19 is the exact conditional sharp bound in the high tail. We have not proved an actual 19-prime instance. A direct sieve of primes up to 20,000,000 finds maximum 16 among runs starting above 19, at 23 through 89. Neither this finite search nor admissibility proves sharp unconditional high-tail length.

## Reproducible wheel computation

```js
function test(primes, cap){
 let W=primes.reduce((a,b)=>a*b,1), bad=new Uint8Array(W);
 for(const p of primes)for(let i=0;i<W;i+=p)bad[i]=1;
 let a=[];for(let i=0;i<W;i++)if(!bad[i])a.push(i);
 let walls=[];for(let i=0;i<a.length;i++)
  if((a[(i+1)%a.length]+(i+1===a.length?W:0))-a[i]>cap)walls.push(i);
 if(!walls.length)return {W,unbounded:true};
 let best=0, patterns=new Map();
 for(let j=0;j<walls.length;j++){
  let l=walls[j]+1, h=walls[(j+1)%walls.length]+(j+1===walls.length?a.length:0), m=h-l+1;
  if(m<best)continue;if(m>best){best=m;patterns.clear()}
  let word=[];for(let i=l;i<h;i++)word.push((a[(i+1)%a.length]+((i+1)%a.length===0?W:0)-a[i%a.length])/2);
  let key=word.join("");patterns.set(key,(patterns.get(key)||0)+1);
 }
 return {W,best,patterns:[...patterns]};
}
console.log(test([2,3],2));
console.log(test([2,3,5],4));
console.log(test([2,3,5,7,11,13],6));
console.log(test([2,3,5,7,11,13,17,19],6));
```

Scope: the sharp cap-three single-pulse theorem allows long spatial supports and arbitrary binary forcing; the actual prime tape above 13 cannot supply such an entirely capped top-row interval longer than 18. This gives a correct finite contact scale for one capped raw stretch. It does not bound the width of a cap-three region in a deep difference row, since high original gaps may cancel. The hard step for Gilbreath is still the creation of a persistent binary bulk/reset after higher-gap incursions.

Three archival ideas: [rootless wheel colors](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-rootless-wheel-colors.md), [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md), [prime-residue OR and Pascal pulses](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/prime-residue-or-pascal-pulse.md). Named large wheel gaps block real consecutive runs, not merely local parity patterns.
