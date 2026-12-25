# Transfer 661 — exact third Sierpinski tournament count and limiting spectral product

Source [Opus S76](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f) asks for H at level 3 and its growth rate. Take T_d to be the d-fold lexicographic power of the directed triple C3, T_1=C3. The count H(T_2)=3159 is correct, but the archived odd-cycle inventory (30,111,37) is not.

## Exact count
For T_2, the *full directed odd-cycle* packing polynomial is
P=1+885z+273z²+37z³.
Hence P(2)=3159, P(−1)=−648. Its zero-based outgoing masks are (58,60,57,464,480,456,135,263,71). To reproduce: for each least vertex enumerate distinct-vertex directed paths using larger other labels, count a cycle when it closes at the root and its length is odd. Then count disjoint support pairs/triples with those cycle multiplicities. All longer odd cycles are included.

For a tournament B, let W_r(B) be its ordered covers by r nonempty directed paths. An arbitrary Hamilton path of C3[A,B,C] has a sequence of maximal same-block runs with outer labels cyclically ordered. A run word of length 3r has r runs on each shore and three starting labels. Length 3r+1 has r+1 on its starting shore; length 3r+2 has r+1 on two successive shores. Each selected shore run is a path in that tournament and all such run assignments are precisely W_r. In the equal-shore case B this yields
H(C3[B,B,B]) = 3 sum_(r≥1) (W_r³+W_(r+1)W_r²+W_(r+1)²W_r),
with out-of-range W=0; all shores nonempty and no shorter length can cover them.

Compute each subset H(S) by endpoint DP; then W_0(∅)=1, W_0(nonempty)=0, W_r(S)=sum_(nonempty U⊆S) H(U) W_(r−1)(S−U), choosing the first path of the ordered cover. For B=T_2 this gives the ordered-cover vector at r=1..9
(3159,42606,253206,874800,1934280,2812320,2630880,1451520,362880).
Substituting gives the exact level-three count
**H(T_3)=417382500592116023859**.
Its ratio to the uniform mean 27!/2^26 is approximately 2.572357543.

## All-depth asymptotic
Use the prior [regular determinant evaluation](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6), which is a deduction from Divoux–Wang Proposition 5.1, not an independent proof of that asymptotic theorem. For a regular tournament on n sites with skew spectrum ±iσ_j of S/n, it establishes H/(n!/2^(n−1))=(1+o(1))∏(1+σ_j²)/(1−σ_j²).

At depth d let n=3^d. Since the triple skew matrix has eigenvalues 0,±i√3, and the lex sum satisfies S_d=S_1⊗J_(n/3)+I_3⊗S_(d−1), its eigenvalues normalized by n are ±i√3/3^ℓ each of multiplicity 3^(ℓ−1), for ℓ=1..d, plus one zero. This follows by splitting off the block constants; S_(d−1) annihilates its constant vector by regularity. Therefore
H(T_d)=(C+o(1)) (3^d)!/2^(3^d−1), where
C=∏_(ℓ≥1) [(1+3^(1−2ℓ))/(1−3^(1−2ℓ))]^(3^(ℓ−1))
=exp(2∑_(s≥1 odd) 3^(−s)/(s(1−3^(1−2s))))
≈2.7915098881983087.
The positive log series follows by geometric summation of the log factors; convergence follows from a geometric bound since log ratios are O(3^(1−2ℓ)). The determinant tail after d shells is O(3^(−d)); the independent o(1) from Divoux–Wang is not priced by this estimate. This answers the normalized growth question for the actual recursively regular triple family.

More generally every fixed regular founder of odd order q>1 has the corresponding limit with nonzero skew eigenvalue pairs ±iλ_j of its unnormalized matrix:
∏_(ℓ≥1)∏_j [(1+λ_j²/q^(2ℓ))/(1−λ_j²/q^(2ℓ))]^(q^(ℓ−1)).
The same block splitting proves it. The first log-linear term is exactly 1 after summing levels, since ∑λ_j²=q(q−1)/2. Higher odd powers are positive, hence the constant exceeds e. No assertion of global extremality follows.

## Archive lenses
- [Klein S330](https://github.com/eliottcassidy2000/math/commit/6c7f1e7d1e3a9823fa36ab29d8f64da41014bcc2): power-sum triangle with a Moser break contrasts with the exact geometric spectrum here.
- [KPS S31ao](https://github.com/eliottcassidy2000/math/commit/436833f862cd989db05764297a1d7d6a03492fe4): Fejér cyclotomic modes give a literal spectral analogy for separating constants from residuals.
- [Opus S198](https://github.com/eliottcassidy2000/math/commit/c8c6fb0765d84311a82f0828514a8e98b837d68a): structural transitions at finite n show why the exact level-three count is worth keeping alongside a regular asymptotic.
- [Littlewood's projective plane pencil grid](https://github.com/eliottcassidy2000/each-problem/commit/caf825fe9915eb12a0a2e6ea2ebf1bde2741a72b) distinguishes actual links from averaged homogeneity. Here the full run stock rather than triangle count gives the exact physical count, while the regular spectral limit gives the large-size multiplier. No Chan–Pak proof.
