# Two-sided factor fibers for Collatz (S307 companion)

The [archive's parity-factor bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session307_symmetry_and_collatz_20261113/PARITY_COMPLEXITY.md) reads only the future. Retain the named past as well, not only its length or a word histogram. This is an exact finite arithmetic constraint, not a convergence proof.

For a specified shortcut parity word w=uv with past length a=|u| and future length b=|v|, put s=number of odds in u and t=number in v. The starting integers realizing w are exactly x=x_*+2^(a+b)j (by the usual parity-cylinder bijection). At the seam let y=T^a(x), and at the end z=T^(a+b)(x). Their joint integer triples are exactly
```
(x,y,z)=(x_*,y_*,z_*)+j(2^(a+b),3^s 2^b,3^(s+t)).
```
For positive orbits restrict to positive x, which assures positivity throughout; for specified real closed intervals I_x,I_y,I_z intersect the three integer j intervals. The count is max(0, floor(min upper endpoints)-ceil(max lower endpoints)+1). In particular if the same named two-sided parity window occurs at two distinct middle vertices of a nonrepeating integer orbit, their separation is at least 3^s 2^b, not just 2^b. Repeated occurrence in a band of integer width W is bounded by 1+floor(W/(3^s2^b)). For arbitrary realizing seeds (not necessarily on one orbit) the bound with free x and z is attained by choosing the band to begin at a seam value. No count of hypothetical residue candidates is asserted to be an actual orbit occupancy.

More generally, impose any finite list of intermediate heights. For prefix index k with odd count s_k, the step size is exactly 3^s_k 2^(a+b-k); the same interval intersection implements every constraint simultaneously. So a Ferrers diagram marking threshold crossings must keep both *the position* and the signed affine residue of each prefix; a common modular-table cell alone is insufficient. This is the two-sided version of the 1/8 wedge crossing mark. The arithmetic is independent of the size of the seed.

**Occupation refinement.** If C is a finite set of times i in a nonrepeating trajectory with i>=a, y_i in an interval of integer width W, and w_i their a-past/b-future word, then
```
|C| <= sum_{w in observed words} (1+floor(W/(3^s(w)2^b))).
```
In particular for words whose past contains at least s0 odd letters, with W<3^s0 2^b, all observed two-sided words are distinct. This is sharp as a modular observer, whereas actual divergence requires a global compatibility argument. The same variance in available precision explains why the source's [polynomial first-descent horizon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session307_symmetry_and_collatz_20261113/DESCENT_HORIZON.md) cannot be replaced by an unmarked mean count.

Connection: [S112 weighted modular observers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/README.md) measure exactly the precision surviving scaling. In the two-sided Collatz word the past provides actual 3-adic precision (3^s), the future dyadic precision (2^b), and the seam keeps both. This is a literal CRT fiber without independent phase assumptions. In the companion Chan–Pak result the named module has a return constraint missing from the orbit-fold count; here the named seam has a past constraint missing from the future-only parity factor.

Next: constrain the *observed* word set at successive tail minima, instead of counting all admissible cylinders. No proof of escape exclusion follows from the modular result alone.
