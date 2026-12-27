# Ordered-mark perspective deficits: exact dyadic stabilization and the layer multiplication

Transfer 905/5413, archive index641, [Kind-Pasteur 2026-03-20 S6](https://github.com/eliottcassidy2000/math/commit/ae6e292a77c3c2d8e3b1d971f4797f1562926888), [THM-260](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-260-rooted-tournament-layer-decomposition.md). The source's general centralizer denominator was already repaired in [October's independent review](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/marked_path_tournament_series_20261021/session23-symmetry-review/REVIEW.md), replacing r! by multiplicity factorials. The review correctly did not inherit the unspecified graded-ring claim. We define the actual twisted multiplication and extend the previous one-root deficit to arbitrary ordered marks, proving the exact rate at which its normalized low digits stabilize.

## 1. Fixed unmarked width, variable number of ordered marks

Let P_r(n) count tournaments with r ordered distinct marked vertices (P_0(n)=A_n). For m=n−r≥3 define the next-marker deficit
```
D_(m,r) = m P_r(m+r) − P_(r+1)(m+r).
```
This measures the orbit loss when selecting an additional marked vertex from the m unmarked vertices. Indeed, among rooted types it is the sum of m−(# orbits on remaining vertices). Fix the r labels individually. Burnside over S_m gives
```
D_(m,r) = 2^binom(r,2) Σ_(λ odd partition m) (m−f) 2^(o(λ)+r c)/z_λ,
```
where c is cycle count, f singleton count, o=(m−c)/2+Σgcd and z is the full centralizer denominator. This is exact also for r=0; D_(m,0) is the original unmarked-to-root deficit.

Put c_0=1 for odd m, 2 for even m, and
```
v=floor(m/2), T=binom(r,2)+r c_0+v,
W_(m,r)= D_(m,r)/2^T.
```
**Theorem:** W_(m,r) is an odd positive integer for all m≥3 and r≥0, so T is the exact 2-adic valuation. Moreover W_(m,r)=F_m(4^r), a polynomial
```
F_m(X)= Σ_(h=0..d) L_(m,h) X^h,
d=(m−2−c_0)/2,
L_(m,h)= Σ_(λ with c=c_0+2h) (m−f)2^(o−v)/z.
```
The coefficients are strictly positive rational numbers with odd reduced denominator. Every degree occurs: (m−c+1,1^(c−1)) is a nonidentity allowed partition for c≤m−2. The polynomial has genuine minimal ordinary recurrence in r with characteristic roots 4^0,...,4^d (each simple), by linear independence of distinct exponentials. This is a deficit version of the prior marked-width rational-series construction; no fixed-order recurrence in m follows. The new point is the exact valuation of the first coefficients and convergence in the opposite, 2-adic direction.

## 2. Exact 2-adic limit and distance

For odd m≥3 the unique c=1 nonzero partition is [m], giving L_(m,0)=1. For even m≥4, c=2 gives the odd 2-adic rational
```
U_m=1+
 Σ_(a<b, a+b=m, a,b≥3 odd) m·2^(gcd(a,b)−1)/(ab)
 + 1[m=2a, a≥3 odd]·2^(a−1)/a.
```
Here 1 is [m−1,1]. All other summands are even in Z_2; the last summand is present only when the equal pair exists. Thus L_(m,0)=U_m, always odd.

For odd m≥5, L_(m,1) has valuation exactly 1. The contribution of [m−2,1,1] is 2, while all other c=3 terms are divisible by 4 in Z_2 (the full classification was proved in [pass904](https://github.com/eliottcassidy2000/each-problem/commit/70458d4cb02dce146fea7ee1294e88b8a516a7a0)). For even m≥6 the precise new coefficient is
```
L_(m,1) = 8/3 mod16, hence v₂(L_(m,1))=3.
```
Indeed c=4 has o≥v+4. The partition [m−3,1³] has o=v+4, denominator 6(m−3), multiplier m−3, hence contributes 8/3. Four distinct parts have odd z; exactly two singleton parts and otherwise distinct has v₂(z)=1 but multiplier m−2 even. If one repeated non-singleton occurs its pair gcd≥3 adds at least two edge bits. Such a type has v₂(z)≤2 unless all four parts equal, when the additional gcd cost is ≥12. Thus every other nonzero term has valuation≥4. Three equal singleton parts is exactly the distinguished type already counted. The identity, if present, has zero multiplier.

For higher c, the uniform cutoff from pass904 gives v₂ of each normalized coefficient term ≥((m mod 2)+c²−4c+2)/2, so every c≥5 at odd width has at least four bits, and c≥6 at even width at least seven. These bounds and the low c classification ensure every coefficient has nonnegative valuation, and the unique lowest term of F_m(4^r)−F_m(0) is its linear coefficient. Therefore
```
v₂(W_(m,r) − F_m(0)) = 2r+1  (m odd ≥5),
v₂(W_(m,r) − F_m(0)) = 2r+3  (m even ≥6).
```
The same exact valuations hold for W_(m,r+1)−W_(m,r): 4−1 is odd and the higher coefficients cannot interfere. At m=3,4 the polynomial is constant 1 and the differences are zero. This proves the sharp all-order rate: every added ordered mark buys exactly two additional stable low bits of the normalized orbit-loss, with an extra initial two-bit lead for even unmarked width. The limit is 1 on the odd shore and the explicit two-cycle rational on the even shore; it is a 2-adic limit and need not be an ordinary integer. Example m=6: F_6(X)=(7+8X)/3, W_6,0=5, W_6,1=13; m=5 gives F_5(X)=1+2X. No asymptotic hypothesis or unresolved digit normality is required.

## 3. What multiplication of Burnside layers actually means

For finite multiplicity vectors μ,ν of positive odd lengths, let e_μ denote a basis vector and B(μ,ν)=Σ_{i,j}μ_i ν_j gcd(i,j). The genuine commutative graded algebra over Z is defined by
```
e_μ ⋆ e_ν = 2^B(μ,ν) e_(μ+ν).
```
B is a symmetric bilinear form, hence associativity follows from B(μ,ν)+B(μ+ν,ρ)=B(ν,ρ)+B(μ,ν+ρ). The empty vector is the identity. Grade by total length, or refine by cycle number and moved support. The factor counts orientations of the edge orbits between the two named cycle banks; plain ordinary multiplication of scalar deficit terms does not do that. For E(μ)=Σ_i μ_i(i−1)/2+Σ_unordered cycle occurrences gcd(lengths), E(μ+ν)=E(μ)+E(ν)+B(μ,ν). The gauge x^μ→2^E(μ)e_μ identifies the usual polynomial algebra with this one over Q, but is not an integral isomorphism (mod2 each product of two nonempty basis elements is zero). Thus the arithmetic content is a non-unimodular twist, not a new field or perfectoid equivalence.

In the formal size-completed algebra over Q, the star exponential of Σ_{j odd} 2^((j−1)/2)e_{δ_j}/j has coefficient 2^E(μ)/z_μ: ordering occurrences supplies (Σ μ_i)!/∏ μ_i!, canceled by the exponential factorial. The moved-support derivative M(e_μ)= (Σ_{j≥3} j μ_j)e_μ is a derivation because its multiplier is additive. Applying M before the size specialization gives exactly D_(m,0). The diagonal operator R(e_μ)=2^c e_μ adds one fixed label's contact bits; it is an algebra endomorphism (c additive), so applying R^r and multiplying by the independent 2^binom(r,2) yields D_(m,r). This provides a precise interpretation of the old graded-ring sentence; it is compatible with the inherited gcd-kernel Gaussian generating function, not an alternative count of tournament objects under literal disjoint union.

## 4. Replay and archive bridges

Exact BigInt replay: 8,656 nonidentity odd partitions of m=3..40, grouped by c with common integer factorial denominator. At each of 722 pairs (m,r) for r=0..18, verify normalized integrality and oddness, both distance-to-limit and successive-difference valuations whenever d>0. Verify L1 valuation separately. The proofs supply the all-order claims.

Three additional archive lenses: [deficit-layer devil's advocate](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/devils_advocate_s92z.py) distinguishes depth from actual activation; [gcd Gaussian field](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_growth_gaussian_gf_runs_fermat_20261029.md) realizes the same gcd interaction in a positive-real moment model; [fixed-compression expansion](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/euclid-crypto031-a000568-selfconverse-defect-expansion.md) isolates the high-order real contributions, opposite to low-cycle-count dyadic terms. Ramanujan's [coprime-triple CRT formula](https://github.com/eliottcassidy2000/each-problem/commit/3001dab0612ed5bba199f35e891d214b81fdfb33) shows that the prior third normalized digit is not just radical-plus-mod8, and gives n^(1+o(1)) single-value evaluation. Hadamard's newly proposed ordered marker construction for strong parents retains actual root names, while the present theorem counts orbit loss when only the number of marked labels remains. Neither a canonical unmarked extension for arbitrary cores nor a Chan–Pak proof is implied. Next: can an ordinary unmarked target preserve the logarithmic marker tariff without the dense-core premise?
