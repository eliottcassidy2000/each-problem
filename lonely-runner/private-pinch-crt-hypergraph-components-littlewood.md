# CRT hypergraph factorization of private pinch blockers

Source [opus S569, HYP-2095](https://github.com/eliottcassidy2000/math/commit/2d49b175148b747940e8413044ffd818331399da): its small-pair witness search proposes that every zero-measure speed set admits an unblocked pair with reduced sum <=n. We give an exact modular factorization and sufficient criterion for this local witness search, not the unrestricted conjecture.

For n−1 distinct positive integral moving speeds V, fix a,b∈V, D=a+b, g=gcd(a,b), s=D/g≤n. For every unit k∈(Z/D)^× the pinch t=k/D makes both a,b safe at threshold1/n: a k/D has a nonzero denominator s, because gcd(a/g,s)=gcd(k,s)=1 and similarly for b. Its distance to the nearest integer is at least1/s>=1/n.

For each remaining blocker c define d_c=D/gcd(c,D), and write c/gcd(c,D)=c' coprime to d_c. If d_c=1 then c is a shield blocking every pinch. If 2<=d_c<=n it blocks no unit pinch. Otherwise its bad unit classes modulo d_c are precisely
\[
B_c=\{k\in(\mathbb Z/d_c)^\times:\ \|c'k/d_c\|<1/n\}.
\]
Their exact fraction is
\[
b_n(d_c)=\frac{2}{\varphi(d_c)}
 \sum_{j=1}^{\lfloor(d_c-1)/n\rfloor}{\bf1}_{\gcd(j,d_c)=1}.
\]
The strict threshold and the inclusive floor are important even at d divisible by n. Multiplication by c' permutes the unit classes.

**Hypergraph theorem.** Assume no shield. Form a hypergraph on the prime factors of D, with one edge supp(d_c) for each active blocker d_c>n. For each connected component C let D_C be the product of the full prime powers of D belonging to C. Let P_C be the fraction of unit classes modulo D_C avoiding every blocker whose edge is in C. Then the fraction of all unit pinches that satisfy every runner is exactly
\[
\prod_C P_C .
\]
In particular it is at least
\[
\prod_C \max\left(0,1-\sum_{c:\,\operatorname{supp}(d_c)\subset C} b_n(d_c)\right).
\]
A positive product proves a lonely time, even if the total union-bound sum over all blockers exceeds1.

Proof. CRT identifies (Z/D)^× with the direct product of unit groups of the full prime-power slots. Reduction from Z/D_C units onto units modulo each dividing d_c is surjective with equal-size fibers, so the stated fractions are the actual marginal bad probabilities. A blocker's bad event depends only on the slots in its support, and no blocker joins distinct components. Thus their joint avoidance probability factors exactly under uniform finite counting. The bound in each component is the ordinary union bound. Isolated prime slots contribute1.

**Prime-power lanes.** If all active d_c are prime powers p^e, the component tests are independent across p. On one lane each blocker is a cylinder set in the p-adic residue tree of unit residues modulo the maximum exponent. Mark its bad unit residues at depth e; the union is a disjoint prefix antichain after deleting descendants of marked prefixes. This gives an exact local coverage test by counting the mass of the antichain (a depth-e marked leaf has mass 1/φ(p^e)), without enumerating the whole modulus D. This is an arithmetic version of the named defect and Ferrers layer register, not a statement about randomly independent blockers within each lane.

For an explicit infinite family take n=10, primes p,q>10 distinct, D=10pq, a=pq,b=9pq and remaining speeds (D/p),2(D/p),3(D/p), (D/q),2(D/q),3(D/q),4(D/q). All nine speeds are distinct: none of these seven multiples equals pq or9pq or a speed in the other lane. No shield exists. The seven blocker denominators are p (three) and q (four). Since for any prime p>10, b_10(p)<=1/5, each component's sum is at most3/5 and4/5, respectively; at least (2/5)(1/5)=2/25 of all unit pinches are safe for every speed. The global sum can exceed1, e.g. p=11,q=31 give exactly 7/5. The factorization therefore yields a genuine stronger certificate than the unstructured blocker count; infinitely many distinct coprime prime choices preserve it. V is primitive because gcd(pq,10q,10p)=1 for these primes.

This is a sufficient local arithmetic certificate extending private-pivot analysis. It does not prove that some small pair exists for every zero-measure set, nor that every connected hypergraph satisfies its local union bound. It isolates what an obstruction can require: one connected prime-support component whose own active residue cylinders cover its unit group (or an actual shield). This distinguishes named modular factors before mixing them, like the archive's divisor-board rank, odd multiplication-table factor slots, and tournament paired-observer tiling.
