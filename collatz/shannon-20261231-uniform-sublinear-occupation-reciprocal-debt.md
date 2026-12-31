# Uniform sublinear occupation and bounded reciprocal debt for distinct odd Collatz paths

This extends [Lagrange's negative-tree correction product](https://github.com/eliottcassidy2000/each-problem/commit/3c2166e660a7b09a634f869d5dee024c90d956e8) and the earlier [fixed-residue ancestor count](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). Both accelerated odd maps T_±(v)=oddpart(3v±1), v positive odd, are treated. The minus map is on the magnitudes of negative Collatz states. Work with actual positive integer paths; the auxiliary Haar calculation is a finite residue counting device, not a random trajectory assumption.

**Theorem.** There are absolute constants epsilon>0 and C such that every finite sequence of pairwise distinct positive odd sites v_0,...,v_(L-1) following either T_+ or T_- has
  # {j: v_j<=X} <= C X^(1-epsilon) for X>=1.
For example epsilon= -log(beta)/(2 log 3)>0.0164 and C=6, where beta=3/[3(2^(3/2)-1)]^(2/3)<1. Consequently the sum of reciprocals of all sites in any such segment is at most C/epsilon, and both physical affine correction products have a universal bound independent of segment length. This does NOT give convergence, bounded excursions, or a nontrivial-cycle exclusion.

## 1. Exact unit inverse moment
On the 3-adic unit space with normalized Haar probability mu, an inverse step of exponent e>=1 has
  v=(2^e y ∓ 1)/3.
Require this v to be a 3-adic unit; y is already a unit. The forward map v→(3v±1)/2^e sends the entire unit space into units and scales additive Haar measure by 1/3; because domain and range use the same unit normalization, every nonnegative test function g satisfies
  integral_{y units with v unit} g(v) dmu(y) = (1/3) integral_{v units} g(v) dmu(v).
This equality is exact for either sign. Iterating and summing all positive integer exponent lists of length s, with total E and each inverse intermediate unit, gives for any real p>0
  integral sum_{admissible length-s inverse words} 2^(-pE) dmu(y) = [1/(3(2^p-1))]^s.
The sum converges by positivity/geometric series. The condition on a word depends only on y mod 3^(s+1): each inverse division by 3 lowers available precision by one.

Let E_s(y) be the minimum E over these admissible words, with infinity if none. By max <= lp norm and concavity of x^(1/p), p>1,
  integral 2^(-E_s(y)) dmu <= [1/(3(2^p-1))]^(s/p).
Therefore delta_s := 3^(s-1) integral 2^(-E_s) dmu <= beta^s/3 at p=3/2. Indeed beta<1 is equivalent to 2sqrt2-1>sqrt3. This is a deterministic bound on possible inverse labels, not an average assumption on physical positive integers.

## 2. Physical image and occupation count
For all but the first site of a trajectory, divisibility by 3 is impossible (3v±1 is a unit, dividing by two preserves this). Discard at most the first site and the last s sites of the finite distinct path. Applying T_±^s to every remaining site is injective because the endpoints occupy different indices of the given pairwise-distinct path; all s intermediate sites are units.

For any remaining site v<=X its actual s-step image y with exponent sum E satisfies
  y <= 3^s X 2^(-E) + (3/2)^s -1.
The additive term follows by summing the affine offsets, since each dyadic exponent is at least one; it can be omitted for the minus map. Also E>=E_s(y) since the actual word is one candidate. In each unit residue y mod3^(s+1), odd integer targets form one progression mod2*3^(s+1). The number below this upper interval is at most its length divided by that period plus one. Summing over the 2*3^s unit residue classes gives at most
  delta_s X + ((3/2)^s-1)/3 + 2*3^s.
Adding the discarded sites yields the bound
  N(X) <= 1+s + beta^s X/3 + 3*3^s.
It holds even if s exceeds segment length (then the discarded-term bound covers the entire segment). Choose s=floor(log_3 X/2) for X>=1; 3^s<=sqrt(X), beta^s<= beta^-1 X^-epsilon, and 1+s<=2sqrt(X). Since epsilon<1/2, all terms are <=6X^(1-epsilon). This proves the pathwise claim.

As a finite residue illustration for the minus map, dynamic programming over unit residues mod3^(s+1) gives exact delta_1=9/32, delta_2=61/256, delta_3=419/2048, then approximately .1785889,.1581116,.1413918 at s=4,5,6. For each precision p, compute the least k for each allowable successor residue using period 2*3^(p-1); recurse modulo 3^(p-1). These are merely checks and stronger small-depth constants; the exponential inequality holds analytically at every depth.

## 3. Uniform affine correction
Use 1/v=integral_v^infty dX/X² on positive integers. Then sum 1/v_j=integral_1^infty N(X) dX/X² <=6/epsilon. For the minus correction, log(1-1/(3v))^-1 <=1/(3v-1)<=1/(2v), and for plus log(1+1/(3v))<=1/(3v). Thus both products are bounded by exp(3/epsilon). This replaces a growing k^(1/9) correction by a constant at the cost of a huge universal numerical constant; Lagrange's smaller finite-depth factor remains superior for practical truncation at depth64. In the depth-duration derivation of his note, the eventual polynomial prefactor is therefore O(k) instead of O(k^(10/9)) with the same exponential (2/3)^k. We do not claim any improved practical depth-64 number.

Important: a finite trajectory before its first repetition satisfies the distinctness premise. An infinite nonperiodic trajectory also satisfies it and then has finite reciprocal sum, uniformly bounded across starts. This is consistent with arbitrarily large heights and does not force return to 1. No uniform stopping clock or proof of Collatz follows.

Archive links for the exact observer distinction: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [physical seven-power returns](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [adaptive dyadic prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The key extra requirement is *distinct physical images along one path*, not arbitrary uncorrelated inverse cylinder counts.

## Optimized cut choice
The same proof actually yields epsilon'=-log(beta)/log(3/beta)>0.0318 with C=6: take s=floor(log X/log(3/beta)). Then both beta^s X and 3^s are O(X^(1-epsilon')), the former with factor beta^-1 and latter with factor1. Since 1+s<=2 X^(1-epsilon') for X>=1, the same displayed coefficient 6 works. This nearly doubles the simple exponent without changing any arithmetic hypothesis.
