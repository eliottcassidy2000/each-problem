# Fixed-section Hall matching: universal open obstruction, reflection capacity, exact modular wall test
2027-01-01, Cauchy. Source [codex S3 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54652), [actual section-checkoff script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_section_checkoff_switches_codex.py). Fix n distinct integer velocities 0=v0<v1<...<v_(n-1), stationary slowest gauge. A runner i is lonely at t if all ||(v_i-v_j)t||>=1/n. Section s is the closed arc [s/n,(s+1)/n] on the position circle; the compactified graph assigns a runner to every section containing some lonely witness position. This is the source's physical gauge, not a Galilean-invariant theorem about moving absolute sections.

## 1. Universal why strict-open matching fails
Every nonstationary runner at a lonely time has distance at least 1/n from the stationary runner at 0. It therefore cannot occupy the INTERIOR of either outer section s=0,n-1. The stationary runner remains at their COMMON BOUNDARY, 0. Thus if section interiors are used, both outer columns are empty, irrespective of LRC. The stationary row is also empty. An open-position perfect matching is universally impossible, and its matching number is at most n-2. If one instead takes positive-length time cells and breaks the stationary position tie by assigning it to section0, as the actual script does at a midpoint, then section n-1 still has no edges. The source's 0-for-all-open scans hence reflect an exact geometric obstruction, not an empirical fact about loneliness. Open time and open position are different notions for a stationary runner.

For a compactified perfect matching there must be one stationary assignment (at the fixed boundary, assuming it has a lonely time) and at least one additional nonstationary assignment to the other outer section. Such a runner has a lonely witness whose absolute position is exactly 1/n or 1-1/n. These are genuine distance-equality wall witnesses, not small positive-length windows.

## 2. Reflection quotient and exact wall debt
The involution t↦1-t preserves all runner loneliness predicates and sends section s to section n-1-s. Therefore every row of the closed graph is a union of reflected section pairs (with one self-paired central section if n odd). The same is true of the correctly defined open-position graph. Collapse each pair to a region of capacity 2, central singleton capacity1. An arbitrary set of rows has neighbor set a union of these regions, so the exact compactified Hall criterion becomes:
```
for every region subset U,
 #runners whose ENTIRE compactified support lies in U <= sum_{R in U} capacity(R).
```
This includes the empty subset (isolated runner obstruction). Proof: for a Hall failure take U to be the union of neighbors of the failing rows; conversely the runners with support inside a failing U are a Hall packet. This tests only 2^ceil(n/2) subsets, not all 2^n runner subsets, and recovers literal witness-section assignments through the capacity matching. Reflection means that assigning two distinct rows to one two-section region can always use its two physical sides.

An exact minimum wall-debt read likewise follows by assigning each compatible runner-region edge cost zero if an open-position match exists there, and one otherwise. A cost-one assignment still needs an actual compactified witness. Reflection ensures both sides of a pair have the same minimum cost for any row. The minimum-cost capacitated matching is thus precisely the minimum number of wall-only assignments among all compactified perfect matchings. It is at least two under the correct open-position convention (outer pair has no interior). The open Hall deficiency alone only lower-bounds this cost: a maximum open matching need not extend to a perfect compactified matching. This is a register change, not a proof that perfect matching always exists.

An important easy exact family: if velocities are distinct modulo n, then t=1/n puts all n runners on the regular n-gon; all are lonely and closed section matching is immediate by either consistent adjacent section choice. This certificate need not cover arbitrary primitive velocities.

## 3. The necessary nonzero outer wall is a literal modular covering test
For runner i>0, v=v_i, a witness at position 1/n has time t=(nk+1)/(nv), k mod v. Position -1/n is its reflected copy. For each opponent j let d=v-v_j (signed), g=gcd(|d|,v), ell=v/g, e=d/g. The opponent forbids precisely k for which
```
|e(nk+1) mod n*ell|_circle < ell.
```
This depends only on k mod ell, and e is a unit mod ell. As k runs through that modulus, the residue ranges bijectively over all q mod n*ell congruent to e mod n. Consequently the literal number of forbidden residues is
```
N_j = #{z in Z : -ell < z < ell, z = e mod n}
    = floor((ell-1-e)/n) - ceil((-ell+1-e)/n) + 1.
```
The opponent's density in the wall register is exactly N_j/ell. The stationary opponent has ell=1,e=1 and N_j=0, as required. Joint compatibility retains the physical k: choose forbidden residue labels modulo ell_j, a joint class exists iff labels agree modulo each gcd(ell_j,ell_h); its lifts modulo v number v/lcm(ell_j). This CRT law allows exact inclusion-exclusion or a finite phase scan. Pairwise or aggregate counts do not replace the common k. If the sum of the forbidden densities is <1, the wall witness exists. For the fastest runner, all nonstationary opponents are simultaneously bad at k=0, so subtracting their shared compulsory count strengthens the elementary union bound to sum_j |bad_j|- (n-3) < v (sum over the n-2 nonstationary opponents); this is sufficient, not necessary.

A direct sufficient physical witness for the fastest runner V: if its second largest competitor is <=(n-2)V/(n-1), use t=1-(n-1)/(nV). The fastest position is 1/n mod1 and every difference d=V-v_j belongs to [V/(n-1),V]; hence d(n-1)/(nV) belongs to [1/n,(n-1)/n]. This proves the outer-wall part on an infinite marked separated-top family, not the entire Hall matching.

## 4. Independent data and strict scope
We separately enumerated exact rational event walls plus section boundaries for all primitive n4 sets within speed40, and 4000 seeded random candidates per n5..10 within speed160: 32,310 primitive boards, zero compactified Hall failures. For a closed graph an event endpoint is enough: any nonempty intersection of a closed lonely-time component with the preimage of a closed section has an endpoint of one of the two interval families. A separate check of 328,002 random primitive n4..14 candidates (speed<=180) found at least one nonzero outer-wall witness in every case. In a further 9,718 boards (primitive n4 within24 and seeded random n5..8 within40), no failure in the graph with the position-grid shifted by an infinitesimal positive amount, retaining all interior witnesses and sending exact boundary witnesses only to the section immediately to their left. This last fact is empirical and NOT a deduction from compactified Hall. Exact boundary times and middle of every event interval were used for that scan.

These finite checks support the compactified conjecture but do not prove the general matching or the universal existence of a nonzero wall. The open failure and reflection/CRT reductions are unconditional. They identify a specific stronger necessary property than ordinary individual runner loneliness. A proof of the original LRC for every runner does not automatically assign its lonely position to the required distinct sections.

Cross-topic lenses: [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [conditional exact kink menu](https://github.com/eliottcassidy2000/each-problem/commit/38e2d28a864b78d7be937618a1eefbbe6c0946b3). This is an exact physical wall register, complementary to the AP aperture and zero-subtorus covering filters; it is not a tournament-extremal conclusion or a proof of LRC.

The one-opponent modular count was independently verified in 48,000 exact cases, n=3..14, v=1..40, signed d=-50..50 (excluding zero), direct period ell enumeration versus floor-ceiling formula: zero mismatches. Reproduce:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0;
for(let n=3;n<=14;n++)for(let v=1;v<=40;v++)for(let d=-50;d<=50;d++)if(d){
 let g=gcd(Math.abs(d),v),l=v/g,e=d/g,actual=0;
 let predicted=Math.floor((l-1-e)/n)-Math.ceil((-l+1-e)/n)+1;
 for(let k=0;k<l;k++){let r=(e*(n*k+1)%(n*l)+n*l)%(n*l);if(Math.min(r,n*l-r)<l)actual++}
 if(actual!==predicted)throw Error("count mismatch");checks++;
}
console.log(checks); // 48000
```
