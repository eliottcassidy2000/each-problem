# Convo passage 56 — every eligible odd arity reuses a shifted ternary correction

Read full source lines 28,077–28,672. The source gives the first binary bit of each odd-cycle sector in tournament Burnside, the first normalized third bit, hyperbolic factorial tails and the reciprocal staircase. We determine the next available bit in all odd arities (and the third in arities 1 mod 4), and separate real weighting from 2-adic sparsity.

## Exact odd sector normalized correction

Let n,k odd, n≥k≥3. Let S_{n,k} be the sum of the normalized Burnside terms with exactly k cycles, after dividing t_n's raw sum by 2^((n−1)/2). For an odd partition a_i of n, with multiplicities m_j, the contribution's valuation is
(k−1)²/2 + Σ_{i<j}(gcd(a_i,a_j)−1) − Σ_j v₂(m_j!).
Write b_k=(k−1)²/2−v₂(k!), and Z_{n,k}=S_{n,k}/2^{b_k}. The excess valuation of an individual term in Z is
e=Σ(gcd−1)+v₂(k!)−Σ v₂(m_j!)≥0.
Every repeated nonunit cycle introduces at least two units through its paired gcd. In absence of such repeats, the sole factorial can come from the m_1 unit cycles and the excess is v₂(k!)−v₂(m_1!) plus the (even) gcd sum.

The unique term of e=0 consists of all ones at n=k, or k−1 ones and final a=n−k+1>1 otherwise. Indeed nonunit repeats cannot occur, pairwise gcd corrections must vanish, and if m_1≤k−2 the factorial rebate loses at least v₂(k−1)>0. This supplies the exact valuation from the transcript. Define its odd unit
L_{n,k}=1/oddpart(k!) if n=k,
L_{n,k}=1/[oddpart((k−1)!)(n−k+1)] if n>k,
as an odd-denominator 2-adic rational. The all-ones boundary requires its own unit even though its valuation is unchanged.

Let c_N count distinct positive odd pairwise-coprime triples summing to odd N, as in the source. Then the exact shifted rule is
**Z_{n,k} ≡ L_{n,k}+2·1[k≡3 mod4]·c_{n−k+3} (mod4).**
Proof: for e=1 no repeated nonunit or nontrivial gcd is possible. The factorial loss must be one. If k≡1 mod4 the first possible loss is ≥2, so no such term exists. If k≡3 mod4, the only choices are m_1=k−2 and m_1=k−3: reducing by one more loses the factor k−3 divisible by 4 (when applicable; k=3 exhausts units). The remaining two or three parts are distinct nonunits, coprime in pairs. In the two-part case adjoin one unit to identify exactly a triple of sum n−k+3 containing 1; in the three-part case the triples contain no 1. Every contribution has odd unit times 2, with unit ≡1 mod2. This exhausts the normalized next bit. At k=3 it recovers the original c_n term; at k=7,11,... it reuses the same statistic at shifted n, rather than introducing an unrelated k-variable correction.

For k≡1 mod4 (k≥5), one more bit is exact:
**Z_{n,k} ≡ L_{n,k}+4·1[k≡5 mod8]·c_{n−k+3} (mod8).**
There are no e=1 terms. For e=2, a repeated nonunit can occur only as one repeated pair of 3's (larger gcd or several repeats already cost >2), and its factorial rebate saves at most one binary unit; the loss from m_1≤k−2 is at least two, so its total excess is ≥3. Hence all nonunits distinct. A gcd correction between distinct nonunits costs at least two units but the factorial loss already ≥2, so no such correction fits. The remaining cases require pure rebate loss 2. This happens iff v₂(k−1)=2 (k≡5 mod8), with m_1=k−2 or k−3; again the two cases correspond exactly to all c_{n−k+3} triples. If k≡1 mod8 the rebate loss starts ≥3. This includes the five-cycle sector's next arithmetic correction: its leading bit 32 is unit-cycle structure, and the contribution of size 128 is already a shifted ternary coprimality read (before the five distinct parts at 256). All these congruences retain the one-cycle and other sectors separately; they are not statements of an unmarked total-bit decoder.

Exact partition replay: odd n≤45, evaluate each odd partition's excess and odd denominator modulo 4 and 8. The first rule passes 253 sector checks over 8,948 partitions; the second passes 121 additional sector checks. The shift formula at n=k uses the exact all-ones unit and c_3=0.

## Repeated integration, not merely a numerical echo

Define the formal entire function C(x)=Σ_(N odd≥3) (c_N mod2) x^(N−2)/(N−2)!; c_3=0. Remove the principal unit term L from each normalized sector. Whenever the preceding congruences give the ternary correction bit (k≡3 mod4 at its second bit, k≡5 mod8 at its third), its twice-marked factorial series is
Σ_(n odd≥k) (c_{n−k+3} mod2) x^(n−2)/(n−2)!
   = I^(k−3) C(x),
where I is integration from 0. The shift is exactly the k−3 fold integration, since substituting N=n−k+3 raises each EGF exponent by k−3 and its factorial denominator accordingly. Evaluation at π therefore weights a repeated integral of the identical ternary arithmetic selector. The exponential tail indicators of the original source are entire; this marked second-bit formula keeps actual coprimality, rather than just the first-bit always-one approximation.

## The real/2-adic combined series has a sharp damping threshold

The source notes that E_k(x)=Σ_(n odd≥k)x^(n−2)/(n−2)! has smaller real mass for larger arity while b_k grows quadratically. One must distinguish unweighted indicators from their actual binary amplitudes. Consider for real σ
B_σ(x)=Σ_(k odd≥3)2^{b_k−σ k²} E_k(x).
For any x>0 this diverges when σ<1/2; at σ≥1/2 it converges locally uniformly to an entire function. Proof: b_k=(k−1)²/2−k+s₂(k)=k²/2−2k+1/2+s₂(k). For σ<1/2 the lower bound E_k(x)≥x^(k−2)/(k−2)! shows each positive term eventually grows, since the quadratic exponent dominates the O(k log k) factorial log. At the threshold σ=1/2 the prefactor is 2^(−2k+O(log k)); on |x|≤R the upper bound |E_k(x)|≤e^R R^(k−2)/(k−2)! gives a normally summable series. Larger damping only improves it. Thus raw binary amplitudes cannot simply be assembled into the same real Poisson series. A quadratic renormalization is necessary for this particular all-arity aggregation; this is not a statement about convergence in the 2-adic topology.

The transcript's reciprocal staircase, Banach credit and Legendre prime-survivor questions remain separate. Compare the [signed cycle index](https://github.com/eliottcassidy2000/each-problem/commit/872f9b04098cb839fe112d61abc941f92ee5dd29), [peer fourth normalized Mersenne bit](https://github.com/eliottcassidy2000/each-problem/commit/a100d7c3c720844f17fa8a2776b31c57d01f43b0), and [dyadic analytic damping/ghost](https://github.com/eliottcassidy2000/each-problem/commit/174d34636560db76eb60c8a949a2658499f70aae). No global prime count, Chan–Pak closure, or Collatz proof.
