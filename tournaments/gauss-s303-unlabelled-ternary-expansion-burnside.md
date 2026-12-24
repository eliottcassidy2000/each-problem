# Exact unlabelled and self-converse census of peelable-triangle expansions

**Status:** all-order orbit enumeration of the inverse normal-form grammar proved in [S303](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session303_ternary_normal_form_20261113/README.md). This completes its *fixed reduced core* fiber enumeration, not all A000568 or all tournaments of a specified Hamilton count.

Fix a reduced tournament T under the S303 confluent exact /3 peel. Its eligible twin-pair graph consists of disjoint transitive runs, and expansion choices are exactly matchings in these paths: complete each selected uniform adjacent pair to one peelable directed triangle. Let L_i be the number of vertices of eligible run i. Put

 M_L(z)=sum_j binom(L−j,j) z^j,  M_0=M_1=1.

For each j, expansion has actual H=3^j H(T) and size |T|+j. S303 counts named choices by product_i M_{L_i}. We now count distinct ordinary isomorphism types, and those self-converse.

## 1. Ordinary Burnside census

Let G=Aut(T), acting on its eligible runs. For an element g, let its cycles on runs have lengths ell, with common run size L on each cycle. Then the exact polynomial of distinct ordinary expanded classes is

 U_T(z)=(1/|G|) sum_(g in G) product_(run cycles of g) M_L(z^ell).

An automorphism preserves the intrinsic total order of a transitive run, so fixed matchings must agree in corresponding internal positions around each run cycle. Thus a cycle of ell runs contributes M_L(z^ell).

To justify the isomorphism quotient itself, an isomorphism of expanded tournaments carries peelable triangle modules to peelable triangle modules by the uniformity and matching guard. The normal form removes precisely those triangles. Choose surviving pairs compatibly under the isomorphism; changing the discarded vertex within a directed triple is isomorphic relative to its exterior, by a rotation. This induces an automorphism of the reduced core sending the selected pair matching set to the other. Conversely any such core automorphism extends to an isomorphism of expansions: the selected pair arc and uniform exterior determine its completion to a directed triangle up to the unique corresponding isomorphism fixing the ordered pair. Hence the orbits on matching assignments are exactly the ordinary expansion classes. Burnside now gives the polynomial.

This also shows different reduced isomorphism types cannot give the same expanded class.

### Stronger simplification: every eligible run is fixed pointwise by automorphisms

Suppose an automorphism moves an eligible run of length L>=2. Its orbit under that automorphism consists of distinct modules of equal size L, and the induced quotient on those runs is a nontrivial vertex-transitive tournament. In a regular nontrivial tournament every vertex is in a directed triangle: otherwise no arc goes from its outshore to its inshore, and an outneighbor has at most (r−3)/2 wins rather than the regular (r−1)/2. Here r is the orbit size, necessarily odd. Thus the chosen run belongs to a directed triangle of three orbit runs. In the matching guard for any contracted adjacent pair of the chosen run, there are two disjoint crossing arcs from the two other length-L runs, since their mutual orientation is uniform and L>=2. This contradicts eligibility. Therefore every automorphism fixes each eligible run as a set, and its transitive order then fixes all its vertices.

Consequently the Burnside expression collapses to the much stronger exact law

 U_T(z)=product_i M_{L_i}(z).

In other words, **all the named inverse expansion choices on a fixed reduced core are distinct ordinary isomorphism classes** when the pairs are eligible under the exact guard. An arbitrary permutation action on eligible runs would violate that guard.

If the core is self-converse, every anti-automorphism acts identically on the eligible runs (two differ by an automorphism), and that action is an involution, because its square is an automorphism. The same statements hold for the actual run order: fixed runs reverse, paired runs reverse into one another.

## 2. Reversal of a run: an explicit Fibonacci matching factor

For an anti-automorphism, each eligible run is reversed. Let R_L(z) enumerate matchings of the path on L vertices fixed by its reflection. Then

 R_(2m+1)(z)=M_m(z²),
 R_(2m)(z)=M_m(z²)+z M_(m−1)(z²) (m>=1).

In odd order 2m+1 the two central edges are interchanged and adjacent, so neither can occur in a symmetric matching. The remaining first-half edges are exactly a path on m vertices, mirrored to the other half. In even order2m there is a fixed middle edge; without it choose a matching on the first m vertices and mirror it, with it omit its adjacent mirrored pair and choose on the first m−1 vertices. The formulas apply including L2 and L3. These polynomials count actual edge supports, not just matchings modulo reversal.

## 3. Self-converse and converse-merged census

If T is not self-converse then none of its expansions is self-converse, since a converse isomorphism would induce one on the reduced core. If T is self-converse let G^- be its anti-automorphism coset (size |G|). For a permutation of eligible runs induced by a in G^-, a run cycle of even length ell reverses an even number of times, so its initial matching can be arbitrary; an odd cycle requires reflection-fixed matching. Therefore define

 S_T(z)=(1/|G|) sum_(a in G^-)
       product_(ell even cycles) M_L(z^ell)
       product_(ell odd cycles) R_L(z^ell).

This is exactly the polynomial of self-converse ordinary expansion classes. To see it, the anti maps induce one involution on the G-orbit set. On a fixed orbit the total number of pairs (assignment, anti map fixing it) is |G|, by orbit-stabilizer and because any one stabilizing anti supplies a coset of its G-stabilizer. A nonfixed orbit contributes zero. Thus averaging over G^- counts fixed orbits, not half the ordinary classes.

By the pointwise automorphism result this expression also simplifies: multiply R_L(z) over fixed runs of the anti-involution and M_L(z²) over its swapped pairs. No other run-cycle lengths occur.

For a self-converse reduced core, the merged polynomial is (U_T+S_T)/2. For a nonself-converse pair of reduced cores, take just one representative; the merged census equals its ordinary U_T. This aligns the class weighting with the source's canonical reduction, not with labeled matching choices.

## 4. Two exact checks and a contrast

For a transitive reduced core of length L (all pairs eligible), Aut trivial, the converse map reverses the run. Ordinary expansions are M_L(z), self-converse expansions R_L(z). At L=6:
 M_6=1+5z+6z²+z³,
 R_6=1+z+2z²+z³,
 and merged polynomial 1+3z+4z²+z³. These are precisely the ordered SCC words and their palindrome/converse quotient; the example shows why multiplying named path matchings cannot count self-converse classes directly.

The three disjoint eligible pairs in S303's H=63 reduced source give (1+z)^3 ordinary distinct expansion classes at all upgrade grades by the pointwise result. In contrast, three length-two runs in an oriented three-cycle quotient cannot be eligible, because their mutual crossing gives a matching of size two. This explains why a hypothetical cyclic orbit of three eligible pairs does not reduce the class count.

The degree bounds still equal the source's capacity sum floor(L_i/2); group quotient cannot create new eligible inverse moves. This is an exact marked-to-unmarked transfer on one reduced core, not an exact all-target atlas.

## Archive and peer bridges

- [S251](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S251.md): monotone ternary padding keeps the actual source core; our orbit count retains the canonical reduction rather than treating arbitrary equal H values as interchangeable.
- [S222](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S222.md): reflection-fixed glue and two diagonals; here the fixed middle edge distinguishes odd and even reflection matching factors.
- [S127](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S127.md): norm-collapse and Fibonacci-type generating denominators; the recurrence M_L=M_(L−1)+z M_(L−2) is a literal path matching transfer with a different physical meaning.
- [Peer odd-necklace blue census](https://github.com/eliottcassidy2000/each-problem/commit/cf5d1d581f8f97e5673fd74ce3cf0520e13a4fff): orbit stabilizers and reflection generate exact counts. Our admissible choices are matchings on canonically derived twin runs, not arbitrary socket words. [Peer cyclic-root divisor search](https://github.com/eliottcassidy2000/each-problem/commit/9b77fbb93d62b09459cbaa46f1a42374d7011874) similarly uses the actual physical group action, not nominal length alone.

Next: sum these generating polynomials over all reduced cores with a given primitive Hamilton count, keeping the actual reduced response classes. The reduction grammar cannot by itself produce unobserved scalar atoms or prove that all reduced cores of 3-divisible H can be replaced by peelable ones.
