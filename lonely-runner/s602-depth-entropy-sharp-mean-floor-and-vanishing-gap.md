# S602 transfer — exact fixed-mean entropy floor, two-runner optimizer, and vanishing tight/strict entropy gap

Read the [actual S602 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-covering-depth-collapse-family-s602.md). Its first-moment identity is exact. Its AP entropy minimization is conjectural; also p_0=0 can mean tightness or a counterexample, not tightness by itself. Here are two rigorous limitations on entropy as a classifier and one complete small-order optimum.

Use m>=2 distinct positive integer movers, h=1/(m+1), C(t)=number of danger indicators ||v_i t||<h, p the law of C, t uniform. Write H_2(x)=-x log x-(1-x)log(1-x) using natural logarithms.

## Sharp abstract fixed-mean bound

Every probability law on {0,...,m} with mean mu=2m/(m+1) has

    H(p) >= H_2(1/(m+1)).

Equality is attained exactly by the two support laws:
- support {0,2}, with mass 1/(m+1) at 0;
- support {1,m}, with mass 1/(m+1) at m.

Proof: entropy is strictly concave, so a minimum lies at an extreme point of the fixed-mean simplex. Every extreme point has support at most two (three positive masses permit a nontrivial two-sided mean-preserving perturbation). Since 1<mu<2, the endpoints are i=0 or 1 and j>=2. The upper mass theta=(mu-i)/(j-i) satisfies theta>= (mu-1)/(m-1)=1/(m+1); the lower mass satisfies 1-theta>=(2-mu)/2=1/(m+1). The two equality cases and strict concavity give the claim.

For actual distinct velocities m>=3 neither equality law is possible. Near t=0 all m indicators are bad. At the first exit t=h/max V, only the largest speed exits: all other first exits are strictly later and the largest's next entry is later since h<1/2. Thus both p_m and p_(m-1) are strictly positive, excluding both two-point minimizers. This does not supply a uniform quantitative improvement over the abstract entropy floor.

## Complete entropy optimizer for two movers
At m=2 the actual law has p_1>0 by the same first-exit argument. Hence equality in the bound iff p_0=0. Divide the two speeds a,b by their gcd. If both are odd then M=1/2, otherwise s=a+b is odd and M=(s-1)/(2s). To see the latter, a maximum below 1/2 must have opposing tent slopes tied, so t is a multiple of 1/s; the coprime pair reaches the central residue floor(s/2) by modular inversion. Therefore p_0=0 at h=1/3 precisely for the reduced pair {1,2}; hence the primitive AP is the unique entropy minimizer for two movers, with value H_2(1/3). No m>=3 entropy optimum is asserted.

## Tight and strict profiles have no dimension-uniform entropy separation
For a coupling of two depth variables C,C' on the same physical time axis, changing just one speed a to b gives C'-C in {-1,0,1}. Put epsilon=mu(D_a symmetric-difference D_b). Both directions of change have equal probability epsilon/2 because both danger sets have measure 2h. The chain rule and determinism of C' given C and its increment give

    |H(C')-H(C)| <= H(C'-C) = H_2(epsilon)+epsilon log 2.

This holds without any approximation or independence assumption. More generally when r speeds are replaced, the entropy difference is at most the sum of the respective increment entropies (the whole increment vector determines the new depth).

Apply this to V={1,...,m} (tight) and V'={2,...,m+1} (strict, by the [exact AP radius result](https://github.com/eliottcassidy2000/each-problem/commit/32e7b143aeefbe420edff637ddc7e916c136147f), M=2/(m+3)>1/(m+1)). With n=m+1 and h=1/n, D_1 is the arc (-1/n,1/n) modulo 1. The variable nt runs through exactly two periods over this arc; the overlap with D_n is therefore 4/n^2. Hence

    epsilon = 4/n - 8/n^2.

The strict bank's depth entropy differs from the tight AP entropy by at most H_2(4/n-8/n^2)+(4/n-8/n^2)log 2=O(log n/n). This is an actual all-height family, disproving any positive dimension-uniform entropy gap between tight and strict banks. It does not disprove pointwise AP minimization at a given m. It also shows why treating an observed entropy gap as a fixed discrete obstruction rank requires extra physical information.

The underlying observer is the marked time coupling, not a spectral or independence assumption. See also [exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md), [S601 independent certificate cost models](https://github.com/eliottcassidy2000/each-problem/commit/ab3503d6afa8b3c5508f60cbaa7f757f7b45f9ff), and [S558o exact even-fold conflicts](https://github.com/eliottcassidy2000/each-problem/commit/0dac92f72c6168dca00e37c9bdb48baf3bff6b2c). No unrestricted lonely-runner theorem follows.
