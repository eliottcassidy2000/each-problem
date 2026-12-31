# S661: all-height FIVE replacement rigidity for LRC14; sharper interval mass tariff

Source: [S661 wild strategy atlas](https://github.com/eliottcassidy2000/math/blob/fd9c87ff40e9670e159a3d22c1835e7cbb3ffb6f/07-reflections/lrc14-wild-proof-strategy-atlas-s661.md) calls for an owner/carry derivative no-leak theorem. The reviewed [S654 four-replacement theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4d21adce878d701af6201930d9d1721c73075e68) removed any height restriction for up to four replacements. We extend it to FIVE using a sharper periodic-discrepancy budget and an exact jump-to-cell interval compiler.

**Theorem.** Any set V of 13 distinct positive integer speeds containing at least eight members of A={1,...,13} or B={1,...,11,13,24} has maximin M(V)>1/14 except exactly A and B, both of which have M=1/14. In particular every arbitrary carry lift over either base moving at most five coordinates, including the multiple-of-14 apex branch, is strict unless it is one of the original floor banks. This is an all-height structured-family theorem, not unrestricted LRC14.

## Sharp mass cut

Set h=1/14 and p=2h=1/7. The bad set for one new speed u is periodic with physical period 1/u and duty fraction p. Over an interval of length W, split the scaled length uW into full periods and remainder r in [0,1). The latter sees at most min(r,p) bad mass after projection mod 1 (injective apart from endpoints). Therefore bad mass ≤pW + [min(r,p)-pr]/u ≤pW+p(1-p)/u. The discrepancy bound p(1-p) is sharp at r=p aligned to a full bad tooth. In our case:

bad mass ≤ W/7+6/(49u).

With j<7 future speeds, if every one exceeds 6j/[7(7-j)W], the sum of their bad masses is strictly less than W. So any potentially non-strict completion must have its SMALLest remaining speed u≤floor(6j/[7(7-j)W]). For j=1 use a sharper geometric argument: a connected strict interval can be entirely covered by one speed's closed bad set only within one tooth. Therefore u≤floor(1/(7W)). This does not assert that every value below the cutoff fails, only a necessary condition allowing exhaustive finite branching.

## Exact cell jump instead of scanning all speed periods

For any fixed open component (l,r) and speed u, the kth strict tooth is ((14k+1)/(14u),(14k+13)/(14u)). A positive-length intersection requires

floor((14u*l−13)/14)+1 ≤ k ≤ ceil((14u*r−1)/14)−1,

clipped to 0≤k<u. Iterate only these k, take the positive-length endpoint intersection, preserve all resulting components. This is exact integer/rational arithmetic, not a floating maximin screen.

Take all distinct eight-site cores of A or B: 2*binomial(13,8)-binomial(12,8)=2079 cores. Each retains some even speed (each base has only seven odds). Thus t=1/2 is not safe and all open safe components are paired by reflection with equal full width; the half-domain [0,1/2] suffices. Recursively append speeds in increasing order, excluding original core sites. At each node compute W as largest surviving strict component, use the relevant cutoff, intersect literally. An empty safe set before completion would be tracked as an early obstruction, since all extensions then fail the strict test.

An independently executed optimized exact integer interval replay completed the entire five-level search:
* 2,079 unique cores
* candidate counts per depth: 127,681; 3,064,351; 9,946,088; 7,470,110; 654,333
* maximum finite cutoff over all nodes: 200
* zero early empty sets
* exactly 2,574 non-strict full completions (with core multiplicity), all A or B. This is exactly 2*binomial(13,5); no other floor or below-floor bank.
* direct root-engine cross-check through the first 600 unique cores: 36,662; 875,124; 2,830,894; 2,215,091; 243,744 candidates, 873 non-strict completions, only A/B. The independent replay completes the proof for every core.

At t=1/14 A/B are safe, so M>=1/14, and empty strict set establishes equality.

## Reproducible exact search

The following JS implements the same cutoffs and jump-to-tooth recursion. All quantities are reduced integer rational pairs. In the verified search u≤200; tooth denominators ≤2800, endpoint products ≤2800², width comparison products ≤2800⁴<2^53. The floor/ceil computations use integer numerators/denominators within the exact range; if reimplementing for larger cores use integer division throughout.

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
const F=(a,b)=>{const g=gcd(Math.abs(a),b);return [a/g,b/g]};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
function cut(A,u){
 let C=[],D=14*u;
 for(let [l,r] of A){
  let lo=Math.max(0,Math.floor((D*l[0]-13*l[1])/(14*l[1]))+1);
  let hi=Math.min(u-1,Math.ceil((D*r[0]-r[1])/(14*r[1]))-1);
  for(let k=lo;k<=hi;k++){
   let a=F(14*k+1,D),b=F(14*k+13,D);
   let s=cmp(l,a)>=0?l:a,t=cmp(r,b)<=0?r:b;
   if(cmp(s,t)<0)C.push([s,t])
  }
 }
 return C
}
function width(A){
 let W=[0,1];
 for(let [l,r]of A){let w=sub(r,l);if(cmp(w,W)>0)W=w}
 return W
}
function* comb(A,k,start=0){
 if(!k){yield [];return}
 for(let j=start;j<=A.length-k;j++)
  for(let B of comb(A,k-1,j+1))yield [A[j],...B]
}
let bases=[Array.from({length:13},(_,i)=>i+1),
 [1,2,3,4,5,6,7,8,9,10,11,13,24]];
let cores=new Map();
for(let b of bases)for(let c of comb(b,8))cores.set(c.join(","),c);
let stats={nodes:[0,0,0,0,0],max:0,early:0,fails:0,distinct:new Set()};
function rec(core,A,j,last,chosen){
 if(!A.length){
  if(!j){stats.fails++;stats.distinct.add([...core,...chosen].sort((a,b)=>a-b).join(","))}
  else stats.early++;
  return
 }
 if(!j)return;
 let W=width(A),T=j===1?Math.floor(W[1]/(7*W[0])):
 Math.floor(6*j*W[1]/(7*(7-j)*W[0]));
 stats.max=Math.max(stats.max,T);
 for(let u=last+1;u<=T;u++){
  if(core.includes(u))continue;
  stats.nodes[5-j]++;
  rec(core,cut(A,u),j-1,u,[...chosen,u])
 }
}
for(let core of cores.values()){
 let A=[[[0,1],[1,2]]];
 for(let v of core)A=cut(A,v);
 rec(core,A,5,0,[])
}
console.log(cores.size,{...stats,distinct:[...stats.distinct]});
```

The sharpened periodic bound works for j=6 as well, but this proof does NOT cover six replacements without the corresponding independent exhaustive replay. For ≥7 new runners, mass union bounds need genuinely stronger overlap/correlation data.

Three archive lenses: [one-sided inverse drift](https://github.com/eliottcassidy2000/math/commit/331358d79ee540cbfc7f2d690f35b789878b123c), [convex erosion](https://github.com/eliottcassidy2000/math/commit/f11ee874ca5a0585ac55a0557daf92091062d0f0), [row/column modes](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md). [Erdős' folded multiplicity compiler](https://github.com/eliottcassidy2000/each-problem/commit/884ce8feaa1f69a02df1af3da3b12b3ecb9bd382) keeps the exact residue tooth geometry, which motivates paying the residual duty cycle rather than a whole interval penalty.