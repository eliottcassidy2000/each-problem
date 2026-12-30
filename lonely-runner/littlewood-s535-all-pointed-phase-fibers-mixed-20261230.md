# Transfer 1739 (S535): every marked phase class is mixed, even on one primitive clock

Source [S535/HYP-2020](https://github.com/eliottcassidy2000/math/commit/eda0c76214132dc5386ef409ef885224b5381594) observes mixed raw tournament fibers in finite audits. The [signed-necklace all-order classification](https://github.com/eliottcassidy2000/each-problem/commit/1d8c9bef5a4d1a32f72616e0c1050c20234d3d44) gives an exact obstruction to any unthresholded pointed phase quotient. This is stronger than a finite sample: for n≥5 every generic pointed class is both safe and unsafe, and a single primitive integer clock can realize both states of every class.

## 1. Rooted signed word and exact class count

Take n distinct points on the circle, one marked observer at 0, no antipodal coincidences. Orient tournament edges by the half-turn rule. Cut at 0 and shift every point of the second semicircle down by 1/2; each shifted coordinate is in [0,1/2), the observer remains first. Interleave, writing A for unshifted and B for shifted points, with first letter A. As before, orientation in interleaved order is forward for equal letters and backward for unequal letters. The skew triple product determines the cyclic interleaved order; a marked isomorphism must preserve the first vertex, so the whole ordered word is recovered. Complementing the entire cut does not change the graph but is fixed by choosing observer A. Thus exactly 2^(n−1) generic pointed half-turn classes, parameterized by the arbitrary remaining word of A/B. This is a pointed count, not the unmarked A000568 count.

## 2. Exact geometric supremum within a class

Let 0<t_1<...<t_(n−1)<1/2 be the interleaved coordinates. Runner distance from observer is t_i for A and 1/2−t_i for B. Consequently threshold h>0 is possible in this marked class iff one can pick the t_i in order with

`t_i ≥ h for A; t_i ≤1/2−h for B.`

If some A runner precedes a B runner, strict coordinate order forces h<1/4. Conversely for any h<1/4 put every t_i in the single nonempty open interval (h,1/2−h), in order. This produces strict safety, not just a wall.
If no A runner precedes B, the runner word is B^j A^(n−1−j). For any h<1/2 put B coordinates sufficiently near zero and A coordinates sufficiently near 1/2. The class is strictly safe. Thus the geometric supremum of the minimum runner distance is exactly 1/4 in the first case and 1/2 in the second. Neither supremum need be attained, and the first is never attained in a strict generic chart.

There are n high-supremum classes (j=0,…,n−1), and 2^(n−1)−n low-supremum classes. At n=4 the threshold h=1/4 removes the low-supremum classes in generic charts. At every n≥5, h=1/n<1/4, **all** 2^(n−1) generic pointed phase classes have a strictly safe realization.

Every class also has a strictly unsafe realization at any h>0: if some runner letter is A, choose all interleaved coordinates in (0,min(h,1/2)), so that A runner is unsafe. If all runner letters are B, choose all coordinates near 1/2, making B runners close to the observer from the other side. All constructions have strict arc inequalities after choosing distinct coordinates. Consequently every marked phase class is mixed at n≥5, not just the unmarked class quotient.

## 3. Same primitive arithmetic clock can exhibit the entire mixed bank

There is no escape by saying the geometric arrangements live on unrelated clocks. Take the finite bank of all 2^n requests (each pointed word with desired safe/unsafe status); select strict rational target positions for the n−1 labeled moving points as above. They have open neighborhoods in which all orientation and requested safety inequalities persist.

Choose a different sufficiently large prime p_r for each requested target. Approximate the actual circle coordinates by distinct nonzero residues a_{ri}/p_r in those neighborhoods, with every residue nonzero. Each choice is possible by a sufficiently fine grid. Set P=product p_r. CRT gives residue classes b_i modulo P for every runner label i, each a unit modulo P. Choose positive distinct integer speeds v_i congruent to b_i; at time 1/p_r the corresponding requested phase/safety pair appears exactly. To force primitiveness, pick any positive representative v_1 (coprime to P), and choose v_2 in its prescribed residue class mod P and =1 mod v_1, by CRT. Make it distinct and positive. All other speeds can be made distinct by adding multiples of P. Then gcd of the entire speed set is one. Therefore *one* primitive arithmetic clock visits both statuses of every pointed class, even for named runners if labeling is prescribed.

This is existence of a deliberately large clock, not forced reachability for every clock. It does prove that on this clock no raw phase class even with observer mark can certify the threshold. Any refinement that is class-local and pure for safety must split each of these 2^(n−1) marked phase classes at least once; at least 2^n refined labels are needed unless it discards some raw class information. A new quotient that only records the threshold condition may be much smaller, but then it no longer retains the phase class.

Three archive lenses: [S535 quotient stack](https://github.com/eliottcassidy2000/math/commit/eda0c76214132dc5386ef409ef885224b5381594), [cut/cycle orientation chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). This is an exact all-order label-tax obstruction, not an LRC proof; block threshold and arithmetic motion are genuinely independent layers.
