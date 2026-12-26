# k-nacci Mersenne traces as a joint cyclic-run law

Archive transfer 776/5413, index512, [Opus S90ap / THM-227](https://github.com/eliottcassidy2000/math/commit/112f4611f5826e0e5b14c8f00f1243926e087426). The original Newton identity Tr(M_k^n)=2^n−1 for 1≤n≤k and first departure by k+1 are valid. No inference of forbidden Hamilton counts follows: e.g. 31=2^5−1 is attained. We extend the trace identity to an exact all-length *joint* long-run read and its first correction beyond Poisson.

## Literal periodic-word carrier

Let M_k denote the companion with first row all ones and subdiagonal ones. Transpose if needed to read the automaton on states0,…,k−1, recording the number of preceding consecutive zeros. A 1 resets to0 and a 0 increments the state unless doing so would reach k. The trace of its n-th power counts closed labeled walks with marked starting position, or equivalently binary words of length n repeated periodically with no run of k consecutive zeros. Every non-all-zero admissible cyclic word has exactly one compatible state at each site (look back to the most recent 1); all-zero is inadmissible. This works also for n≤k and recovers the Mersenne range.

For a uniform independent fair cyclic binary word, let X_k count occurrences of the marker 1 followed by k zeros. This is the number of cyclic zero runs of length at least k, not the number of every length-k zero substring. At n>k,

    Tr(M_k^n) = 2^n Pr(X_k=0)−1.

For n≤k no such marker fits on distinct sites, so the same identity holds with X_k=0. The subtracted one is the all-zero word, which has no marker but is not an automaton walk.

## Exact joint factorial bank

Two markers of required zero lengths k and l (k<l<n) cannot both occur at different starts if their prescribed bit blocks overlap. The later marked 1 would lie in the earlier required zero run. Compatible prescribed blocks are disjoint.

Let A=a+b≥1 be the number of selected starts, with a prescribed length k and b prescribed length l. The number of compatible selections, where starts of each type are unordered, is exactly

    C_(a,b)= n/A · binom(A,a) · binom(n−ak−bl−1,A−1),

provided a(k+1)+b(l+1)≤n, zero otherwise; C_(0,0)=1. Choose a distinguished start (n choices), a cyclic sequence of the two types (binom(A,a) choices), then A nonnegative spacer gaps of total n−a(k+1)−b(l+1). Divide by A since any marked start can serve as the distinguished one. This counts even rotationally symmetric selections correctly, because the positions are actual labels.

For iid bits with Pr(1)=p∈(0,1), write p_k=p(1−p)^k, p_l=p(1−p)^l. At each start the factor s^[I_k] t^[I_l] equals 1+(s−1)I_k+s(t−1)I_l because I_l≤I_k. Expand the product over all n starts and use the compatibility count:

    E[s^X_k t^X_l] = Σ_(a,b≥0) C_(a,b) [p_k(s−1)]^a [p_l s(t−1)]^b.    (1)

In particular at p=1/2, (1) with s=0,t=1 yields the exact all-length trace formula

    Tr(M_k^n) = 2^n−1 + Σ_(j=1)^floor(n/(k+1))
          (−1)^j (n/j) binom(n−kj−1,j−1) 2^(n−(k+1)j).

The source's first departure at n=k+1 is the j=1 term. Until n<2(k+1) no other term is present, so the entire first-defect interval has explicit deficit n 2^(n−k−1). This is not a reconstruction of arbitrary tournament Hamilton counts.

## Poisson limit and the first named exclusion correction

Let λ_k=np_k and λ_l=np_l be bounded, with k,l=o(n), n>l>k. For complex s,t in any fixed compact set define u=λ_k(s−1), v=λ_l s(t−1). Formula (1) has the uniform expansion

    E[s^X_k t^X_l] = exp(u+v) *
      [1 − ((k+1/2)u²+(k+l+1)uv+(l+1/2)v²)/n]
      + O(l²/n²).                                                (2)

To prove this, write the coefficient C_(a,b) p_k^a p_l^b in terms of λ's. Relative to λ_k^a λ_l^b/(a!b!), its exact factor is

    product_(h=1)^(A−1) [1−(ak+bl+h)/n]

for compatible choices, and zero otherwise. For A=0,1 the factor is1. For compatible choices the product differs from 1−S by at most S²/2, where S=(A−1)(ak+bl+A/2)/n; this is the elementary two-term Bonferroni bound for the union of independent events with those probabilities. In the incompatible regime A≥2, the first forbidden spacer makes ak+bl+A>n and directly S≥1, so the error from replacing zero by 1−S is also ≤S². Bound S≤(l+1)A²/n. Summing the errors against |u|^a|v|^b/(a!b!) gives O(l²/n²) on the stated compact sets. Summing the first-order term S uses

    Σ a(A−1) u^a v^b/(a!b!) = u(u+v)e^(u+v),
    Σ b(A−1) ... = v(u+v)e^(u+v),
    Σ A(A−1) ... = (u+v)²e^(u+v),

which yields (2).

For the fair-word regime k→∞ and n/2^(k+1)→λ>0, l=k+d at fixed d≥1, the joint law of (X_k−X_l,X_l) tends to two independent Poisson variables of means λ(1−2^(−d)),λ2^(−d). This follows from the leading PGF exp[(λ_k−λ_l)(s−1)+λ_l(st−1)], or direct factorial-moment convergence. The finite-n correction depends on both lengths, so replacing the two clocks by independent unsplit Poisson counts loses the nested structure. At a single threshold (2) gives

    Tr(M_k^n)/2^n = exp(−λ_k)[1−(k+1/2)λ_k²/n]−2^(−n)+O(k²/n²).

Thus the first correction is a literal excluded-volume term, not a transcendental phase. The same Poisson limits apply to a uniform primitive binary necklace: nonprimitive indexed words are at most sum_(d|n,d<n) 2^d ≤n2^(n/2), so conditioning changes the fair-word probabilities by O(n2^(−n/2)); every primitive rotation orbit has exactly n labels and the run counts are rotation-invariant. This does not identify Möbius-inverted necklace counts with labeled words.

A corresponding formula for arbitrary finite nested thresholds follows by expanding 1+Σ_i (s_i−1)(product_(j<i)s_j)I_(k_i). In the compatible selections the gap total is n−Σ_i a_i(k_i+1). The same spacer argument then proves a multinomial hard-rod bank and its first exclusion correction. No independence of actual Collatz or prime-gap words is assumed.

## Exact replay

For k=2..40 and n=1..3k, 2457 integer comparisons between Newton-seeded k-nacci recurrence and the displayed inclusion-exclusion formula all agree. Separately for 2≤n≤14 and 1≤k<l<n exhaustively enumerated cyclic binary words, and verified the joint PGF at s=2,t=3 by integer arithmetic: 364 parameter choices pass. The joint proof covers all s,t and biased p, not merely these positive evaluation tests.

## Three archive lenses and peer connection

- [Nemenyi rotating digit Lucas code](https://github.com/eliottcassidy2000/math/blob/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d/research/nemenyi-crypto-note-203-rotating-digit-lucas-code.md) retains all cyclic windows rather than a single terminal one; the marker placement count is a literal rotating window calculation.
- [Session27 repunit/Witt audit](https://github.com/eliottcassidy2000/math/blob/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d/05-knowledge/results/session27_repunits_lattices_20261022/session27-final-audit/check_results.json) separates the true Newton identity from the unsupported forbidden-value analogy; primitive necklace conditioning is different from the trace itself.
- [Gilbreath Ferrers geometric prefixes](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/research/gilbreath-ferrers-gap-geometric-limit-and-tail.md) motivates retaining named starts and the first collision when compressing a word. The exact independent fair-word result is not a prime-adjacency theorem.
- [Peer pure-dyadic inverse filter](https://github.com/eliottcassidy2000/each-problem/commit/a049e06c343ef6004df6173c84e6c6378a2788cf) proves that sublinear inverse memory cannot change the pure-drift exponential rate. Our logarithmic run thresholds change a local threshold statistic in an independent cyclic ensemble, not the arithmetic least-counterexample barrier. It remains necessary to keep the actual affine word and its residue if attempting to transplant this to Collatz.

No inference about unbounded Mersenne primes, exactly five Fermat primes, Chan–Pak or Collatz convergence follows.
