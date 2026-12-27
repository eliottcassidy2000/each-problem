# Elementary finite escape budget for a bank of rising Collatz motifs

Complements the [peer's all-odd growing escape budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798415291950039), [two-motif weighted Matveev fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798415353492379), and the negative-cycle 110 shadow. This supplies an elementary explicit finite-horizon analogue across motif types; the weighted Matveev result is stronger asymptotically for individual short transitions.

Let W range over a fixed finite bank of S nonempty rising shortcut parity words, with lengths p_W, odd counts r_W, slopes 3^r/2^p>1, affine carries C_W≥0, fixed points ξ_W=−C_W/(3^r−2^p), odd d_W=3^r−2^p. Write a maximal k-fold positive repetition at start x as x=ξ_W+2^(p_W k)u/d_W, integer u>0 with v₂(u)<p_W. This follows because d_W x+C_W is divisible by 2^(p_W k), while another valid W block would yield divisibility by 2^(p_W(k+1)). Exit is ξ_W+3^(r_W k)u/d_W. Let L=p_W k, and suppose consecutive such repeats are separated by actual transition words of at most B shortcut steps. Suppose all cofactors on the window are ≤U (positive integers). Empty transition allowed.

Between W and V with transition word Z of h≤B steps, a odds and affine carry C_Z, the exact physical equation after clearing denominators is
 d_V 3^(r_W k+a)u − d_W 2^(p_V ℓ+h)v = 2^h d_W d_V ξ_V − d_V 3^a d_W ξ_W − d_W d_V C_Z.
Here ℓ is the next maximal repetition, and v the next cofactor. With L'=p_Vℓ, direct height comparison gives
 L' = λ_W L + O_bank(B+log₂(U+1)+1), λ_W=(r_W/p_W)log₂3>1,
uniformly once L exceeds a constant multiple of B+log₂(U+1)+1. This follows by factoring the first term in the physical equation; the fixed-point and carry corrections are O_bank(3^B), while the first term has size at least 3^(r_W k), and when B=o(L) they are uniformly negligible.

Assume a growing window with B+log(U+1)=o(L₀) at initial run length L₀. The L values then increase strictly, and after J transitions are bounded above by L₀(λ_max+o(1))^J, λ_max=max_W λ_W≤log₂3. The o(1) is uniform throughout the bounded window. The named triple of data (source motif W, source cofactor u, actual transition word Z, target motif V) has at most K=S²U(2^(B+1)−1) possibilities. We do NOT need the destination cofactor.

If K+1 transitions all stay in this bank, two must share these data. Reduce their exact identities modulo 2^(L'_early+h), which annihilates both target terms because run lengths increase. The right sides are identical, so
 3^(r_W(k_late−k_early)) ≡ 1 (mod 2^(L'_early+h−v₂(u))).
The denominators are odd and the cofactor's 2-valuation is <p_W. LTE implies r_W(k_late−k_early) ≥ 2^(L'_early+h−v₂(u)−2); for an odd exponent the valuation is only1 and cannot satisfy the large modulus. Thus L_late−L_early ≥ c_bank·2^(L₀−O_bank(1)). The bounded growth on the same window implies L_late−L_early ≤ L₀(λ_max+o(1))^(K+1).

Consequently for any fixed ε>0, if K≤(1/log₂ λ_max−ε)L₀ then such a window is impossible for sufficiently large L₀. At least one named bound (cofactor, transition length, or membership in the fixed motif bank) must fail within K+1 transitions. This is an elementary finite escape test even without a repeated deterministic renewal controller. It allows k and the chosen motif/transition to be nonperiodic, but does not force a descent or control unbounded macro lengths. E.g. fixed bank and B=floor((1/4)log₂ L₀), U=floor(L₀^(1/2)) give K=O(L₀^(3/4)). The arithmetic result is strictly scoped to actual positive integer maximal motif repetitions, not arbitrary 2-adic words.
