# Exact last-minimum basin tariff, its local obstruction, and a joint physical CRT sieve

This continues the [summable 7/4 seeds and harmonic boundary rail](littlewood-summable-no-return-seeds-boundary-harmonic-rail.md) and the [single first-return tariff](https://github.com/eliottcassidy2000/each-problem/commit/4614d8fc1eb57b7fdcf1c5939d4defc3ffa248c2). The semantic target remains Principia's [PowerBoundarySummable.open_steps_iff](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/principia-sync/Collatz/Ledger/PowerBoundarySummable.lean). The new exact unrestricted record tariff is **not** uniformly bounded; the joint sieve proves a substantial short-depth stratum is nevertheless reciprocally summable on the no-return seed bank.

Use accelerated odd T(u)=(3u+1)/2^k, D_j=7j−4K_j, and S={odd s:D_j(s)>0 for all j≥1}. As before every nonconvergent odd start has a canonical terminal σ(u)∈S obtained by successive first returns, equivalently its last global debt minimum. All s∈S fail to reach 1.

For a word w=(k₁,...,k_d), k_i≥1, write K=Σk_i, G_w=3^d/2^K, C_w=Σ_{j=0}^{d−1}3^{d−1−j}2^{K_j}, and O_w=C_w/2^K. Call w a **record word** iff D_d≤D_j for every 0≤j≤d, equivalently
[
 7l-4K(\text{last }l\text{ letters})\le0\quad(1\le l\le d).
]
Include the empty word at depth zero. The terminal class is a_w=2^−K C_w mod3^d.

## 1. Exact nonlinear reciprocal load and uniform offset bound

Let λ=3/2^(7/4), c=λ/[3(1−λ)]. We have λ<9/10 and c<3, since (10/3)^4<128. For any record word and every suffix of its word, all suffix gains of length l are at most λ^l. Consequently the normalized offset of any suffix of length h equals
[
 O=\frac13\sum_{l=1}^h G_{\text{last }l}\le c(1-λ^h)\le c(1-G),
]
where G is that suffix's gain. In particular O<c≈2.750383492.

For any odd terminal v≥3 satisfying v≡a_w mod3^d, **every such word is an exact physical positive path**. Indeed the inverse suffix state is u=(v−O)/G. It is integral by the suffix congruence argument in the two-clock count: reduce 2^K v−C_w modulo the suffix power of 3, then divide by the unit preceding power of 2. Backward induction from odd v gives the exact odd valuation guards. Moreover u−v≥(1−G)(v−c)/G>0 for every nonempty suffix. Thus all earlier states are strictly larger than v; no extra positivity or height hypothesis is required.

For fixed v≥3, distinct legal record words of all lengths yield distinct physical sources. At equal lengths this follows by the unique deterministic itinerary. At different lengths a repeated source would visit v at an earlier date on the longer path, contradicting its strict terminal minimum.

Define the pointwise record tariff
[
 R_d(v)=\sum_{|w|=d,\ w\text{ record}}G_w\mathbf1_{v\equiv a_w\pmod{3^d}}.
]
The normalized physical reciprocal load from these sources is exactly the sum of
[
 \frac vu=\frac{G_w}{1-O_w/v},
]
which lies between R_d(v) and R_d(v)/(1−c/v). These comparisons hold for arbitrary sums over depths, including infinity via nonnegativity. In particular if v=s∈S, these sources are **exactly** σ^−1(s): the final record is a global minimum and the no-return tail thereafter is strictly positive; conversely the last global minimum of a source ending at s implies the record predicate. This identifies the desired harmonic basin load up to a universal factor, without independence or renewal assumptions.

## 2. Unrestricted record tariff diverges in the local mean

In the 2-adic Haar model, the finite valuation letters are iid with P(k=j)=2^−j. Write p_d for the probability that the debt random walk stays ≤0 through d positive dates, p_0=1. Reversal preserves the iid letter law, so the record-word mass sum is exactly p_d. Consequently the ternary Haar mean is
[
 \int_{\mathbb Z_3}R_d(v)\,d\mu_3(v)=\sum_{w\text{ record},|w|=d}G_w3^{-d}=p_d.
]
The archived algebraic tail theorem gives p_d≥p∞=1−P(sup D≥1)>0; even its elementary exponential-martingale upper bound on the positive first-hit probability gives p∞≥1−ρ^−1>0, with ρ>1 satisfying 1−2ρ⁴+ρ⁷=0. Therefore
[
 \int\sum_{d=0}^M R_d(v)\,d\mu_3(v)\ge (M+1)p∞.
]
Unlike the single first-return probability bank, the full last-record bank has divergent mean in depth.

The statement holds locally on **every unit ternary cylinder** v≡a mod3^r (r≥1, 3∤a). Choose r reverse exponents k≥2 recursively. At each inverse stage, target unit determines the required parity of k for integrality; while another stage remains, avoid the unique exponent residue mod6 yielding 2^k v≡1 mod9, so the predecessor stays a unit. The whole prefix is fixed by a mod3^r. Each reverse prefix has nonpositive debt. Its source map v=a+3^r z↦b+2^K z pushes conditional Haar to full Haar on Z3. Append any reverse record word at that source; the combined reversed prefixes stay nonpositive. The gain is multiplied by the fixed G>0 of the initial prefix. Hence depth≤r+M conditional mean is at least G(M+1)p∞. This is a valid legal word construction also when r=1 (no unit restriction on the final predecessor is needed).

For actual positive odd target boxes, take any finite collection of words approximating this finite-depth integral from below; each is realized exactly by all odd positive members v≥3 of its marked ternary class. The conditional frequency in sufficiently large odd boxes converges to its Haar value. By the exact physical load comparison and distinct-source property, the normalized physical reciprocal load in such boxes has arbitrarily large mean, even within any fixed unit cylinder. Thus there cannot be a uniform finite bound C/v on incoming record-source reciprocals for **all** physical targets or all members of any such congruence class. This is not a divergence proof for the restricted no-return seed set S, whose definition is not a finite congruence condition.

## 3. Joint forward-survivor and reverse-record CRT bound

Fix the dyadic seed box X≤s<2X, X=2^j. Use z=26/25, η=z^7/(2z^4−1)<1 and γ=−(4/7)log₂η≈.01476783462.

Every s∈S satisfies the m-step forward survivor predicate D_i>0 for all 1≤i≤m. Its finite valuation words have disjoint odd cylinders mod2^(K+1); for m≥1 their K≤Kmax=floor((7m−1)/4), and total conditional dyadic Haar mass P_m≤η^m by exponential Markov. Their number is at most 2^Kmax P_m. A forward survivor cylinder and a reverse-record terminal mark mod3^d combine by CRT into a single class mod2^(K+1)3^d. Its count in the actual box is at most X/(2^(K+1)3^d)+1. Multiplying by the nonnegative gain G_w and summing gives the exact estimate
[
 \sum_{\substack{s\in S\\ X\le s<2X}}R_d(s)
 \le \frac X2P_m p_d+2^{Kmax}P_m\,3^d p_d
 \le η^m(X/2+2^{Kmax}3^d).
]
Here the reverse word collection may be infinite because individual valuations are unbounded, but the summed weight 3^d p_d is finite and Tonelli applies. The seed set was enlarged only to a finite physical survivor predicate; no claim about infinite dyadic/ternary independence is made.

For X≥4, v/u≤G_w/(1−c/X)≤4G_w, hence summing through depth R yields
[
 \sum_{\substack{s\in S\\X\le s<2X}}\ \sum_{\substack{σ(u)=s\\\mathrm{depth}(u,s)\le R}}\frac1u
 \ll η^m\left(R+1+\frac{2^{Kmax}3^R}{X}\right).
]
Depth means the unique number of accelerated steps until the last global debt minimum; no-repeat uniqueness also follows from §1. In particular whenever the joint CRT budget 2^Kmax3^R≤X holds, the shell is O((R+1)η^m).

**Corollary A.** For every α<1/log₂3≈.63093, all ancestors u with σ(u)=s and depth≤α log₂s have summable reciprocals. Choose θ>0 with θ+α log₂3<1; take m=floor((4θ/7)log₂X) and R=floor(α log₂(2X)). For large X the CRT budget holds. The dyadic bound O((j+1)2^(−θγj)) is summable. This strictly extends the earlier elementary inverse-parent bound α=.01.

**Corollary B (near the full CRT cutoff).** Let C>2/γ≈135.43. For all sufficiently large j, put
[
 R_j=\lfloor\log_3(2^j)-C\log_3j\rfloor,
 \qquad m_j=\lfloor(4C/7)\log_2j\rfloor.
]
Then 2^Kmax3^R≤2^j, while η^m≤η^−1 j^−Cγ. All ancestors ending at seeds in [2^j,2^(j+1)) with depth≤R_j therefore have summable reciprocals: their shell bound is O(j^(1−Cγ)). The finite number of small boxes causes no problem because each bounded-depth tariff is finite (sum of gains ≤3^d and s≥3). This leaves an exposed long-depth remainder beginning only at the seed's ternary logarithm minus an explicit logarithmic-log correction.

## 4. Transfer to actual boundary failures and the precise remainder

For a semantic failure at u>0 with bad endpoint a+729u (a=1 or2), odd-normalize that endpoint to b and apply σ. For each fixed b, all original indices from pre-halvings satisfy 1/u≤731/(2^e b), so their total reciprocal mass is ≤1462/b. Consequently the sets of either orientation's failures whose odd-normalized bad endpoint has record depth in Corollary A or B have summable reciprocals. This remains true when all genuine 3:4 and guarded odd boundary reductions are used to reduce the failure bank: they preserve actual failure semantics, with the explicitly checked seed guards where needed.

If Collatz fails, Principia forces nonsummability of each fixed directed failure orientation. Our proof thus moves all necessary nonsummable mass into the remaining long-depth stratum. The exact nonlinear basin formula shows what must be bounded there, while the divergent local-mean theorem shows why a uniform bound over unconstrained legal targets is impossible. The remaining estimate must use the actual no-return predicate on S, or the counterpart-good semantic requirement of a directed failure. A larger syntactic congruence census alone cannot replace either. No unrestricted Collatz claim.
