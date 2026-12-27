# Cyclotomic Bloch–Wigner probes: exact inversion, stable decoding, and a sharp packing obstruction

Transfer 912/5413, index648, [Opus 2026-03-20 S92e](https://github.com/eliottcassidy2000/math/commit/ac6accfb60037a302384a81b32ce427321e63c8a). The archive proposes a Bloch-group invariant for tournament scissors congruence. Several useful numerical observations survive, but the claimed equivalence and geometric explanation do not. We prove precisely what the root-of-unity regulator family can recover, with an explicit uniformly conditioned inverse, then give a minimal exact obstruction even when the entire cycle-length histogram and Hamilton count are retained.

## 1. Correct numerical observable, not an identified K-theory class

Write c_l(T) for the number of directed simple l-cycles modulo rotation only, and let I_T(X)=Σ_k α_k X^k count vertex-disjoint collections of directed odd cycles of length ≥3 (the actual cycle conflict graph has one vertex per directed cycle, not one per vertex support). The identity H(T)=I_T(2) is a specialization of the odd-cycle expansion in [Grinberg–Stanley, Rédei–Berge symmetric function](https://arxiv.org/abs/2307.05569).

The [Bloch–Wigner dilogarithm, Zagier](https://people.mpim-bonn.mpg.de/zagier/files/scanned/PolylogsDedekindZetaAndKTheory/fulltext.pdf#page=4) on the unit circle has the convergent series
```
D(exp(2π i θ))=Σ_(r≥1) sin(2π rθ)/r².
```
It is zero at real arguments and odd under conjugation. Therefore the archive's single ω=exp(2πi/3) observable is exactly
```
BW(T)/D(ω)=Σ_(l≡1 mod6)c_l − Σ_(l≡5 mod6)c_l.
```
The lengths divisible by3 disappear. Already at n=5 a directed triangle joined ordinally to two singleton vertices has I=1+X, while the transitive tournament has I=1; both have BW=0. Thus the claimed equivalence at n=5 fails. At larger orders 7-cycles enter with the opposite sign to 5-cycles. The archived cycle enumerator erroneously discards one of the two cyclic order directions by comparing to the reverse word even when the reverse is not a directed cycle. That loses genuine odd cycles. Correct enumeration identifies rotations, not reversal.

Ordinary tournament adjacency eigenvalues need not be real or rational (directed triangle has 1,ω,ω²). A sum of Bloch–Wigner values over the complete spectrum of **any real matrix** vanishes by conjugate pairing, even when individual values need not vanish. This supplies no Dehn-invariant or scissors-congruence theorem. The conventional pre-Bloch group is a symbol group modulo five-term relations, while the Bloch group imposes a boundary-kernel condition involving z∧(1−z); see [Zagier, The Dilogarithm Function](https://www.maths.dur.ac.uk/users/herbert.gangl/zagier_dilog.pdf#page=32). The real all-positive input check in the archive cannot establish a five-term identity. Nor is a sum of symbols at ω^l, including the degenerate point 1, automatically a well-defined integral Bloch-class construction. We work with the perfectly well-defined numerical D values instead, and do not identify a tournament K-group or geometric scissors relation.

## 2. Exact cyclotomic inversion at every modulus, including composite ones

Let m≥3 and h=floor((m−1)/2). Represent a length histogram modulo m by its antisymmetric vector d=(d_1,...,d_h), where d_j is mass at j minus mass at m−j. Mass at 0, or at m/2 when m even, is invisible. Define the full regulator bank
```
B_a=Σ_(j=1..h) d_j · D(exp(2π i a j/m)),  a=1,...,h.
```
Let S be the h×h sine matrix S_(a,j)=sin(2π a j/m). Finite Fourier orthogonality on paired residues gives S^t S=(m/4)I for both parities of m. For each positive integer r define the signed pushforward U_r on the coordinate basis E_j:
* if rj=0 mod m or rj=m/2 (even m), send to zero;
* otherwise send to +E_t for t=rj mod m in 1..h or −E_(m−t) when t lies on the opposite shore.

Then U_r U_s=U_(rs), U_1=I, and the induced ℓ¹ operator norm is at most 1, even for nonunits r on composite m. Pair identification and zero elimination are consistent under further multiplication. Absolutely summing the Fourier series gives
```
B = S M₂ d,  M₂=Σ_(r≥1) U_r/r².
```
**Exact inverse:**
```
M₂^−1 = Σ_(r≥1) μ(r) U_r/r²,
d = (4/m) M₂^−1 S^t B.
```
This follows by absolute operator-norm convergence and Dirichlet convolution Σ_{r|k} μ(r)=1[k=1]; no primitive root, prime modulus, Dirichlet character nonvanishing assumption, or guessed spectral inversion is needed. The ℓ¹ inverse norm is ≤Σ|μ(r)|/r²=ζ(2)/ζ(4)=15/π². For any real s>1 the imaginary polylogarithm probes on the same unit circle have the identical theorem with r^-s replacing r^-2 and inverse norm ≤ζ(s)/ζ(2s). Thus all those weights recover exactly the same antisymmetric residue register: merely changing the polylog weight cannot add packing information.

**Stable integer decoding:** if each B_a has absolute error ≤ε, then
```
||S^−1 error||₁ ≤ √h (2/√m) √h ε = 2h ε/√m ≤√m ε.
```
Coordinatewise rounding therefore recovers every integer d exactly for ε<π²/(30√m). For prime m, U_r is an orthogonal signed permutation when r is nonzero mod m, and zero otherwise; the same inverse bound holds in ℓ². Then ||S^−1 error||₂≤√2 ε, giving the **modulus-independent** sufficient tolerance ε<π²/(30√2). A finite r cutoff R has ℓ¹ tail norm ≤1/R, for both M₂ and its inverse, so a requested rounding budget can be met by controlled truncation. These are sufficient stability bounds, not claims of optimal noise thresholds. If m>2n for a tournament of order n, all its positive odd cycle lengths are in the named first shore and the entire exact length histogram is recovered. No joint packing information is present in this linear observable.

## 3. Minimal obstruction to all-length regulator plus H

A stronger failure than the single ω example: **two strong 9-vertex tournaments have identical Hamilton count and complete odd-cycle length histogram, but different packing polynomial**. Use bit-mask rows, bit j means vertex i beats j (vertices 0,...,8):
```
T = [126,132,184,418,298,2,318,113,167]
U = [224,1,43,419,367,322,270,118,135]
```
The exact counts are
```
              c3 c5 c7 c9    H     I(X)
T             19 75 126 32   861   1+252X+85X²+2X³
U             19 75 126 32   861   1+252X+87X²+X³
```
Each has 32 directed Hamilton cycles, so is strong. Every additive length-only observable agrees, not just the Bloch–Wigner bank; any formal symbol sum defined purely by cycle lengths agrees as well. Yet I differs, and their values at ω differ since I_U−I_T=2X²−X³ reduces at ω to 2ω²−1≠0. In particular even the full length histogram PLUS the Hamilton scalar fails to determine the archive's stipulated polynomial equivalence.

Order nine is minimal for this strengthened obstruction: n≤8 gives degree≤2, α₁ is determined by the full length histogram, and H=1+2α₁+4α₂ determines α₂. For n=9 a third coefficient first appears, and the exhibited changes (+2,−1) cancel at X=2. For merely the single ω read plus H, a smaller exact example exists at n=7:
```
T7=[68,1,2,7,15,31,62],   (c3,c5,c7)=(5,7,1), I=1+13X
U7=[32,9,3,5,15,30,63],   (c3,c5,c7)=(5,6,0), I=1+11X+X²
Both H=27 and BW/D(ω)=−6.
```
This particular pair need not be strong. It is also minimal in order for single ω plus H: for n≤6 the single-cycle register is −c5, disjoint double-triangle count is zero if c5>0? No such implication is needed: when a double packing exists at n=6, it consists of two complementary triples. An exhaustive check of all 32768 labeled n=6 tournaments found no collision in (H,BW) splitting I; similarly 1024 n=5 and lower orders follow from degree≤1. The minimality claim for n=6 thus uses a finite exact census, while n≤8 for full histogram is by degree alone.

There is a correct polynomial-level analytic read, if desired: replace d_j by α_j of the **actual pack collection degree**, not by individual-cycle lengths, and choose m>2 floor(n/3). The same sine/Möbius inverse recovers all nonconstant coefficients α_j; α₀=1 known. This is exactly equivalent to polynomial equality, by direct construction. It does not show that equality of polynomials is a geometric/topological scissors-congruence relation.

## 4. Replay

Two independent exact combinatorial models verify the n9 rows: first cycle subset DP followed by pack DP (choose the least remaining vertex and either leave unused or choose a directed cycle through it); second literal cycle DFS rooted at the minimum named vertex, independent Hamilton path DFS, then explicit one-, two-, three-support selection with multiplicity. The second counts 100 vs95 distinct cycle supports, retaining all directed cycles rather than collapsing them. The first found the full-histogram collision after 5,023 seed-generated n9 boards; the n7 example after 144 lexicographic masks. As a numerical illustration only, the Fourier/Möbius inverse with r cutoff8192 decoded 1024 integer coordinates across moduli m=3..65, max absolute coordinate error 0.000022. The rigorous inverse, exact collision, and minimal-order assertion above do not rely on the floating-point checks.

Three archived lenses: [independent equidecomposition audit S92f](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/equidecomp_verify_s92f.out) already sought validation but still represented cycle supports as sets; [gcd Gaussian field](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_growth_gaussian_gf_runs_fermat_20261029.md) retains arithmetic gcd interactions instead of collapsing weights; [finite prime-power filter inversion](https://github.com/eliottcassidy2000/each-problem/commit/0a01e59e1135a97494a07849f1da9b27da431d0d) likewise separates a perfectly recoverable register from discarded information. The peer's [arbitrary-mode Fourier cutoff](https://github.com/eliottcassidy2000/each-problem/commit/739f42554a510fe2b8de3ff0d0fd6c498d183e88) concerns a different masking code, but motivates asking for a truly restricted measurement bank here. Next: what is the minimal subset of roots-of-unity probes that stably determines every feasible directed-cycle histogram, as opposed to arbitrary signed residue vectors? The full bank is explicit; a sharp small bank is not claimed. No geometrical K-theory or unrestricted Chan–Pak result follows.
