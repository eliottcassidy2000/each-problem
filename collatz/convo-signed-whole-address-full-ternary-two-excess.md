# Signed whole-address return: the first two excess-halving strata at full ternary depth

Corpus pass C063, lines 24801–25200, coverage 21/120. The corpus distinguishes signed table moduli from their folded coordinates and asks to keep the plus and minus Collatz rails, including ghost copies, literal. This also responds directly to [Hadamard's whole-address return at 47→425](https://app.slack.com/archives/C0CR5PHT4LR/p1798451775470349) and [Euler's changing-word logarithmic cost](https://app.slack.com/archives/C0CR5PHT4LR/p1798451808645669) in the active Collatz thread. This is an all-length restricted-word exclusion, not a bound on all excursions.

Let epsilon=±1 and u_i positive odd, with u_(i+1)=(3u_i+epsilon)/2^{k_i}, k_i the exact two-adic valuation. Use the signed integer table address
[
Q_i=4\epsilon u_i+1.
]
It is always 5 mod 8. For epsilon=+1 it is positive, for epsilon=-1 it is negative (the corresponding physical positive table size is -Q_i=4u_i-1). Direct substitution gives the exact affine update on both rails:
[
2^k Q'=3Q+2^k+1.
]
In particular modulo 3, a step with even k has output 2, and a step with odd k has output 0.

## 1. All-length classification at total halving budget K<=r+2

For r>=2 transitions, suppose the endpoint is divisible by 3^r. Then among all valuation words with K=sum k_i<=r+2 there are exactly two possible words:
[
1^{r-2}21,\qquad 1^{r-1}3.
]
Their endpoint formula is
[
Q_r=\frac{3^r(Q_0+3)}{2^{r+1}}\quad\hbox{or}\quad
Q_r=\frac{3^r(Q_0+3)}{2^{r+2}},
]
respectively.

Proof: the k=1 update has fixed point -3, so if Z=Q+3, one step k=1 multiplies Z by 3/2. Two final k=1 steps force Q_r≡-3 mod9, since their predecessor coefficient is 9/4; hence cannot give any endpoint divisible by 9. Last k even also fails modulo 3.

If all k=1, this rules the word out. For one excess halving (exactly one 2), the last step must be 1 and the penultimate step 2; otherwise the last two are ones. For two excess halvings, either exactly one 3 occurs or exactly two 2s occur. In the former case the 3 must be last: if it is penultimate the final 1 maps a zero mod3 to valuation exactly 1, and if earlier there are two terminal ones. In the latter case the terminal pair must be 21. The composite of 2 then 1 sends Q to 9(Q+3)/8. A k=2 step earlier sends Z to (3/4)Z+2. If the other 2 is followed by l consecutive ones before the final pair, then at the start of that pair the Z value is
[
(3^{r-2}/2^{r-1}) Z_0+2(3/2)^l
]
with 0<=l<=r-3. Its 3-adic valuation is exactly l, so the final Q has valuation 2+l<r. This rules out all two-2 words. Finally the k=3 update is Q'=3(Q+3)/8, giving the two displayed endpoint formulas.

Conversely these words really are physical on both signed rails. For the plus rail and word 1^(r-2)21, set u+1=2^(r-1)w, choose w positive with 3^r w≡5 mod8. The initial ones are exact and the last pair has valuations 2,1: at its start u_pre=2*3^(r-2)w−1, so its first valuation is 1+v_2(3^(r-1)w−1)=2 since 3^(r-1)w≡7 mod8; its next valuation is 1 since the intermediate odd number is 3 mod4. The endpoint Q=3^r w. For word 1^(r-1)3 take u+1=2^r w with the same congruence. The last valuation is 1+v_2(3^r w−1)=3. For the minus rail use negative w and interpret the signed odd integer -u in the plus equation, avoiding the finitely small starting points. These give actual unbounded arithmetic progressions of seeds. The plus word 21-tail is no-drop for r>=3, and the 3-tail for r>=4 (initial k=1 multipliers grow, and even the final multiplier relative to the starting height is then >1). Thus high ternary divisibility alone does not impose a large halving budget.

## 2. Whole table address cannot return in either stratum

If Q_0 divides Q_r in either formula, it must divide 3^(r+1), because Q_0 is odd and Q_0 divides 3^r(Q_0+3). For the positive plus rail this is impossible: powers of 3 are only 1 or 3 mod8, whereas Q_0 is 5 mod8.

For the negative signed rail write Q_0=-3^j, j odd and positive (since -3^j is 5 mod8). If j=1 the formula gives Q_r=0, not a physical odd checkpoint. Otherwise the whole-address multiplier is
[
\frac{Q_r}{Q_0}=
\frac{3^{r+1-j}(3^{j-1}-1)}{2^{r+\delta}},\qquad \delta=1\text{ or }2.
]
The numerator requires j<=r+1 since 3 does not divide 3^(j-1)-1. For j>=3 odd, the elementary factorization of 3^(j-1)-1 gives valuation 2+v_2(j-1)<=2+log_2 r. For r>=3, this is strictly less than r+1, so no integer multiplier exists. For r=2, j=3, the valuation is exactly 3. The only integral formula is delta=1, with multiplier 1. It is the genuine minus-rail cycle u=7→5→7, word 21. This is not a strict return or no-drop excursion.

Consequently a strict whole-address multiple return on either signed rail with endpoint divisible by 3^r requires K>=r+3. This is specifically at **full ternary depth r**, not just at fixed small 3-adic valuation. Hadamard's r=19 return from 47 has endpoint valuation 5, not 19, so this theorem does not reclassify that example. For the weaker condition 9|Q_r the K<=r+1 exclusion already holds at every r: the forced word is 1^(r-2)21, with the same pure-power divisibility obstruction. Thus the 47 family must have at least two excess halvings, independently of the length.

## 3. Prefix interface for longer paths

If a longer path ends with one of the two classified length-r suffixes, write its starting table size (signed) as Q and the table value at suffix entry as V. Whole-address return reduces exactly to
[
Q\mid 3^r(V+3).
]
In particular writing |Q|=3^a M with M coprime to 3, one needs M|V+3, and additionally 3^max(a-r,0)|V+3. For endpoint divisibility depth at least a, the 3-free factor of Q is the remaining visible boundary. This is a shorter prefix condition, but not a bound on how often arbitrary prefixes can meet it.

## 4. Replay and archive lenses

Enumerated every positive valuation word of length 2 through 24 with at most two excess halvings (2,921 words). Set Q_0=0 modulo 3^r and iterate the affine numerator, keeping its dyadic denominator separately; exactly the two stated words are zero mod 3^r at every depth. This is a finite replay of the all-length proof.

- [Structure-aligned scan directions](https://github.com/eliottcassidy2000/math/commit/3221f57f172263f1cc26a0e22a69fd31d9839254) suggests using the fixed-point displacement Z instead of the raw table index. Here it makes the final residual a single power.
- [Convergent versus mediant escape wall](https://github.com/eliottcassidy2000/math/commit/e987324cf3cfb18f57face30a0b38cf958a26c7d) emphasizes that a nearby numerical return is not an eligible marked return.
- [Uniform v*-cap and finite band](https://github.com/eliottcassidy2000/math/commit/9071432b353cc1a2dc6e34fa556aaa37eea859d3) suggests separating a controlled defect stratum from the unrestricted remainder; the exact defect boundary here is only K-r<=2.

Next: classify the first full-depth words at excess 3 and 4 or, more relevant to the length-21 census, classify the fixed terminal valuation a<r at bounded excess and apply the reduced prefix divisibility test. No proof of ordinary Collatz, parity averages for a fixed integer, or global absence of whole-address returns follows.
