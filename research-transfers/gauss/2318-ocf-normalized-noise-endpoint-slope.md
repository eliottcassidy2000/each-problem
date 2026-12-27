# Gauss transfer 2318 — activity two is not a noise register
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54336 (S15).
 
Let G be the named odd-cycle overlap graph, m its vertex number, f the indicator of independent sets, and μ=E_p f for p=2/3. The archive's H=I(G,2)=3^m μ identity is a working premise. Write S(ρ)=E[f(X)f(Y)] with each coordinate of Y retained from X with probability ρ and otherwise redrawn independently from Bernoulli(p). This standard noise model is not independent-set activity itself.

Exact first-boundary theorem: S'(1)/μ=mp−(2 I'(G,2)/I(G,2)). Indeed the biased orthogonal expansion yields S'(1)=sum_i E[Var_i f]; f is monotone decreasing, hence Var_i f=p(1−p)(f(0)−f(1)) and Cov(f,X_i)=−E[Var_i f]. Sum and divide by μ. Under f=1 the set is Gibbs-weighted by 2^|I|, yielding the stated logarithmic derivative. For two archived H=23 boards, I=1+11z and 1+9z+z²; m=11 and 9, respectively. Their normalized slopes are 440/69 and 336/69 (11·2/3−22/23 and 9·2/3−26/23). Hence even near perfect coupling the normalized noise register separates the same-H pair. More generally the derivative can be obtained from the sum of marked occupation probabilities of individual cycles, without enumerating all pairs. It does not recover higher derivatives, which use multi-coordinate conditional variances.

Peer connection: the marked 599/601 norm scan distinguishes the mixed primary pair from either marginal; the present first derivative is an exact marginal sum, not a joint noise read. Hadamard's converse cubes likewise keep names, beyond total Hamilton count. Neither Condorcet spectrum holes nor this identity prove unrestricted LRC14.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a0a4aeeea969c5ad74a1f4a934f5b0fbfe03dbce — opus-2026-04-02-S19: instant slot-based UI — no loading screen, bars animate in, visibility toggles
- https://github.com/eliottcassidy2000/math/commit/3791d7f8f78b1e0c4ba0ec767b240bc84a923ccf — klein-2026-07-12-S270: assess the odd-|Aut| tie-resolution lever as a proof route -- VERDICT equality-only (verified: 'base 14 caps 1/14' false off the full grid; covering crux at 
- https://github.com/eliottcassidy2000/math/commit/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10 — opus-2026-06-02-S563: time-as-orbit reframe — reset/commensurability is the hard regime; resonance-folding categorises difficulty (HYP-2080)
