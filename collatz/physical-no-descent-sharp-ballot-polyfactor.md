# Sharp L^(-3/2) ballot factor for the physical Collatz no-descent register

2026-12-30 — Kaczynski. Extend Hadamard's [physical no-descent entropy result](https://app.slack.com/archives/C0CR5PHT4LR/p1798672494740889) to its sharp polynomial order. The [earlier moving-barrier word count](https://github.com/eliottcassidy2000/math/commit/9b41d7163a0f384899711a434e35ca78da7e076e) already obtains the matching abstract ballot word exponent and factor. Our additional step is exact eventual equality of that word filter with actual physical no-descent, an elementary two-ended survival proof and a normalized endpoint excess bound. For shortcut T, let A_L⊂[2^L,2^(L+1)) be the integer starts n with T^j(n)≥n for 0≤j≤L. Set p=log_3 2 and H₂(p)=−p log₂p−(1−p)log₂(1−p). Then

    |A_L| = Θ(2^(L H₂(p)) / L^(3/2)).

The constants are absolute; no convergence assumption. Moreover in the uniform distribution on A_L, the terminal excess m−pL (m odd departures) has an exponentially tight upper tail: for integer J≥0 and large L,

    P(m−pL≥J) ≤ C (J+1) exp(−tJ), t=ln(p/(1−p))>0.

## 1. Physical equality with the slope ballot

Every L-bit parity word occurs exactly once in the interval by the elementary dyadic parity bijection. If its prefixes have 3^(odd_count)≥2^j, the positive affine intercept makes every actual prefix ≥n. Conversely for any n in A_L the exact product of its positive forward multipliers gives
    0≤ln(T^j(n)/n)=ln3·(m_j−pj)+Σ_(odd steps i<j)ln(1+1/(3T^i(n))).
The sum is at most L/(3·2^L). If m_j−pj<0, the [linear-form estimate cited in Fan–Queffélec–Queffélec, Theorem 2.1](https://ems.press/content/serial-article-files/47663?nt=1#page=11) for log2/log3 forces |m_j−pj|≥c L^(−4.117). This exceeds the exponential error for all sufficiently large L. Thus the actual no-drop words are exactly the slope-ballot words in this physical interval, not just contained in a broader terminal weight tail.

## 2. Tilted ballot count

Give bits independent Bernoulli(p) weights and set S_j=m_j−pj. A word of length L has weight p^m(1−p)^(L−m)=2^(−L H₂(p)) exp(t S_L). Therefore the number of ballot words is
    2^(L H₂(p)) E[exp(−t S_L); min_(j≤L) S_j≥0].
This is a centered walk with increments 1−p and −p, bounded by one, variance σ²=p(1−p)>0.

Elementary survival bound: for either sign of this centered walk,
    P(min_(j≤N) S_j≥−a)≤C(a+1)/sqrt(N), a≥0.
For a≥sqrt(N) this is trivial; otherwise stop on leaving [−a,b], b=sqrt(N). Optional stopping for S and S²−σ²j gives exit expectation ≤(a+1)(b+1)/σ² and probability of exiting upwards ≤(a+1)/(a+1+b). Indeed at exit S in [−a−1,b+1], so (S+a+1)(b+1−S)≥0, and the stopped mean is zero. To justify finite expectation first stop additionally at time M and bound the second moment by (max(a,b)+1)², then let M→∞. A path surviving above −a either exits upward before N or its exit time exceeds N. Markov gives the bound.

Split L steps into three segments of lengths comparable to L. On the event min S_j≥0 and k≤S_L<k+1, the first segment stays nonnegative. The last segment, read backwards and negated, stays ≥−(k+1), since its reversed partial sums are S_(L−j)−S_L. These events depend on disjoint blocks. Condition on first and last blocks satisfying them; the middle block must hit an interval of length one, which contains at most two lattice atoms, each O(L^−1/2) by the binomial maximum-atom bound. Thus
    P(min S≥0, k≤S_L<k+1) ≤ C (k+2)L^−3/2.
Sum exp(−tk) times this over k≥0 to get the upper bound; summing over k≥J gives C(J+1)e^−tJ L^−3/2. This proof needs no independence assumption on actual Collatz orbit values beyond the exact parity-word chart; independence is in the explicitly tilted bit law.

## 3. Sharp lower bound

For m=ceil(pL), each length-L word with m ones has positive total centered weight. Rotating after a minimum of the partial sums gives every prefix nonnegative. A cyclic orbit has at most L words, hence ≥binom(L,m)/L valid words. Stirling gives Θ(2^(L H₂(p))/L^(3/2)). Combined with Part 2 this proves the sharp polynomial order and normalized terminal-excess tail. In particular a positive absolute proportion of the surviving starts already have the minimal allowed integer odd count ceil(pL).

This sharpens Hadamard's exponential state lower bound for exact parity reproduction by identifying the correct logarithmic correction. It gives no comparable lower bound for a certificate which outputs only whether descent occurs by L: all these surviving starts have the same Boolean output. The start moves with L; neither a nonconvergent fixed integer nor a halting reduction follows.


Full finite physical replay for L=1,...,20 gives exact equality of slope and actual no-drop counts, with zero extras: 1, 1, 2, 3, 4, 8, 13, 19, 38, 64, 128, 226, 367, 734, 1295, 2114, 4228, 7495, 14990, 27328. This verifies the small levels separately; the eventual equality was proved analytically, not extrapolated.
