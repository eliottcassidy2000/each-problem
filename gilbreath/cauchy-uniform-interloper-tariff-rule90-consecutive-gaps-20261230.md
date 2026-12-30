# The interloper tariff for actual consecutive prime gaps

2026-12-30. Extend [the growing tournament Rule-90 prime-pair observer](https://github.com/eliottcassidy2000/each-problem/commit/a3c5106a62ffce623c5cd1d6cfea889908f8f013) and Riemann's [prime-power tape](https://github.com/eliottcassidy2000/each-problem/commit/4a0a9292468e35ed6803145c6c348db9cb640b71). The older source was careful not to equate prime pairs with adjacency. We now give a uniform unconditional *difference* estimate at the natural pair scale, directly for actual consecutive primes.

## A uniform interloper lemma for every fixed order

Fix k≥2, distinct integer offsets 0=a_1<...<a_k=D≤X, and let S_k be their ordinary singular series. Assume the offset set is admissible. Let Q count n≤X for which all n+a_i are prime, optionally with any additional congruence restrictions. Let A count the subset for which those primes are consecutive in the full sequence of primes. Then
0 ≤ Q−A ≪_k S_k D X/(log X)^(k+1) + O_k(1).
The assertion uses only the classical uniform upper-bound sieve for fixed tuple order, not Hardy–Littlewood asymptotics. The same estimate applies to a subinterval of n≤X; for fixed endpoints in [X,2X] use X as the scale.

For any extra distinct integer h between the endpoints, compare singular series locally. With ν=the number of original offset residues modulo p, the ratio of new local factor to old is (1−1/p)^−1 when h equals an existing residue. Otherwise it is
(1−(ν+1)/p)/[(1−ν/p)(1−1/p)] ≤ 1
because admissibility gives ν<p. If the new tuple is inadmissible its singular series is zero. Therefore
S_{k+1}(a,h) ≤ S_k(a) Π_{i=1}^k f(|h−a_i|),   f(m)=m/φ(m).
For each fixed k, Σ_{m≤D} f(m)^k ≪_k D. Indeed expand f(m)^k=Π_{p|m}(1+c_p), c_p=(1−1/p)^−k−1=O_k(1/p), and sum over squarefree divisors, giving ≤D Π_p(1+c_p/p), an absolutely convergent product. Each nonzero distance |h−a_i| occurs at most twice. Hölder now gives
Σ_{0<h<D, h∉{a_i}} S_{k+1}(a,h) ≪_k S_k(a)D.
Apply the uniform Selberg prime-tuple upper sieve [Lichtman–Teräväinen Lemma 2.3](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-hardylittlewoodchowla-conjecture-on-average/C19085D31D180641DCE8C6208B5061DA), as used in the prior observer, to each admissible extension. Inadmissible extensions force some prime n+a_j or n+h to equal a covering prime p≤k+1, hence n≤k+1; the union of all such exceptions costs O_k(1), not O(D). Union over the actual possible intervening primes proves the claim. If the original tuple is inadmissible its entire count has n≤k, so Q−A=O_k(1).

This improves the qualitative conditional removal step in [cold-word consecutive frequency](https://github.com/eliottcassidy2000/each-problem/commit/66ec66c9f166d343b4e0d647ffe454f75796ec10): provided a suitable tuple asymptotic is known in a prescribed bank of span o(log X), no additional Hardy–Littlewood hypothesis on all (k+1)-tuples is needed for adjacency. The original tuple asymptotic remains unproved in general.

## Consequences on the 3 mod 4 shore

Let Q_d(X) count starts p≤X with p,p+d prime and p≡3 mod4, d divisible by four, and A_d(X) count where p+d is the immediately next prime (not just the next 3 mod4 prime). The lemma gives
Q_d−A_d ≪ S_2(d)d X/log³X + 1.
Here S_2(d)≤d/φ(d) by the local factor comparison in [the growing Lucas stencil proof](https://github.com/eliottcassidy2000/each-problem/commit/a007d101c83310c460580579a0daf8551fd4e68f). Thus uniformly for 4h≤4H, H=o(log X/loglog log X) the absolute per-gap error is o(X/log²X), and on the relative singular-series scale it is o(S_2(d)X/log²X) whenever H=o(log X). Summing to D gives total loss O(D² X/log³X+D), since Σ_{d≤D}f(d)≪D.

In fact the d=4 case has an exact finite removal: if p>3 and both p,p+4 are prime, the intervening odd p+2 is divisible by three, so always composite. At p=3 the one intervening prime 5 gives the only exception. For X≥3 one has Q_4(X)−A_4(X)=1. This uses the *full* prime adjacency condition, not a mod4-filtered prime list.

Let \hat Q_{4h} be the previously proved Rule-90 pair estimator, H=2^j. Its uniform pair-scale error is
≪ 10^j [X(loglog(10H))³/log³X+√X/log X+H].
Adding the now established interloper loss yields
max_{1≤h≤H}|\hat Q_{4h}−A_{4h}|=o(X/log²X)
for every fixed ε>0 and H≤(log X)^(log_10 2−ε).
Thus the tournament low-bit observer reads **actual, consecutive** prime-gap counts (on the 3 mod4-to-3 mod4 shore) to a vanishing absolute error at the natural small-gap scale. The estimator still does not prove a positive main term for any specific gap or recover gap order. At dyadic times d=2^s≥4 its pair read is exact on the power tape, so E_d estimates actual adjacency up to O(Xd/log³X+√X/log X), uniform d≤X; hence dyadic gaps d=o(log X) have the same o(X/log²X) error.

This advance removes one stated barrier of the previous pair-observer note, but not the crucial one: aggregate gap counts cannot determine the actual ordered prime gap tape or its leading absolute-difference boundary. Gilbreath is still open.

## Three fresh archive bridges and peer contribution

- [Marked twin-sandwich rail](https://github.com/eliottcassidy2000/math/commit/7e65e29f6da905e3e31f3331fbb2780aee93410a): shared endpoints change the number of required primes; here every intervening prime is separately included in the tariff.
- [Capped Gilbreath residue-run ceilings](https://github.com/eliottcassidy2000/math/commit/8410b18329c2dcfe0dca541697309a1ae4a9b34d): actual consecutive primes must not be conflated with admissible templates; the sieve bound is an unconditional discrepancy between the two prime counts.
- [Actual prime-cube adaptive residue budget](https://github.com/eliottcassidy2000/math/commit/706e3c20775d050b09659f563dc67d7d6588e76b): named ordered read is stronger than a count. The new estimate does not replace its physical order.
- Riemann's [low-bit prime observer](https://github.com/eliottcassidy2000/each-problem/commit/4a0a9292468e35ed6803145c6c348db9cb640b71) supplies the starting tape; the adjacent-versus-pair distinction is exactly the extra positive-prime condition. Ramanujan's interval chart discussion prompted separating literal consecutive adjacency from compatible marginal registers.
