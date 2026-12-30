# Dual Latin contacts force four reduced base points: the simple-pencil guard is automatic

The [nine-entry completion](https://github.com/eliottcassidy2000/each-problem/commit/ce0da7f579617bcbba57dbde6960b0ee1ee13fdf) and [coincident-support completion](https://github.com/eliottcassidy2000/each-problem/commit/7c8ffd80e871f096b671260f9b212c73c5ac6013) still needed a simple-pencil hypothesis on the Q pairs. This proof removes it in the actual smooth transverse three-conic contact bank, using **lengths** before assuming four distinct points.

Work over the geometric characteristic-zero field. Let Q_i (i=1,2,3) and G_j (j=1,2,3) be smooth conic equations, pairwise nonproportional within each family, and each Q_i−a_ij G_j have rank one with a_ij nonzero. Assume the actual polynomial identity

    c² + beta Q_1 Q_2 Q_3 = k G_1 G_2 G_3,  beta,k nonzero,

and that any singularity of D=G_1G_2G_3 has all Q_i values nonzero (the reviewed transverse, invertible-crossing guard). Then any pair of Q conics intersects in four distinct geometric points and their pencil has three distinct determinant roots. The three G_j give the three different singular pencil members.

## 1. Length-weighted sign partitions without reducedness

Fix two Q conics, call them Q and Q'. Their intersection scheme Z is an effective divisor of degree four on the smooth conic Q by Bezout. No G_j vanishes at a geometric point of Z: if two Q vanish and some G vanishes, the identity gives c=0, so differentiating yields dD=0 at that point, contrary to the invertible-crossing guard.

Since each rank-one difference is a square of a linear form, normalize the signs and constants to write

    G_j - Q/a_j = l_j²,    G_j - Q'/a'_j = l'_j²

(the minus sign in previous conventions can be absorbed over the geometric field). On Z both l_j and l'_j are units in a local trivialization and their squares coincide. Thus their ratio is exactly +1 or -1 in each local Artin ring of Z, including all nilpotents: (r-1)(r+1)=0 and precisely one of the factors can be a unit because characteristic is not 2. Each sign class is a union of entire local schemes.

Subtracting the displayed identities gives the factorization of the corresponding pencil member:

    Q'/a'_j - Q/a_j = (l_j-l'_j)(l_j+l'_j).

Neither linear form is identically zero, since Q and Q' are nonproportional. Restrict to Q: its respective zero divisors have degree two each, are disjoint on Z (the two l values are nonzero there), and their sum is exactly Z. Therefore each sign class has length exactly two, with multiplicities included.

On Q, the discriminant identity reduces to c²=k product_j l_j². Hence c|Q is a fixed scalar square root of k times product_j l_j (equality of sections on an integral curve). The same holds on Q'. Evaluation on Z yields that the product of the three ratio signs is constant across ALL local schemes. This is a length-weighted Latin condition, not yet a set-level quartet assumption.

If a local point of Z has multiplicity >2, it cannot fit into either length-two class. If some point has multiplicity exactly 2, then for every j it occupies an entire sign class, with all other points occupying the opposite class. Thus all three partitions coincide as unordered partitions. The product of the three signs is then opposite on the two complementary classes, contradiction (respective orientations only multiply it by a constant). This excludes every nonreduced length pattern of degree four. So Z consists of exactly four distinct geometric points.

## 2. Simple roots and Latin completion now follow

The three length-two partitions of these four points must be distinct: a repeated pair of partitions would cancel in the product, leaving the third balanced partition rather than a constant. Each describes the two factor lines of a distinct rank-two pencil form. Their factors are distinct because their supports on Z are disjoint. No three of the four points are collinear since they lie on the smooth conic Q. Thus these are the three distinct singular pencil members (also the three pairings of four points); their determinant roots are simple since the determinant is cubic with nonzero leading and constant terms. This applies to every Q pair with the same argument. Interchanging Q and G gives the usual forward Latin law wherever the symmetric no-boundary condition holds.

Consequently the independent simple-pencil-root guard in the fixed Q-bank completion is not an additional genericity assumption in this actual three-conic geometry. The coincident-support bound of at most two corrections per root pair remains applicable. The Galois selection and actual rational-point extraction remain unproved; no conclusion that all such grids are simultaneously diagonal is drawn here.

The key distinction from assuming four crossing points at the outset is the local Artin-ring sign split: a double point cannot be distributed between two sign classes to artificially repair the product. This is parallel to [signed overlap bank](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [named relative phase](https://github.com/eliottcassidy2000/math/commit/6896dc29148baa697a10fa64c2e7d460c95dfc8b), and [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871); the [general odd-polygon obstruction](https://github.com/eliottcassidy2000/each-problem/commit/fc4c7e76a20d2968a944c8b704e8dbe29b3659eb) also derives incompatibility from three shared sign registers rather than from an independent count.


## 3. All odd-sheet generalization and exact multiplicity parity

The length argument uses only the parity of the number m of opposite contact sheets, not m=3. Whenever the same normalized square restrictions and product identity hold on Q,Q' with m odd, a length-two local factor again forces every partition to be the same and an odd product cannot be constant. Thus the length-four intersection must be reduced. In the reduced quartet identify its elements with F2². The three possible balanced partitions correspond up to constant signs to the three nontrivial characters chi_1,chi_2,chi_1 chi_2. If the m opposite sheets use them with multiplicities a,b,c, the product is constant iff a+c and b+c are even, i.e. **a,b,c have the same parity**. For odd m they are all odd and thus all three pencil roots occur; for m=3 they occur exactly once. For even m they must all be even; the doubled directions are then a possible repeated-register phenomenon, and one cannot infer reducedness from this parity alone. This is a literal finite Walsh multiplicity law for the three directions, with no matrix genericity or assumption that signs are independent.
