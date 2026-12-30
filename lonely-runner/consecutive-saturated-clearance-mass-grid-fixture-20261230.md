# Exact near-maximal time mass and thirteen-speed all-grid fixture

30 December 2026. Complements the [all-rank AP theorem](https://github.com/eliottcassidy2000/each-problem/commit/36f63450f354f0410acc4bfe00bbe98a05c9eab0) and the already filed [arbitrary-gcd grid extension](https://github.com/eliottcassidy2000/each-problem/commit/5515d379b768d804bb982fb3141e95c9cc4c7496). This is for consecutive speeds, not general Lonely Runner.

In the saturated family n=jq−1, j≥2, let c_j(t) be the jth-smallest of ||kt||, 1≤k≤n. Its maximum is 1/q at precisely the reduced fractions a/q. For 0<η<1/(4n²) the exact uniform time mass is

    measure{t mod 1 : c_j(t)>1/q−η}
      = 2η Σ_{1≤b<q, gcd(b,q)=1} 1/((j−1)q+b).

Indeed the local right slopes at the reduced maxima have magnitudes (j−1)q+b with b=−a⁻¹ mod q. The right half-interval lengths are η divided by those slopes; reflection gives the left halves. The global collar proof in the pinned all-rank theorem excludes any other component of this superlevel set for the specified η. The collars are disjoint. For n=13,j=2 the coefficient of η is exactly 30233/25740 (direct rational addition).

At fixed j and q→∞ the coefficient is 2φ(q)/q log(j/(j−1))+O_j(2^ω(q)/q). Use Möbius inclusion-exclusion for the unit residues and the Riemann sum for 1/(j−1+x) on each divisor subgrid. The error per divisor after normalization is O_j(1/q). Hence the prime subsequence tends to 2 log(j/(j−1)), while the primorial subsequence tends to zero. This quantifies the near-maximal sampling mass, not the separate cusp near ordinary first clearance at its different window scale.

## All grid denominators for n=13, j=2

The exact fine-grid theorem, sharpened to arbitrary gcd by the cited peer, gives numerator floor(P/7)−1 when 7 does not divide P and P>1352. For every P, if 7|P use numerator P/7. Otherwise use max(0,floor(P/7)−1), except at the following 30 positive exceptions where it is floor(P/7):

    8–13, 15–20, 24, 27, 30–34, 40, 45–48, 60–62, 75, 76, 90.

The formula for large grids thus begins at 91. Independent exact brute-force replay over all i=0,…,floor(P/2), P=1,…,1352 verified the table (reflection supplies the other half). Reproducible JS:

```js
const exceptions=[];
for(let P=1;P<=1352;P++){
 let best=0;
 for(let i=0;i<=P/2;i++){
  let a=Infinity,b=Infinity;
  for(let k=1;k<=13;k++){
   let x=k*i%P,d=Math.min(x,P-x);
   if(d<a){b=a;a=d}else if(d<b)b=d;
  }
  best=Math.max(best,b);
 }
 let f=Math.floor(P/7);
 if(P%7&&f>0&&best===f) exceptions.push(P);
 else if(best!==(P%7?Math.max(0,f-1):f))throw Error(P);
}
console.log(exceptions);
```

The arbitrary-gcd fine formula from the peer is equivalently floor(P/q)−g(j−1)−floor(β/Q) for the integer numerator, with g=gcd(P,q), Q=q/g>1 and β the smallest positive unit mod q congruent to P/g mod Q. In particular n=11,j=2,q=6 gives losses of two grid steps for P≡2 mod6, three for P≡4 mod6, even though g=2 in both cases. Independent neighboring-grid replay at all reduced maxima passed 198 fine-grid cases with q≤12, 2≤j≤4. The peer's proof already provides global optimality; the new replay simply cross-checks the normalized floor expression.
