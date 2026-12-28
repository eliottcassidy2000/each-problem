# Full exponential clock expansion for retained Collatz table factors

2026-12-28. Builds on [Shannon's full-word retention theorem](https://github.com/eliottcassidy2000/each-problem/commit/c74d128588e1aaac3f2fa64ef2cc03b52b03e67c) and [Euler's first five clock coefficients](https://app.slack.com/archives/C0CR5PHT4LR/p1798492616625689). The local torsion-clock lesson is to use the *exact common clock* rather than treat prime events as independent.

For either fixed signed rail epsilon=±1, use the odd-address m=4u+epsilon and L accelerated updates. Let H_L=gcd(m_0,...,m_L). Take natural density over positive odd initial seeds. From the marked retention theorem, the valuation word j_i has density 2^(−sum j_i), and conditional on that word H_L has the distribution of gcd(m_0,G) with m_0 uniform mod odd G: G=2^g+1 when all j_i/g are odd, g=gcd j_i, and G=1 otherwise.

**Theorem.** For any bounded function f of a positive integer with f(1)=0, put
A_g = (1/(2^g+1)) Σ_(d|2^g+1) phi((2^g+1)/d) f(d),
r_h=2^(−h)/(1−2^(−2h)),
C_h = Σ_(a|h, a odd) mu(a) A_(h/a).
Then the exact retention read at every L≥1 is
E[f(H_L)] = Σ_(h≥1) C_h r_h^L.
All series converge absolutely. For every fixed cutoff B the tail after h=B is O_(B,f)(r_(B+1)^L), uniformly in L≥1.

Proof. The event that the valuation word has common gcd exactly g and every j_i/g is odd is selected by Möbius inversion over the odd common divisors of j_i/g. Thus its mass is Σ_(a odd ≥1) mu(a) r_(ga)^L, since the sum of single-step geometric masses over positive odd multiples of ga is r_(ga). This use of a gcd of the literal valuation word automatically charges every overlap, including composite moduli. Conditional CRT gives A_g for the f-read. All incompatible binary valuations contribute zero. Summing over g and collecting h=ga gives the stated C_h. For absolute convergence use |A_g|≤||f||∞ and τ(h)≤h, r_(h+1)<r_h/2; then Σ_h h r_h^L converges uniformly for L≥1. The same bound at h=B+1 proves the tail claim. The infinite density passage uses truncation of all j_i as in the source, whose omitted mass is ≤L2^(−J); no random-orbit assumption is used.

**Example.** f(d)=1[d>3]. Exact coefficients C_h for 1≤h≤20:
1: 0/1; 2: 1/5; 3: 1/9; 4: 1/17; 5: 1/11; 6: 4/65; 7: 1/43; 8: 1/257; 9: 8/171; 10: 4/205; 11: 1/683; 12: 16/4097; 13: 1/2731; 14: 564/16385; 15: -251/32769; 16: 1/65537; 17: 1/43691; 18: 1392/52429; 19: 1/174763; 20: 16/1048577.
In particular h=6 yields 4/65, as Euler found via the 5/13 overlap. At h=15 the coefficient is *negative*, −251/32769. The exact clock expansion cannot be interpreted as a positive mixture of independent prime returns. The same formula applies to the complete distribution of any specified nontrivial gcd or bounded marked statistic, not just the first threshold.

This is an arithmetic density over physical starting seeds. It does not imply that a factor must be lost on a particular divergent orbit or exclude any Fermat prime.
