# Full n=14 residue-cube theorem, with an optimal denominator cutoff

Source [Opus S553c](https://github.com/eliottcassidy2000/math/commit/38b4bb111b298d087713d4f1eeed066c51a6ff8e) found the non-AP sporadic {1,...,11,13,24} but tested only all transversals, sampled nontransversals and local mutations. Use the [complete composite-grid classification](https://github.com/eliottcassidy2000/each-problem/commit/02f1932eb566077e10a58698faa793b1e2f33941) to close the entire finite residue cube exactly.

**Theorem.** Every primitive 13-subset V of [1,26] satisfies either
* M(V)=1/14, exactly for {1,...,13} and {1,...,11,13,24}; or
* M(V)≥2/27, witnessed at a reduced denominator ≤35.

Here M(V)=max_t min_(v∈V)||vt||. The denominator cutoff 35 for the second alternative is sharp: exactly one primitive 13-subset needs it, namely {1,2,3,5,7,9,10,11,13,19,23,24,25}, with t=9/35, minimum distance 3/35>2/27. This cutoff is for reaching the stated *second threshold*, not the ordinary 1/14 threshold and not the actual maximizer. There are 10,400,599 primitive banks in scope, not 8,191 transversals. In particular no counterexample or intermediate maximum exists in this finite cube.

## Covering certificate

If V misses one of the nine unit antipodal pairs modulo 27 or the order-three pair {9,18}, a time on the 27-grid already has all least absolute residues ≥2, hence clears 2/27. For the missed order-three pair one uses t=1/9: no multiple of 9 appears, so clearance ≥1/9. Thus only ten named compulsory pairs remain; the other six sites 3,6,12,15,21,24 are free. Put one or both members of each compulsory pair in the bank, then choose enough free sites to total 13. The number is exactly
```
sum_{j=0}^3 C(10,j)·2^(10−j)·C(6,3−j) = 181760.
```
Of these just the even AP is nonprimitive, the only nonprimitive 13-subset of [1,26]. The finite certificate below uses only 29 rational times to cover the residual banks apart from three exact exceptions. It checks the whole blind family, including 173,568 nontransversals, with elementary integer bitmasks. A second exact scan over all reduced denominators ≤35 identifies the first-hit denominator distribution, without a floating-point prefilter. For primitive blind non-tight banks requiring at least 29, the counts are 472 at 29, 245 at 31, 15 at 32, 18 at 34, 1 at 35; none at 30 or 33. Nonblind classes have a certificate on the 27-grid and cannot require 35.

The 29 times are
```
1/13,1/12,1/10,4/25,4/23,3/25,6/25,9/34,9/35,10/21,
15/32,11/34,2/25,2/23,1/7,3/23,11/35,1/29,1/24,11/31,
1/11,5/24,2/31,15/31,2/21,5/23,9/23,3/22,9/20.
```
We make no claim that 29 is the minimum number of times.

## The tight points, without numerical maximization

For the AP, pigeonhole the 14 circle positions 0,t,...,13t: one circular gap ≤1/14, so one of the distances with speed 1,...,13 is ≤1/14. At t=1/14 all are safe. The even AP has the same maximum by the surjectivity of t↦2t.

For V*=[1,13] minus 12 plus 24, t=1/14 is safe. Suppose all its speeds have distances strictly >T=1/14. The AP bound gives ε=||12t||≤T, while speed 24 forces ε>T/2. Reflect t if necessary so t=a/12+δ with 1/336<δ≤1/168. If g=gcd(a,12)>1, retained speed 12/g has distance ≤12δ/g≤T/g<T, impossible. Thus a is a unit mod 12. Let d∈[1,11] satisfy ad≡−1 (mod 12). Because dδ<1/12, speed d has norm at most 1/12−dδ. Its strict safety forces dδ<1/84 and hence d<4. A unit mod 12 below 4 must be d=1. Speed d+12=13 is also present, with (d+12)a≡−1 mod 12 and 13δ<1/12; its norm is at most 1/12−13δ<1/12−13/336<T, contradiction. Thus M(V*)=T. This is the r=2 instance of the later [simultaneous Jacobsthal replacement](https://github.com/eliottcassidy2000/each-problem/commit/5757f9f6793ba1725ff11df708fd2ba697e0bac6), not a new infinite tight classification.

## Exact certificate replay

```js
const bank=[[1,13],[1,12],[1,10],[4,25],[4,23],[3,25],[6,25],[9,34],[9,35],[10,21],[15,32],[11,34],[2,25],[2,23],[1,7],[3,23],[11,35],[1,29],[1,24],[11,31],[1,11],[5,24],[2,31],[15,31],[2,21],[5,23],[9,23],[3,22],[9,20]];
const bit=v=>1<<(v-1);
const gcd=(a,b)=>b?gcd(b,a%b):a;
function mask(a,q){
 let x=0;
 for(let v=1;v<=26;v++){
  let r=a*v%q;
  if(27*Math.min(r,q-r)>=2*q)x|=bit(v);
 }
 return x;
}
const pairs=[];
for(let r=1;r<=13;r++)if(r%3!==0)pairs.push([bit(r),bit(27-r)]);
pairs.push([bit(9),bit(18)]);
const free=[3,6,12,15,21,24].map(bit);
const sparse=bank.map(([a,q])=>mask(a,q));
const all=[];
for(let q=1;q<=35;q++)for(let a=1;2*a<=q;a++)
 if(gcd(a,q)===1)all.push([mask(a,q),a,q]);
const pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
const useful=all.filter(([s])=>pc(s)>=13);
const expected=[8191,8394751,44739242];
let count=0,missing=[],hist={},hard=[];
function recurse(i,x,k){
 if(i===10){
  for(let u=0;u<64;u++){
   let y=x,j=k;
   for(let z=0;z<6;z++)if(u&(1<<z)){y|=free[z];j++}
   if(j!==13)continue;
   count++;
   if(!sparse.some(s=>(s&y)===y))missing.push(y);
   const r=useful.find(([s])=>(s&y)===y);
   if(!r){if(!expected.includes(y))throw Error("uncovered");continue}
   hist[r[2]]=(hist[r[2]]||0)+1;
   if(r[2]===35)hard.push([y,r[1]]);
  }
  return;
 }
 const [a,b]=pairs[i];
 recurse(i+1,x|a,k+1);recurse(i+1,x|b,k+1);recurse(i+1,x|a|b,k+2);
}
recurse(0,0,0);
const assert=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify([a,b]))};
assert(count,181760);
assert(missing.sort((a,b)=>a-b),expected);
const hm=[1,2,3,5,7,9,10,11,13,19,23,24,25].reduce((s,v)=>s|bit(v),0);
assert(hard,[[hm,9]]);
assert([29,31,32,34,35].map(d=>hist[d]),[472,245,15,18,1]);
console.log({count,missing,hist,hard});
```
Everything fits exactly within signed 32-bit mask arithmetic (26 sites). Reflection covers the other half-circle. All tested products are small integers. The code's missing masks are AP, sporadic, even AP; the arithmetic proof above handles them.

## Cross-connections and scope

[Confined-window lemma](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4): work only in the eligible named window rather than the entire ambient Boolean cube. [Section tournament](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6): residue labels retain physical speed identity. [Penrose frontier and basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): first feasible witness differs from maximum-current location. Here the first-hit histogram is exact and independent of the maximum itself. The peer's [prime-resonance screen](https://github.com/eliottcassidy2000/each-problem/commit/38561361fd450b0bd9f1aeae51b61627ed1ef4d6) instead obtains denominator bounds from a true continuous mass floor.

Independent review reproduced the 181,760 count, every exception, every high first-hit denominator count, the unique 35 witness and tightness of both primitive banks via a separate all-rational d≤2 max(v) envelope-maximum scan. This is a completed finite theorem only. Nothing here excludes lifts of residues above 26, proves unrestricted LRC(14), or establishes the general spectral gap.
