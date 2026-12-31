# Transfer 568/5399 S102b — exact minimum translate covers at every composite modulus

The actual [LRCSevenTranslate.lean](https://github.com/eliottcassidy2000/math/blob/1c0dceecbd1b0710d040ac36fb305d4db0e5cc96/04-computation/lean/TournamentH7/TournamentH7/LRCSevenTranslate.lean) in [S102b](https://github.com/eliottcassidy2000/math/commit/1c0dceecbd1b0710d040ac36fb305d4db0e5cc96) proves the residue selector over ZMod 7 by inversion. The rational multi-clock register in [S102 transfer](https://github.com/eliottcassidy2000/each-problem/commit/0b94a7baebfe71cdd0e4d68fa59b57d668d481cf) gives the exact compatible count. Here is a sharp *minimum bank of shifts*, not just the full orbit count.

For q≥2, integer P, and a cyclic interval A of k consecutive sector labels in Z/q, 1≤k≤q, let B be a selected subset of translates by j/q. Demand for every phase label c that at least one selected j satisfies c+Pj∈A. Write d=gcd(P,q), m=q/d, L=floor(k/d). If k<d, some residue class modulo d is missing from A and no bank works. Otherwise the sharp minimum is

ceil(m/L).

In particular a unit speed and singleton sector need all q shifts, yielding the source uniqueness partition. For a nonunit, a sector interval of length d hits every residue exactly once and needs m shifts. Even a very slightly longer interval k=d+1 cannot reduce that minimum when d≥2.

## Proof and actual named bank

Translation by Pj leaves each residue mod d intact. Within each of the d cosets, write labels as r+d z modulo q. The allowed set becomes a cyclic interval of length either L or L+1 modulo m, with the smaller length attained (when k is divisible by d all have length L). The translated shift coordinate is (P/d)j, a unit times j mod m. Thus a bank of h selected shifts corresponds to h labeled points of the m-cycle. Some coset's interval has length L, so the h translates cover at most hL positions in that coset; h≥ceil(m/L).

Conversely choose the quotient shifts 0,L,2L,...,(h−1)L with h=ceil(m/L), and invert P/d to pull each back to a distinct j mod m. Their cyclic gaps are at most L. Every cyclic interval of length at least L meets this shift bank; equivalently its translates cover the whole m-cycle. Since this same gap condition works for all cosets irrespective of the interval starting point, the lower bound is attained simultaneously.

More precisely *every* admissible bank has maximum quotient gap at most L: the smallest coset must be covered by cyclic translates of one interval of length L, whose union misses a site exactly when two consecutive starts are separated by more than L. Duplicated residue-class shifts cost cardinality without changing the quotient. This is a literal physical translate-cover criterion for any rational or real initial phase; half-open sectors make all endpoint cases exact.

For example q=12, P=8, k=7: d=4,m=3,L=1, so three translates are indispensable, not ceil(12/7)=2. q=14, P=2, k=5 yields m=7,L=2 and four translates. Composite nonunit cases exhibit the true obstruction.

## Exhaustive replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
let n=0;
for(let q=2;q<=13;q++)for(let P=1;P<=q;P++)for(let k=1;k<=q;k++){
 let d=gcd(P,q),m=q/d,L=Math.floor(k/d),best=Infinity;
 const cov=[];
 for(let j=0;j<m;j++){
   let mask=0;for(let a=0;a<k;a++)mask|=1<<((a+P*j)%q);
   cov.push(mask);
 }
 for(let s=0;s<1<<m;s++){
   let p=pop(s);if(p>=best)continue;
   let z=0;for(let j=0;j<m;j++)if(s>>j&1)z|=cov[j];
   if(z===(1<<q)-1)best=p;
 }
 if(best!==(L?Math.ceil(m/L):Infinity))throw Error("failure");n++;
}
if(n!==818)throw Error("count");
```

All 818 exact q,P,k census cases pass. The formula concerns single consecutive sector windows; disjoint sector unions need more structure, and incompatible multi-clock phase requirements still use the joint register.

## Crosswalk

- [Six/seven/eight shift wheel](https://github.com/eliottcassidy2000/math/commit/663085370e15e2ecd5ce0288e44f17169a6a2284): occupancy of the last missing residue is a literal obstruction.
- [Fixed-gap double sums](https://github.com/eliottcassidy2000/math/commit/6fa73d479ab8b11dcb561be1ec3d574737b0a103): a finite coverage law does not imply an infinite absolute bound.
- [Exact prime clearing count](https://github.com/eliottcassidy2000/math/commit/05dd496b2c16f276965fd2e27682caabd5555a88): the inverse question for missing residues needs the named target carrier and not just a cardinality estimate.
- [Littlewood's two-clock obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b756de88e7618bcf11a63a1f0ffa339137fe4bba) shows that finite rational clock banks cannot certify all possible continuous peaks. This single-orbit theorem supplies an exact optimal covering number without extrapolating it to a universal clock bank.

No new Lean build and no unrestricted LRC proof.
