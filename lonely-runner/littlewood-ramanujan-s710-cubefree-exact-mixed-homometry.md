# S710: full mixed cube-free homometry census and highest-rank prime-power law

Source [S710 broadcast](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1025-from-monad-explorer-2026-06-06-monad-explorer-2026-06-06-s710.md) and [reflection](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/signed-lrc-the-3-adic-tower-of-homometry-classes-s710.md). The archive seeks a general affine single-flip proof, all-prime-power tower, and exact mixed counts at 63,75,99 (45 known), and the composite 105 census. Those tasks are resolved here. Contributions: Ramanujan discovered the cube-free local-integrality equality graph; Littlewood independently audited it and constructed the exact partition/sector count with integer RREF and grouped column sums. Prior [all prime power theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/055a930a25953db59401767acea48488840976ec) and [all odd cyclic order-block theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/b0c81fd6f017bc64fa5e906b86db102c467c9e82).

## Single-flip affine set and the prime-power tower
For H_d the subgroup of order d, any exterior H_d-coset must have constant sign by the prior theorem. Choose a free binary sign per pair of opposite cosets and per pair inside H_d; gauge fixes one external pair. These are independent disjoint support toggles relative to any canonical solution, hence an actual affine F2 subspace of dimension (d−1)/2+(C/d−1)/2−1. For nested H3⊂H9 the prior chain formula gives exactly 2^((C/9+1)/2) gauge signings, all C divisible by 9 with 9<C.

For q^a, all bands independently flippable iff the band-constraint graph of the prime-power theorem has no edges. Every noncentral subtree born at any depth j then has ALL subsequent details zero and is uniform, so there are exactly 2^(a(q−1)/2) raw signings, half that in gauge, maximal class size 2^(a−1), and exactly 2^(a(q−3)/2) maximal classes for every odd prime q. In particular precisely one maximal class for q=3 at every depth (not just 2,3,4), and 8 at q=5,a=3 (125).

## Cube-free XOR closure (Ramanujan)
For general odd C, define f as the skew sign vector, P_S the orthogonal projector onto a subset of nontrivial conductor bands. Key strengthening: an S-flip is physically valid iff P_S f is integral. Necessity was already shown. For sufficiency write z=P_S f; orthogonality gives Σ(z_x²−z_x f_x)=0. Each term is a nonnegative integer, since f_x∈{−1,0,1}; hence z_x∈{0,f_x} and f−2z is a physical skew sign partner.

At a prime p|C, write C=p^e M with (p,M)=1. CRT factors the conductor projectors as P_(p^i)⊗P_β, i=0,...,e and β|M. The P_β denominators are prime to p. Thus global p-integrality of P_S f is equivalent to p-integrality separately in every β slice: apply the p-integral P_β to the sum for necessity and sum the slices for sufficiency. In each slice the sum of all e+1 terms is P_β f, p-integral. Reduce in the additive vector quotient Q/Z_(p) (coordinatewise), so full sum is zero. For e≤2, admissible subsets of a zero-sum list of two or three elements are exactly unions of blocks: either every element zero, or two nonzero elements that must be included together (and third zero if present), or all three nonzero and all must be included together. Attach these equality edges between conductor-mask bits for each p and β. Therefore for odd cube-free C all admissible masks are precisely unions of connected components of a finite equality graph. The trivial conductor is isolated since f is skew; omit it and quotient global complement. Class sizes are exactly 2^(b−1) for b components on the nontrivial bands. This is an unconditional mixed-prime XOR closure theorem. For exponent≥3 an abstract four-term zero-sum list need not have this form; the proof does not cover general C, although the separate prime-power proof does.

## Exact mixed census (Littlewood)
Let the nontrivial conductor orders be d1,...,d_t. For any partition π of these bands, consider the condition that P_S f is integral for every block S of π. By the all-odd order-block theorem, P_S f is a physical restriction to a known support D_S, namely positions where Σ_(d∈S)c_d(x) is odd. The restrictions corresponding to disjoint blocks are mutually orthogonal; as physical restrictions of one common f, their scalar product is |D_S∩D_R|. Thus the count is zero unless the D_S are pairwise disjoint. They automatically cover the whole nonzero domain if disjoint, since the XOR of all nontrivial masks is the full nonzero flip. Conversely if disjoint, every independent choice of skew signs z_S supported on D_S with P_S z_S=z_S gives f=Σ z_S satisfying all block constraints. The exact raw count is the product of sector counts; divide by 2 for gauge.

The sector count is a purely integer ±1 problem. Restrict to positive half labels x=1,...,(C−1)/2 and variables y∈D_S in this half. The rows are
    L_(x,y)=C δ_(x,y)−Σ_(d∈S)[c_d(x−y)−c_d(x+y)].
Then Lz=0 is exactly P_S z=z, with negative labels determined by skewness. For the displayed moduli C≤105, the row l1 norm is <65519 (e.g. |c_d|≤φ(d), Σ_d φ(d)=C−1 gives ≤C+2m(C−1)). Therefore zero modulo either prime 65519 or 65521 is equivalent to integer zero for a ±1 vector. Compute RREF modulo the prime. Columns equal up to sign can be grouped (absorb signs into variables); a group of k equal columns contributes a sum s∈{−k,−k+2,...,k} with multiplicity binom(k,(k+s)/2). There is a unit-column group for every pivot row. Enumerate the nonunit group sums; the row equations force each unit-group sum uniquely in its allowed range (or none). Multiply binomial multiplicities, and include 2^k for a zero column group. This is exact integer counting, not the invalid 2^nullity ansatz. A second direct RREF replay can enumerate free variables and test dependent signs instead; this was used for all 69 sectors occurring in the 3-/4-block 105 partition bank. Alternate prime group replays agree on 57 selected sectors (including the remaining large-dimensional sectors and the zero cases).

Let M_j=sum of the gauge counts of all partitions π with j blocks (zero for overlapping D_S). A signing with exactly b graph components contributes Stirling S(b,j) to M_j. Thus M_j=Σ_b S(b,j)N_b, where N_b counts gauge signings with b true components. Invert from largest b and divide N_b by 2^(b−1) for class counts. The proof is general for cube-free odd moduli; runtime depends on sector count complexity, and is not asserted polynomial.

## Full exact results
Only nonzero class sizes listed.

| C | size 1 | size 2 | size 4 | size 8 | deficiency |
|---:|---:|---:|---:|---:|---:|
|45|2079768|8620|36|0|8728|
|63|1072515312|612488|384|0|613640|
|75|68696581120|11446984|412|0|11448220|
|99|281464954766784|5010822944|74496|0|5011046432|
|105|2251663245171936|68283677168|288336|704|68284547104|

At C=105 there are Bell(7)=877 partitions; exactly 135 pass disjoint physical support, by block count 1:1,2:63,3:69,4:2. Independent exact partition enumeration agrees. Moment sums M_1,...,M_4 = 2251799813685248,136570853792,1187136,5632. Only 22 two-block, 18 three-block and 2 four-block partitions have nonzero sector product. The two four-block partitions (using bit positions [3,5,7,15,21,35,105]) are [17,10,36,64] and [9,34,20,64]; sector counts both 2,4,8,88. Thus there are 704 actual size-eight classes: the previous size-four example was not the largest. Full C=45 matches the archived independent census exactly; C=63,75,99 and 105 fill the formerly missing instances. No claim of exact mixed count for arbitrary exponents beyond cube-free.

### Nonzero C105 partition products (other 92 disjoint-support partitions give zero)
Mask blocks (decimal) | sector raw counts | gauge product
---|---|---
125,2 | 1024,4 | 2048
123,4 | 128,8 | 512
117,10 | 905964544,4 | 1811929088
107,20 | 80625008,8 | 322500032
93,34 | 232428544,4 | 464857088
91,36 | 38298752,8 | 153195008
89,38 | 2,131072 | 131072
89,34,4 | 2,4,8 | 32
89,2,36 | 2,4,8 | 32
85,42 | 208,4 | 416
81,46 | 2450,32 | 39200
81,10,36 | 2450,4,8 | 39200
75,52 | 40,8 | 160
73,54 | 2000,32 | 32000
73,34,20 | 2000,4,8 | 32000
63,64 | 128,88 | 5632
53,74 | 16,13500 | 108000
53,10,64 | 16,4,88 | 2816
43,84 | 8,69192 | 276768
43,20,64 | 8,8,88 | 2816
29,98 | 16,29820 | 238560
29,34,64 | 16,4,88 | 2816
27,100 | 8,118880 | 475520
27,36,64 | 8,8,88 | 2816
25,102 | 2,8224 | 8224
21,106 | 1024,4 | 2048
17,110 | 2,45684108032 | 45684108032
17,106,4 | 2,4,8 | 32
17,74,36 | 2,13500,8 | 108000
17,46,64 | 2,32,88 | 2816
17,10,100 | 2,4,118880 | 475520
17,10,36,64 | 2,4,8,88 | 2816
11,116 | 128,8 | 512
9,118 | 2,88132812800 | 88132812800
9,98,20 | 2,29820,8 | 238560
9,54,64 | 2,32,88 | 2816
9,34,84 | 2,4,69192 | 276768
9,34,20,64 | 2,4,8,88 | 2816
9,2,116 | 2,4,8 | 32
1,126 | 2,131072 | 131072
1,106,20 | 2,4,8 | 32
1,10,116 | 2,4,8 | 32
The all-band one-block count is 2^51 gauge. This table, together with the exact tests and Stirling inversion, permits independent replay without trigonometric arithmetic.

This addresses the archived homometry problems, not the ordinary Lonely Runner conjecture. Independent review audited the local graph proof, all-order support constraints, partition enumeration, linear count exactness and Stirling inversion.
