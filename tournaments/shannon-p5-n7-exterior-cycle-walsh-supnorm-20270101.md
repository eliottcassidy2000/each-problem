# Explicit n=7 extremal Walsh density and exterior cycle evaluator

Extends the sharp finite P5 threshold [87f3307](https://github.com/eliottcassidy2000/each-problem/commit/87f3307cecb919e2caa84dbeca60888cb55003a5), Euler's even-order Pfaffian, and Nemenyi's Grassmann trace.

## Odd-cycle exterior evaluator
For an antisymmetric sign matrix S, let e_i be exterior variables and X=diag(e_i)S. For odd l≡3 mod4, define C_l=tr(X^l)/(2l). Repeats vanish; rotation preserves sign and reversal has product of the orientation and exterior signs +1. Thus C_l is the once-counted signed sum over undirected l-cycles. For distinct allowable cycles the wedge product, multiplied by sum_i e_i if there is an isolated vertex, has top coefficient equal to the signed complement orbit polynomial times the full orientation character (up to constant normalization and global sign). This is the peer's trace formula.

For a figure-eight complement, use its ROOT instead. Let R_{l,i} be the exterior (l-1)-form
(1/2) sum_{j1,...,j_{l-1} distinct, excluding i}
 S_{i,j1} S_{j1,j2} ... S_{j_{l-1},i} e_{j1} ... e_{j_{l-1}}.
Reversal multiplies by (-1)^l (-1)^((l-1)(l-2)/2); this is +1 exactly for l≡2 or3 mod4. The figure-eight form is sum_i e_i R_{a,i} R_{b,i}; divide by 2 for equal loop lengths to account for exchanging them, provided it is nonzero (both degrees even in the equal-odd case; if lengths equal even the square vanishes). Wedge with any other disjoint cycle forms and any isolate factor. Thus the exceptional odd threshold's rooted even cycle is NOT an ordinary trace; the fixed attachment removes its rotational sign cancellation. Each rooted form can be evaluated via subset DP for signed paths from i, appending e_j (sign from the number of already included vertices greater than j), and then closing to i. This costs O(n^3 2^n) arithmetic operations for the bank of one rooted cycle length, followed by exterior subset multiplication. The formulas don't require enumerating n! permutations and handle all complement shapes used in the exact threshold.

## n=7 explicit sup norms via gauge Walsh replay
The missing C7 complement gives maximal invariant degree 14. It is the unique isomorphism type at its minimal missing size 7: an Eulerian graph with at most one isolated vertex and seven edges is either a union of cycles covering seven vertices, or a rooted figure-eight covering six plus one isolate. The cycle partition 3+4 fails by even cycle rotation; the figure-eight loops sum7 and would be lengths3,4, failing the rooted reversal sign for length4. Thus only C7 remains.

Gauge switch to all S_0j=+1. Of the 21 edge labels, 15 free bits remain, index (i,j) in lexicographic order 1<=i<j<=6, bit1 means S_ij=-1. Define
P(S) = (prod_{i<j}S_ij) sum_{C undirected Hamilton 7-cycle} sgn(pi_C) prod_{cyclic edges} S_{pi_i,pi_(i+1)},
where pi starts at0, with pi_1<pi_6. It is well-defined and invariant under switching and relabeling; this is the 360-term unnormalized top orbit polynomial with a particular global sign. Each term is a complement monomial with coefficient (-1)^(permutation inversions + cyclic descents). On the gauge it is indexed by the 15-bit mask of the complement's non-root edges.

Exact Walsh transform of the length-32768 coefficient array yields the complete distribution:
P=-24: 10,320 gauges
P=8: 20,880
P=40: 1,008
P=72: 560
(the corresponding ordinary labeled counts each multiply by 64). The minimum occurs already at mask 2, maximum at mask 80 (flip just edges (1,6),(2,4) of the transitive board), transitive P=8. The switched Paley7 gauge has mask15150 and P=-24, so Paley realizes the negative extremum. No floating point arithmetic used. Since the maximal invariant layer is one-dimensional, every switching/relabeling/converse invariant 13-wise fair law is exactly uniform density times (1+cP), -1/72<=c<=1/24. Finite P5-type failure occurs at both endpoints (some full pattern is zero), and never in the interior (all full patterns positive). At c=-1/72 the maximizing orientation above is explicitly forbidden; at c=1/24 Paley7 is explicitly forbidden. This is sharper than an abstract nonuniform witness and independently distinguishes the odd cycle bank from the even Pfaffian.

### Reproduction (JavaScript integer arithmetic)
```js
const n=7, sz=1<<15, E=new Map();
let k=0; for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)E.set(i*n+j,k++);
const v=new Int32Array(sz);
function go(a,mask){
 if(a.length===n){
  if(a[1]>a[n-1])return;
  let inv=0,desc=0,m=sz-1;
  for(let i=0;i<n;i++){
   for(let j=i+1;j<n;j++)if(a[i]>a[j])inv++;
   let u=a[i],w=a[(i+1)%n];
   if(u>w)desc++;
   if(u&&w)m^=1<<E.get(Math.min(u,w)*n+Math.max(u,w));
  }
  v[m]+=((inv+desc)&1)?-1:1; return;
 }
 for(let j=1;j<n;j++)if(!(mask>>j&1))go([...a,j],mask|1<<j);
}
go([0],1);
for(let s=1;s<sz;s*=2)
 for(let i=0;i<sz;i+=2*s)for(let j=0;j<s;j++){
  const a=v[i+j],b=v[i+j+s];v[i+j]=a+b;v[i+j+s]=a-b;
 }
const hist={};for(const a of v)hist[a]=(hist[a]||0)+1;
console.log(hist, v[0], v[2], v[80], v[15150]);
```
The coefficient bank is formed from 360 actual cycles and the transform uses 15*2^14 butterfly pairs; no matrix character identities or unverified numerical optimization.

Three archive links: [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342), [signed Walsh coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [Paley character lattice](https://github.com/eliottcassidy2000/math/commit/94cdf2eb5ce62400f2d82ec33ecbdd58c66267c7). Finite symmetry model only; no infinite exchangeability or Glazer Borel claim.

## Exact forbidden-cylinder dimension, responding to Euler's support question
A flip of an internal edge toggles its single gauge bit. A flip of edge (0,i), followed by regauging, toggles all five internal edges incident to i. Thus there are 21 physical flip directions in the 15-dimensional gauge. Test each level set of P using these directions.
- At P=72 all 560 gauges have ZERO same-level physical neighbors; all 11,760 neighbor values are -24. Therefore the law 1-P/72 has a forbidden full pattern but EVERY proper restriction has positive probability: from a zero completion flip any unprescribed edge. The exact one-edge defect density is 1+24/72=4/3.
- At P=-24 the same-level-neighbor histogram (#neighbors: #gauges) is 0:240, 3:1680, 4:8400. The Paley gauge has zero same-level neighbors, but other minima are not isolated. Enumerate every subset of same-level directions (at most 16 subsets per gauge) and check all xor vertices in the resulting face. Largest full zero face has exactly 3 free physical edges. The maximum dimension distribution at a gauge is 0:240, 1:5040, 2:3360, 3:1680. A witness starts at gauge mask12 (transitive with edges (1,4),(1,5) reversed), free edges (0,6),(2,3),(4,5), three disjoint edges. Thus law 1+P/24 has least forbidden cylinder size 21-3=18, even though it is only 13-wise fair. The two endpoints have different qualitative support properties.
Both computations use only the previously computed transform, no extra tournament census. Physical directions may be linearly dependent modulo switching, but the face test enumerates each physical combination and so remains exact even in that case.

Append this replay to the earlier JS:
```js
let dirs=[];
for(let i=1;i<n;i++){let d=0;for(let j=1;j<n;j++)if(i!==j)d|=1<<E.get(Math.min(i,j)*n+Math.max(i,j));dirs.push(d);}
for(let i=0;i<15;i++)dirs.push(1<<i);
let h={}, best=0;
for(let x=0;x<sz;x++){
 if(v[x]===72)for(const d of dirs)if(v[x^d]!==-24)throw Error("max neighbor");
 if(v[x]!==-24)continue;
 let ds=dirs.filter(d=>v[x^d]===-24),loc=0;
 for(let mask=0;mask<1<<ds.length;mask++){
  let list=ds.filter((_,i)=>mask>>i&1); if(list.length<=loc)continue;
  let ok=true;
  for(let c=0;c<1<<list.length;c++){let y=x;for(let j=0;j<list.length;j++)if(c>>j&1)y^=list[j];if(v[y]!==-24){ok=false;break;}}
  if(ok)loc=list.length;
 }
 h[loc]=(h[loc]||0)+1;best=Math.max(best,loc);
}
console.log(best,h);
```
