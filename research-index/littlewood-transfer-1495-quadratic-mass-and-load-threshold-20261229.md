# Transfer 1495: full quadratic mass and corrected frustration threshold

Source [Opus Apr 4 S19](https://github.com/eliottcassidy2000/math/commit/b8ba82b1602f337a6cfd56c48efa729369de141d): negative mass F(n), layer symmetry, and unresolved positive synergy. Work in literal transitive spine with free backward arc variable x_ab, 1≤a<b≤n, skip b−a≥2.

## Pair coefficients, signs, and exact negative layer
Two marked backward arcs sharing the lower endpoint a, with upper endpoints b<c, cannot coexist in a directed simple cycle or vertex-disjoint odd-cycle pack: every cycle uses exactly one of the reversed arcs (all other arcs increase) and contains a. The additional reverse b→a removes from the longer c→a cycles exactly those whose increasing part starts a→b, followed by any even-size subset of the gap b+1,...,c−1, then c. The OCF factor two gives quadratic coefficient
c_{(a,b),(a,c)}=−2^max(1,c−b−1).
The common-upper case follows by reflection-converse. For cross-end arcs (a,b),(b,c), both backward can occur only consecutively c→b→a in the Hamilton path; assign each interior site other than b to either increasing run for/after this chain, giving coefficient 2^(c−a−2). Mixed forward/backward uses of the marked arcs are incompatible at b, and both forward cannot occur in the all-increasing path because the skipped intervals are nonempty. The disjoint separated/crossed/nested formulas are proved in [the signed block calculation](https://github.com/eliottcassidy2000/each-problem/commit/6713c2391d00200424227aef61bcf207f33ef6fb); they are nonnegative, so same-end pairs are precisely the negative terms.

Define g(d)=2^max(1,d−1) for d≥1. Partial sums G(0)=0, G(k)=Σ_(d=1)^k g(d)=2^k for k≥1. Adding vertex n creates n−2 new tiles; their same-upper negative mass is
Σ_(d=1)^(n−3)(n−2−d)g(d)=Σ_(k=1)^(n−3)G(k)=2^(n−2)−2.
For each new-old pair with common lower vertex a and old upper b=n−d there are n−d−2 choices of a, giving the identical sum. This closes the algebraic layer symmetry F_nn=F_no. Hence F_n=Σ_{a<b, c_ab<0}|c_ab|=2^n−4(n−1) for every n≥3. At n3 F=0.

## Full positive synergy mass

Let P_n sum the positive quadratic coefficients; zero is harmless. The following GF computation includes all marked pair orders once. For each internal span, leading and trailing unmarked sites contribute factor (1−z)^−2. Denote by A,B,C the open-gap lengths between successive ordered endpoints, as in the prior disjoint formula. The type generating functions for coefficients summed over all n are:
- cross-end: 4z^5/[(1−z)^2(1−2z)^2] (both skips≥2);
- separated disjoint: 4z^6/[(1−z)^3(1−2z)^2] (two interior gap lengths positive, middle gap ≥0);
- crossed disjoint: z^4/(1−z)^2·[2/((1−2z)^2(1−3z))−2/((1−2z)(1−z))], summing 2^(A+C+1)3^B−[C=0]2^A−[A=0]2^C;
- nested disjoint: z^4/(1−z)^2·[2/(1−2z)^2·(3z/(1−3z)−z/(1−z))], summing 2^(A+C+1)(3^B−1) over B≥1.
Adding gives exact
Σ_{n≥0}P_n z^n = 8z^5(2−3z)/[(1−z)^3(1−2z)^2(1−3z)].
Partial fractions (constant −2, then 1/(1−3z)−2/(1−2z)^2+4/(1−2z)+4/(1−z)^3−10/(1−z)^2+5/(1−z)) give
P_n=3^n−(n−1)2^(n+1)+2n²−4n−1 for n≥1.
Consequently for n≥3:
Σ signed quadratic coefficients = P_n−F_n = 3^n−(2n−1)2^n+2n²−5;
Σ of their absolute values = P_n+F_n = 3^n−(2n−3)2^n+2n²−8n+3.
In particular positive synergy dominates negative same-end mass exponentially, P_n/F_n∼(3/2)^n, for this precise quadratic coefficient statistic. This says nothing about signs of higher terms or physical Ising energy.

## Local frustration load: exact corrected corner factor

For a tile (a,b) of skip s, the incident negative coefficient magnitude sum is
L_(a,b)=2G(s−2)+G(a−1)+G(n−b),
where the four terms count the shorter/longer tiles incident at each same end. The linear coefficient is 2^(s−1) from its one-arc reversal. Thus the exact load/linear ratio is given by L/2^(s−1). For n≥4 the apex s=n−1 has ratio1 (n3 exception load0). A skip2 outer corner has ratio **2^(n−4)** (n≥4), not 2^(n−3) as asserted in the archive. For n≥5 the apex is the unique minimum, and for n≥6 the two outer skip2 corners are the unique maxima. At n5 all skip2 tiles tie at the maximum2, and at n4 every tile ties at1.
Proof: with x+y=n−s−1, G(x)+G(y)≤2^(x+y) for x+y≥1, by 2^x+2^y≤2^(x+y) for positive x,y and the equality at a boundary with G(0)=0; strict for both positive if x+y>2. For skip≥3 the first term divided by linear energy is exactly1; if s<n−1 some side term positive, so ratio>1. For s2 the maximum is 2^(n−4), and for n≥5 the minimum is at least2 (x+y≥2). For s≥3, ratio≤1+2^(n−2s) when sides exist, which is strictly less than the skip2 corner maximum for n≥6; apex also smaller. This proves every threshold assertion without assuming higher-degree response follows the quadratic load.

Direct enumerations of all marked pairs n≤13 agree: P_n at n4..13 is 0,16,136,720,3072,11616,40776,136384,441568,1398000; F_n 4,16,44,104,228,480,988,2008,4052,8144. This is an exact formula for the literal fixed-spine Boolean Möbius coefficient basis, not independent of presentation; no phase transition or general gradient monotonicity follows.

Three archive lenses: [same-end conjecture THM302](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-302-same-end-formula.md), [signed linear forests](https://github.com/eliottcassidy2000/each-problem/commit/6713c2391d00200424227aef61bcf207f33ef6fb), [marked response/score covariance](https://github.com/eliottcassidy2000/proven-conjectures/commit/c0d3d41f3ab61eaffd2b7bedd7d43ea6dbc11c5c). This corrects the archived corner ratio and completes the positive layer mass algebraically.
