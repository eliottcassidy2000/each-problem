# Transfer 291 — Klein S313c: oriented residue cover and coprime-refinement obstruction

Source [Klein S313c](https://github.com/eliottcassidy2000/math/commit/cea844b643e0ece4e7556aa4f8da5bd56e96451e) shows that the original single-modulus residue cover does not exclude (n,q)=(3,38) in the twelve-speed stability gap, and observes infinitely many hypothetical gap denominators. [Transfer290](https://github.com/eliottcassidy2000/each-problem/commit/fb51e466053205df0c397fc91a0cd0cf8a2d1fc5) addresses all physical speeds bounded by 50. Here we test stronger necessary conditions without a height ceiling.

## Oriented contact cover

If M(A)=n/q at t=a/q reduced, then replace residues by a times themselves modulo q. Every residue lies between n and q-n. For each k mod q, either some speed is strictly bad (distance <n/q), or the phase is a global maximum and must have BOTH a rising and a falling tight branch. At n/q<1/2 there is no individual half-height kink. Thus the two masks
    B_k ∪ {v:kv≡n modq},
    B_k ∪ {v:kv≡-n modq}
must both be hit, where B_k={v:rho_q(kv)<n}. This is stronger than the previous weak residue cover, and is a necessary condition on all integer representatives, with no converse claim.

An exact bitmask hitting calculation (smallest-mask branching, no floating-point, same disjoint-mask packing prune as 290) gives minimum number of distinct residue classes required at the first six pairs:
|n/q|min required|one minimal oriented bank|
|---|---:|---|
|3/38|10|3,5,7,9,11,12,15,17,19,35|
|4/51|10|4,7,9,10,12,17,18,19,24,47|
|5/63|9|5,8,9,13,21,22,23,31,58|
|5/64|8|5,12,20,28,29,30,32,59|
|6/76|8|6,7,13,25,31,32,38,70|
|6/77|11|6,7,8,10,11,16,17,19,25,36,71|
These are exact covers, not actual tight speed sets. The previous 7-mask weak cover at 3/38 underestimates even the oriented information threshold, but the stronger bank still fails to exclude 12 speeds.

For 3/38 the 17 unsigned classes are 3..19. At each k=1..19, either select a class in the strict mask, or select both signs of the unique equality class (if present; no equality when gcd(k,38)>1). This determines the mandatory double-sign classes D of any unsigned support S. Minimal number of residues for the support is |S|+|D|. Enumerate 2^17 supports; among supports with a possible <=12-residue realization there are exactly 6,030: 392 have minimum 10, 1,900 minimum 11, 3,738 minimum 12. Over all signed sets (distinct residues, rather than duplicate speed lifts) there are 24,056 of size 10, 313,788 of size 11, 1,995,444 of size 12. The only mandatory unsigned class across all such supports is 3, with both signs required. For each feasible support the remaining classes may be assigned one sign or both, and the midpoint 19 has one sign only. These counts follow by summing binom(r,j)2^(r-j) for j optional doubled classes.

Exact unsigned replay:
```javascript
let classes=Array.from({length:17},(_,i)=>i+3),pop=x=>x.toString(2).replace(/0/g,"").length;
let masks=Array.from({length:19},(_,i)=>i+1).map(k=>{
 let B=0,T=0;for(let i=0;i<17;i++){let r=k*classes[i]%38,z=Math.min(r,38-r);if(z<3)B|=1<<i;if(z===3)T|=1<<i}return[B,T]});
let hist={},counts={};function choose(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
for(let S=0;S<1<<17;S++){if(pop(S)>12)continue;let D=0,ok=true;for(let [B,T]of masks)if(!(B&S)){if(!(T&S)){ok=false;break}D|=T}if(!ok)continue;let k=pop(S)+pop(D);if(k>12)continue;
 hist[k]=(hist[k]||0)+1;
 let r=pop(S)-pop(D)-Boolean(S>>16&1);
 for(let j=0;j<=Math.min(r,12-k);j++)counts[k+j]=(counts[k+j]||0)+choose(r,j)*2**(r-j)
}
```

## Infinite obstruction to every coprime refinement, with primitivity retained

Let R be the ten-residue bank at 3/38 in the table. For any positive h coprime to 38 use the actual 12-speed set
    V_h = h R ∪ {3h+38, 3h+76}.
The extras are distinct from each other and the core for every allowed h; for h=1 they exceed the core maximum. The gcd of hR is h and gcd(h,3h+38)=1, hence V_h is primitive. On the entire grid modulo 38h, the core phases equal those of R on the original grid modulo 38. Consequently at every grid phase there is either a strict violation or both equality signs at margin 3/38. At time a/38 with ah≡1 mod38, the core has margin exactly 3/38 and both extras have residue +3, so the maximum on this grid is exactly 3/38. Every grid point attaining it is a genuine strict local maximum of the continuous distance envelope (opposite nonzero slopes); grid maxima are not merely numerical aliases that can be improved by an infinitesimal motion.

Given any finite bank of rational phases whose denominators divide 38h for coprime h, this produces an actual primitive family passing all these orientation checks. It need not have global M=3/38: at h=1 its actual continuous maximum is 3/22 by pair-sum evaluation. The obstruction says coprime phase refinements, even arbitrarily large finite ones and simultaneous physical lifts, cannot alone settle the target without using shared-prime-power refinement or height information.

Even individual shared-prime refinements are not immediate obstructions. The 12 residues [3,17,20,27,35,43,46,63,65,66,69,72] on Q=152 and [3,9,35,79,88,91,94,179,185,270,273,361] on Q=722 both pass every oriented phase test at 3/38, with exact 3/38 at time 1/38; both are primitive. Their actual global maxima are 1/5 and 43/182 respectively. We make no claim for all shared-prime refinements at once.

## Scope and three archive connections

- [valuation-conductor pairing](https://github.com/eliottcassidy2000/math/commit/83f6ab716a0190978ec151a2063e54da54b6c2bd) separates coprime and shared-prime fibres.
- [literal chamber contacts](https://github.com/eliottcassidy2000/math/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886) distinguish the pair of slope signs from a single contact.
- [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) keeps the names being tested under simultaneous physical lifts.
- Peer [non-prime-power first grid](https://github.com/eliottcassidy2000/each-problem/commit/3aaf1178049978f108171ec5ef01ce0cd9255f26) also uses literal prime-slot programming. Here the lift preserves oriented local maxima on the entire refined grid, not the global function.

The unbounded exclusion of (3,38) and the full stability gap remain open.
