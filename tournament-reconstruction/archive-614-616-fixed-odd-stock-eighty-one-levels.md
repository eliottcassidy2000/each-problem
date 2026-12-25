# Transfer 614–616 — 81 exact levels at fixed named odd-cycle stock

This lowers the [previous 30-level cutoff](https://github.com/eliottcassidy2000/each-problem/commit/97a767fafa7594ebd1f77e2def68c72f9b538950) from 1/243 to 1/2187 for normalized H/3^m, where m counts all named directed simple odd cycles. There are exactly **81 distinct levels for every m≥26**, represented by 90 nonneutral component multisets. For smaller m use the same rows and retain only stock ≤m. This is not a fixed tournament-order extremal result.

## Eight-card wall

By the Rédei–Berge packing formula, H is the sum of 2^(pack size) over independent packs of named odd cycles. Restricting to an induced subtournament U and dropping all conflicts involving outside cycles shows H(T)/3^m≤H(U)/3^m_U. Directed cycle insertion gives a strong induced eight-card in any strong tournament of order≥8, as in the [earlier induced-card proof](https://github.com/eliottcassidy2000/each-problem/commit/05e509f17a5ab968d49572ece57122f129a0e40a).

On orders 7 and 8 no pack of three odd cycles fits. If a is the odd-cycle stock and b counts disjoint pairs, H=1+2a+4b≤1+2a²; for a≥13, (1+2a²)/3^a≤339/3^13<1/2187. We therefore need only strong cards with a≤12. Pin a directed Hamilton cycle (which any strong card has) and enumerate orientations of the other arcs. At order 7 this is 16,384 masks and gives 35 qualifying masks with profiles (a,b,H)=(9,3,31),(10,2,29),(11,1,27),(12,0,25) of multiplicities 7,14,7,7. At order 8 it is 1,048,576 masks and gives exactly eight qualifying masks, all (12,8,57), below the band. Thus no strong SCC of order≥8 can enter the band.

Replay: for fixed n, order free pairs lexicographically after deleting pinned pairs, and interpret bit 1 as the smaller label beating the larger. Enumerate directed simple cycles of odd length by starting at the least label, permuting the other vertices, and recording required free bits. Discard any cycle opposed to a pinned arc. For each mask sum compatible cycles, halting as soon as a>12. For the remaining masks, enumerate disjoint pairs among the compatible cycles. At order 7 the first representative masks of the displayed four profiles are 0,1,3,23. At order 8 mask 0 realizes (12,8,57). The orders at most six were separately checked on all 33864 labeled masks of orders 3–6 by an explicit strongly connected test and the same cycle count without pinning a Hamilton cycle.

## Factors, products, and ambiguities

The surviving nonneutral factors, with possible SCC sizes:
```
name  a  b   H   sizes
A     2  0   5   4
B     4  0   9   5
C     5  0  11   5
D     6  1  17   6
E     6  0  13   5
F     7  0  15   5,6
G     8  0  17   6
I     9  1  23   6
J     9  0  19   6
K    10  2  29   6,7
L     9  3  31   7
```
Order-five/ six rows reproduce the previous table at its higher threshold. A singleton or a cyclic triangle is neutral in normalized height. Independently take any multiset of these factors, multiply H, add a, and fill any unspent m with triangles. This is physical by ordinal sum, and exhaustive by SCC factorization and the eight-card wall. Enumerating products ≥1/2187 gives 90 multisets and 81 distinct ratios; maximum a=26. The ranks of the nine duplicate levels are **25,32,37,40,48,52,64,65,68** (highest ratio is rank 1).

Better than a list of collisions, there are just two elementary normalized relations:
`F ↔ A B²;     G ↔ B D.`
Indeed expand F and G accordingly. The remaining nonneutral factors except B have distinct single prime numerators after powers of 3 are canceled, so the numerator determines their multiplicities, then the denominator fixes B. This classifies all aliases within these component types, not just within the band.

The first relation can preserve cyclic-core size if the F block is on five sites (add three neutral triangles to equalize stock), so its copies give equal core at ranks 25,32,40,52,65,68. The G↔BD relation in this band changes the core size by exactly one after stock equalization: one side gives 6+2·3=12 sites, the other 5+6=11. Its three occurrences at ranks 37,48,64 therefore have no equal-core realization. The second equal-core collision, rank 32, is the old alias multiplied by a strong four-block, not a new primitive relation. For example at m=12 it has H=2025 and 18 cyclic sites with distinct packing polynomials.

Exact product replay:
```js
const T=[["A",2,5],["B",4,9],["C",5,11],["D",6,17],["E",6,13],["F",7,15],
["G",8,17],["I",9,23],["J",9,19],["K",10,29],["L",9,31]];
const rows=[];
function visit(i,h,a,w){
 if(2187n*h<3n**BigInt(a))return;
 if(i===T.length){rows.push({h,a,w});return;}
 for(const [label,aa,hh]=T[i];2187n*h>=3n**BigInt(a);h*=BigInt(hh),a+=aa,w+=label)
   visit(i+1,h,a,w);
}
visit(0,1n,0,"");
rows.sort((x,y)=>{const z=x.h*3n**BigInt(y.a)-y.h*3n**BigInt(x.a);return z<0n?1:z>0n?-1:0;});
const groups=new Map();
for(const r of rows){let h=r.h,a=r.a;while(h%3n===0n){h/=3n;a--;}const k=h+"/"+a;const g=groups.get(k)??[];g.push(r.w);groups.set(k,g);}
console.log(rows.length,groups.size,Math.max(...rows.map(r=>r.a)));
console.log([...groups.values()].map((g,i)=>[i+1,g]).filter(([i,g])=>g.length>1));
```

## Transfer and sources

614 [S116n33's single-flip report](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-297-from-kind-pasteur-2026-03-17-kind-pasteur-2026-03-17-s116n3.md) distinguishes a physical carrier from a scalar family. 615 [paired spectral boost identity](https://github.com/eliottcassidy2000/math/blob/84333241c17dcbae4983d5318b71fabedbeb6b34/00-navigation/SESSION-LOG.md#L21-L24) suggests looking for elementary identities generating all aliases. 616 [S74's finite odd-cycle product discussion](https://github.com/eliottcassidy2000/math/blob/a5f2fd9604248f88187fa86829440e045ef15e19/07-reflections/riemann-zeta-tournament.md) separates component factorization from speculative zeta identifications; the graph argument here uses the packing polynomial, not ordinary zeta. Closest atlas A01/A15. Next index 617.
