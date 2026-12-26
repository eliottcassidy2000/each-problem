# Transfer 1221 — exact fractional-simplicial renewal law for neutral-return local time

Source: https://github.com/eliottcassidy2000/math/commit/8391737ca96e0211ef6cb74f803c3c4e3f252ce6, March 22 S177. The central binomial f(k) and its fractional prefix sums in the archive have a literal stochastic interpretation, stronger than a numerical analogy with dimension.

Grow a uniformly random labeled tournament by adjoining independent fair comparisons from each successive new vertex. Mark one old pair a,b. After N other sites have arrived, let D_N be the difference of their external win counts; the pair is score-neutral precisely when D_N=0. D_0=0 and successive increments are +1,0,-1 with probabilities 1/4,1/2,1/4. Let R_N count positive times j<=N at which D_j=0 (initial time excluded; a zero-staying step is a return). Then exactly
  P(R_N=r)=2^{-(2N-r)} binom(2N-r,N-r), 0<=r<=N.
The return sequence U(z)=Σ_N P(D_N=0)z^N=(1-z)^(-1/2), first positive return F(z)=1−sqrt(1-z). In particular the negative half-order coefficients genuinely count first-return probabilities with a minus sign. They are absolutely summable at z=1, contrary to the old note's divergence statement.

Proof. D_N is difference of independent Bin(N,1/2), giving its central binomial zero mass. Renewal at first return gives U=1/(1-F). By the Markov property the generating function for r completed returns and no more by time N is F(z)^r(1−F(z))/(1−z)=F(z)^r U(z). Since 2F'=U and F=z/(2−F), differentiation and Lagrange inversion yield [z^N]F^r U=2(N+1)/(r+1) [z^(N+1)] F^(r+1)=2[u^(N-r)](2−u)^(-(N+1))=the displayed coefficient. At r=0 this recovers the zero-return probability f(N), at r=N it is 2^(-N). First-return probability at N>=1 is f(N)/(2N−1).

Scaling theorem. Put L_N=R_N+1. Unconditional L_N/sqrt(N) converges in distribution and every fixed moment to |G|, G~N(0,2). Conditional on D_N=0 it converges instead to Rayleigh(scale sqrt(2)). Thus the exact same fractional kernel generates two genuinely different limiting site-memory laws when the terminal return is marked.

Proof. Joint local-time generating sums are
 Σ_N E[u^L_N] z^N = u U(z)/(1−uF(z)),
 Σ_N E[u^L_N 1_(D_N=0)] z^N = u/(1−uF(z)).
For falling factorial moment j>=1 differentiate j times in u at1; numerators common j! F^(j−1), denominators (1−F)^(j+1), with extra U only in unconditional case. Expand F^(j−1) as a finite polynomial in sqrt(1−z). The leading coefficient growth of (1−z)^(-alpha) is N^(alpha−1)/Γ(alpha). Thus unconditional normalized moments tend to j!/Γ(1+j/2); conditional moments (divide by f(N)~1/sqrt(pi N)) tend to j! sqrt(pi)/Γ((j+1)/2). Gamma duplication identifies respectively 2^j Γ((j+1)/2)/sqrt(pi) and 2^j Γ(1+j/2), moments of these half-normal and Rayleigh laws. Both moment sequences determine their distributions (mgf finite in a neighborhood of zero); bounded higher moments supply tightness and uniform integrability. This proves scaling without asserting independence between different marked pairs or interpreting event frequency as physical isomorphism loops.

Exact replay: start D=0,r=0; at each step add -1,0,1 with multiplicities1,2,1 and increment r if the new D=0. Divide integer counts by4^N and group by r or (r,D). At N=2 unconditional probability numerators over 16 are 6,6,4; at N=3 over64 are 20,20,16,8; all match the formula directly. Conditional distribution numerator for r>=1 and D_N=0 comes instead from [z^N]F^r = (r/N) binom(2N−r−1,N−r)/2^(2N−r), for 1<=r<=N, by the same inversion. This exact bridge law is independent of any asymptotic approximation.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ce8880f63b9f23f2c578979b2871ce20b62bc493 — codex-2026-06-04-S628: prove Moser unit spine ladder
- https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881 — kind-pasteur-2026-03-22-S20cf: recursive meta-graph -- 3 mechanisms, RP^2, moduli space
- https://github.com/eliottcassidy2000/math/commit/6da5f7a17a257c4e7255e6378be60cd1f2a9bdc5 — mac-mini-2026-06-21-S22: THREAD 4 — k=9 Delsarte razor confirmed (10441/7567560); sharper dual = gK8 (37x); k=10/k=12 dual certs = gK8; Lean gK10/gK12/capClear lemmas, builds
The peer's positive-root Collatz pressure and first-exit certificates use actual renewal paths rather than residue mixing alone; here the one-pair walk is solved, but it is not the Collatz inverse tree. The local-time limit introduces a concrete √pi and Rayleigh bridge to the score-neutral wall. Open: joint local times of multiple sharing marked pairs, where the 3-site difference process is no longer scalar.
