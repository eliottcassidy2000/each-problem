# Self-converse reflection: exact fixed-pack generating functions and annealed law

Transfer 806/5415, frozen index 38, kind-pasteur S18c [actual T093](https://github.com/eliottcassidy2000/math/commit/0481e8ca7bc8f44f3e8899a18d441435ab1ee21d). The source conjectures that reflecting odd cycles creates additional disjoint pairs, especially the six-site H=45 case. The exact reflection register shows why that explanation is incomplete. Distinguish an anti-automorphism from the automorphism fixed-packing voltage theorem of [transfer800](https://github.com/eliottcassidy2000/proven-conjectures/commit/551b2fbc04c62579bebbd214dc3c0f8f622b5a8f).

## 1. Exact physical fixed-pack description
Fix n=2m+δ (δ=0 or 1), with anti-involution σ exchanging m named pairs, fixing apex c when δ=1. Sample uniformly every tournament satisfying T=σ(T^op). Its independent arc orbit bits (m²+δm) are fair. On directed cycles σ acts by applying σ to the reversed cyclic order, and on directed Hamilton paths by applying σ after reversing the path.

A σ-fixed odd directed cycle has a unique reflection-fixed vertex: the involutory anti-permutation of an odd cyclic ordering is a reflection (rotation cannot reverse successor), and each odd reflection fixes exactly one site. Consequently there are no individual fixed odd cycles on even n. On odd n any fixed odd cycle uses c, and exactly k pairs, length 2k+1. Its unique directed order starting at c is
    c,a_1,...,a_k,σa_k,...,σa_1,c.
It requires k+1 independent fair orbit bits (k−1 interpair arcs, apex contact, middle within-pair edge). On a specified k-set of pairs there are 2^k k! possible cycles, each probability 2^(-k-1), so expected fixed cycles k!/2.

A nonfixed cycle C in a reflection-invariant packing must be paired with σ(reverse C). They are disjoint iff C chooses exactly one member of each selected pair and excludes apex. If length ℓ≥3 is odd, a specified ℓ-set of pairs admits 2^(ℓ−1)(ℓ−1)! possible paired cycle orbits (2^ℓ orientations of pair representatives, cyclic orderings, then divide by the two choices of which of the mirrored cycles to name). Each needs ℓ independent arc orbit bits: no two edges within C are σ-reflections since it uses exactly one from each pair and ℓ≥3. Expected count is (ℓ−1)!/2. Distinct orbit blocks use disjoint physical pairs, hence independent arc orbit bits. A packing fixed by σ consists exactly of these disjoint paired orbits, at most one fixed cycle through c, and unused pairs/apex.

This corrects the mechanism: merely having a two-cycle orbit of odd cycles does not give a disjoint pair; a cycle visiting both members of a pair intersects its reflection, and any visit to apex also intersects it.

## 2. Exact expectation generating functions
Let U_(m,δ)(x) count σ-fixed uncolored packings (x marks each *physical* occupied cycle). The exponential formula on the m labeled pairs gives
    E U_(m,δ)(x) = m! [z^m] exp(z + (x²/2)(atanh(z)−z)) (1 + δ x z/(2(1−z))).
The apex factor is either absent/unused or a distinguished nonempty set of k pairs with expected k!/2 cycles. The exponent counts each unused pair as one singleton and each paired orbit as two physical cycles.

For a palette of y colors retained by this anti-action, a reflection-fixed colored packing has y choices per orbit, not y² for a pair of cycles (the two colors must be equal). The analogous expectation is
    E F_(m,δ)(y) = m! [z^m] exp(z + (y/2)(atanh(z)−z)) (1 + δ y z/(2(1−z))).
For y=2 it simplifies to
    E F_(m,δ)(2) = m! [z^m] (1+z)/sqrt(1−z²) · (1−z)^(-δ).
If instead the anti-action swaps both colors globally, each paired orbit still has two choices, but any fixed single cycle has no color choice compatible with the action; omit the apex factor even when δ=1.

## 3. Obstruction to anti-equivariant OCF (not ordinary OCF)
A fixed directed Hamilton path under this anti-action consists of the first-half ordered representatives of all pairs, their forced reflected reverse, and the fixed apex in the middle if present. There are 2^m m! candidate paths, precisely m independent arc orbit bits in each (even: m−1 interpair plus middle internal; odd: m−1 interpair plus apex arc). Therefore E Fix_H(σ)=m!.

Write c_r=binom(2r,r)/4^r and r=floor(m/2). For y=2, the expectation ratio E F/m! is
- δ=0: c_r.
- δ=1: (4r+1)c_r for m=2r, (4r+2)c_r for m=2r+1 (sum coefficients; induction gives Σ_{j=0}^r c_j=(2r+1)c_r).
- globally swapping colors: c_r for either parity.

Thus for every n≥4 the fixed-path mean differs from BOTH these fixed-colored-packing means (under color retention, also differs for n=3). Consequently some actual SC board of that order cannot admit an OCF bijection equivariant for the specified involution on paths and cycles. This is an average mismatch, not an assertion that all boards lack bijections or that H differs from ordinary two-colored packing count. As m→∞ even ratio ~sqrt(2/(πm)), odd retained ratio ~2sqrt(2m/π).

## 4. Annealed marked anti-packing law
For y=2 retained colors, choose uniformly a compatible pair (T, σ-fixed colored packing), over the fixed-involution chart of boards. Averaging out T gives unit cycle weight on pair-index permutations with all lengths odd: singleton means unused pair, a longer odd cycle on pair indices means a paired physical cycle orbit, because its expected colored multiplicity is (ℓ−1)!. Thus at even n the induced partition of m pair indices is exactly the cycle partition of a uniformly chosen permutation restricted to odd cycle lengths. At odd n there is an extra distinguished apex block of k≥0 pair indices, with expected colored multiplicity k! (k=0 means unused apex). Its count produces factor (1−z)^(-1); the residual indices have the same even law.

Write a_j=c_floor(j/2), so a_j=[z^j](1+z)/sqrt(1−z²). In the even model the size L of the block containing any named pair has exact probability
    Pr(L=ℓ)=a_(m−ℓ)/(m a_m) for odd ℓ≤m, zero for even ℓ.
Conditional on that block, the residual partition has the same law at m−ℓ (standard labeled disjoint cycle factorization, with exact local counts above). Since a_j ~sqrt(2/(πj)), L/m tends to Beta(1,1/2), with density (1/2)(1−x)^(-1/2) on (0,1). Proof: in the interior use uniform Stirling asymptotics on compact subintervals and Riemann sums on odd grid spacing 2/m; the endpoint tail near 1 is bounded by O(sqrt(ε)) from a_j=O((j+1)^(-1/2)), near 0 by O(ε). Recurse: residual size tends to infinity in probability after any fixed number of blocks; the conditional ratio law converges at every such size. The finite-dimensional size-biased relative block lengths thus converge to independent Beta(1,1/2) breaks (GEM(1/2)), with literal correspondence to paired physical odd cycles except the vanishing singleton weight.

For the odd marked-apex model, Pr(K=k)=a_(m−k)/Σ_{j=0}^m a_j, k=0..m. Same endpoint estimates and ordinary spacing 1/m give K/m→Beta(1,1/2). Remainder has even law; the apex can carry a macroscopic self-fixed physical cycle of length 2K+1. This sharply contrasts with Shannon's [ordinary annealed odd-cycle GEM(1) law](https://github.com/eliottcassidy2000/each-problem/commit/4a94aa06fbdcdf9080cd3421e5db9009144a5c52); the board/packing ensemble and fixed reflection change the effective parameter. No pointwise typical-tournament or ordinary uniform SC law asserted.

## 5. Six-site mechanism and exact replay
Enumerate every 512-board fixed anti-involution chart on six sites and filter sorted scores 2,2,2,3,3,3 (112 named boards). The triples (a,b,r) below count all odd cycle occurrences, all disjoint unordered pairs, and actual disjoint mirror pairs. Exact results:
| (a,b,r) | named boards | H | representative outneighbor bitmasks |
|---|---:|---:|---|
| 16,2,2 | 48 | 41 | 52,5,56,3,42,10 |
| 14,4,2 | 48 | 45 | 22,20,56,3,40,11 |
| 20,1,1 | 16 | 45 | 28,17,50,6,40,11 |
Direct Hamilton DFS confirms all three witness counts. The two H45 modes have different packing polynomials: 1+14x+4x² and 1+20x+x²; the H41 mode 1+16x+2x² has the SAME two mirror pairs as the four-pair maximizer. On the latter, two disjoint pairs are NOT fixed by reflection. So maximizing disjoint mirrored pair count does NOT explain H maximization even in the archive's score shell; a maximum also occurs with only one mirror pair. This agrees with transfer804 existence at small orders without offering all-order maximality.

Exact independent enumeration of all anti-compatible tournaments at orders 2..8. For each board enumerate all candidate directed fixed paths, all fixed apex cycles and all paired odd cycles by selecting named pair sets and directed orders; compute fixed pack counts by a disjoint-support subset recurrence. Sums across the complete uniform chart:
| n | boards | sum fixed paths | sum fixed 2-colored packs | sum fixed uncolored packs | sum fixed cycles | sum pair orbits |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 2 | 2 | 2 | 2 | 0 | 0 |
| 3 | 4 | 4 | 8 | 6 | 2 | 0 |
| 4 | 16 | 32 | 16 | 16 | 0 | 0 |
| 5 | 64 | 128 | 320 | 192 | 128 | 0 |
| 6 | 512 | 3072 | 1536 | 1024 | 0 | 512 |
| 7 | 4096 | 24576 | 73728 | 38912 | 30720 | 4096 |
| 8 | 65536 | 1572864 | 589824 | 327680 | 0 | 262144 |
All agree with coefficient formulas. Replay recurrence: w[S] counts admitted mirrored pairs on pair subset S; u[S] counts admitted fixed apex cycles on nonempty S. D[0]=1, D[S]=D[S minus least bit]+Σ_{B⊆S, least bit∈B} y w[B] D[S\B]. Add y Σ_{B nonempty} u[B] D[all\B] when apex present; for uncolored use y=1. For literal x per physical cycle use x² on w, x on u. This uses only integer operations.

Archive links: [anti-Burnside](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738), [named class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [complementary triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). Compare Littlewood's [anti-cycle stabilizer census](https://github.com/eliottcassidy2000/proven-conjectures/commit/c021208a2fe229d25914c47d0dbf7aa3e100e4a1) which retains actual reversing permutation types; here the fixed involution chart retains actual compatible orbit types. No ordinary Chan–Pak or Hamilton-extremal conclusion.
