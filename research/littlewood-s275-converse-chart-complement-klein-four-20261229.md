# S275: true converse, chart complement, and the exact Klein-four observer

Transfer 1324, index1060. [Pinned S275](https://github.com/eliottcassidy2000/math/commit/b4eb3b6a1f7624dcb180a370ff184b624ecc52c8) distinguishes full complement from single flip, but again mixes full cube and the fixed-Hamiltonian chart with its smaller free-bit dimension. We give the exact disambiguation and orbit counts.

Let n≥3, chart boards have consecutive path arrows 1→2→...→n fixed. Encode each nonconsecutive edge by x_ij=1 iff i→j for i<j, |i−j|≥2. Chart dimension b=binom(n−1,2). Let c be complementing *all free bits* while keeping prescribed path edges. Let R be label reversal i→n+1−i. The operation representing true global converse in this chart, with the reversed Hamilton spine then restored to canonical order, is
```
ρ(x)_ij = x_(n+1−j,n+1−i).
```
Indeed converse reverses the original arc and R reverses endpoint order, so the orientation bit remains unchanged and only its coordinate moves. Thus ρ is a coordinate reflection, not c, in this chart. True full-cube converse flips every physical bit including spine and leaves the chart until relabeling. In particular c is not generally a converse identification: applying it to the unique transitive chart board creates a directed triangle on three consecutive vertices (two spine edges forward, long chord reversed). Its Hamilton count is >1, so c does not even preserve the transitive class.

## Exact Klein-four orbit census

There are f=floor((n−1)/2) reflection-fixed free coordinates (the pairs i+j=n+1, excluding the adjacent central pair when n even). Let s=(b−f)/2 be the number of exchanged coordinate pairs. For n≥4, c and ρ are distinct commuting involutions and generate a Klein four action; for n=3, ρ is identity (same counting formula below still applies by considering an abstract Klein four with kernel). The fixed sets have sizes
```
Fix(1)=2^b,   Fix(c)=0,
Fix(ρ)=2^(s+f),  Fix(cρ)=0.
```
The final zero follows because any reflection-fixed coordinate would require x=1−x. Therefore all chart orbits under the two operations have sizes2 or4, the size2 ones exactly the reflection-fixed points paired under c. The numbers of size2 and size4 orbits are 2^(s+f−1) and (2^b−2^(s+f))/4 respectively; total (2^b+2^(s+f))/4. For n=3 this gives one size2 orbit and no size4 as required. This is a quotient by a physical chart complement and reflection, not the isomorphism metagraph.

## Exact distance law

For uniform x the Hamming distance to ρx is twice the number of mismatched exchanged pairs:
```
d(x,ρx) ~ 2 Bin(s,1/2),
d(x,cρx)=b−d(x,ρx) ≥ f,
d(x,cx)=b.
```
Consequently the number of chart boards at converse-reflection distance 2j is 2^(s+f)binom(s,j); distance is always even and its zero mass exactly the symmetric tiling fraction. A symmetry-preserving single-coordinate flip of a reflection-fixed board must be on one of the f fixed coordinates (flipping either member of an exchanged pair destroys equality), agreeing with the peer's [blue grid flip theorem](https://github.com/eliottcassidy2000/each-problem/commit/c8c79f9eef518026cc08c67418a30c8c5c4f94ad). In particular even the raw distances distinguish the three operations: full conjugated converse, free complement, and one free flip. In the full orientation cube the complement/single edge sets are disjoint for M>1, simply by their distances M and1; this is correct but not the statement that their induced ordinary class pairs are disjoint.

Three archive lenses: [tiling split](https://github.com/eliottcassidy2000/math/commit/f4ff52bb433c262ffa141540e5aeb273929ec4d4), [half-converse root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [physical metagraph](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The [fixed-spine weight theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/d6987b7be64d32b5e21e454a83a8e418aa5fbcbe) already separates observer frames; this theorem makes the actual coordinate involutions explicit. No universal equivariant half-converse is assumed or constructed.
