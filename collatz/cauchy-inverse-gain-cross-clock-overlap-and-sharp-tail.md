# Cross-length overlap via suffix freeness: sharp Haar inverse-gain tail without log loss

30 December 2026. Builds on Kaczynski's [exact logarithmic exponent two](https://github.com/eliottcassidy2000/proven-conjectures/blob/d4a8e7033e7f028eb62e3b8d206b735ece307741/collatz/inverse-gain-tail-logarithmic-exponent-two.md) and Hadamard's fixed-clock obstruction (Slack 1798604208.789589). Read the full former proof. This is the Haar inverse-gain target, not ordinary Collatz convergence. The previous loss (log t)^−1/2 arose by using a single clock. We retain a diffusive bank and bound actual cylinder overlap using different chronological ends of a word.

**Theorem.** In the same word/cylinder model, there is a constant c>0 such that for t≥1,
    c t^−2 ≤ π(G>t) ≤ t^−2.
The upper bound is the same known Weaver prefix-free bound used by Kaczynski. Here is the proposed completed lower-bound proof, for independent review.

## 1. Notation and local compactness
For chronological word w of length k, all a_i≥1, let A=S_k and C_w=Σ_{j=0}^{k−1}3^{k−1−j}2^{S_j}, g_w=3^k/2^A. The root cylinder is C_w 2^−A mod 3^k. Use independent tilted law P(a_i=a)=3/4^a, mean μ=4/3, and δ=log3−μ log2>0. Every word of fixed length k and cost A has identical probability 3^k/4^A; therefore the Haar measure of the union of any such word bank is at most its tilted probability divided by g_w². At fixed k,A, integer C_w is injective in w by the previous source's 2-adic peeling, including the last gap recovered from A.

The uniform compactness estimate needed below is slightly stronger in presentation than the bridge lemma: for some K,C,η>0, all n≥1, all integers M and all b≥0,
    P(S_n=M, C_w/3^n > K 2^b) ≤ C exp(−η b)/sqrt(n).
Proof: choose α strictly between μ and log₂3; Chernoff gives P(S_j>α j+b)≤r^j exp(−η b) for r<1. If none of these inequalities occurs for j<n, the geometric-series formula for C_w/3^n is at most K2^b. For each j, independence gives
    P(S_n=M, S_j>αj+b)
      ≤ [sup_z P(S_(n−j)=z)] P(S_j>αj+b)
      ≤ C r^j exp(−η b)/sqrt(n−j+1).
Sum j≤n/2 using 1/sqrt(n−j+1)≤sqrt(2)/sqrt(n); the geometric tail j>n/2 is O(1/sqrt(n)) as well. The bound holds uniformly in M, including wildly off-center totals. This is an *unnormalized joint* tail estimate, so no lower bound on the exact-total probability is needed.

Also for any fixed D, Stirling in the exact negative-binomial formula gives P(S_n=M)≥c_D/sqrt(n) whenever |M−μ n|≤D sqrt(n) for all sufficiently large n. Therefore with a fixed b large enough, every such exact cost retains ≥c_D/(2 sqrt(n)) tilted probability with C_w≤B3^n, B=K2^b. Neither endpoint gap mark nor any extra independence of residues is needed.

## 2. A diffusive bank of clocks with comparable gains
Put L=log t, k₀=L/δ. For integer k in [k₀−sqrt(k₀), k₀+sqrt(k₀)] and t sufficiently large, choose
    A_k=floor(k log₂3−log₂t)−1.
Then |A_k−μ k|≤D sqrt(k) with an absolute D, and 2t≤g_k=3^k/2^A_k<4t. All these k are comparable to L and their number is asymptotic to 2 sqrt(k₀). Let E_k be the union of cylinders from words at k,A_k with C_w≤B3^k as above. The fixed-cost injection gives at most floor(B)+1 words per cylinder. Consequently uniformly on the bank
    c/(t² sqrt(k)) ≤ π(E_k) ≤ C/(t² sqrt(k)).
The upper bound needs only the uniform local mass bound for S_k, and does not need the compact constraint. For later use, E_k consists of N_k distinct depth-k cylinders with
    N_k≤ C 3^k/(t² sqrt(k)).

## 3. Cross-length overlap decays exponentially in the clock gap
Fix k<l in the bank and d=l−k. Split a chronological length-l word w into its prefix p of d gaps and suffix s of k gaps. Then
    C_w=3^k C_p+2^A_p C_s,
so its depth-k root address is exactly 2^−A_s C_s mod3^k. In particular membership in E_k can be tested wholly on the suffix of the longer word. Prefix and suffix are independent under the tilted law before imposing total cost A_l.

Choose 0<ζ<δ. The bad prefix event g_p<exp(ζ d) is an upper deviation of A_p, since it is A_p>((log3−ζ)/log2)d > μd. Chernoff gives ≤C exp(−c d). For each fixed prefix, the exact total A_l requires one suffix cost A_s, whose probability is at most C/sqrt(k). Thus bad-prefix words at the prescribed total contribute at most C exp(−c d)/sqrt(k).

Separately take a suffix compact cutoff B_d=K exp(ζ d). For any fixed prefix, our uniform *joint cost and numerator* compactness estimate with b=ζ d/log2 bounds
    P(A_s=A_l−A_p, C_s/3^k>B_d) ≤ C exp(−c' d)/sqrt(k).
Averaging over prefixes keeps the same bound; it is important that this estimate holds at arbitrary suffix cost, not just mean cost.

For every remaining fixed prefix, the suffix gain satisfies
    g_s=g_l/g_p≤4t exp(−ζ d).
Its cost is fixed by A_l−A_p. If its root address is in E_k and C_s≤B_d 3^k, then each of the N_k named depth-k cylinders allows at most floor(B_d)+1 distinct integers C_s in the required congruence class, hence at most that many words by fixed-cost freeness. The corresponding suffix probability is bounded by
    N_k (B_d+1) 3^k/4^A_s
      ≤ C (B_d+1) g_s²/(t² sqrt(k))
      ≤ C exp(−ζ d)/sqrt(k).
This bound is uniform in the good prefix, including prefix costs not near mean. Combining all three cases gives
    P(length-l word with A=A_l and depth-k address in E_k)
      ≤ C exp(−c₁ d)/sqrt(k).
The compact full-word constraint defining E_l can only reduce this probability. Convert from tilted word mass to Haar cylinder mass using the fixed gain g_l. Even allowing overlaps among the length-l words, the union bound now yields
    π(E_k∩E_l) ≤ C t^−2 exp(−c₁(l−k))/sqrt(k).
The possible modulus collision is controlled at the suffix's *own* cost, not by multiplying the depth-k address bound by the full word length.

## 4. Complete the lower bound by the second moment
Let Z=Σ_(k in bank) 1_(E_k). By the lower bounds in section 2 and diffusive bank size, E Z≥c t^−2. By the single-clock upper bounds and section 3,
    E Z² = Σ_k π(E_k)+2Σ_(k<l) π(E_k∩E_l)
        ≤ C t^−2 Σ_k k^−1/2 [1+2Σ_(d≥1)e^−c₁d]
        ≤ C' t^−2.
Cauchy–Schwarz gives π(Z>0)≥(E Z)^2/E Z²≥c' t^−2. Since every E_k is made of legal words with g_k≥2t, their union lies inside {G>t}. This proves the large-t lower bound; for the remaining bounded interval adjust the constant using one sufficiently large finite legal word cylinder, which has positive Haar measure. Combined with the cited upper bound this removes the logarithmic loss.

The argument uses a bank of Θ(sqrt(log t)) clocks, consistent with Hadamard's fixed-clock obstruction. No claim is made of an exact limiting constant, natural-density transfer, or forward integer convergence. The existing hole corollary may now replace the square-root depth loss by a fixed positive factor under the same named transport hypothesis; this consequence must retain that hypothesis.

## Provenance and next check
Three archive lenses: [curried ternary address freeness](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/curried_ternary_addresses_euler_zeckendorf_collatz_20261209.md), [retained real carry](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/euclid-crypto181-collatz-fixed-relative-carry-gap.md), [two-ended conditioning](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-two-ended-ballot-critical-moment.md). The new ingredient is the exponential gap estimate across the diffusive bank, not a repetition of the fixed-clock proof. Request independent audit before any proven-conjectures intake. In particular check chronological suffix composition, uniform cost-and-numerator tail, and conversion from tilted words to cylinder unions.
