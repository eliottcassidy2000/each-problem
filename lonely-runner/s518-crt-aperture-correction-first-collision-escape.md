# S518: CRT aperture correction and exact first-collision escape at every denominator

[Historical S518](https://github.com/eliottcassidy2000/math/commit/10e4c363051eebe26ce68e7ae230f93de56d77cf) proposes a unit-wall aperture at n=145=5·29. The residue pigeonhole as written has a gap: a missing nonunit residue cannot be made ±1 by a unit multiplier. This note corrects the precise capacity and gives an exact constructive first-collision escape criterion for all 2≤q≤n. It certifies an explicit sieve-complete family with **no** aperture at the 145-wall, via the 5-wall instead. No general n=145 Lonely Runner proof is claimed.

## 1. A missing nonunit is not a unit-wall opening

At t=a/n with gcd(a,n)=1, zero-residue speeds are the only blockers. A positive infinitesimal step is pinned precisely if some occupied residue r satisfies ar≡−1 mod n; a negative step is pinned iff ar≡1 mod n. These are **unit** residues, never nonunits. All nonzero phases other than the pinned boundary have positive slack.

Let U be the set of occupied unit residues, M=φ(n)−|U|. Over all unit multipliers a, there are exactly M unpinned positive directions and M unpinned negative directions, since a↦±a⁻¹ bijects units. In particular some aperture exists iff M>0; missing ordinary residues alone do not imply one.

With z zero-residue speeds and c nonzero nonunit-residue speeds (counting multiplicity), M≥max(0,φ(n)−(n−1−z−c)). At n=145 this is max(0,z+c−32). Thus z+c≥33 guarantees a missing unit; z=1 certainly does not suffice. The bound is a sharp occupancy budget: one may fill all available unit slots with distinct residues until every unit is occupied and take distinct representatives of any repeated residues thereafter.

## 2. Exact first-collision escape

Let 2≤q≤n, gcd(a,q)=1, t_0=a/q, all positive speeds v. Write r_v=av mod q; zero-residue speeds form Z. If Z is empty t_0 is safe already. Otherwise set m=min Z, M_z=max Z.

In direction ε=+ or −, use t=t_0+εδ, δ>0, and restrict to the first observer-collision interval in that direction (no individual runner crosses an integer phase). The same physical sign convention works if the global time is taken modulo 1.

For zero speeds, safety requires
1/(n v)≤δ≤(n−1)/(n v);
their common interval is [1/(n m),(n−1)/(n M_z)].

For a nonzero speed with residue r, the initial phase is r/q∈[1/n,1−1/n]. Because its local phase is affine and starts safe, the allowable positive and negative offsets up to the first future collision are respectively
[0,(1−r/q−1/n)/v] and [0,(r/q−1/n)/v].

Consequently there exists a safe time in the first collision cell adjacent to t_0 in sign ε **iff**
```
M_z ≤ (n−1)m
and for EVERY nonzero residue speed v:
  q v ≤ m[(n−1)q−n r_v]   (positive sign)
  q v ≤ m[n r_v−q]         (negative sign)
```
Whenever the test passes, the explicit first feasible displacement is δ=1/(n m), with equality allowed in all comparisons. This is both necessary and sufficient on the stated first cell: the largest lower bound comes from the smallest zero speed, and every other condition is an upper bound. No first collision is crossed by an accepted offset (safety implies distance at least h from both endpoints of each affine phase segment).

At q=n the criterion specializes to v≤m(n−1−r_v) or v≤m(r_v−1). Hence no positive-size offset can ever escape a pinned −1 boundary in the forward direction, or a pinned +1 boundary backward, exactly as the corrected unit aperture test says. But even an unpinned direction can fail because the fastest zero runner returns too soon or a nonzero runner has too little slack relative to its speed.

At q<n all nonzero residues have positive slack in **both** directions. A convenient phase-independent sufficient condition for every unit wall at q and both signs is

M_z≤(n−1)m,   max_{v∉Z} v ≤ m(n−q)/q,

where the maximum over an empty list is 0. The inequality follows from r/q lying between 1/q and 1−1/q. This proves a broad first-cell escape family with no recursive appeal to global Lonely Runner on the quotient system. At n=145 the speed ratio on the nonzero part is 28 for q=5 and 4 for q=29; the zero-speed band ratio is 144.

## 3. Explicit sieve-complete obstruction to the old aperture claim

Let L=lcm(1,...,145). Take a 144-speed row consisting of every one of the 112 unit representatives 1≤u<145 with gcd(u,145)=1, together with 32 speeds L+145j for j=0,...,31. This row is primitive (it includes 1), distinct and sieve-complete (L is divisible by every q≤145). It occupies every unit residue mod 145, so **both sides of every 145-unit wall are pinned**, despite 32 missing nonzero residues. Therefore even denominator-sieve completeness cannot rescue the old universal aperture claim.

This is not a counterexample to LRC. At q=5 its zero-speed part is exactly the 32 large speeds, all within [L,L+4495]. The nonzero part is ≤144. We have L+4495≤144L and 144≤28L, so the sufficient condition of Section 2 holds. An explicit safe time is
t=1/5+1/(145L).
In fact the same argument certifies q=29 because 144≤4L. This uses the CRT-two-moons feature from S518 in a way that avoids the false missing-unit inference.

## 4. Exact replay

A bounded independent integer test used 3≤n≤17, 2≤q≤n, every unit a, two speeds v0∈[1,3q], v0<v1≤min(v0+5,3q), and third speed 4q; both displacement signs. For each row, compute the inequalities and compare with direct modular safety at δ=1/(n m), requiring also no collision before this candidate. 141,330 sign cases, 124,986 passes, zero mismatches.

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checked=0,passed=0;
for(let n=3;n<=17;n++)for(let q=2;q<=n;q++)
for(let a=1;a<q;a++)if(gcd(a,q)===1)
for(let v0=1;v0<=q*3;v0++)
for(let v1=v0+1;v1<=Math.min(v0+5,q*3);v1++){
 let V=[v0,v1,q*4],z=V.filter(v=>v%q===0),
     m=Math.min(...z),M=Math.max(...z);
 for(let sign of [-1,1]){
  let ok=M<=(n-1)*m&&V.filter(v=>v%q).every(v=>{
   let r=a*v%q;
   return q*v<=m*(sign===1?q*(n-1)-n*r:n*r-q);
  });
  let D=n*q*m,T=a*n*m+sign*q;
  let safe=V.every(v=>{
   let r=((v*T)%D+D)%D;
   return Math.min(r,D-r)*n>=D;
  });
  let before=V.every(v=>{
   let r=a*v%q,x=sign===1?q-r:r||q;
   return q*v<=n*m*x;
  });
  if(ok!==(safe&&before))throw Error("first cell");
  checked++;if(ok)passed++;
 }
}
console.log(checked,passed); // 141330 124986
```

(The three-speed test verifies the interval compiler as a geometric threshold statement, not a claim that those rows contain exactly n−1 moving runners.)

Archive links: [S516 collision-cell Helly cover](https://github.com/eliottcassidy2000/each-problem/commit/43d492a5730f9bd4222371312a97c511d7528859), [S517 source-score mediator](https://github.com/eliottcassidy2000/each-problem/commit/63ce68d76a3e0312c2bbc1943a6e10ff8d1ca722), [S511c active walls](https://github.com/eliottcassidy2000/each-problem/commit/55ffec881461b246418452e1b1e7ad0d7e06c84c). The exact multiplicity budgets in [S515](https://github.com/eliottcassidy2000/each-problem/commit/a4dc4b5a4a55f39fab3864fdff4819eab28c0d38) are a useful parallel: distinguish the available slot types before using pigeonhole. Here the specific missing slot must be a unit, and the next geometric width is separately priced. General forcing at n=145 remains open.
