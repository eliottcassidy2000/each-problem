# The Cayley square-root chart conjugates the Berggren branches and lifts to perfect cuboids
Transfer 679. Source [KPS S116b](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883): Q(a/c)Q(b/c) is a rational square for Pythagorean triples. The two factors are individually squares. Keeping their square roots instead of their product reveals an exact branch permutation and a dimension-three Diophantine boundary.

## Two charts of the primitive tree
Write a=m²−n², b=2mn, c=m²+n², m>n>0 coprime of opposite parity. Then
sqrt Q(a/c)=m/n=r,
sqrt Q(b/c)=(m+n)/(m−n)=s=(r+1)/(r−1)=C(r).
The involution C interchanges the two positive-leg charts and maps the set of reduced r>1 of opposite numerator/denominator parity bijectively onto reduced s>1 of both odd parity. Indeed m±n are odd and coprime; conversely the half-sum and half-difference of odd coprime numerator/denominator are coprime and of opposite parity.

The three Berggren branches on r are
L(r)=2−1/r, M(r)=2+1/r, R(r)=r+2.
This follows from the spinor matrices (m,n)→(2m−n,m), (2m+n,m), (m+2n,n). They preserve coprimality and opposite parity. Their ranges (1,2),(2,3),(3,∞) are disjoint, and those conditions give inverse branches whose positive numerator-plus-denominator strictly decreases. The only permitted uncovered boundary is r=2 (r=3 has odd numerator and denominator). This is also an elementary proof of the unique-address property without the triple matrices.

Direct substitutions give
C L=R C, C M=M C, C R=L C.
Hence reflection of the physical legs swaps the first and third branch letters while fixing the middle one **at every depth**, not merely in the distribution of terminal heights. In the both-odd chart the same branches give a unique tree rooted at 3: C(2)=3, and inverse descent or conjugacy proves completeness. The two roots encode (3,4,5), the two branch alphabets differ by the involution (L R), and the all-middle spine is the common fixed-address family. Since the actual involution swaps parity charts, this is not a fixed triple claim. The fraction r and the fraction s never coincide for rational r>1 (the positive real fixed point is 1+sqrt 2).

## Dimension-three obstruction
For a rational x∈(0,1), Q(x) is a rational square iff 1−x² is a rational square. In one direction Q(x)=((1+x)/sqrt(1−x²))²; in the other take Q(x)=t² and sqrt(1−x²)=2t/(t²+1).

For positive rational x,y,z with x²+y²+z²=1, requiring Q(x),Q(y),Q(z) all rational squares is therefore **exactly the perfect cuboid problem**: y²+z², x²+z², x²+y² must each be rational squares. Clearing all denominators gives integer edges, three integer face diagonals and integer space diagonal; conversely division by that space diagonal gives a point on the unit sphere in the three-square Cayley locus. Thus the seemingly innocent extension of the two-leg result is a genuine unsolved Diophantine condition, not an automatic higher-dimensional identity. The corresponding tetrahedral projective chart is the surface
sum_{i=1}^3 ((t_i²−1)/(t_i²+1))²=1, t_i∈Q, t_i>1.
Each coordinate is a named rational square root of a Cayley address. Projection forgetting one coordinate no longer preserves eligibility.

The first local restrictions on a primitive integer cuboid candidate are transparent in this chart after denominator clearing. Exactly one edge is odd (two odd squares sum to 2 mod 4), and each even edge is divisible by 4 (an odd square plus 4 is not a square mod 16). Modulo 3 exactly one edge is nondivisible (two nonzero squares sum to 2); modulo 5 at least one edge vanishes (three nonzero squares have two equal residues 1 or 4, whose sum is nonsquare). Modulo 7, if all three edges were nonzero, pairwise square sums force all three squares equal because the distinct sums 3,5,6 are nonsquares. But three equal nonzero squares have nonsquare total. Thus for every primitive candidate at least one edge is divisible by 7, and at least two by 3. These are necessary conditions, not a solution.

## Connections and extension question
Cauchy's [three-clock functional Wick law](https://github.com/eliottcassidy2000/each-problem/commit/a9392cf1145264f4e9c053caa643c187577596a1) keeps endpoint marks before contracting independent factors. The same design principle yields the actual L↔R address conjugacy here; the unmarked Cayley product forgets it. Archive lenses: [cospectral deep ties and cones](https://github.com/eliottcassidy2000/math/commit/07874ea98aad6b286e73f9fbf4818e5403571ba7), where equality of an aggregate misses the structure; [eigenvectors as split types](https://github.com/eliottcassidy2000/math/commit/7a84521cb023192a10b420d1c0a0e8255c7d7ed6), where two charts carry different labels; [reflection and minimum gap identity](https://github.com/eliottcassidy2000/math/commit/9b21fb72fe9fd8eac98a1ab3bf37b5637ad431ee), where the reflection preserves an actual constrained quantity. The next meaningful test is whether a cuboid face-pair graph can be encoded by an intersection of two marked Berggren languages, with exact space-diagonal eligibility as a separate condition. No perfect cuboid, Pollock or Fermat prime proof is asserted.
