# S248 continuation: exact physical observer threshold for every binary code bank, without fixed-divisor charge

Status: proved for a literal seven-vertex invisible-switch family, all binary linear codes, and fixed-template *ensemble mean* reads. This answers the archived open question about charge-free switches and other code banks. No claim of recovery from one fixed quotient order, individual tournament isomorphism, full laws or unrestricted Chan–Pak.

Sources [S248 observer code banks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/observers/PROOF.md) (general degree bound and sharp special parity/affine cases with charged six-vertex modules); [S247 marked interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/marked/PROOF.md) (charge-free seven-vertex pair and exact boundary formula). We use a different root marking on that pair, so the nonzero top coefficients are independently checked rather than assumed from its affine construction.

## 1. Charge-free, independently literal templates

Let C,D be the seven-vertex tournaments with lexicographic pair masks 568,696, where bit1 means i→j for i<j; their one designated flip is xor128. An independent subset path-cover DP gives both full unordered nonempty path-cover profiles
```
(101,585,915,570,162,21,1).
```
Their fixed divisor is 1 since gcd(101,2·585)=1. Thus the earlier forced factor3 in the six-vertex observer architecture is not being silently retained.

Let a marked observer vertex beat only vertex0 of a selected module (root mask1). In the source coordinates (h,Q,E,S,D0,A,B) the states are
```
C=(101,1372,94,9,124,1150,133)
D=(101,1372,94,9,128,1152,137).
```
One-root counts: f(0)=227,f(1)=231; the weight-one normalized Walsh coefficient is −2. For two successive ordinal core modules, one root beats vertex0 of each. The four counts in bit order 00,01,10,11 are
```
189247,189917,194251,194929.
```
The full two-bit Walsh coefficient is (189247−189917−194251+194929)/4=2. All four order-15 graphs were constructed literally and recounted by endpoint-subset DP, independently of the seven-coordinate boundary formula. Both one- and two-module templates are strong, since the marked root has both out- and in-neighbors in every strong module. The unmarked H=101 factor is not mistaken for a proof of freedom from *all* arithmetic obstructions.

## 2. Sharp threshold for any binary linear coset pair

Fix k labelled module-bit positions. For any binary linear subspace C0⊆F_2^k, let D0=C0^perp; two cosets a+C0,b+C0 define a nonzero difference functional on D0 when distinct. Let
```
d(a,b)=min{|w|: w in D0, w·(a+b)=1}.
```
**Theorem:** the least number of exceptional vertices needed to distinguish these two ensemble means among all allowed fixed physical templates is exactly ceil(d(a,b)/2).

Lower bound: S247's marked interface theorem gives Walsh degree ≤2q for q exceptional vertices; character averaging over a coset retains only terms in D0. Thus if 2q<d(a,b), every mean agrees, for all quotient orders and fixed incidences.

Upper bound: choose a separating word w of minimum weight d. Arrange its support into disjoint consecutive pairs and, if d is odd, one singleton. For each pair use the two-module one-root template above; for the singleton use the one-root one-module template. Join these template blocks ordinally, with all remaining k−d modules unrooted as ordinal components. Such an order is freely chosen for this fixed experiment, as allowed in S248. Counts multiply, so the full-character Walsh coefficient on support w equals
```
101^(k−d) 2^(floor(d/2)) · (-2)^[d odd],
```
nonzero. All Walsh coefficients are supported inside w. Among dual words in that support, all proper-subset words have smaller weight than d and therefore give equal signs for the pair of cosets. The unique full-support word is w. Thus mean difference is exactly plus or minus twice the displayed nonzero coefficient. The number of exceptional vertices is ceil(d/2), as required. This proves sharpness without relying on the special minimum-weight structure of the parity or first-order Reed-Muller dual banks. Empty D0 has one sector and no distinguishing task.

## 3. Exact full-sector observer equivalence and reconstruction

For an integer q≥0 put
```
D_{<=2q}=span_F2{w∈D0 : |w|<=2q}.
```
**Corollary:** two sectors are indistinguishable by every q-budget mean experiment iff their difference functional annihilates D_{<=2q}. Thus there are exactly 2^{dim D_{<=2q}} observational sectors, each containing 2^{dim D0−dim D_{<=2q}} original cosets. This is an exact emergent symmetry quotient; a larger physical observer recovers additional linear directions, not just arbitrary scalar frequencies.

The universal budget to separate every coset pair is consequently
```
ceil(t*/2),   t*=min{t : words in D0 of weight<=t span D0}.
```
A fixed family of dim D0 separate experiments at that budget suffices for full reconstruction. Take a greedy dual basis ordered by nondecreasing Hamming weight. Use the preceding physical template supported on each basis word. Any proper-support dual character has smaller weight and has already been recovered from earlier basis signs. Subtract its known contribution to the mean (the exact finite Walsh coefficients of the template are available). Divide the remaining response by the nonzero full-character coefficient to recover the new sign. Inductively this recovers the entire dual functional and hence the coset. The templates are chosen in advance from the code, not from the unknown sector. This is a sufficient experiment count, not a lower bound on the number of real-valued mean queries.

In particular for the S248 affine bank of k=2^m modules, nonconstant affine dual words have weight k/2 and span the full dual, so the exact threshold remains k/4 without requiring any factor3 from the modules' full profile.

## 4. Verification and structural dictionary

Independent finite DP verified both seven-vertex path-cover profiles, the two order-eight single-module counts and all four order-fifteen two-module counts. Their exact top coefficients −2 and 2 verify physical attainment. The general code argument is purely finite Fourier algebra, independent of a census of codes.

The older S234 two-moment quotient, S235 full complementary mask algebra and S247 primitive 101-adic cube combine here. Peer Heraclitus's six-name 14-bit spanning reconstruction (eaefb4f482eee0f89b7a6d0c53599fdce0047236) and Shannon's exact integral chord-span/physical Boolean read (b0e56675d187852fdcbafd5196842063194f216a) likewise distinguish a linear quotient from its realizable physical probes. This supplies an exact recursive observation budget for **all** binary code banks in a charge-free tournament family, but preserves only coset-averaged scalar responses in these experiments. Strong individual state reconstruction, one-fixed-order attainment, and exact target coverage remain separate.
