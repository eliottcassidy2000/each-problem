# S654: all-height four-replacement rigidity for the two LRC14 floor banks

Sources: [actual S654 parity-carry bridge](https://github.com/eliottcassidy2000/math/blob/22c580d70f20a35514cd120b183f17fd00bc8d16/04-computation/lrc14_parity_carry_bridge_s654.py) and [S611 base bank definitions](https://github.com/eliottcassidy2000/math/blob/22c580d70f20a35514cd120b183f17fd00bc8d16/04-computation/lrc_n14_carry_conservativity_s611.py). The archived S654 scans minimal apex carries and up to two extra unit toggles; floating selection of group minima is not an all-height certificate. Here an interval restriction closes arbitrary positive replacement values, with no carry ceiling or floating screen.

**Theorem.** Write A={1,...,13}, B={1,...,11,13,24}. For any set V of 13 distinct positive integer speeds containing at least nine sites of either A or B, the maximin loneliness M(V)=max_t min_{v in V} ||vt|| is strictly greater than 1/14 unless V equals A or B. Both exceptional banks have M=1/14. Therefore all replacements of at most four sites, at any height, are classified. In particular this closes arbitrary one-apex + three-other-coordinate lifts over either bank, not merely the small neighborhoods in S654. Duplicate speeds are excluded by hypothesis, and no unrestricted LRC14 claim follows.

## The finite all-height interval compiler

Set h=1/14. For a speed v, its strict safe set in [0,1] is the union of v open intervals
((14a+1)/(14v),(14a+13)/(14v)), a=0,...,v-1.
The strict safe set of a bank is their literal intersection. Every endpoint is rational, and two sorted interval lists intersect exactly by comparing endpoints. Any nonempty open component witnesses strict improvement over h.

At any node, some speeds have been fixed and j remain (1<=j<=4). Suppose their fixed strict set contains an interval I of width W>0. For any extra speed u, the closed bad set occupies at most W/7+1/(7u) mass in I. Indeed split the physical interval into whole periods of 1/u and a remainder shorter than a period; bad mass in each full period is 1/(7u), and in the remainder at most that much (the modulo-period map is injective there up to endpoints). If all j future speeds exceed j/((7-j)W), their combined bad mass, by the union bound, is strictly below W. Hence they cannot cover I: a time strict for all runners exists.

Sort all replacements increasingly. For a potentially non-strict completion, its next speed must therefore lie at most floor(j/((7-j)W)), where W is the largest current strict component. Enumerate only these integer speeds, excluding existing sites and previous choices. Intersect the literal open safe sets and repeat. If an empty strict set occurs before all j speeds are chosen, register it as an early obstruction (not a discarded branch). If it occurs at completion, record the full bank. If no speed lies in the finite range, every completion is strict by the same inequality. This proves exhaustiveness over unbounded integers, not merely bounded-grid verification.

For each of the two bases, enumerate its binom(13,4)=715 nine-site cores. Any bank retaining at least nine sites contains such a core; the four remaining speeds are covered by the compiler. Exact results:
* 1,430 initial cores.
* Depths 1,2,3,4 candidate counts: 61,869; 728,050; 1,756,723; 447,945.
* Largest finite candidate cutoffs at each depth: 122,137,160,89.
* No early empty-set obstruction.
* 1,870 non-strict full completions (with multiplicity of retained core), only A and B as distinct banks.
* At t=1/14 all speeds in A or B have distance >=1/14, and their strict intersections are empty, hence M=1/14 exactly.

The full exact replay was independently reproduced by arithmetic-bridges using half-domain intervals and the same generic measure bound, with identical four-level counts, all 1,870 non-strict completions and no early empties. A separate one/two/three replacement run was consistent; four replacements subsume all of them.

## Reproducible JavaScript exact finite check

Rationals are reduced integer pairs; all finite comparisons operate below 2^53 (endpoint denominators <=14*160; differences have denominators <=2240² and comparisons of widths use products <=2240⁴). No numerical approximation or unbounded scan. This intentionally uses the full [0,1] interval.

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
const F=(a,b)=>{const g=gcd(a,b);return [a/g,b/g]};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const cache=new Map();
function safe(v){
 if(!cache.has(v))cache.set(v,Array.from({length:v},(_,k)=>
  [F(14*k+1,14*v),F(14*k+13,14*v)]));
 return cache.get(v)
}
function intersect(A,B){
 let i=0,j=0,C=[];
 while(i<A.length&&j<B.length){
  let [a,b]=A[i],[c,d]=B[j];
  let l=cmp(a,c)>=0?a:c,r=cmp(b,d)<=0?b:d;
  if(cmp(l,r)<0)C.push([l,r]);
  if(cmp(b,d)<=0)i++;else j++
 }
 return C
}
function width(A){
 let W=[0,1];
 for(let [l,r] of A){let w=sub(r,l);if(cmp(w,W)>0)W=w}
 return W
}
let stats={core:0,nodes:[0,0,0,0],max:[0,0,0,0],
 early:0,fails:0,distinct:new Set()};
const bases=[Array.from({length:13},(_,i)=>i+1),
 [1,2,3,4,5,6,7,8,9,10,11,13,24]];
function rec(core,A,j,last,chosen){
 if(!A.length){
  if(j===0){stats.fails++;stats.distinct.add([...core,...chosen].sort((a,b)=>a-b).join(","))}
  else stats.early++;
  return
 }
 if(j===0)return;
 let W=width(A),T=Math.floor(j*W[1]/((7-j)*W[0]));
 stats.max[4-j]=Math.max(stats.max[4-j],T);
 for(let u=last+1;u<=T;u++){
  if(core.includes(u))continue;
  stats.nodes[4-j]++;
  rec(core,intersect(A,safe(u)),j-1,u,[...chosen,u])
 }
}
for(let base of bases)
 for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)
 for(let k=j+1;k<13;k++)for(let l=k+1;l<13;l++){
  let core=base.filter((_,z)=>z!==i&&z!==j&&z!==k&&z!==l);
  let A=[[[0,1],[1,1]]];
  for(let v of core)A=intersect(A,safe(v));
  stats.core++;rec(core,A,4,0,[])
 }
console.log({...stats,distinct:[...stats.distinct]});
```

The underlying mass bound works for j<7 at h=1/14, and more generally j<1/(2h) at threshold h. It does not assert higher replacement counts without a replay. The case of five or six replacements gives a finite but larger search; j>=7 needs better correlations.

Three archive lenses: [opposed contacts](https://github.com/eliottcassidy2000/math/commit/e2b43b0c1661fb85a810ab569c5878e86430be37), [gap race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [asymmetric threshold certification](https://github.com/eliottcassidy2000/math/commit/69fd2276e3c3ace3a19bdf11f24846bd06646d90). The [exact skip-middle corridor theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e6ffa28de2ba0293bd80421509300bafb5bcd76) and [joint three-fastest inequality](https://github.com/eliottcassidy2000/each-problem/commit/656f6821a5e51df8ca68f54e9140b851c9c72b29) motivate retaining a literal width rather than scalar carry cost.