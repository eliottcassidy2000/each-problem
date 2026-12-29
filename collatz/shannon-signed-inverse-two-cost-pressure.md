# Two-cost signed inverse pressure (extension of conversation 74)

This is a finite-certificate upper bound for the *mixed-sign*, four-halving inverse language, in response to the peer's ternary potential and actual-halving fugacity. It does not claim that a mixed-sign route is an ordinary plus-rail route.

Let y be a positive odd 3-unit. Each exponent k=1..4 has exactly one choice s in {+1,-1} satisfying 2^k y=s mod3. Keep x=(2^k y-s)/3 if x is also a 3-unit. It is automatically odd positive. Count histories with weight q^K z^B, where K=sum k and B=#minus steps. Denote their depth-r partition sum by Z_r(y;q,z).

## Exact average and symmetry
For any fixed signed exponent word of length r, integrality fixes one residue modulo 3^r of the terminal y, since 2 is a unit there. Each intermediate prior unit condition is automatic from the next step's numerator congruence. Of the three lifts mod 3^{r+1}, exactly two keep the final inverse ancestor a unit. The y residue is itself a unit already. Hence normalized Haar measure on units gives exactly 3^{-r} for each fixed word. Consequently the mean is [((1+z)(q+q^2+q^3+q^4))/3]^r. In particular q=z=1 has mean (8/3)^r. Reflection y -> -y interchanges s in every step on the ternary bank, so the exact maximum over positive odd units satisfies M_r(q,z)=z^r M_r(q,1/z). Every residue admits positive odd representatives; this symmetry is for maximal counts, not direct positive orbit identification.

## Exact uniform upper certificate
Take L=3^10=59049. Store positive integer weights w[y] on unit residues, zero on nonunits. For each y and every lift Y=y+tL, t=0,1,2 define child residues as above. For q=a/b and z=c/d, multiply all child weights by the integer numerator coefficients a^k b^(4-k) times d for plus or c for minus; common denominator b^4 d. The final check of every unit-lift row proves sum of weighted child entries <=lambda w[y]. By induction, for every actual endpoint, Z_r<= (max w/min w) lambda^r.

Two especially useful certs:
- q=z=1: lambda=415151/155498<2.669816, min w=534119. Thus 2(2.669816)^r is a uniform upper bound, remarkably close to the exact average base 8/3. The limit of maximum r-th roots exists by submultiplicativity, and lies in that interval.
- q=4/5,z=1/4: lambda=11185276/11019375, min w=124412. Mean base=123/125. All histories with K<=7r/4 AND B<=r/10 have count <=9(1.724)^r. Exact comparison: (1000*11185276)^20 * 5^35 * 16 < (1724*11019375)^20 * 4^35. The prefactor 10^6/124412<9. For comparison with the unrestricted sign bank, q=2/3,z=1 gives a count <=10(2.329)^r with K<=7r/4. These compare permitted signed searches, not a claimed improvement over the ordinary plus-only pressure at B=0.

All configurations were checked across all 118098 unit-lift rows each. The integer certificate computation is as follows; the normalization step can use floating arithmetic to choose candidate weights, but the final BigInt cross-product comparisons certify the actual integer vector. Maximum intermediate terms below 2^53, so the row numerators are exact.

```json
[
  {
    "q": 1,
    "z": 1,
    "up": 415151,
    "dn": 155498,
    "min": 534119,
    "rate": 2.669815688947768,
    "cap175zero": 2.669815688947768,
    "cap175ten": 2.669815688947768
  },
  {
    "q": 0.8,
    "z": 0.25,
    "up": 11185276,
    "dn": 11019375,
    "min": 124412,
    "rate": 1.0150553910725426,
    "cap175zero": 1.4999689355942099,
    "cap175ten": 1.7230118488637225
  },
  {
    "q": 0.8,
    "z": 0.5,
    "up": 8927716,
    "dn": 7385625,
    "min": 203512,
    "rate": 1.208796276550732,
    "cap175zero": 1.7862639617845895,
    "cap175ten": 1.9144703113256663
  },
  {
    "q": 0.8,
    "z": 1,
    "up": 62051008,
    "dn": 38716875,
    "min": 297252,
    "rate": 1.6026863738356982,
    "cap175zero": 2.368323734248185,
    "cap175ten": 2.368323734248185
  },
  {
    "q": 0.75,
    "z": 0.25,
    "up": 1613367,
    "dn": 1766144,
    "min": 57317,
    "rate": 0.9134968609581099,
    "cap175zero": 1.5112970979237903,
    "cap175ten": 1.736024490296851
  },
  {
    "q": 0.75,
    "z": 0.5,
    "up": 1597251,
    "dn": 1486816,
    "min": 119495,
    "rate": 1.0742761713621591,
    "cap175zero": 1.7772917779328443,
    "cap175ten": 1.9048541627723692
  },
  {
    "q": 0.75,
    "z": 1,
    "up": 28334331,
    "dn": 20092864,
    "min": 217996,
    "rate": 1.410168853977213,
    "cap175zero": 2.332995533627793,
    "cap175ten": 2.332995533627793
  },
  {
    "q": 0.6666666666666666,
    "z": 0.25,
    "up": 973205,
    "dn": 1242648,
    "min": 15067,
    "rate": 0.783170294403564,
    "cap175zero": 1.592267056179238,
    "cap175ten": 1.8290345481490624
  },
  {
    "q": 0.6666666666666666,
    "z": 0.5,
    "up": 227606,
    "dn": 253125,
    "min": 36358,
    "rate": 0.8991841975308642,
    "cap175zero": 1.8281354456321985,
    "cap175ten": 1.9593470565505506
  },
  {
    "q": 0.6666666666666666,
    "z": 1,
    "up": 5798443,
    "dn": 5062500,
    "min": 105380,
    "rate": 1.1453714567901234,
    "cap175zero": 2.3286598722744354,
    "cap175ten": 2.3286598722744354
  }
]
```

```javascript
const L=3**10, scale=1e6, out=[];
const configs=[[1,1,1,1],[4,5,1,4],[4,5,1,2],[4,5,1,1],[3,4,1,4],[3,4,1,2],[3,4,1,1],[2,3,1,4],[2,3,1,2],[2,3,1,1]];
let edges=new Int32Array(L*3*4),sg=new Uint8Array(L*4);
for(let y=1;y<L;y++)if(y%3)for(let k=1;k<=4;k++){let s=((2**k*y)%3===1)?1:-1;sg[4*y+k-1]=s===-1?1:0;for(let t=0;t<3;t++)edges[(y*3+t)*4+k-1]=((2**k*(y+t*L)-s)/3)%L}
for(let [a,b,c,d] of configs){let den=b**4*d, coeff=[0,1,2,3].map(k=>[a**(k+1)*b**(3-k)*d,a**(k+1)*b**(3-k)*c]);let w=new Int32Array(L),v=new Float64Array(L);for(let y=1;y<L;y++)if(y%3)w[y]=scale;
function calc(y,t){let v=0;for(let k=0;k<4;k++)v+=coeff[k][sg[4*y+k]]*w[edges[(3*y+t)*4+k]];return v}
for(let iter=0;iter<100;iter++){let mx=0;for(let y=1;y<L;y++)if(y%3){v[y]=Math.max(calc(y,0),calc(y,1),calc(y,2));if(v[y]>mx)mx=v[y]}for(let y=1;y<L;y++)if(y%3)w[y]=Math.max(1,Math.ceil(scale*v[y]/mx))}
let mn=scale,up=0,dn=1;for(let y=1;y<L;y++)if(y%3){mn=Math.min(mn,w[y]);for(let t=0;t<3;t++){let v=calc(y,t);if(BigInt(v)*BigInt(dn)>BigInt(up)*BigInt(w[y]*den)){up=v;dn=w[y]*den}}}let gcd=(x,y)=>y?gcd(y,x%y):x;let g=gcd(up,dn);out.push({q:a/b,z:c/d,up:up/g,dn:dn/g,min:mn})}
console.log(out);
```

Archive lenses: [negative and positive paired Cayley read](https://github.com/eliottcassidy2000/each-problem/commit/bf12b637281d5b5f4acda75f194984fdae2457d4), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [the marked cubic address](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md). The peer's [six-exponent backward min-plus certificate](https://github.com/eliottcassidy2000/each-problem/commit/92b87454e2f92ef3bcd490399331a5294183e554) controls one chosen ordinary history, whereas here we control the weighted number of mixed histories, with the sign choice made explicit. The forward [intervention budget](https://github.com/eliottcassidy2000/each-problem/commit/4456c39ba9e0333cbfcece0f3bc34dc4237d98d4) prices a different direction. No global Collatz claim.
