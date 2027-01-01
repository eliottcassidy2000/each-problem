# Multi-deletion Farey mouth compiler and exact all-height AP13 replacements
2027-01-01, Cauchy. Source [codex S2 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54655), [actual dihedral mouth-exchange reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-dihedral-mouth-exchange-codex.md). It proposes extending the bounded two-delete/one-replacement sweep to an infinite inequality. We complete that restricted all-height problem and the entire one- and two-replacement AP13 lanes; arbitrary 12-cores and arbitrary 13-sets remain outside the statement.

## 1. Every AP multi-deletion reduces to local mouths and a path of pair overlaps
Fix N>=2, delta=1/(N+1), D any nonempty set of deleted speeds in [1,N], C=[1,N] minus D. Every strict-safe point of C lies in a deleted danger tooth by pigeonhole on the full AP. Discard nonprimitive center k/j (j deleted): reduce its denominator to q=j/gcd(k,j). If q survives, its danger tooth contains the entire original j tooth, leaving no safe point there. If q is deleted, the bigger q tooth already contains it. Thus only the literal primitive centers k/q, q in D, need be retained.

For q>=2, k a unit modq, write t=k/q+x on the right tooth half with 0<=x<=delta/q. As in the [single deletion formula](https://github.com/eliottcassidy2000/each-problem/commit/c840cb637e20af52c91850acbcd690a72eee6c5a), only residues 0,-1,+1 can touch this tooth. The smallest surviving multiple u of q, if any, gives LOWER bound x>delta/u. The largest surviving v with vk=-1 modq, if any, gives UPPER bound x<(1/q-delta)/v. Cap at delta/q. Absent owners cause no constraint. On the left half use vk=+1 modq instead. If the lower meets the upper, the aperture is empty; measure-zero endpoints can be ignored. If q=1 is deleted, use the center zero and two half-apertures delta/min(C)<|x|<=delta, with no lower bound if C empty. Indeed each surviving v<=N obeys vx<=N/(N+1), so the lower constraint is strongest at the smallest speed and no positive aperture is lost to wrapping. This completely determines the safe subset of each tooth with at most two intervals.

The precise overlap rule: centered reduced teeth a/q,b/r in increasing order can overlap in positive measure only if |bq-ar| < (q+r)/(N+1)<2, hence determinant 1 and q+r>N+1. Such fractions are consecutive in the Farey sequence of order N (unimodular neighbors with sum of denominators>N). No triple of distinct reduced centers can overlap with positive measure: otherwise all three pairwise determinants are1; the middle vector must be the sum of the two outer vectors in their unimodular basis, so its denominator q+r>N+1, impossible. The center zero cannot overlap with positive measure, since its denominator is1. On the circle this is the same statement after unwrapping the short overlapping arcs. Hence the corrected total measure is the sum of individual clipped aperture lengths minus **only the pairwise overlaps at consecutive Farey teeth**. This is a linear pass over the selected sorted centers and exact finite local owner lists, no high-order inclusion-exclusion. Intersecting again with an outsider's safe set preserves the no-triple property. The structure is an actual path (plus circle seam at zero) of potential contacts, not an arbitrary overlap graph.

Exact independent validation: every deletion set of size1,2,3 for N=2..24, plus 1000 seeded random deletion sets at N=25..60, 16,249 cases. Direct union-of-danger interval sweep compared to the mouth sum minus adjacent pair overlaps, no discrepancy.

## 2. Uniform all-height outsider tariff
Let G be a union of K disjoint intervals of total length S (endpoints irrelevant). A runner of positive integer speed w has bad duty p=2delta=1/7 for the n=14 problem. On each interval I,
|meas(I intersect D_w)-p|I|| <= p(1-p)/w = 6/(49w).
This is the oscillation range of the centered primitive of the periodic bad indicator: on one cycle its slope 1-p for bad length p and -p for safe length1-p. Integrating over any interval equals the difference of that primitive at its endpoints, divided by w. Thus with r new outsiders sorted w1<=...<=wr,
```
meas(G minus union D_wi) >= (1-r/7) S - (6K/49) sum_i 1/wi
                         >= (1-r/7) S - 6Kr/(49w1).
```
This is deterministic and does not assume independence between outsider phases. When the first term exceeds a candidate floor gamma, any w1 beyond a literal finite rational cap is excluded. For each smaller w1, compute the exact new safe union and recurse for r-1; use the same bound with its actual S,K. The following finite search certifies that every relevant intermediate first term exceeds the claimed floor. It is an all-height proof, not a guessed search ceiling.

## 3. Exact minima and scope
Take distinct new outsider speeds strictly larger than13, retaining any subset of the original AP13.
* Drop exactly one, add one (13 runners): minimum positive mass **1/1260**, uniquely delete12 add36; sole strict-zero replacement delete12 add24. 194 finite tests, max cap79. In particular all these primitive boards satisfy the original closed LRC(14): the strict-zero board has the obvious 1/14 witness because no speed divisible by14.
* Drop exactly two, add one (12 runners): minimum **3859/420420=7/858+1/980**, uniquely delete6,10 add20. 731 finite tests, max cap53. This gives the all-height version of the source's proposed mouth exchange in this lane. Among these boards with one deleted slot6 that genuinely damage positive mass of the original drop-6 safe mouths, the sharp minimum is **2669/194040**, uniquely delete6,10 add40; 307 candidates, 114 damaging, cap70.
* Drop exactly two, add two (13 runners): minimum **1/980**, uniquely delete10,12 add20,24, NO strict zeros. 2470 first-outsider nodes, 8558 final tests, caps96 and136. This replaces the source's finite two-replacement evidence by an unrestricted height certificate. It does not establish the same floor for more replacements or unrelated primitive sets.

## 4. Reproducible exact tests
All interval arithmetic below uses integer numerators on the common grid 14*lcm(C); the integral at an outsider uses its literal floor, so denominators need not be expanded into a full joint grid.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function get(C){
 let l=1n;for(let v of C)l=l/gcd(l,BigInt(v))*BigInt(v);
 let D=14n*l,a=[];
 for(let v of C){let h=l/BigInt(v);for(let k=0;k<=v;k++){
  let lo=BigInt(14*k-1)*h,hi=BigInt(14*k+1)*h;
  a.push([lo<0n?0n:lo,hi>D?D:hi]);
 }}
 a.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
 let end=0n,I=[];
 for(let [x,y]of a){if(x>end)I.push([end,x]);if(y>end)end=y}
 if(end<D)I.push([end,D]);
 return {D,I,S:I.reduce((s,[x,y])=>s+y-x,0n),K:BigInt(I.length)};
}
function B(x,D){
 let q=x/D,r=x%D;
 return q*D/7n+(r<D/14n?r:D/14n)+(r>13n*D/14n?r-13n*D/14n:0n);
}
function value({D,I,S},w){
 let W=BigInt(w);
 return [W*S-I.reduce((s,[a,b])=>s+B(W*b,D)-B(W*a,D),0n),W*D];
}
function cap({D,S,K},r,[p,q]){
 let d=BigInt(7-r)*S*q-7n*D*p;
 if(d<=0n)throw Error("tail not certified");
 return Number(6n*BigInt(r)*K*D*q/(7n*d));
}
const base=Array.from({length:13},(_,i)=>i+1);
let s1=0,s2=0,s3=0,s4=0,m1=0,m2=0,m3=0,m4=0;
let ties1=[],zero1=[],ties2=[],ties3=[],damaged=[],damagedTests=0,damagedCap=0;
let old=get(base.filter(v=>v!==6));
for(let i=1;i<=13;i++){
 let G=get(base.filter(v=>v!==i)),bound=cap(G,1,[1n,1260n]);m1=Math.max(m1,bound);
 for(let w=14;w<=bound;w++){
  s1++;let [p,q]=value(G,w);
  if(p===0n)zero1.push([i,w]);
  else if(1260n*p<q)throw Error("below one replacement floor");
  else if(1260n*p===q)ties1.push([i,w]);
 }
 for(let j=i+1;j<=13;j++){
  let C=base.filter(v=>v!==i&&v!==j),H=get(C);
  let bound2=cap(H,1,[3859n,420420n]);m2=Math.max(m2,bound2);
  for(let w=14;w<=bound2;w++){
   s2++;let [p,q]=value(H,w);
   if(420420n*p<3859n*q)throw Error("below 12-core floor");
   if(420420n*p===3859n*q)ties2.push([i,j,w]);
  }
  if(i===6||j===6){
   let b=cap(H,1,[2669n,194040n]);damagedCap=Math.max(damagedCap,b);
   for(let w=14;w<=b;w++){
    damagedTests++;let W=BigInt(w);
    if(!old.I.some(([a,b])=>B(W*b,old.D)>B(W*a,old.D)))continue;
    let [p,q]=value(H,w);
    if(194040n*p<2669n*q)throw Error("below damage floor");
    if(194040n*p===2669n*q)damaged.push([i,j,w]);
   }
  }
  let bound3=cap(H,2,[1n,980n]);m3=Math.max(m3,bound3);
  for(let w=14;w<=bound3;w++){
   s3++;let J=get([...C,w]),bound4=cap(J,1,[1n,980n]);m4=Math.max(m4,bound4);
   for(let z=w+1;z<=bound4;z++){
    s4++;let [p,q]=value(J,z);
    if(980n*p<q)throw Error("below two replacement floor");
    if(980n*p===q)ties3.push([i,j,w,z]);
   }
  }
 }
}
console.log({s1,s2,s3,s4,m1,m2,m3,m4,ties1,zero1,ties2,ties3,damagedTests,damagedCap,damaged});
```

Three archive lenses: [marked endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The dihedral grouping now retains an exact Farey contact graph and bounded periodic primitive rather than inferring a global exchange law from 180-height samples.
