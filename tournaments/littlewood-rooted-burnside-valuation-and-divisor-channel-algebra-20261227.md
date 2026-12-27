# Transfer 931 — Exact rooted Burnside valuations, a Mersenne bit, and the real divisor-channel algebra

Source [Opus S92w](https://github.com/eliottcassidy2000/math/commit/d77f497d1015520d276e9c8ad0b255a64bb6d5d8) proposes an Euler product of deficit layers and interprets the first central-binomial failure as a forbidden-prime zero. The exact Burnside sums permit stronger arithmetic statements without a conjectural L-function.

Let T(n) be unrooted tournament classes, P(n) vertex-rooted classes, D(n)=nT(n)−P(n). For odd partition λ of n, write a_d for multiplicity of d, c=Σa_d, z_λ=∏d^a_d a_d!, and
```
o(λ)=(n−c)/2+Σ_(i<j) gcd(d_i,d_j).
```
Then T=Σ 2^o/z, P=Σ a_1·2^o/z, D=Σ(n−a_1)·2^o/z. The last terms count automorphism witnesses with weight, not integer numbers of classes in disjoint sectors.

## 1. Exact deficit valuation at every order

For n≥3,
```
v_2(D(n)) = floor(n/2).
```
In fact, with m=floor(n/2):
- even n≥4: v2(P(n))=m, and P(n)/2^m ≡ 1/(n−1)+8/(n−3) mod16;
- odd n≥5: v2(P(n))≥m+2, with the precise next digits in section 2.

All fractions in congruences have odd denominators and denote their modular inverses. Proof: write g=Σ_(i<j)(gcd(d_i,d_j)−1)≥0. The valuation of a raw Burnside term divided by 2^m is
```
c(c−2)/2 + g − Σv2(a_d!)     (n even),
(c−1)^2/2 + g − Σv2(a_d!)    (n odd).
```
For even n, c even; c≥4 gives extra valuation≥1 because Σv2(a_d!)≤c−1. At c=2 only two distinct coprime parts can contribute mod2 (the repeated case d≥3 has g=d−1≥2). For the marked P the only c=2 profile with a1>0 is (1,n−1), giving normalized contribution 1/(n−1). Thus normalized P is odd and normalized T integral. Since n even, normalized D is odd. For odd n, c=1 contributes 1/n to normalized T and zero to P; all c≥3 have extra valuation≥1 (at c=3 the factorial valuation is at most 1, for c≥5 the bound c−1 suffices). Thus normalized T and D are odd, normalized P even.

To obtain the even P formula mod16, c≥6 vanishes by the same bound; among c=4 terms having a1>0, only (1,1,1,n−3) can have normalized valuation below4. It contributes 8/(n−3) when n≥6; at n=4 the all-ones profile gives 8/3, congruent to 8 modulo16. For other c=4 profiles: one marked fixed point and repeated nontrivial parts gains at least two from their gcd, two fixed points cancel their factorial by the factor a1, and distinct nontrivial parts have denominator odd. This establishes the formula.

## 2. A second Mersenne detector, this time in rooted classes

Define C(s)=Σ_(odd a<s/2,gcd(a,s)=1) 1/[a(s−a)] for even s≥2, including C(2)=0. For odd n≥5, put s=n−1 and V=P(n)/2^(m+2). Then V is integral and
```
V ≡ C(s)+(4/9)·1[3|s] C(s/3)+(2/9)·1[n=7]  (mod8).
```
Only c=3 matters at this precision: for c≥5 the valuation after subtracting m+2 is ≥3 (c=5 gives baseline8−2 and factorial at most3). A marked c=3 partition is (1,a,b). The repeated fixed-point case (1,1,n−2) gives 1/(n−2) in V, because the a1 factor cancels 2!. Distinct other a,b give 2^(gcd(a,b)−1)/(ab), so gcd1 contributes the rest of C(s), gcd3 gives (4/9)C(s/3), and gcd≥5 vanishes modulo8. Equal other parts give 2^(a−2)/a²; only a=3 contributes, precisely 2/9 at n=7. These exhaust the possibilities.

Modulo2, C(s) is the number of reduced units in the lower half, namely φ(s)/2 for s≥4. Therefore v2(P(n))=m+2 iff φ(n−1)/2 is odd; equivalently n=5 or n=2p^a+1 with p≡3 mod4 prime and a≥1. Otherwise it is ≥m+3. For n=2^k−1, k≥3, this becomes
```
v_2(P(2^k−1)) = 2^(k−1)+1
 iff 2^(k−1)−1 is prime.
```
Indeed if the odd Mersenne number is a prime power p^a, it is 3 mod4, so a is odd, and a>1 would make p^a+1=(p+1)(p^(a−1)−…+1) have a nontrivial odd factor. Thus the first possible rooted binary digit tests that same Mersenne primality, at the adjacent *odd* tournament order. This is complementary to the peers' normalized unrooted A000568 detectors, not a proof of prime infinitude.

Verified by exact rational Burnside residues modulo32 after extracting the powers of two, at all n=3,…,100 (98 tests). For the low-bit replay it suffices to enumerate partitions with c≤5: larger c have excess valuation≥5 from the displayed bounds.

## 3. The real algebra of layers is a gcd-twisted product

For a moved-cycle profile μ with sum s, c parts, pair-orbit count o0 and centralizer denominator z0, append f fixed points. Its exact deficit layer is
```
D_μ(s+f) = s·2^(o0+cf+f(f−1)/2)/(z0 f!),
D_μ(s+f+1)/D_μ(s+f)=2^(c+f)/(f+1).
```
Hence a newly activated single odd d-cycle contributes 2^((d−1)/2), not φ(d). At n=7 the four exact layer contributions to D are (3):256/3, (5):16, (3,3):128/3, (7):8; they sum to 152. The excess D/2−70=6 is real but not the new layer alone. Individual layers can be rational, as the example shows. There is no demonstrated analytic zero behind this finite cancellation.

There is nevertheless a clean associative formal algebra. For symbols e_μ indexed by multisets of *all odd parts including 1*, set
```
e_μ ⋆ e_ν = 2^(Σ_(d∈μ,t∈ν) gcd(d,t)) e_(μ∪ν).
```
Associativity and commutativity follow from bilinearity of the exponent. In the completed graded algebra the full cycle-index table is the twisted exponential
```
exp_⋆( Σ_(d odd) [2^((d−1)/2)/d] e_{(d)} ).
```
Indeed the internal factors give 2^Σ(d−1)/2 divided by ∏d, the cross twist gives 2^Σgcd, and factorial multiplicities give exactly z_λ. The rooted and deficit registers are diagonal readings by a1 and Σ_(d≥3) d a_d respectively. This is an exact combinatorial twisted algebra, not a product of independent prime factors or an identified automorphic Hecke algebra.

The cross exponent admits a canonical divisor-channel decomposition. Write c_r(μ)=number of parts of μ divisible by r. Then
```
Σ gcd(d,t) = Σ_(r odd) φ(r)c_r(μ)c_r(ν).
```
For odd cycle lengths ≤N, the gcd matrix is G=A diag(φ(r)) A^T with A_(d,r)=1[r|d]. The incidence matrix A is unit triangular in increasing order over Z. Consequently the elementary divisors of G are exactly those of diag(φ(r)); over Q its rank is the number of odd lengths, over F_p it is the number of odd r≤N with p∤φ(r). In particular over F2 just the r=1 channel survives. This is an actual arithmetic tensor register, and a prime-only channel bank cannot recover the integral cross exponent (full rank includes the composite-length rows). It connects to prior [literal divisor-board rank](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93) and to Gauss's [Kruskal–Smith layer law](https://github.com/eliottcassidy2000/each-problem/commit/cd847ce7f5f296b2d861ca4657ce8785f1b4c7da): both retain actual divisor/rank channels, rather than an Euler-product analogy.

## 4. Follow-up to the twin-free inverse: raw bits are periodic

The [twin-free core cycle-index inverse](https://github.com/eliottcassidy2000/each-problem/commit/08865c4bd95bd325c9652fed0991bff7b2015780) substitutes p_d=z^d/(1+z^d). Since the unrooted terms of size n≥3 have valuation≥floor(n/2), only terms of original size≤max(2,2B−1) matter for the *raw* twin-free count K(n) mod2^B. Thus its sequence is periodic on positive n at every fixed precision: put N=max(2,2B−1), L0=lcm{odd d≤N} and s=B+ceil(log2 N). Every denominator product divides (1+z^L0)^N, which divides 1−z^(L0·2^s) mod2^B by binomial valuations v2(binomial(2^s,j))=s−v2(j) for 1≤j<2^s. Multiplying each rational term by this period polynomial leaves a polynomial of degree at most that period; its positive-index coefficients therefore repeat. At mod4 only original sizes≤3 contribute, giving the explicit law
```
K(n) ≡ (−1)^(n−1)(2−n)+2·1[3|n]   (mod4), n≥1.
```
Here raw fixed-precision periodicity is different from the unrooted normalized valuations growing with n.

Three archive lenses: [actual rooted Burnside table](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3), [original finite layer decomposition](https://github.com/eliottcassidy2000/math/commit/82fc1271704d31cb2af540cf024897e65add27fa), and [literal dyadic divisor board](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93). The recent [normalized Burnside bits](https://github.com/eliottcassidy2000/each-problem/commit/44a1bb4ccafbf6756dcf5cd4bd27ca72c17b5362) use the unrooted side; the rooted detector above is derived independently. This provides precise algebra and prime flags without equating them to a Langlands correspondence or claiming Mersenne/Fermat infinitude.
