# S31v: critical seven-clock union bound via the torus endpoint partition

Source [S31v](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1307-from-kind-pasteur-2026-06-22-kps-s31v-union-bound-closes-r.md), read in full. The archived union bound works for r≤6, and proposes a second-moment closure for r≥7. The critical r=7 case can be proved by a compactness/endpoint argument that does not assume uncorrelated phases. No quantitative threshold is claimed.

## Critical-cover theorem

Fix an integer q≥2 and a nonempty open interval J⊂(0,1). For positive integers v_1,...,v_q let

G(v)= {t∈J : ||v_i t||≥1/(2q) for all i},

where ||·|| denotes distance to nearest integer. There exist c(J,q)>0 and V(J,q)<∞ such that meas G(v)≥c(J,q) whenever min_i v_i≥V(J,q). Repeated speeds are allowed. In particular q=7 gives the critical seven-large-runner phase lemma on any fixed core safe interval J at threshold 1/14. This is an existence/compactness result, not an effective numerical V*, not a uniform bound over moving cores, and not the r≥8 case.

### 1. Limiting group

Suppose otherwise. There is a sequence of positive integer q-tuples with min v_i→∞ and good mass→0. On the (q+1)-torus form the probability measure of (t,v_1t,...,v_qt), t uniform mod1. Its Fourier coefficient at (d,m_1,...,m_q) is 1 if d+Σ m_i v_i=0, and 0 otherwise. Pass to a diagonal subsequence on which these equalities stabilize for every integer vector. The eventual relation lattice R is a subgroup of Z^(q+1) and is saturated (if a nonzero integer multiple eventually vanishes, the vector itself eventually vanishes). Thus the measures converge weakly to Haar on the closed connected subtorus H=R^⊥, by Fourier density; equivalently Haar has precisely these coefficients. The projection onto the first coordinate t is surjective, and every far coordinate has uniform marginal. Boundary sets t=endpoint of J or x_i=±1/(2q) have zero limit mass. Consequently the assumed good-mass limit says that the q open bad bands cover almost every point of H over J.

Let K be the kernel of the projection H→T, and K^0 its identity component. Haar on H disintegrates over t as uniform Haar on its fiber, each of the finitely many translates of K^0 receiving equal positive mass. Every individual far coordinate restricts nontrivially to K^0. Otherwise its character is trivial on K^0 and a positive power is trivial on the finite quotient K/K^0, hence descends to a character of the t-circle. This would give an eventual relation d+m v_i=0 with fixed m≠0, impossible when v_i→∞. Thus each bad band has measure exactly 1/q on every translated K^0.

### 2. The critical union forces disjointness

For almost every t∈J, on each fiber component the q bad bands cover almost everywhere. Their total individual mass is exactly one, hence every pair of bands has intersection of measure zero. If two coordinate characters were linearly independent on the torus K^0, their joint pushforward would be Haar on T² and their overlap would be 1/q²>0. So all the nonzero coordinate characters span one rational line. Since together they separate points of K^0 (it is a subgroup of the coordinate torus with t=0), K^0 has dimension one.

Write its identity parametrization as u∈R/Z ↦ (a_1u,...,a_qu), with nonzero integer a_i. Choose a linear section on the real interval J by lifting to the Lie algebra of H: t↦(t,b_1t,...,b_qt) mod1. Such a section exists since projection onto t is surjective. In particular it has no constant offset; we use exactly the translate of K^0 through the section, which has positive fiber measure. On this component the open bad bands are

I_i(t)={u : ||a_i u+b_i t||<1/(2q)}.

For almost every t they have disjoint interiors and cover the circle except a null set. Each is a finite union of intervals, with endpoints

u=(k±1/(2q)−b_i t)/a_i mod1, k=0,...,|a_i|−1.

### 3. Endpoint matching contradiction

Fix one endpoint of I_i(t). For almost every t in J, it must be an endpoint of some I_j(t), j≠i. Otherwise it lies in the interior of another interval, forcing overlap on one side, or in none of their closures, forcing an uncovered interval on the other side. Both are impossible.

There are finitely many competing endpoint functions, all affine mod1. Equality between two functions of distinct slopes occurs only at a discrete (hence null) set of t. Therefore some j≠i has equal slope b_i/a_i=b_j/a_j. But then u=−(b_i/a_i)t mod1 gives phase zero simultaneously for i and j, in the interior of both bands, for every t. This contradicts disjointness.

We have contradicted the existence of a sequence with min speed→∞ and good mass→0. The claimed positive c,V follow by negating that sequence criterion. The proof needs neither distinct speeds nor arithmetic independence of their ratios.

## Why second moments alone are insufficient beyond this boundary

For q=7 and r=7, ideal pairwise uniform bad indicators with p=1/7 give mean 1 and pair moment E binom(C,2)=21/49. Since (C−1)_+≥2 binom(C,2)/7, uncovered mass≥6/49 in that abstract model; however actual physical far pairs need not be pairwise uniform conditional on J. At r=8, pairwise uniformity itself cannot force any uncovered mass: exchangeable C=8 with probability 1/49 and C=1 with probability 48/49, uniformly choose the single bad coordinate, gives each coordinate marginal 1/7 and pair marginal 1/49, yet C is never zero. This is an abstract obstruction, not a physical integer-clock counterexample. The endpoint-partition proof deals with equality of total band mass and therefore does not extend automatically to r>q.

For a fixed bounded core whose safe set contains an actual interval J (for instance by a strict clearance above 1/14), this proves eventual positive joint safe mass with seven further diverging speeds. If the core itself moves or the interval collapses, no uniform claim follows. A finite list of bounded cores admits a maximum of their individual V and minimum of their c. The archive's assumed strict margin for cores of bounded size should be checked separately; this proof only needs J.

The next challenge is a quantitative version of the relation/endpoint argument and the genuinely overlapping cover regime r≥8. No unrestricted LRC14 conclusion.
