# S6159 — exact ternary carry arity obstruction and sharp six-contact degree-four gap2

Pass224/base1457. [Archive moment-matched odd gap, parity cube and response law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourth_simplex_parity_cube_and_matching_response_20261126/README.md). New complementary obstruction for every gap coprime to THREE, not just odd gaps. Unconditional polynomial/moment theorem, not Pollock or Chan–Pak coverage.

After cancelling common entries of two equal-length integer lists, let m be their common remaining length, W(z)=Σ z^x−Σ z^y with nonnegative exponents (translate jointly if necessary). If their first d−1 moments agree then W=(z−1)^d R in Z[z] and the difference of binomial-d sums is G=R(1). Suppose 3∤G. Put ω a primitive cube root and λ=ω−1 in Z[ω]. The quotient by λ is F3, λ²=−3ω, and R(ω)≡R(1) nonzero modulo λ, so W(ω) is divisible by exactly λ^d.

Let (c0,c1,c2) count the net differences of list entries in each residue mod3. Then c0+c1+c2=0, W(ω)=P+Qω with P=c0−c2,Q=c1−c2. The positive mass Σ max(c_i,0) is at most m even if there are residue cancellations.

**Ternary arity law:**
- d=2k+1 (k>=0): m>=3^k. Because W(ω)=3^k times a λ-multiple, P,Q divisible by3^k and (P+Q)/3^k divisible by3. Hence c2=−(P+Q)/3 divisible by3^k, so all c_i divisible by3^k and not all zero.
- d=2k (k>=1): m>=2·3^(k−1). Because W(ω)=3^k times a λ-unit, P=3^kP',Q=3^kQ' with P'+Q' not divisible3. Thus the three c_i are all multiples of 3^(k−1) and their quotients are congruent to the same nonzero class mod3. Their sum zero forces at least two units of positive mass (also of negative mass), giving the stated bound.

These are the exact minimum masses of the residue-lattice valuation condition itself: rescaled difference vectors (1,−1,0) in odd degree, (2,−1,−1) in even degree attain the respective powers of λ. This does NOT prove moment-list realizability at that mass for every d and gap. The dyadic lower bound from the archive still applies separately when G is odd; combine both as necessary.

**Degree four gap2 has exactly six changing contacts per side**, sharp. The ternary law gives m>=2·3=6, stronger than no odd-gap condition here. Explicit positive lists:
x=(2,2,2,5,5,5), y=(1,3,3,4,4,6).
Both have sum21, square sum87, cube sum399. Binomial-four totals are 15 and17, difference2; no common entries. Explicitly x all six entries ≡2 mod3; y entries 1,3,3,4,4,6 give residues (3,3,0), hence net (−3,−3,6), exactly the even-d sharp form. Translating both lists preserves all lower moments and gap. Thus for fourth simplex carrying gap2, six contacts suffice and five cannot. Odd unit gap still requires eight by the archive; different gap prime support genuinely changes minimal resource.

## Structural roots
- S6158 triple tetrahedral factorization: d3, 3-coprime gap2 indeed has sharp three-contact floor, but other even gaps are excluded by the exact product law.
- S6155 Euler matching dyadic tariff: color response valuation depends on an actual parity projection; ternary root evaluation gives a separate geometric lattice bound.
- Archive fourth simplex additive cube: the odd gap eight-contact bound is not the entire arity landscape.
- [Cauchy weighted OCF and full determinant relation](https://github.com/eliottcassidy2000/each-problem/commit/a2a3cedcddc714135fdfeb6ca65165f4c02e98eea) retains exact named support; in this one-variable moment problem, a marked root-of-unity evaluation recovers a specific residual lattice. No equivalence of invariants.

Open: actual arity-sharp constructions for other degree/gap pairs, general odd-prime analogues, and absolute endpoint matching.
