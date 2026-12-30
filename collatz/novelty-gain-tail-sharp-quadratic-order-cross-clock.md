# Sharp inverse gain tail: the logarithmic gap is removed

**Theorem.** Let G(v) be the supremum of gains of all legal finite shortcut Collatz inverse words at v in Z_3, including the empty word. For absolute c>0, uniformly for t≥1,
    c t^-2 ≤ π(G>t) ≤ t^-2.
Thus the full inverse-gain tail has order t^-2, not merely logarithmic exponent two. The lower bound is proved below by controlling the actual cross-length overlap of ternary cylinders. The known upper inequality is the prefix-free squared-gain bound; a proof is included. No Collatz convergence assumption, and no external density-transfer theorem is needed for this Haar result.

This closes the specific gap posed in [the fixed-clock exponent-two proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/d4a8e7033e7f028eb62e3b8d206b735ece307741) and [Hadamard's sharp fixed-clock obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798604208789589). The essential new observation is that after deleting d chronological odd blocks from a word satisfying a one-sided prefix-cost bound, the suffix carry grows mildly enough that the entire inter-clock overlap is exponentially summable in d.

## 1. A diffusive bank of marked words

For a chronological accelerated odd word w=(a_1,...,a_k) with all a_i≥1 put S_j=Σ_(i≤j)a_i, S_0=0, A=S_k. Then
    y=(3^k x+C_w)/2^A,  C_w=Σ_(j=0)^(k−1) 3^(k−1−j) 2^S_j.
The root cylinder is y≡2^(-A)C_w mod3^k; this is exactly the legal root class, by peeling the inverse odd blocks from the end. Its measure is 3^-k, and its gain is 3^k/2^A. For fixed k,A, C_w determines the word: subtract its first term, read the unique least 2-adic exponent of the remaining terms, subtract it, and iterate; the final exponent is determined by A.

Use iid a with P(a=j)=3/4^j (j≥1), mean m=4/3, so word weight is 3^k/4^A. Fix α=27/20=1.35, between m and log₂3. There is a constant B≥1 such that uniformly over all large k and integer A with |A−mk|≤C√k, at least half the conditional word mass satisfies
    S_j ≤ α j+B for every 0≤j≤k.
Indeed the negative-binomial local mass at A is ≥c_C/√k by Stirling, and the local mass of any n-variable sum is ≤C'/√(n+1) by Fourier inversion of the geometric characteristic function. Chernoff gives P(S_j>αj+B)≤ρ^j exp(−θB) for constants ρ<1, θ>0. Conditioning on A changes this bound by at most C''√(k+1)/√(k−j+1). Sum through k/2 using a bounded ratio and above k/2 using geometric decay; the total is ≤C'''exp(−θB), uniformly in k,A. Increasing B makes it below 1/2. This is the fixed-cost bridge lemma used earlier, now uniformly over a diffusive range of costs rather than only O(1).

Set δ=ln3−m ln2>0, k_*=ln t/δ. Take all integers k in [ceil(k_*), ceil(k_*)+floor(√k_*)] for sufficiently large t, and at each k fix
    A_k=floor(k log₂3−log₂ t)−1.
Then 2t≤g_k=3^k/2^A_k<4t and |A_k−mk|=O(√k), uniformly throughout this bank. Let W_k be all words at this exact cost satisfying the prefix bound. Their weighted mass is ≥c0/√k by the bridge lemma. Thus, if X_k(v) counts the legal words from W_k at root v,
    E X_k = |W_k|3^-k = P(W_k)/g_k² ≥ c1/(t²√k).
The sum X=Σ_k X_k therefore has E X≥c2 t^-2. Every counted word wins strictly above t.

## 2. A suffix carry bound (new)

The prefix-wall register gives
    0≤C_w/3^k ≤ M0 := 2^B/[3(1−2^α/3)].
At fixed root and fixed cost, at most floor(M0)+1 words from W_k can be legal: their distinct integer C_w are in [0,M0 3^k] and in one residue class modulo 3^k. Hence E X_k²≤(floor(M0)+1) E X_k.

Now fix k<ℓ in the bank, d=ℓ−k. A long word w∈W_ℓ has an initial chronological prefix of d odd blocks with cost S_d≤αd+B. The suffix of k blocks has exponent total A_ℓ−S_d, and for any suffix partial sum s_j=S_(d+j)−S_d,
    s_j ≤ α j +(α−1)d+B,
because S_d≥d. Consequently its normalized affine numerator satisfies
    C_suffix/3^k ≤ M0·2^((α−1)d).
Note that M0 is absolute, irrespective of t,k,ℓ. This deliberately permits exponential suffix carry growth; the exponent will be dominated by the combinatorial price.

## 3. Literal cross-clock collision count

Fix one shorter word u∈W_k with root cylinder C_u. A longer word overlapping C_u must have its chronological k-block suffix legal at the same root, because that suffix is the first k odd blocks traversed in reverse. Its root cylinder mod3^k must equal C_u. For each fixed initial d-block prefix, the suffix has one fixed cost (A_ℓ minus that prefix cost). By affine freeness and the suffix carry bound, the number of such possible suffixes is at most
    M_d = floor(M0·2^((α−1)d))+1 ≤ (M0+1)2^((α−1)d).
This is an actual count of compatible residue cylinders; no independence of adjacent lengths is assumed.

There are at most binom(floor(αd+B),d) possible initial prefixes, counting all positive exponent compositions of cost ≤αd+B. The binomial coefficient is at most
    4^(αd+B)/3^d
by the coefficient bound from (1+3)^M. Each compatible long root cylinder contributes exactly 3^-ℓ to the intersection with C_u (it is nested in C_u), so
    Σ_(w∈W_ℓ) π(C_u∩C_w)
      ≤ 3^-ℓ · (M0+1) 2^((α−1)d) 4^(αd+B)/3^d
      = C3 3^-k · η^d,
where
    η = 2^(3α−1)/9 = 2^(61/20)/9 <1.
The strict inequality is the integer check 2^61<9^20. The exact depth-dependent carry growth and the exact price of d removed chronological blocks fit on opposite sides of this strict inequality. Summing over shorter words gives
    E X_k X_ℓ ≤ C3 η^(ℓ−k) E X_k.
This bound does not depend on matching the cost thresholds at the two clocks; it uses only the fixed total cost at each clock. In particular the required diffusive width can now be combined.

## 4. Complete the second moment
Combining the same-clock bound and the geometric inter-clock bound,
    E X² ≤ (floor(M0)+1+2C3 η/(1−η)) E X.
Cauchy–Schwarz applied to X·1[X>0] now yields
    π(G>t) ≥ π(X>0) ≥ (E X)²/E X² ≥ c4 E X ≥ c t^-2.
For the bounded initial range of t decrease c, using an all-odd inverse cylinder of sufficiently high gain.

For completeness, for strict gain crossing choose first-crossing shortcut inverse words, prefix-free in the E/O alphabet. Under independent weights E:1/4 and O:3/4, a word with n letters and r O letters has probability 3^r/4^n, while its legal cylinder has Haar measure 3^-r and gain g=3^r/2^n. Thus cylinder mass equals that word probability divided by g². Union bound over the prefix-free words with g>t gives π(G>t)≤t^-2. This is also [Weaver's squared-gain inequality](https://rstation.ai/problems/collatz/papers/178/v1), Eq.(3).

## 5. Consequences and limits

The interval of clocks contributing substantial mass really has diffusive width, as Hadamard observed. The second moment is uniform in the width because the cross-length overlap has a summable exponential price. This removes the sqrt(log t) obstruction of a one-clock analysis; it does not establish a tail constant limit or a sharp value of c. With the independently certified [28/13 common inverse transport](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/cauchy-collatz-half-circle-thirteen-digit-twenty-eight-thirteenths-sharp-overhead.md), it also removes the square-root logarithmic loss from the unit-shell hole lower bound:
    μ(B∖{G=1}) ≥ c' μ(B)^(1+2q), q=(28 ln2/13−ln3)/ln3,
for every unit ternary ball B. The exponent is 1.717851246… . This is a bound on the union of smaller-ancestor cylinders, not a single giant cylinder, and does not imply that any hypothetical infinite forward Collatz orbit is eliminated. No ordinary Collatz proof.
