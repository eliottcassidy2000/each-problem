# HN ordered reading §18: a linear finite witness horizon and exact capped toll compiler

## Source receipt

Personally read pp.101–105 of the pinned [owner-supplied paper](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf) (SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75) and all 326 lines of [worlds.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/worlds.rs). Sections 18.1–18.4 and Proposition 18.1: thinning retains literal moves and quiet padding, crossed normals and slot rotation are checked in anchor, left diagonal masks saturate, complementary hit counts are incremented without carry, and generate sums suffix tolls over SCC exits. Preferred-profile minimizers must ALL be retained, because anchor-specific standardizations may change. The final source uses the unthinned arcs in §20, not just split walks. Read the relevant actual [harpnotes.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/harpnotes.rs) icon counts, emblem/Ink and Places definitions. No independent full source-generation, SAT, or solver replay. Completes section 18 of 47; §19 next.

## 1. Exact finite horizon before expanding the products

Write B for the number of base Cuts in the thinned NFA (including any unreachable states for this upper bound). Fix an anchor, a branch choice/free mask, and an accepting run whose exact located multiset X fits the prescribed cap of two atoms in every lane. In the lifted automaton keep the base Cut, crossing register c, diagonal register d, icon counts and exact prefix multiset Y. The following rank is monotone:

    r = popcount(c) + min(popcount(d), threshold) + |Y|.

Threshold is 2 for D and 4 for P. Once the diagonal register is replaced by the saturated value 31 it never changes again; every nonsaturated change strictly increases its clipped size. Crossing masks only gain bits, and are forbidden to repeat. Each counted icon's increment is its number of newly paid nonfree icon atoms (one per relevant pipe and icon, by the definitions of pay/emblem); complementary pair free branches have zero count targets, and the other icon has zero hits. The wall atoms in lanes beyond icons(t) **are not in the icon count registers**. They must nevertheless be included in |Y|. Consequently a rank-neutral arc leaves every register and the entire exact multiset unchanged.

In each maximal rank-neutral interval, delete the subwalk between any repeated base Cut. The endpoints have equal full state (including the N0-dependent slot rotation); all deleted tolls are zero. Repeat until the interval has at most B−1 edges. There are at most R rank-increasing edges, where

    R = number of normals + diagonal threshold + |X|.

There are at most R+1 rank-neutral intervals. Thus every exact accepting located profile has a witness length at most

    R + (R+1)(B−1) = (R+1)B−1.

The source exposes exactly four normal bits and four icon lanes plus two wall lanes at D; five normal bits and ten icon lanes plus five wall lanes at P. The physical cap two gives |X|<=12 and <=30 respectively. The uniform horizons are therefore **19B−1 for D, 40B−1 for P**. The profile-specific bound is sharper (free lanes omitted, actual atom counts used). This is a linear bound in the BASE cut count, not the number of lifted product states. It does not need the assertion that all SCC-internal full tolls vanish. In an abstract directed monotone automaton the general bound is sharp for odd R: a bidirected line of B vertices, alternating mandatory progress loops at its far and near endpoints, starting and ending at the near endpoint. A guard allowing only the next prescribed loop yields R+1 traversals of B−1 edges and exactly R loops. This is sharpness in the abstract model, not a physical Harp realization.

## 2. What the SCC check is really checking

Within any SCC of the final icon/cross/diagonal product those register values cannot increase. Therefore internal arcs have no counted nonfree icon atoms; the only possible remaining nonzero toll would lie in an uncounted wall lane. The actual generate assertion checks every lane, including these. We do not infer the full assertion from icon monotonicity alone.

There is a separate exact alternative that does not depend on that assertion: append the exact capped located prefix Y to the state. Reject any edge that would give more than two atoms in even one lane. Process increasing rank, closing under reachability along rank-neutral arcs at every rank. For each outgoing rank-raising transition insert its resulting state into the later layer. Every feasible exact path is included by induction; every accepted state retains a literal path of valid edges. The cap is lossless for cap-valid totals because all tolls are nonnegative. This is an exact enumeration of cap-valid automaton paths, not of physical crown realizations. It is an alternative to source generate, not a proposed modification to the pinned proof.

## 3. Packed addition beyond the intended domain

In one lane source Places::plus combines pairs [x,s],[y,t] by [max(x,y), min(x,y) OR s OR t]. On cap-valid sums this is exact multiset addition. The unguarded extension to arbitrary multisets has a simple algebraic read: first byte is the maximum, second is the bitwise OR of every OTHER element (excluding one maximal copy). This follows by induction, so the formula is associative even though its output need no longer be a sorted valid pair. In particular it does not remember overflow. With valid bytes 8,9,10, the three distinct atoms collapse to [10,9], indistinguishable from the actual two-atom pair. With 8,16,16 the result [16,24] is not even ordered. For four possible atom codes and six possible slot labels, among the 2600 multiset triples of these 24 valid bytes, exactly 1533 alias to a valid sorted pair and 1067 are detected by the order/validity check. A capacity guard must therefore check total occupancy BEFORE plus, rather than trying to detect overflow after the packed sum.

This is not an error in Proposition 18.1: §18.4 expressly needs exact addition only for the actual valid suffixes and does not claim interpretation of other overflowing walks. It is a distinction between one-way coverage and exact capped-path search. The explicit guard or absorbing overflow flag gives the latter without modifying any valid result.

## 4. Independent modest exact replay

For 2048 abstract random labeled directed graphs of 2–6 states, normal mask of two bits, one saturated diagonal bit, and two capped lanes each with two named atom codes, compare literal breadth-first reachability of the full state with rank-layer zero-closure. All 194964 reachable states pass the linear witness horizon; 6701 accepted profiles across 796 nonempty banks agree, maximum shortest accepting length 18. No physical graph or SAT results are claimed.

```js
let seed=19318,rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n},pop=n=>((n&1)>0)+((n&2)>0);
let checks=0,accept=0,maxlen=0,nonempty=0;
for(let cas=0;cas<2048;cas++){
 let V=2+rand(5),ar=Array.from({length:V},()=>[]);
 for(let u=0;u<V;u++){
  let d=1+rand(5);
  for(let i=0;i<d;i++){
   let v=rand(V),cross=rand(4)==0?1<<rand(2):0,saw=rand(3)==0?1:0,toll=[0,0,0,0];
   if(rand(3)==0)toll[rand(4)]++;
   if(rand(11)==0)toll[rand(4)]++;
   ar[u].push([v,cross,saw,toll])
  }
 }
 let st=[0,0,0,0,0,0,0],key=s=>s.join(","),rank=s=>pop(s[1])+s[2]+s.slice(3).reduce((a,b)=>a+b,0);
 const step=(s,e)=>{let [v,c,d,t]=e;if(s[1]&c)return null;let z=s.slice(3).map((a,i)=>a+t[i]);if(z[0]+z[1]>2||z[2]+z[3]>2)return null;return [v,s[1]|c,s[2]|d,...z]};
 let isend=s=>s[0]===0&&s[1]===3&&s[2]===1,profile=s=>s.slice(3).join(",");
 let Q=[[st,0]],seen=new Set([key(st)]),expected=new Map();
 for(let i=0;i<Q.length;i++){
  let [s,h]=Q[i];
  if(h>(rank(s)+1)*V-1)throw Error("length");
  if(isend(s)&&!expected.has(profile(s))){expected.set(profile(s),h);maxlen=Math.max(maxlen,h)}
  for(let e of ar[s[0]]){let t=step(s,e);if(t&&!seen.has(key(t))){seen.add(key(t));Q.push([t,h+1])}}
 }
 let layers=Array.from({length:8},()=>new Map());layers[0].set(key(st),st);let got=new Set;
 for(let r=0;r<8;r++){
  let q=[...layers[r].values()];
  for(let i=0;i<q.length;i++){
   let s=q[i];if(isend(s))got.add(profile(s));
   for(let e of ar[s[0]]){let t=step(s,e);if(!t)continue;let h=rank(t),k=key(t);if(!layers[h].has(k)){layers[h].set(k,t);if(h===r)q.push(t)}}
  }
 }
 if(got.size!==expected.size||[...got].some(x=>!expected.has(x)))throw Error("profile");
 accept+=got.size;checks+=seen.size;nonempty+=got.size>0;
}
if(checks!==194964||accept!==6701||maxlen!==18||nonempty!==796)throw Error("census");
let vals=[];for(let i=1;i<=4;i++)for(let j=0;j<6;j++)vals.push(8*i+j);
function plus([x,s],[y,t]){return [Math.max(x,y),Math.min(x,y)|s|t]}
let invalid=0,alias=0,set=new Set(vals);
for(let i=0;i<vals.length;i++)for(let j=i;j<vals.length;j++)for(let k=j;k<vals.length;k++){
 let x=plus(plus([vals[i],0],[vals[j],0]),[vals[k],0]);
 if(x[1]>x[0]||!set.has(x[1]))invalid++;else alias++;
}
if(invalid!==1067||alias!==1533)throw Error("overflow");
console.log("PASS",checks,accept,maxlen,nonempty,invalid,alias);
```

## Connections

- [Monotone one-sided register](https://github.com/eliottcassidy2000/math/commit/237a600e7831f71d200f4e898dc7a56e30c6b055) separates a variable with guaranteed monotone evolution from a general sign bank. Here the clipped diagonal rank, cross bits, and exact toll mass provide the total progress budget.
- [Nested binary Ferrers overflow](https://github.com/eliottcassidy2000/math/commit/6b41cb8c423d029afb90ec2425264874a64cb29f) retains the full fibre after passing the nominal bound. Here the packed pair is intentionally exact only below capacity, and an occupancy guard distinguishes the overflowing fibre.
- [Zero-cost cycle block relay](https://github.com/eliottcassidy2000/math/commit/f8b41cea33a433e4bbb7a979968728b9b27ab760) uses SCC compression only for zero-cost paths; similarly the wall-lane check is a separate physical cost condition, not a corollary of the coarser icon register.

This is a verified scoped extension of the enumeration argument and a general finite model. It is not a new proof of the chromatic number or a claim of full source execution.
