# Transfer 1695 — Typical minimal product-sum excess is at least logarithm-squared

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59952. The archive proves m(k)≤2k via the binary core and searches small multifactor improvements. There is an all-order scarcity result at the other end.

Let m(k) be the least positive integer admitting a product-sum tuple with k entries, k≥2. For X≥2 and a real cutoff D≥0, the number of k≤X with m(k)−k≤D is at most
Σ_{j=0}^{floor D} p(j) ≤ exp(π sqrt(2D/3)),
where p(j) is the integer partition function (p(0)=1). In particular for any fixed c<3/(2π²),
#{k≤X : m(k)−k≤c(log X)^2} ≤ X^(π sqrt(2c/3)).
Thus the density of such arities tends to zero with a power saving; for density one, minimal excess exceeds c(log k)^2 for each such c. This is a lower bound for typical arities, not a universal lower bound: all-two cores have excess r at k=2^r−r and give the old logarithmic exceptional ladder.

Proof: for any minimizing nonunit core C with product z=m(k), the excess j=z−k=Σ(c_i−1). Subtract one from each core factor. This produces an integer partition of j, and determines z exactly as the product of one plus each part. It therefore determines k=z−j. Every small-excess arity arises from some partition of an integer j≤D. There is no need for the partition-to-arity map to be injective; its collisions only improve the upper bound. To bound the partition sum, for t>0 use
Σ_{j≤D}p(j) ≤ e^(tD) ∏_{r≥1}(1−e^(−tr))^(-1).
Taking logs of the product gives Σ_{l≥1}1/[l(e^(tl)−1)]≤π²/(6t). Optimize t=π/sqrt(6D) for D>0. The D=0 case is immediate. The density-one conclusion follows by using log k≤log X and counting the larger exceptional set.

This repurposes the archive's product-sum defect from a *construction* cost into a *capacity* obstruction, much like the Collatz group's finite inverse-credit depth ceiling. It does not give a pointwise m(k) upper estimate, prove fast growth of the minimal core length, or constrain H spectrum.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/bf4a71f29f3eb9c9e96d000727f47ac47baadd22 — opus-2026-03-23-S259: session close — Royle equinumerosity verified + flip graph non-isomorphism
- https://github.com/eliottcassidy2000/math/commit/785111d4cf8ee25e8154b757510e396426cbaf2c — klein-2026-07-11-S263: session log + odd-runner crux note
- https://github.com/eliottcassidy2000/math/commit/7d54158471983a9343b38cee3f748ae5c06be307 — klein-2026-07-10-S246: GENERAL-(a,b) RAY EVALUATOR (HYP-5955) -- THM-688(B) completed: joint b-cover fiber (beta, s') with mid-phase (s' + a beta)/b - (c/b)alpha; exact rational arc-merging + trapezoid over enumerated breakpoints. EXACT regression on b=2 (49379/470400 EQUALITY with S237); new rays (2,3,0)/(1,3,0)/(3,4,1) verified vs exact finite-V sweeps at C/V rate (|err|*V <= 0.94); merged floor consistent; 36-class ray positivity census ALL positive (incl. top-block P). THM-688 taxonomy fully implemented; measure program's mechanical items complete. Named follow-up: constructive ray witness (THM-694 + one digit at q*bV). Script + out + canon addendum + INDEX + log + memory
The equinumerosity result is an instructive distinction between counting possible objects and finding an injection with a prescribed target. The generalized ray evaluator uses a finite cell bank; here the partition generating function prices the entire finite budget without scanning arities. 
