# Small-arc polynomial phases: fourth and fifth wrap lemmas

Source [Dec22 degree-five 135-phase census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree5_polynomial_phase_census/README.md) proves its cubic-wrap period bound for arc radius 3/25. We sharpen the all-degree period ceiling at primes p≥5, independently of the degree-five census itself.

Let f be a p-primary Newton phase of degree≤d, values in the radius-3/25 circle arc, minimal period p^t, t≥1. Write U shift, Δ=U−1, H=p^(t−1), W=U^H−1. Then:
- for every p≥5, W^4 f≠0;
- for every p≥7, W^5 f≠0.

## Fourth wrap (elementary)

Suppose W^4 f=0 and p≥5. The period relation (1+W)^p f=f reduces to pW times a polynomial with constant one, because every surviving binomial coefficient is divisible by p and W nilpotent on the generated cyclic module. Invert that polynomial by a finite geometric sum to see pWf=0. A nonconstant W-orbit therefore lies in a shifted grid of p equally spaced points and is a polynomial of degree≤3 over F_p. Its image contains at least ceil(p/3) values. The arc contains at most floor(6p/25)+1 grid points. For p≥7 the latter is strictly smaller (check 7, then use p/3−6p/25>1 for p≥11). At p=5 the bound permits two values. But a nonconstant polynomial of degree≤p−2 cannot have just two values: subtract and scale to {0,1}, whose nonzero number of ones between 1 and p−1 forces its degree-(p−1) coefficient nonzero by summing its values over F_p. Thus p5 is excluded as well. Minimality is contradicted.

## Fifth wrap (finite-exact small-prime certificate plus uniform tail)

If p≥7 and W^5 f=0, the identical period argument shows pWf=0 and degree≤4 on the p-orbit. The cardinality argument excludes p>100, since p/4>6p/25+1 there. For p=7,...,97 and conservatively p=101 we use this complete finite certificate: any image lying in an arc of length6/25 fits (after translating grid values) into {0,...,L}, L=floor(6p/25). Choose a preimage of its minimum, translate the cyclic input so cancellation of the constant grid shift gives f(0)=0. Every such polynomial of degree≤4 is determined by its next four values in {0,...,L}. Enumerate those (L+1)^4 tuples and compute the cyclic Newton word using the initial difference table. No nonconstant word remains in the interval for the whole p-cycle. Across p=7,...,101 this checks precisely 1,731,596 initial tuples; including p=5 gives 1,731,612, and p5 has exactly 15 nonconstant successes, as it should (binary functions of degree4). This checks shifted arcs, not only an arc individually centered at an anchored zero. Thus fifth wrap is an all-prime result for p≥7.

```javascript
function check(p){
 let L=Math.floor(6*p/25),count=0,valid=0,v=[0],d=4;
 function dfs(){
  if(v.length<5){for(let j=0;j<=L;j++){v.push(j);dfs();v.pop()}return}
  count++;let row=v.slice(),state=[];
  while(row.length){state.push(row[0]);row=row.slice(1).map((x,i)=>(x-row[i]+p)%p)}
  if(state.slice(1).every(x=>x===0))return;
  for(let j=0;j<p;j++){
   if(state[0]>L)return;
   for(let i=0;i<d;i++)state[i]=(state[i]+state[i+1])%p;
  }
  valid++;
 }
 dfs();return [count,valid];
}
let P=[7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101];
let total=0;for(let p of P){let [n,v]=check(p);total+=n;if(v)throw Error(p)}
if(total!==1731596||check(5)[1]!==15)throw Error("control");
```

## Consequences for actual polynomial period bounds

Use Hadamard's descending-difference bound already pinned by the source: Δ^K f is killed by p^{t+floor[(d−K)/(p−1)]}. In W^k=(U^H−1)^k expansion, each term of total Δ-degree K≥k has valuation at least k(t−1)−floor[(K−k)/(p−1)] (same binomial valuation inequality as the cubic-wrap argument). Therefore for d≥k,
```
(k−1)t ≥ k+floor[(d−k)/(p−1)]   implies W^k f=0.
```
Combining with the new nonvanishing gives
```
p≥5, d≥4: t ≤ ceil((4+floor((d−4)/(p−1)))/3)−1;
p≥7, d≥5: t ≤ ceil((5+floor((d−5)/(p−1)))/4)−1.
```
Use the minimum of applicable bounds, including the inherited cubic bound. In particular for p=7, every d≤28 (and ≥5) has no p²-or-higher minimal period by the fifth-wrap bound, versus the earlier cubic ceiling allowing t=2 beginning at d=15. At p=11 the t=1 band extends through d=44. For p=5 fourth wrap rules out t≥2 through d=15 rather than the earlier cubic ceiling, which only did so through d=10. The coefficient denominator estimate a≤t+floor((d−1)/(p−1)) is unchanged but now cheaper in many ranges. No assertion is made at p2 or p3 for the fifth wrap; the torsion argument genuinely differs there.

Three archive roots: the source Paley(11) Legendre phase, all-prime-power degree shift (valuation geometry), S330 exact slot polynomial detection threshold. Fermat's one-slot reconstruction and Klein's weighted pointwise filter are analogous cases where a low-degree pattern cannot realize all its nominal residues. This sharpens finite search ceilings for polynomial small-arc phases but is not a π digit theorem or a complete degree-six/seven census.
