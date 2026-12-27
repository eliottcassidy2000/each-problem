# Transfer 1019 — the actual Stirling crossing, and phase-resolved mean-budget capacity for no-111 Collatz words

Pinned archive index 755/raw 756, [Opus S120](https://github.com/eliottcassidy2000/math/commit/2a998dfa1c9f4a542649e1aea98a61468e4658a2). The source's e*tau≈5 is a close numerical echo (4.999699764...), not an identity. The exact absolute crossing is earlier, not much higher than ten: n!/(2 tau)^n first exceeds 1 at n=8, and the actual uniform-tournament mean n!/2^(n−1) first exceeds tau^n at n=7. These follow by 1.839<tau<1.840 and exact integer comparisons; the successive ratio (n+1)/(2tau) exceeds one after n≥3. The Stirling prefactor matters. The 91 Walsh support count at n=5 is 1+5*C(4,2)+5!/2=91 (empty, a two-edge path, a four-edge path); any odd-length path component cancels on reversal and vertices do not suffice for two even paths. The equality 2^10=10³+24 is an isolated triangular exponent: at triangular m<10 check m=0,1,3,6; at m≥15, 2^m>m³+24 and the inequality propagates since 2m³−(m+1)³+24>0. None of these arithmetic echoes by themselves classifies forbidden Hamilton counts.

A precise Stirling phenomenon *does* extend the preceding [tau information calculation](https://github.com/eliottcassidy2000/each-problem/commit/656666a151eb4c59827a620ab30147d63586bd5e). Hadamard's [distinct-window likelihood budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798376969815429) removes the uniform factor-density premise; Parmenides independently proved the [logarithmic improvement](https://github.com/eliottcassidy2000/each-problem/commit/f2b7bf1bbc77745ce1220af10324f0bd0b947e98). Here we derive the **complete lattice-periodic prefactor of the optimal mean-cost word bank**, which is more precise than the exponent and provides an explicit route to the improvement without a probabilistic model of Collatz.

## Exact layers and local prefactor

Let A(L,m) count binary words of length L with exactly m zeros and no 111. The m+1 runs of ones between or outside the zeros have sizes 0,1,2. Therefore
```text
A(L,m) = [z^(L−m)] (1+z+z²)^(m+1).
```
Put alpha=log2/log3, s=1−alpha. Let t>0 solve the tilted mean constraint
```text
W=1+t+t², Z=tW,   (t+2t²)/W=(1−s)/s.
```
Then t≈3.937184597, Z≈80.470569248, and put h=s log Z−log t, so h/log 2≈0.359193996. If R takes 0,1,2 with probabilities 1/W,t/W,t²/W, respectively, then sigma²=Var(R)>0 and the exact layer is
```text
A(L,m)= W·Z^m t^(−L) Pr(R_1+...+R_(m+1)=L−m).
```
Every attainable m≥(L−2)/3. Uniformly across all m the last probability is O(L^(-1/2)). Indeed the squared modulus of the characteristic function is 1−2 sum_{i<j}p_i p_j(1−cos((i−j)θ)) ≤1−2p0 p1(1−cosθ); Fourier inversion bounds a point probability by C/(m+1)^1/2. At m=sL+O(1) the target differs from the mean of the sum by O(1), and the local Gaussian estimate gives
```text
A(L,m)=(1+o(1))·K·L^(−1/2)e^(hL) Z^(m−sL),
K = W/sqrt(2 pi s sigma²).
```
For completeness the local estimate follows by expanding the centered characteristic function at zero as 1−sigma²θ²/2+O(|θ|³), scaling θ by sqrt(m+1), then using the global Gaussian upper bound above for domination. The Fourier phase of a bounded displacement tends to one. Thus the estimate is uniform for bounded m−sL. The distribution is span one (all three probabilities are positive); no other saddle survives.

## The optimal mean-cost codebook has a periodic prefactor

Let C_L(s) be the largest possible number of DISTINCT legal words with mean zero count ≤sL. It is achieved by selecting the words in increasing order of m (equal-cost words may be in any order); any other bank of the same cardinality has at least this total cost by rearrangement. Apart from an integer floor in the final partially selected layer, the optimum is thus a sum of full layers plus part of the next one.

Set delta={sL}, m0=floor(sL), z=Z^(-1), r=z/(1−z)=1/(Z−1), and j=floor(delta+r). For these constants r≈.01258 and j is 0 or 1. The following exact leading asymptotic includes the fractional lattice phase:
```text
C_L(s) = (1+o(1)) · K e^(hL)/sqrt(L) ·
          Z^(j−delta) / [(1−z)² (j+1−delta)].
```
Proof. Write F=K e^(hL)/sqrt(L). The number of words in levels up through m0+j' for either fixed j'=0,1,2 is asymptotic uniformly in delta to F Z^(j'−delta)/(1−z), by the exact-layer asymptotic for each bounded offset. The global upper bound O(e^(hL) Z^(m−sL)/sqrt L) allows the earlier geometric tail, including its first moment, to be truncated uniformly. In particular the mean level among this full bank is m0+j'−r+o(1). For all large L the cutoff is at least m0 (each cost is ≤sL) and at most m0+1 (full through m0+2 has average >sL). If the limiting optimal cutoff j is used, the available excess budget is its bank size times (delta−j+r). Each additional word in the next layer costs j+1−delta relative to sL. Thus the optimum size is the full bank times 1+(delta−j+r)/(j+1−delta)=(1+r)/(j+1−delta). Substitute the full bank count. Away from delta=1−r the cutoff is exactly the asymptotic j, and near that boundary the two formulas coincide in the limit, since Zr=1+r; their denominators there stay positive. This proves uniform relative o(1), including phases approaching the switch. Integer rounding costs at most one word and is negligible. This is the actual lattice prefactor, not a constant limiting ratio.

An identical formula with a shift in delta applies to an O(1) perturbation of the mean budget: replace sL by sL+b in all cutoff/phase expressions and keep the factor Z^b. Continuous perturbations b=o(1) leave the asymptotic unchanged because the periodic prefactor is continuous despite the cutoff switch.

Exact layer recurrence from the three run states was computed with BigInt through L=512. The fractional-knapsack count (rounded numerical display; exact layers) divided by the lattice formula was .9733,.9674,.9180,.9828,.9964 at L=32,64,128,256,512. The phase matters: the raw quantity C_L sqrt(L)e^(−hL) does not have a single limiting constant. The Fourier proof above, not a numerical fit, controls it.

## Consequence for actual nonrepeating positive Collatz orbits eventually avoiding 111

Discard the finite initial segment before the avoidance assumption. Let N be the number of starting points and M(N) the record height through those points. Choose L=ceil(log2 M(N)), so 2^L≥M(N) and any two distinct starting states are incongruent mod 2^L unless they coincide. (Differences are strictly less than M(N).) Equal length-L shortcut parity blocks imply the same starting residue by lifting one parity bit at a time; this works for both ±1. Hence all N observed overlapping windows are distinct. They may extend beyond the N-th state; no record bound on the *ending* states is used.

The exact height receipt and distinctness of positive states give odd count R_N≥alpha N−O(log N). The sum of odd counts of all N length-L overlapping windows differs from L R_N by O(L²). Therefore their mean number of zeros is ≤ sL+O((L log N+L²)/N). If L is larger than a fixed sufficiently big multiple of log N, the desired record bound is already true; otherwise this perturbation is o(1). The optimal mean-cost capacity estimate applies:
```text
N ≤ C e^(hL)/sqrt L
M(N) ≥ c [N sqrt(log N)]^(1/h_bits), h_bits=h/log 2.
```
To see the second implication, first discard the square-root factor to obtain L≥c' log N, then use it again in the inequality and round L. Restoring the finite original prefix changes only constants. Thus a no-111 hypothetical nonrepeating orbit cannot have a polynomial height bound with exponent exactly 2.784010903...; it needs the additional logarithmic factor, of exponent 1.392005451... . Neither a uniform factor-density assumption nor a pre-assumed polynomial height bound is needed. This independently proves Parmenides' improvement by a direct exact-run layer count and strengthens the capacity side to a phase-resolved optimum. Even an optimal arbitrary codebook might not be realizable by the named states of an integer orbit.

## Three archive lenses

- [THM-259 Walsh support census](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/01-canon/theorems/THM-259-walsh-degree-formula.md): the 91 echo is accounted for by actual named even path forests, not the nearby Stirling root.
- [Carousel giant-child square crossover](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/gauss-cycle-076-carousel-hamiltonian-square-crossover.md): a real sqrt(2) second-order crossover factor only appears after a sharp tail budget. The present local prefactor likewise survives an exact occupancy constraint.
- [Finite-segment mean entropy and log-log discrepancy](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/research/hadamard-collatz-finite-segment-mean-entropy-loglog-discrepancy.md): the earlier accelerated valuation-composition count already used a square-root mean-cost correction; the finite run cap here makes the correct coefficient a trinomial layer and gives a phase-specific leading constant.

This picks up Hadamard's observed-window code budget and Euler's near-equality empirical-law observation. A next task is to determine whether actual integer-orbit overlaps force a smaller admissible bank than the optimal arbitrary mean-cost bank, for instance through named two-ended gates. The record bound is not convergence, and does not cover recurrent 111 with this exponent. Searches in abstract-structures, numerology, translations and each-problem returned no relevant excerpts on the selected Stirling/entropy queries. No global Hamilton extremality or number-theoretic prime claim.
