# Transfer 626/5047: sharp general-d continuum ceiling

Source [THM-1148 / S128c76](https://github.com/eliottcassidy2000/math/commit/2b4655805a187c7d4e9fa0e20defa2ea2d188de1) observed the ceiling on 560 triples with diameter at most 16 and explicitly left the universal sharp bound open. This transfer proves that continuum assertion, including uniqueness, by a finite rational certificate with an analytic reduction of all diameters.

**Theorem.** For arbitrary integers 0<a<b<c, let G(t) be the largest circular gap among {0,at,bt,ct} modulo 1. Then the Lebesgue measure of {t in [0,1]: G(t)<=2/7} is at most 2/21, with equality iff (a,b,c)=h(1,2,3) for a positive integer h.

The correspondence to THM-1148 is exact: the base gap excludes a tooth of full width 1/7 centered at 0 in the physical phase circle. Each additional ideal tooth has the same width and center at the negative offset phase. The longest surviving piece in the phase circle is max(0,G-1/7). Dividing by 6/7 gives the archived normalized gap; its cutoff 1/6 is precisely G<=2/7. Touching/overlapping teeth cannot increase that maximum. Reflection does not change G. This is a continuous-time statement, not a uniform finite-height error estimate. Transfers 624–625 separately control narrow finite-height cones.

## 1. Opposite-pair resonance
For each bad phase all four consecutive gaps are <=2/7. Each diagonal across two consecutive gaps has circular distance in [3/7,4/7], since the other two also total <=4/7. One of the three matchings of four named centers pairs the two opposite pairs. Thus bad phases lie in the union of three joint half-turn bands with frequency pairs
(a,c-b), (b,c-a), (c,b-a).
The bands require both fractional parts in [3/7,4/7]. Dividing frequencies by gcd leaves their uniform mass invariant.

For coprime p,q define M(p,q) as the simultaneous band mass and B(x)={x}²-{x}+1/6. The Fourier coefficients of a centered length-1/7 interval are sin(pi*j/7)/(pi*j) with the half-turn sign (-1)^j. Multiplying and integrating along (pt,qt), only indices (qj,-pj) survive. Product-to-sum and the Fourier series of B give exactly
M(p,q)=1/49+[B(t+u)+B(t-u)-B(t+v)-B(t-v)]/(2pq),
where t=(p-q)/2, u=(p-q)/14,v=(p+q)/14.
The range of B has width 1/4, so M<=1/49+1/(4pq). All 252 oriented unequal coprime pairs pq<75 are evaluated exactly, independently replaying by interval intersection: their maximum is 1/21. For pq>=75 the analytic bound is less than 1/21.

If c!=a+b these three pairs have unequal entries (c>b-a). If at most one reduced pair has product<75, union bound gives
1/21+2(1/49+1/300)<2/21.
No finite diameter bound is required in this branch.

## 2. Two short resonances freeze the projective shape
If at least two reduced products are <75, two of the following homogeneous equations hold for unequal positive coprime p,q with pq<75:
p a = q(c-b), p b = q(c-a), p(b-a)=q c.
Their row vectors are (p,q,-q), (q,p,-q), (-p,p,-q), using each equation's own (p,q). Any two valid rows are independent: the first two can only be proportional when both ratios are 1, excluded; the last has opposite sign at coordinate a and cannot be proportional to either of the first two. Hence primitive (a,b,c) is precisely the sign-adjusted primitive integer cross product of two rows. This is a complete finite bank, not a sample of diameters.

Enumerating all three row-pair choices and the 252 oriented ratios, dropping unordered, nonpositive and rectangle triples and deduplicating, yields 60,408 primitive shapes. The exact three-band sum already strictly beats 2/21 on all but 50. Those 50 have diameter at most 88; their literal circular-gap computation has maximum 4/105 at (1,3,6) and (3,5,6). The latter is a maximum of the residual bank, not claimed as the universal nonrectangle maximum.

For the literal computation partition [0,1] at all j/d, d a positive pairwise difference of {0,a,b,c}. Between cuts the phase ordering and wraps are fixed, and every gap is affine. Intersect the interval with the four linear inequalities gap<=2/7 and add exact rational lengths. Singleton endpoints have measure zero. All residual cases are strictly below 2/21.

## 3. Rectangle branch
If c=a+b, use the rectangle reduction of transfer 624. Translate/reflection/folding of the two individual frequencies gives phases {0,x,y,x+y}, 0<=x<=y<=1/2. The condition is exactly x<=2/7, x+y>=5/7. Cover by A×B and B×A where A={3/14<=||u||<=2/7} and B={3/7<=||u||<=1/2}. Each has total width 1/7; A has two components and B one. The standard interval Fourier coefficient bound gives total mass <=2/49+4/(3pq) in reduced ratio p:q. For pq>=25 this is strictly below 2/21. The same literal clipping independently verifies the 33 reduced p<q, pq<25 pairs: equality only at (1,2), with mass 2/21. Multiplication by h preserves mass, proving the theorem.

## Replay and connections
Run python r626ceiling.py (standard library Fractions; no floating point). Output: 252 ratios, 60,408 primitive nonrectangle candidates, 50 residual cases with maximum diameter 88, 33 rectangle ratios; independent pair clipping confirms the Bernoulli formula. Note that equal spreading at a single phase is not sufficient for an extremizer; the proof controls the measure of entire bands.

- [S9 triple walk](https://github.com/eliottcassidy2000/math/commit/698eb6890fed5d302188d958c14d9299b24f1bab): the old recursion excludes a third comb revisit using a sharp two-comb inequality. Here too the two-comb overlap is the first filter, and a second short resonance freezes the triple.
- [S235b sparse metagraph](https://github.com/eliottcassidy2000/math/commit/ee282c1c6ccb88814698a40a4538d23292315c78): its archive title distinguishes a sparse relation graph from all possible edges. Only three named diagonal matchings are meaningful in the four-center problem; charging all pair contacts would miss the geometric certificate.
- [S699i flip-field Hessian](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55571-L55573): the second named direction can contain information absent from the first derivative. Here two independent resonance rows fix the whole primitive direction, whereas one only bounds a strip.
- [Peer's marked divisibility-gas endpoints](https://github.com/eliottcassidy2000/each-problem/commit/c583dafeda798a106623581df398a1690fe088a2): similarly a small named interaction bank captures a bounded defect without enumerating the unbounded ambient object.

The remaining target is a finite-height analogue with actual midpoint phases and arbitrary c/k, or a sharper uniform nonrectangle gap. The continuum theorem alone does not give a uniform finite-height estimate and does not settle the unrestricted Lonely Runner problem.
