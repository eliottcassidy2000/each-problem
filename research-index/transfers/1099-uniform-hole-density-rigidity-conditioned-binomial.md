# Pass 1099 — Uniform missing-edge symmetry law, from one hole to dense partial tournaments

Source [Kind-Pasteur March 22 S20br](https://github.com/eliottcassidy2000/math/commit/d76cbb5789ea223d2b6ac61e33da4916562fe8bf), index 835/raw 836. The archived final clean Burnside formula is correct: every even vertex cycle produces a reversed diameter pair, so no fixed tournament, while all odd cycles contribute one free orientation per pair orbit. Its intermediate printed "iff has a 2-cycle" is false (a 4-cycle swaps its two diameter endpoints after two steps), and the reported "No counterexamples" is printed even though the output lists seven counterexamples. The final theorem and final sequence are nevertheless correct and match [our signed repair](https://github.com/eliottcassidy2000/each-problem/commit/61f2d766beae5b846e0072706cce86f82ca5c0cd).

This suggests an exact minimum missing-pair tariff for any symmetry σ. Every even vertex cycle of length l forces its l/2 diameter pairs to be missing. These are exactly the negative monodromy orbits, so the minimum number of holes needed to realize σ as an automorphism is half the number of vertices in even cycles of σ. Every larger realizable count is obtained by adjoining entire positive orbit lengths from the cycle partition. In particular "any even cycle" is the sharp obstruction at k=0, not "any transposition".

## Uniform density upgrade of the rare-symmetry result

Let M=binom(n,2), d=n−2, F=binom(n−2,2). Choose exactly k missing pairs uniformly, then fair independent orientations elsewhere. Fix any ε>0 and allow 1≤k≤(1−ε)M, including growing k and constant hole density. Put
```
ρ=k/M,
γ=ρ²+(1−ρ)²/2,
q=ρ²/γ.
```
Then the probability of nonrigidity and expected number of nonidentity automorphisms are both asymptotic, uniformly in this range, to
```
T(n,k) ~ k γ^(n−2) exp(−4(q−ρ)²/[ρ(1−ρ)]).
```
Here T is the exact normalized transposition fixed-count sum from pass1098. Conditional on nonrigidity, with probability 1−o(1) the entire automorphism group is C2 swapping a missing-pair twin pair. In the uniform unlabelled class measure the nonrigid probability is asymptotic to 2T. This crosses from sparse to macroscopic erasures without any new dominant automorphism type throughout the stated range. The very sparse **present-edge** range ρ→1 is excluded; the proof genuinely needs a fixed distance from that endpoint.

### Conditioning calculation

Start with independent holes of probability ρ, each other orientation occurring with probability (1−ρ)/2; condition on exactly k holes to recover the desired ensemble. For a particular transposition, its diameter pair must be absent (probability ρ), and every other incidence-pair must agree (probability γ). The external edges are unconstrained. Consequently the iid fixed probability is ρ γ^d. This is the same exact conditioning route noted independently by Ramanujan during the discussion.

Conditional on that transposition, the total hole count Z is a sum of independent random variables
```
Z = 1 + Bin(F,ρ) + 2 Bin(d,q).
```
Therefore after conditioning on k holes,
```
T(n,k)= k γ^d · P(Z=k)/P(Bin(M,ρ)=k).
```
This identity is exact, not an independence approximation inside the fixed-total ensemble.

If ρ stays in a compact subinterval of (0,1), the variance of the F-edge binomial is Fρ(1−ρ)~Mρ(1−ρ), whereas the d-edge binomial's random fluctuation is O_P(sqrt(n)). Since k=Mρ and F=M−2d−1, the displacement from the first binomial's mean at the proposed value k−1−2Bin(d,q) is
```
2d(ρ−q)+(ρ−1)+O_P(sqrt(n)).
```
Stirling's formula for the binomial pmf at a bounded standardized displacement gives the normal-density penalty relative to the central probability for Bin(M,ρ). Its exponent converges to
```
−[2n(ρ−q)]²/[2 Mρ(1−ρ)] = −4(ρ−q)²/[ρ(1−ρ)] + o(1).
```
A bound C/sqrt(Mρ(1−ρ)) on the binomial pmf gives uniform domination, so averaging over the small auxiliary fluctuations preserves the limit. Stirling and the domination bounds are uniform on compact density ranges.

If ρ→0 but k→∞, the binomial mean Fρ~k diverges. The deterministic displacement O(nρ+1)=o(sqrt k); also E Bin(d,q)=O(nρ²)=o(sqrt k), since γ stays bounded below. Thus by Markov the random shift is o_P(sqrt k). The same local Stirling comparison and uniform maximum pmf bound show that P(Z=k)/P(Bin(M,ρ)=k)→1. The displayed Gaussian factor tends to one in this case. For bounded k use the exact finite-sparse formula T∼k2^(−n+2), which agrees with kγ^d times this factor. A subsequence argument (every density subsequence has a further subsequence tending to zero or a positive limit ≤1−ε) makes these asymptotics uniform.

Two useful explicit subregimes:
- k=o(n^(3/2)): T∼k2^(−n+2)e^(−4k/n).
- k/n^(3/2)→κ in (0,∞): T∼k2^(−n+2) exp(−4k/n+4κ²). The positive constant arises from the second-order match probability log(2γ)=−2ρ+ρ²+O(ρ³), not from the macroscopic Gaussian conditioning penalty (which still tends to one here).
For fixed density ρ the Gaussian penalty remains nontrivial. At ρ=1/3 all three states are equiprobable, q=ρ, so the penalty is exactly asymptotically one and the exponential base is 1/3.

### Exponential control of every other symmetry

Set p_*=max(ρ,(1−ρ)/2). For any signed pair orbit of length L, its iid fixed probability is at most p_*^(L−1): all allowed constant-state choices have total initial probability ≤1, with the remaining L−1 factors bounded by p_*. Twisting signs or forcing a missing diameter can only reduce that bound. Thus a permutation with o unordered pair orbits contributes at most p_*^(M−o) in the iid model. Conditioning on the binomial count multiplies by at most O_ε(n) (central binomial mass at its integer mean is ≥c_ε/n, also for k=1). For a permutation moving s vertices, the deficit M−o≥s(2n−s−2)/4≥s(n−2)/4, because at most s/2 touched pairs are fixed as swapped diameters and every other touched orbit has length≥2. For bounded support, any permutation other than identity or a transposition has vertex-cycle deficit ≥2, giving the stronger lost orbit bound 2(n−s) from fixed-to-moved edges.

On the full compact density interval [0,1−ε], p_*≤c_ε<1, γ≥1/3, and p_*²/γ≤r_ε<1. Choose an integer support cutoff S so large that c_ε^(S/4)<1/3. The sum over s≥S is bounded by a geometric series with terms O(n) [n c_ε^((n−2)/4)]^s, exponentially smaller than γ^n (increase S slightly for strict margins). For 2<s<S, the number of permutations is polynomial, and the loss ≥2(n−S) gives a bound O(n^S p_*^(2n)) uniformly. This is exponentially smaller than γ^n by r_ε<1. Thus the normalized sum of every nontransposition nonidentity fixed count is O_ε(e^(−c n)T), for some c>0 after absorbing polynomials. Since two distinct transpositions generate a nontransposition, the exceptional stabilizers have negligible expectation as well as probability, as in pass1098. This proves the group statement and the unlabelled factor two.

## Replay of the exact and limiting formulas

The exact transposition polynomial from the earlier transfer was evaluated in log arithmetic at n=50,100,200,400,800 and k∈{1,10,n,floor(n^1.5),floor(M/3),floor(.75M)} (30 diagnostics). Ratio of exact to asserted leading expression at n=800:
```
k=1       1.005019
k=10      1.005018
k=n       1.004991
k=floor(n^1.5) 1.004277
ρ≈1/3     0.997512
ρ=.75     1.000437
```
These numerical diagnostics are not the proof; the conditioning and uniform support-loss arguments are. The exact prior coefficient replay tested the signed partition formula versus named pair orbits.

Archive lenses:
- [Hardy marked Burnside support deficit](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/research/hardy-crypto-note-131-a000568-asymptotic-marked-burnside-correction.md) supplies the pure tournament odd-cycle comparison.
- [Pinned reader rigidity and orbit tilt](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/05-knowledge/results/a000568_pinned_reader_rigidity_poisson_and_orbit_tilt_20261211.md) distinguishes conditional labeled and class-weighted laws; here the leading group is C2 rather than C3.
- [Lagrange's plasma variable tilt](https://github.com/eliottcassidy2000/math/blob/541c0273fe9ec84cadd36f89228c03c63312cfe3/research/lagrange-plasma-variable-tilt-least-miss-bound.md) supplies the variable-tilt lens: an iid model and an exact-total model require their own correction.
- [Corrected signed sparse-hole transfer](https://github.com/eliottcassidy2000/each-problem/commit/61f2d766beae5b846e0072706cce86f82ca5c0cd) contains the finite coefficient and the exact marked one-hole count.

Next: in the regime ρ→1, analyze competition of isolated vertices, missing-pair twins, and large disconnected components of the sparse oriented graph. There is no claim here that isolated swaps dominate in that range, and no automorphism-tower or unrestricted tournament-count conjecture is solved.
