# Dihedral quotient of the generic circular pressure forests

Use the [named circle inverse and count](https://github.com/eliottcassidy2000/each-problem/commit/5c8e188f9e7e255751fa42acf1695d3cc2f6de30): consecutive outward paths of length at least two, with one root each, excluding all-left and all-right assignments. Here reflections act on the named circle (they reverse left/right but do not reverse directed arrows). Put A(z)=sum_{l>=2} l*z^l and B(z)=1/(1-A(z)). Let P_n be the named count for n>=3, extended by P_1=P_2=0.

## Fixed-point inventory

A rotation by j preserves exactly P_gcd(n,j) forests. A periodic forest has periodic cut indicators and root labels within components. At least one cut exists and the interval between cuts is at most the primitive period. Thus descent and repetition are inverse, and the two forbidden root assignments descend as well. At period 1 a singleton would be forced, and at period 2 the only component choice is a two-site path with all roots the same kind of endpoint; neither is legal.

A reflection axis meets the circle at vertices or gaps. A fixed gap must be a cut: otherwise the component with that internal edge is reflected into itself, with reversal of its path, and the reversal has no fixed vertex to root it. A fixed vertex instead centers its own symmetric path of odd length at least three, and must be its root. Two fixed vertices cannot belong to the same path, because path reversal has at most one fixed vertex. In the intervening half-circle, every remaining block is arbitrary and determines its mirror. The forbidden assignments cannot occur in a reflection-invariant forest: all-left becomes all-right.

* Odd n=2m+1, vertex–gap axis: the chosen half has m sites other than the fixed vertex, with at least one consumed by its symmetric end component. Fixed count [z^m] z/(1−z) B(z).
* Even n=2m, gap–gap axis: the chosen half has m sites, all freely split into blocks. Fixed count [z^m] B(z).
* Even n=2m, vertex–vertex axis: the half has m−1 sites other than the fixed vertices, with at least one consumed at each end. Fixed count [z^(m−1)] z²/(1−z)² B(z).

Burnside yields (R_n+S_n)/(2n), with R_n=sum_{d|n} phi(n/d) P_d, and S_n equal to n times the odd-axis count, or n/2 times the sum of the two even-axis counts. For n=3,...,12 the dihedral counts are 1,2,4,9,18,38,76,159,324,681. The rotation-only counts are 1,3,7,16,33,71,146,307,634,1337. At large n almost every labeled forest has trivial dihedral stabilizer since the nonidentity contributions are O(n*lambda^(n/2)), where lambda=1+2cos(2pi/7)>1 is the dominant root of the named count. Thus the quotient count is asymptotic to lambda^n/(2n). This is a static classification, not a claim about uniform gap measure or an LRC bound.
