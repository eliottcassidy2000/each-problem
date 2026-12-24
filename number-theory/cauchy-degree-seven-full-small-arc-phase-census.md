# Complete degree-seven small-arc phase census: 116,049 phases

Historical [Dec22 degree-seven small-prime bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md) explicitly leaves the larger primes open. We close that finite classification, using the [sharper wrap lemma](https://github.com/eliottcassidy2000/each-problem/commit/d9607c412ffd0057e8d79a5913c9871a156a6a59) and an affine-normalized exact search. This concerns the small-arc phase set S7 (anchored rational Newton degree≤7, every value in radius3/25), not the existence of a π-specific approximation.

The exact full count is **116049**, with nonzero primary phases only at p=2,3,5,7,11,13,17. At p≥11 the nonzero counts are respectively 82,2,112, and all other primes are excluded.

## Reduction and normalized scan

CRT and rationality are inherited from the source. At p≥11, the cubic/fourth/fifth wrap bounds give minimal period at most p; the coefficient denominator bound a≤t+floor((7−1)/(p−1)) gives denominator p. Thus the phase is an ordinary degree≤7 polynomial over F_p, anchored zero, with every value in centered residues ±floor(3p/25). The same primary complete additive character bound used in the source's degree-five census yields p<72 since p cos(6π/25)≤6√p and cos(6π/25)>1/√2. It suffices to check primes 11..71.

To reduce the search, any nonconstant candidate has a minimum value l and maximum l+L in its centered arc, with 1≤L≤2floor(3p/25). Select distinct preimages of the minimum and maximum; precompose by the unique affine linear change sending 0,1 to those preimages and subtract l. The resulting polynomial g has g(0)=0,g(1)=L and all values in {0,...,L}. Its image has at least ceil(p/7) values, so L+1≥ceil(p/7). The other first values g(2),...,g(7) range freely in that interval, and these eight values determine the polynomial uniquely by Lagrange interpolation. Check every remaining value; for every admitted g, recover every original anchored candidate by g(αx+β)−g(β) with α any nonzero unit, β arbitrary, and keep only words in the original centered arc. This exact normalization does not assume a fixed output minimum and does not forget any candidate.

The finite results are:

| p | partial assigned prefixes (g2..g6) | remaining after initial interpolation filters | normalized shapes | distinct anchored words incl zero |
|---:|---:|---:|---:|---:|
| 11 | 275 | 30 | 30 | 83 |
| 13 | 275 | 6 | 6 | 3 |
| 17 | 4392 | 26 | 16 | 113 |
| 19 | 4392 | 6 | 0 | 1 |
| 23 | 4149 | 3 | 0 | 1 |
| 29 | 27708 | 31 | 0 | 1 |
| 31 | 27708 | 24 | 0 | 1 |
| 37 | 116400 | 166 | 0 | 1 |
| 41 | 116400 | 78 | 0 | 1 |
| 43 | 369675 | 714 | 0 | 1 |
| 47 | 369675 | 423 | 0 | 1 |
| 53 | 972993 | 1686 | 0 | 1 |
| 59 | 2237424 | 5282 | 0 | 1 |
| 61 | 2237424 | 4353 | 0 | 1 |
| 67 | 4646808 | 12227 | 0 | 1 |
| 71 | 4546808 | 8545 | 0 | 1 |

The 11,13,17 counts were independently confirmed by direct anchored difference-table enumeration of all seven initial free values in the centered arc: 3^7,3^7,5^7 respectively. For all larger primes no normalized word survived.

## Full CRT count

The small primary sectors from the source are recovered exactly with counts (173,145,483,97) at denominator caps (256,243,25,49). The larger sectors above are (83,3,113) at (11,13,17). For any tuple of primary phases, validity is equivalent to both sums of the respective positive and negative centered extrema being at most 3/25. Necessity even with more than four primary parts: CRT can choose each part's maximizing residue independently or set it to zero at j=0 in its primary period. If the sum exceeds the arc, add those nonnegative maxima one at a time until it first exceeds 3/25; the partial sum is ≤6/25<1/2, so no wrap can conceal the violation. Negative minima behave identically. Conversely the two bounds plainly suffices. This avoids assuming the longer sum never wraps.

Convolving the pairs of exact signed extrema gives:
| support primes | phase count |
|---|---:|
| ∅ | 1 |
| 2 | 172 |
| 3 | 144 |
| 2,3 | 6266 |
| 5 | 482 |
| 2,5 | 8172 |
| 3,5 | 8652 |
| 2,3,5 | 75864 |
| 7 | 96 |
| 2,7 | 1152 |
| 3,7 | 1380 |
| 2,3,7 | 8340 |
| 5,7 | 300 |
| 2,5,7 | 1200 |
| 3,5,7 | 600 |
| 11 | 82 |
| 2,11 | 492 |
| 3,11 | 656 |
| 2,3,11 | 1640 |
| 13 | 2 |
| 2,13 | 20 |
| 3,13 | 32 |
| 2,3,13 | 156 |
| 5,13 | 36 |
| 17 | 112 |
All omitted support masks are empty. Total 116049. In particular the four-prime small-bank count 112821 gains 3228 phases, none with both 11 and13 or with 17 and any other prime. The normalized common integer denominator is 185253868800; calculations of extrema are integer exact.

## Reproducible census algorithm
The following compact reference reproduces the normalized shape scan. The actual run optimized it by computing partial sums once for g(2)..g(6), and allowing g(7) only if g(8) is in range; this prunes the search without altering the allowed assignments.
```javascript
function mod(x,p){return (x%p+p)%p}
function inv(a,p){for(let x=1;x<p;x++)if(a*x%p===1)return x;throw Error("unit")}
function scan(p){
 let cap=Math.floor(3*p/25),C=Array.from({length:p},(_,j)=>Array.from({length:8},(_,i)=>{
   let a=1,b=1;for(let k=0;k<8;k++)if(k!==i){a=mod(a*(j-k),p);b=mod(b*(i-k),p)}return a*inv(b,p)%p
 })),out=new Map;
 for(let L=Math.max(1,Math.ceil(p/7)-1);L<=2*cap;L++){
  let w=[0,L,0,0,0,0,0,0],J=Math.min(6,p-8);
  let allowed=Array.from({length:p},(_,s)=>Array.from({length:L+1},(_,i)=>i).filter(i=>(s+C[8][7]*i)%p<=L));
  function go(i,acc){
   if(i<7){
    for(let x=0;x<=L;x++){w[i]=x;go(i+1,acc.map((s,k)=>(s+C[8+k][i]*x)%p))}
    return
   }
   for(let a of allowed[acc[0]]){
    w[7]=a;let ok=true;
    for(let k=1;k<J;k++)if((acc[k]+C[8+k][7]*a)%p>L){ok=false;break}
    if(!ok)continue;
    let vals=w.slice();
    for(let j=8;j<p;j++){
     let y=C[j].reduce((s,c,k)=>s+c*w[k],0)%p;
     if(y>L){ok=false;break}vals.push(y)
    }
    if(!ok)continue;
    for(let a=1;a<p;a++)for(let b=0;b<p;b++){
     let v=Array.from({length:p},(_,j)=>mod(vals[(a*j+b)%p]-vals[b],p));
     if(v.every(y=>Math.min(y,p-y)<=cap))out.set(v.join(","),v)
    }
   }
  }
  go(2,C.slice(8,8+J).map(row=>row[1]*L%p))
 }
 return [[...Array(p).fill(0)],...out.values()]
}
```
For the full mixing step, take the source small-prime word arrays and append the three nontrivial larger prime arrays produced by scan (center the residues at zero). Group each array by signed extrema scaled to Q=185253868800 and its zero/nonzero support bit. Iteratively convolve the extrema histograms, discarding if 25 times either sum exceeds 3Q, and add the remaining multiplicities by bitmask. This is the same integer histogram algorithm as the source with the seven primary arrays and the partial-CRT necessity proof above.

Three archive roots: degree-five Paley11 census and modular Legendre transport, S330 exact phase observer, Dec22 all-power pointwise subset decoder (finite degree and local alphabet, distinct valuation sector). The new larger primary phase at 17 is not captured by the isolated quadratic character construction alone. No actual π digit exclusion or unrestricted approximation theorem follows.
