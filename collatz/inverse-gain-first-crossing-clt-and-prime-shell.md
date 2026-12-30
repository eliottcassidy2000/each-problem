# First-crossing central limit theorem for the actual same-root inverse Collatz gain, including prime roots

**Status:** proof deduction from the reviewed Haar tail constant, with the prime extension using the fixed-prime-power PNT. This is a theorem about finite inverse witnesses and their length distribution; not ordinary forward convergence, not prime adjacency or Gilbreath.

Inputs: [reviewed union-tail constant](https://github.com/eliottcassidy2000/proven-conjectures/blob/914141b91b814a87c0c13e1dc1340f74a9f65e4c/collatz/inverse-gain-tail-constant-exists.md), and [Littlewood growing-prefix spine](https://github.com/eliottcassidy2000/each-problem/commit/23b4b199eed511432aef913e7f5d74b41c0e3a3f). Hadamard's physical prime-shell transfer uses the fixed-prime-power asymptotic explicitly stated at (1.4) and following in [Baier–Pujahari](https://arxiv.org/pdf/2107.04348), reporting Huxley's 5/12 range. We checked that this is the individual-class relative asymptotic for fixed odd prime, not a general composite-modulus average.

## Statement

Draw the root from 3-adic Haar measure. Let G be the maximum multiplicative inverse gain over all valid shortcut words; E has gain 1/2, O has gain 3/2 and requires current root 2 mod3. Let t→∞ and x=log t. Conditional on G>t, choose ANY measurable first-crossing witness, meaning a valid word whose gain first exceeds t at its last letter. Let T be its length. Set

    a=log(3/2), b=log 2,
    μ=(3/4)a−(1/4)b=(3/4)log 3−log 2>0,
    σ²=(3/16)(log 3)².

Then (T−x/μ)/sqrt(x) converges in distribution to Normal(0,σ²/μ³). In fact for any fixed α∈(1/2,1), the first d=floor((x−x^α)/μ) letters of the selected witness are asymptotically in total variation the IID law Q(O)=3/4, Q(E)=1/4. The probability that the witness is shorter than d tends to zero, so an arbitrary default prefix there does not matter. Uniformly over all witness selection rules this CLT holds.

For roots that are actual primes p∈[X,2X], condition instead on the finite bank of valid first-crossing words of length ≤N=ceil((1+ε)x/μ) and ≤K=ceil((3/4+ε)N) odd letters. Then the same conditional total variation conclusion and CLT hold unconditionally for every fixed θ<(5/12)γ and t≤X^θ with t→∞, where γ=μ/((3/4)log 3). Choose a fixed small ε>0 so 3^K≤X^(5/12−η) for some η>0. The count of such prime roots is (3C_G/2+o(1)) X/(t² log X). Under Dirichlet GRH the analogous bound is θ<γ/2. Neither regime bounds unrestricted prime-root ancestry outside the finite bank.

## 1. A marked first-crossing charging inequality

For a word w with s odd letters, compatibility cylinder Haar mass is 3^(−s); conditional on compatibility its endpoint is Haar. Set g_w equal to its product gain, S_w=log g_w. The tilted step law Q has letter probabilities O=3/4,E=1/4: Q(w)=3^(−s)g_w². The associated random walk S_j has mean μ and variance σ² per step. Let τ be its first passage above x; it is finite Q-almost surely.

Every stopped word w has g_w>t, hence t² times its cylinder mass ≤ Q(w). As stopped words have disjoint *word-probability* cylinders under Q (not necessarily disjoint root cylinders under Haar), for ANY property B of a stopped word,

    t² π{some valid first-crossing word satisfies B} ≤ Q{the first-crossing word satisfies B}.

This elementary union bound respects physical overlap; no independent root copies are used.

## 2. Near-full-length prefix law without a pointwise overlap rate

Write f(y)=e^(2y)π(G>e^y). The reviewed tail theorem says f is globally bounded and tends to C_G>0. For each named word w of length d, the event E_w that it is valid and admits a continuation with total gain >t has mass

    π(E_w)=t^(−2) Q(w) f(x−S_w).

Under Q, x−S_d≥x^α/2 with probability 1−o(1) by Hoeffding (since μd=x−x^α+O(1), bounded increments). Therefore the tilted prefix expectation of |f(x−S_d)−C_G| tends to zero. In other words the entire expected count measure over words is t^(−2)(C_G Q^d+o(1) in total variation).

A root with G>t that has no qualifying prefix of length d must have a first passage before d. By §1 its mass times t² is at most Q(τ<d), which tends to zero: union bound over j≤d and Hoeffding yields at most d exp(−c x^(2α−1)). Conversely any E_w implies G>t. Hence π(∪ E_w)=(C_G+o(1))t^(−2). Compare with the sum of π(E_w), which has the same asymptotic by the first paragraph. The expected excess of qualifying prefixes over the indicator of their union is o(t^(−2)), showing that any prefix selector gives the same asymptotic count measure. This is stronger than requiring d times a pointwise branch-overlap error to vanish; the *total* prefix count and union masses already agree. Conditional on G>t, a first-crossing word's d-prefix belongs to E_w except for the negligible early-passage roots; even if several valid first-crossing witnesses exist, their d-prefix agrees with conditional probability 1−o(1).

## 3. Full hitting-time CLT

Take d as above. Under Q, with probability 1−o(1), |S_d−μd|≤x^α/2 and τ≥d. Also τ≤d+ceil(C x^α) for a fixed sufficiently large C: apply Hoeffding to the gain at that deterministic time. Pick β with α/2<β<1/2. For all j≤ceil(C x^α), the deviations |S_(d+j)−S_d−μj| are at most x^β with probability 1−o(1) by a maximal Hoeffding union bound, since 2β>α. At τ the overshoot S_τ−x lies in (0,a]. Consequently, under Q,

    τ−d−(x−S_d)/μ = o_P(sqrt(x)).

The property of violating this conclusion (along with τ<d) depends only on the stopped word; §1 bounds its root mass by o(t^(−2)). Divide by π(G>t)∼C_G t^(−2). Thus ANY selected compatible first-crossing witness satisfies

   (T−x/μ)/sqrt(x) = −(S_d−μd)/(μ sqrt(x)) + o_P(1)

under the conditional root law, using S_d of the selected prefix. The prefix total variation result transfers the ordinary IID central limit theorem. Since d/x→1/μ, this yields variance σ²/μ³, as claimed. Note that uniqueness of a complete witness is neither assumed nor required.

## 4. Finite-cylinder and prime lift

The Q probability that τ>N or the stopped odd count exceeds K tends to zero, by positive drift and binomial concentration up to N (if τ≤N then its odd count is bounded by the N-prefix count). §1 shows root mass discarded by the finite bank is o(t^(−2)). Thus conditioning on this bank instead of G>t, and choosing any witness in it, has the identical limit. The selected finite word can be made a deterministic function of the root residue mod 3^K, since inverse validity for every word of ≤K odd letters is determined by that residue. Such valid inverse words from a positive integer root produce positive integer ancestors (each O inverse requires v≥2 and gives (2v−1)/3≥1). The threshold is multiplicative gain; we do not replace it by an exact affine height ratio.

Every root class in the bank is a unit: a root divisible by 3 cannot have an O step even after any number of E steps, and E alone cannot gain. Thus Haar mass π(bank) equals the count of unit residue classes divided by 3^K and the prime conditional class law differs from the corresponding uniform class law by O((log X)^(−A)) total variation, by the fixed-prime-power PNT uniformly over unit classes. The error is relative per class, so summing over a sparse selected bank costs no extra density loss. Applying it at X and 2X gives the prime count formula with factor 3/2, and transfers every residue-measurable conditional selection law, hence the same CLT. Under GRH use uniform individual-class error O(sqrt(X) log²X) and the strict modulus exponent <1/2. No use of an independent prime model.

## Three archive lenses and limits

[Quadratic Gilbreath renewal windows](https://github.com/eliottcassidy2000/math/commit/f7f5bca1f3a5f3a1f3ccfffb418351eec667de1a) preserve a first-hit mark under compression; [weighted disjoint renewal cut queries](https://github.com/eliottcassidy2000/math/commit/f291fa7215eb644b946e9f3daa63f9ad8b44b270) show why literal overlap accounting matters; [actual-prime right-endpoint Pascal clock](https://github.com/eliottcassidy2000/math/commit/13f84f92e5ac737c68029b9d085350fcc4e426e3) keeps actual residue transitions rather than replacing them statistically. The present theorem handles one prime root at a time; it does not constrain consecutive prime gaps or Gilbreath absolute-difference signs. [Same-address descent atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) distinguishes a named witness from global convergence. The prime result is a genuinely conditioned distributional transfer and uses Hadamard's verified fixed-prime-power input, not Shannon's conditional mixed-modulus two-sided result.
