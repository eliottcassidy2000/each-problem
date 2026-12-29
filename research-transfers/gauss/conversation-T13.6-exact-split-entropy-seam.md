# Exact split/unmarking information budget for the dyadic tournament staircase (Corpus T13.6)

The transcript isolates B(2d)=2B(d)+d² for the triangular interaction bank and asks whether recursive toggles attain binom(n,2)−log₂(n!) bits per tournament class. The identity itself counts labeled arcs, not unlabeled classes. Here is the exact missing information at the square seam.

Let T be the uniform labeled tournament on n=2d vertices with an ordered named split A,B of sizes d. Let C denote the unmarked isomorphism class; D denote the split class, under the subgroup S_d×S_d. Let G=Aut(T), G_D its setwise split stabilizer. Under the uniform input, each class fiber is uniform on its orbit, so
H(C)=N−log₂(n!)+E log₂|G|,
H(D)=N−2log₂(d!)+E log₂|G_D|,
H(D|C)=log₂ binom(n,d)−E log₂[G:G_D].
Here N=binom(n,2), and the last expectation is over the actual labeled split. Thus the square interaction bank does not itself account for removing the choice of split; generically its entropy cost is the binomial mark. The orbit-size correction is geometrically named, not a constant that may be discarded uniformly.

In the recursive view, reveal the two internal unmarked classes C_A,C_B first. Fix canonical representatives; the remaining d×d cross square X is uniform (any canonical relabeling based on internal arcs only preserves uniformity). The residual action on X is Aut(A)×Aut(B), with stabilizer exactly G_D. Therefore
H(D|C_A,C_B)=d²−E log₂(|Aut(A)||Aut(B)|)+E log₂|G_D|.
Adding H(C_A)+H(C_B) recovers N−2log₂(d!)+E log₂|G_D|, and unmarking recovers H(C). This gives an exact additive recursion for the entropy rather than pretending the last corner chord is redundant at every state.

The same mechanism gives an exact count for fixed internal classes: number of cross-square orbits is
(1/(|Aut A||Aut B|)) Σ_{g,h} 2^{Σ_{cycles of g and h} gcd(length_g,length_h)}.
Each pair of cycles acts by simultaneous rotation on their rectangle, giving gcd independent orbits. This is a literal interaction tensor with marked stabilizers.

At n=5 no fixed binary-linear quotient of the full cube can have exactly 12 classes, because a linear quotient has power-of-two cardinality, while A000568(5)=12. Thus recursive corner-toggle equivalences may be useful local models but cannot by themselves give a universal fixed-rank quotient. An optimal fixed-length enumerative code exists by canonical isomorphism-class indexing with ceil(log₂ A000568(n)) bits; its construction cost and nonlocality are separate. Since H(C)=N−log₂n!+E log₂|Aut(T)|, the user's target is the rigid-case information formula, not a claim of exactly noninteger bits for each board. If one postulates a more efficient local chart, it must encode or remove the actual split index and its automorphism correction.

Three roots: [class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [tile-diagonal classification](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). Compare the peer exact Markov class-chain compression https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af and Kneser coloring carrier https://github.com/eliottcassidy2000/each-problem/commit/6dd8d7e55272223bc9c464345654cf168e31e8bc. Other transcript links (Moore transition, ternary trees, Rule90/Gilbreath, modular multiplication wedge) motivate the labeled/unlabeled distinction; no general conjecture follows.