# Complete near-minimum core spectrum below the 5/3 wall

Chronological sweep 23, [S133 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/core_reduction/THEORY.md). The archive gives exact minimum g(N) and its extremizers for reduced (nonsingleton-SCC) cores, using Busch's strong minimum. We determine **every possible H strictly below 5g(N)/3**, the boundary component types, and the next-smallest H. No unrestricted spectrum-completeness claim.

Let N≥6, r=N mod3, a₀=(N−4r)/3. Then g(N)=3^{a₀}5^r. All H counts are raw Hamiltonian vertex words; singleton SCCs have been removed.

## 1. A sharp wall against large strong components

The inherited strong minimum is f(3k)=3·5^(k−1), f(3k+1)=5^k, f(3k+2)=9·5^(k−1). Comparing to the exact core floor gives for every s≥6,
f(s)/g(s)≥5/3,
with equality only at s=6 or7. Indeed the ratios at 6,7,8 are 5/3,5/3,9/5, and each grows by 5/3 when adding3 to s. Replace any strong component of size s≥6 by a minimizing triangle/order-four core of the same size. Multiplicativity decreases H by at least the displayed factor; the new N-core still has H≥g(N). Thus **any** original component of order≥6 forces H≥5g(N)/3. Equality requires exactly one such component, size6 or7 at its strong minimum, and the replaced core must be a global minimizer. This is an exact threshold on the structure, not just a size bound.

## 2. Complete arithmetic of remaining components

Below that wall the SCCs have sizes3,4,5. Let their numbers be a,b,c. Triangle and strong-four factors are 3 and5, and every strong-five factor is an odd integer ≥9. For the minimum possible H for these component sizes,
3a+4b+5c=N, b+2c=r+3t with integer t≥0,
and the exact normalized product is

(3^a5^b9^c)/g(N)=(125/81)^t (27/25)^c.

This follows by solving b=r+3t−2c and a+2c−a₀=−4t+3c. The whole near-floor problem has become two positive defect coordinates. Since (125/81)^2>5/3 and (125/81)(27/25)=5/3, only (t,c)=(0,0),(0,1),(1,0) can be below the wall. The middle case requires r=2; the last needs a₀≥4.

**Theorem.** The complete possible values H in the strict interval g(N)≤H<5g(N)/3 are:

* g(N), always;
* if r=2, (27/25)g(N), (33/25)g(N), (39/25)g(N);
* if a₀≥4, (125/81)g(N).

No other values occur there. All listed values are realized. In the r=2 branch there is one strong five-vertex SCC, b=0, a=a₀+1; its count h₅ must obey 3h₅/25<5/3, hence h₅<125/9, and the odd possibilities ≥9 are exactly9,11,13. All three occur in the archived complete order-five census (S130 codes8,10,12,41). In the 125/81 branch use only triangles and strong-fours with b=r+3, a=a₀−4. The minimizing branch is the source's a₀ triangles and r fours. Every ordering of these components is allowed, and their order is an isomorphism invariant.

The source's complete order-five census has two ordinary strong classes with H9 and one each with H11 and H13. Consequently the numbers of unlabelled core types at the r=2 values are respectively 2(a₀+2), a₀+2 and a₀+2. At the 125/81 value there are binom(a₀+r−1,r+3) types. The baseline count is the inherited binom(a₀+r,r). These are exact near-floor classification formulas, not merely witness counts.

## 3. Equality at the wall and second minimum

The ratio 5/3 occurs precisely via one of the following component descriptions (whenever the indicated counts are nonnegative):

* one strong6 with H15, a₀−2 triangles and r fours;
* one strong7 with H25, a₀−1 triangles and r−1 fours;
* one strong5 with H9, a₀−3 triangles and r+1 fours.

The first two are exactly the equality cases of Section1. If all components have size≤5, the arithmetic ratio above can equal the wall only at (t,c)=(1,1). Any nonminimal strong5 then exceeds it; the only remaining below-wall size pattern involving a five has ratio3h₅/25, whose equality with5/3 would require the noninteger h₅=125/9. All other strict below-wall patterns contain just fixed factors3,5. This proves the characterization including all component orders.

It follows that the second smallest distinct H over N-cores is

* (27/25)g(N) if N≡2 mod3;
* (125/81)g(N) if N≡0 or1 mod3 and a₀≥4 (N≥12 or16 respectively);
* (5/3)g(N) in the remaining N≥6 cases.

In the last case a suitable strong6 or7 achieves the wall. This is a sharp stability statement: the first excess from an extremal core is completely forced by the residue and available triangle budget. As N grows by3, the same near-floor ratios simply gain a factor3.

## 4. Audit and implications

Exact independent small-component integer-product checks for every N=6…200 confirmed the admissible minimum-factor patterns and the strong-component wall. The proof uses inherited exact order-five counts and Busch's actual strong minima, not a finite census for arbitrary N.

In particular the budget K(h) from S133 does not always describe an exact-value extremizer; this new near-floor list can immediately reject h as a candidate for that particular core size, while leaving smaller cores possible. It also reduces the recognition/search carrier near threshold to an ordered list of tiny SCCs. No assertion that every allowed odd count occurs follows.

Three archive hooks: the bounded-H deletion kernel preserves exact H while replacement only preserves an inequality; the one-apex square-shell counter reads a different exact pointed fibre; the 43-fraction multiplicity stream relies on equal-sequence aliases, not equal values at one index. Here the defect ratio and feasibility budget preserve the information those coarse substitutions would discard. This is the tournament analogue of the sharp paid gluing seam: the 125/81 ratio is exactly the first exchange of four triangles for three fours, while 27/25 is the first five-vertex correction to two fours.
