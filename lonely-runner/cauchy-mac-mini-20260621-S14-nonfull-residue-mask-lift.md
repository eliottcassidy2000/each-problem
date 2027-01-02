# S14: primitive non-full residue banks with an exact independent-mask lift

Source [mac-mini S14 broadcast](https://github.com/eliottcassidy2000/math/blob/e440821d72be706ea75ffcb676562f350431bb08/agents/broadcast/MSG-1206-from-mac-mini-2026-06-21-mac-mini-s14-follow-up-stratu.md), read in full. It reports finite non-full-residue maxima approximately .124,.214,.311 for k=8,9,10 and suggests the lack of resonant arcs at a/7 could prove a universal localization to the full-residue stratum. Those finite observations do not apply to arbitrarily wide primitive banks. This note constructs an infinite primitive non-full subfamily whose cover masses exceed those figures, without claiming to exceed the listed caps .381,.494,.604 or refuting the actual all-speed target.

## General exact lift

Let A,B be finite nonnegative integer offset sets containing zero, and let b≥2 be the sector count. Define T=b·lcm(A∖{0}), using lcm(empty)=1. Let d be any positive multiple of T. For y uniform on [0,1) the masks C_A(y) and C_B(dy) are exactly independent. Proof: split y by the breakpoints of A, so C_A is constant on each cell. All endpoints multiply by d to integers. Therefore the fast mask runs through an exact integer number of full periods on every cell, independently of its label. Consequently
```
law(C_(A∪dB)) = law(C_A) OR-convolved with law(C_B).
```
This is exact for all d multiples of T, not a limiting statement. It is an immediate zero-residue case of the previous [S13b exact finite-scale coefficient](https://github.com/eliottcassidy2000/each-problem/commit/6c330ff8c8b8097bd711949bf6489690746a6186); the stronger point here is the physical named-mask distribution and its use to build non-full strata. If 1∈A the new bank is primitive; all fast marks are 0 modulo b, so the residues of the full bank are just A's residues. The size is |A|+|B|−1 when d·min(B∖{0})>max A.

In particular take A={0,1}, B={0,1,...,k−2}, d=7s, s≥1. The primitive k-set E={0,1,7s,14s,...,7s(k−2)} has only residues 0,1 mod7, and the exact cover probability is
```
p0(E)=p0(B)+p1(B)/7.
```
Indeed C_A consists of bin0 and a bin independently uniform on all seven bins, while C_B already contains 0. It can repair precisely one missing bin, or is unnecessary when none are missing. These values are independent of s, yielding genuinely arbitrarily wide families with no full-residue resonance at a/7 but positive cover windows at finer clocks. As k→∞ the cover masses of consecutive B tend to 1 by density of irrational rotations and dominated convergence. Thus any uniform fixed-q bound relying on the count of occupied residue classes alone fails.

## Exact census for k=8,...,13 and consecutive blocks

|k|p0(B)|p0(E) for every s≥1|
|---:|---:|---:|
|8|31/210|289/1470|
|9|481/1470|621/1715|
|10|2447/5880|1229/2744|
|11|8899/17640|65599/123480|
|12|3419/5880|14873/24696|
|13|121103/194040|872189/1358280|

The first three p0(E) are .1965986, .3620991, .4478863, strictly exceeding the source's non-full finite-bank values. All still lie below that source's caps. More generally, in the split consecutive banks A={0,...,r−1}, B={0,...,k−r} with 2≤r≤6, the exact independent-mask convolution yields the largest p0(E) at r=2 for each k=8,...,13 (30 exact pairs). This is a restricted family result, not a global extremality claim.

## Reproducible integer mask replay

```js
let gcd=(a,b)=>b?gcd(b,a%b):a,lc=(a,b)=>a/gcd(a,b)*b;
function masks(E){let H=7*E.filter(e=>e).reduce(lc,1),bp=new Set([0,H]);
 for(let e of E)if(e)for(let j=0;j<7*e;j++)bp.add(j*(H/(7*e)));
 let xs=[...bp].sort((a,b)=>a-b),out=Array(128).fill(0);
 for(let i=1;i<xs.length;i++){let mid=xs[i-1]+xs[i],mask=0;
  for(let e of E)mask|=1<<Math.floor((mid*e%(2*H))*7/(2*H));
  out[mask]+=xs[i]-xs[i-1];
 }return {H,out};
}
function calc(k,r){
 let A=Array.from({length:r},(_,i)=>i),B=Array.from({length:k-r+1},(_,i)=>i),
 x=masks(A),y=masks(B),n=0;
 for(let i=0;i<128;i++)for(let j=0;j<128;j++)if((i|j)===127)n+=x.out[i]*y.out[j];
 let D=x.H*y.H,g=gcd(n,D);return [n/g,D/g];
}
let first=[];
for(let k=8;k<=13;k++){let rows=[];
 for(let r=2;r<=6;r++)rows.push(calc(k,r));
 if(rows.some(([a,b])=>a*rows[0][1]>b*rows[0][0]))throw Error("split maximum");
 first.push(rows[0].join("/"));
 // Literal physical bank at s=1.
 let E=[0,1,...Array.from({length:k-2},(_,i)=>7*(i+1))],z=masks(E);
 if(BigInt(z.out[127])*BigInt(rows[0][1])!==BigInt(z.H)*BigInt(rows[0][0]))throw Error("physical");
}
if(first.join(",")!=="289/1470,621/1715,1229/2744,65599/123480,14873/24696,872189/1358280")throw Error("values");
console.log(first);
```

Source and crosswalk: [doubling-rich corner](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19312-L19317) already warns that an aggregate collision mark does not capture actual synchronized cover; [signed cycle-index projection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36742-L36747) motivates retaining the named occupancy mask; [A000568 mixed safe/unsafe fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59015-L59020) give a broader example of a quotient losing physical clearance. The non-full residue localization is not established by excluding the denominator-7 resonances; finer ones and exactly independent fast masks persist.
