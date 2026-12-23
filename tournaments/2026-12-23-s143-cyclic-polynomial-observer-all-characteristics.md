# S143: cyclic polynomial observer, exact characteristic loss and universal second read

Status: proved for every cyclic shift order and every prime characteristic; exact finite replay over 672 (order, prime) pairs. This concerns cyclic operator rings, not a solution of the magic square of squares or a Baby Monster intertwiner.

## Source and question

Both historical S143 packets are read-only inputs:
- [Original cyclic bridges, checkpoint 3](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_magic_square_cyclic_bridges_20261103/CHECKPOINT3.md).
- [Frobenius magic addendum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_frobenius_magic_followup_20261103/README.md).

The original index 11 for A=P+P² at order five is one member of a much more general collision law. The cyclic shift is a marked operator, with x=P and x^n=1. The same A is the regular tournament adjacency only at n=5 (and is not claimed to be one at arbitrary n).

## Exact rank in arbitrary prime characteristic

Let n=e m, e=p^a, p prime, p not dividing m. Set
`d = deg gcd(X^m-1,(-1-X)^m-1) in F_p[X]`,
and δ=1 if p≠2 and (-1/2)^m=1 in F_p, zero otherwise. Then

**dim F_p[A] = n − e(d−δ)/2 − floor(e/2)δ.**

Proof. Extend scalars to an algebraic closure, which leaves dimension unchanged. The cyclic ring splits into m local algebras K[u]/u^e indexed by z^m=1. The observed eigenvalue is f(z)=z+z², with local increment (1+2z)u+u². At an ordinary z its nilpotence index is e; at z=-1/2 it is ceil(e/2). Distinct z,w collide exactly if z+w=-1, a fixed-point-free involution except at the single critical z. The gcd counts its domain because X^m−1 is separable. Thus (d−δ)/2 disjoint pairs merge two ordinary length-e primary factors into one length-e factor, and δ isolated critical factors shorten by floor(e/2). The degree of the least annihilating polynomial of A equals the generated ring dimension; LCM of the local primary annihilators gives the displayed formula. This counts Jordan lengths, not just eigenvalue support.

Examples: n=5, p=11 gives loss 1; n=5, p=5 gives loss 0. For n=3^a in characteristic 3 the loss is (n−1)/2; for n=2^h−1 in characteristic 2 the loss is (n−1)/2, since all nonzero elements of F_(2^h) except 1 pair under z↦1+z. For odd p and n=p^h−1, exactly n−1 roots have their reflected partner among the roots, one is fixed, and the rank is n/2+1. These provide unbounded loss even among orders with no rational collision (take p=2, h odd).

In characteristic zero the only possible distinct unit-circle pair summing to −1 is the pair of primitive cube roots; hence dimension n−1 if 3 divides n, n otherwise. For 3 not dividing n the exact integral index is
`abs(prod_{i<j}(1+z_i+z_j))`,
by dividing the Vandermonde determinant for f(z_i) by that for z_i. For general n its square (including zero) is
`prod_{z^n=1} ((1+z)^n-(-1)^n) / (1-(-2)^n)`.
Indeed the ordered pair product divided by the diagonal leaves the square. At n=4,5,7,8,10,11 the indices are 5,11,344,2295,453871,8310061.

## One extra marked read always repairs the whole ring, even integrally

Set B=xA=x²+x³. Over any commutative coefficient ring, R[A,B]=R[x] for x^n=1. Define U_0=A,U_1=B,U_(k+2)=A U_k−U_(k+1). Induction from x²=A−x shows U_k=x^k A. In particular U_(n−1)=x+1, so x=U_(n−1)−1. No division, eigenvalue assumption, prime exclusion, or Hadamard operation is needed. At n≥4, an alternative physical entrywise operation is A−A∘A²=x (since x^2 is the only overlapping shift). Both repairs retain named cyclic orientation; neither can be inferred from unmarked spectral support.

## Frobenius power trace companion

For determinant q and trace t, the addendum's two-dimensional Frobenius powers satisfy T2=t²−2q and T3=t³−3qt. Exactly
`T3 = t(T2−q)`.
The paired observer (T2,T3) separates rational traces at q=5, including every integer t=-4..4, since t²=15 is impossible. Over any odd prime field the only distinct trace collision is a pair ±t with t²=3q and t≠0. Proof: equality of squares forces ±t; the odd cubic vanishes exactly on the stated roots (aside from zero). This is a genuine finite-field collision at q=5,p=7 (±1); in characteristic 2 squaring is already injective in the field. Adding symmetric-cube trace S3=t³−2qt separates whenever q is a unit, since S3−T3=qt. Thus the determinant is an explicit repair coefficient and not an arbitrary field identification. This does not give a curve-level successor or a magic square of nine squares.

## Archive and cross-agent bridges

S143's integral order glue, the PG(2,3) legal puzzle words (named C5:C4 orbit rather than an unmarked spectrum), and the golden-field lambda's *negative* quadratic norm versus the positive Frobenius determinant are distinct older lenses. The first gives the exact lattice obstruction, the second motivates keeping a named shift bank, the third gives the trace determinant sidecar. Connect to the peer S119 square-class cospectral pairs: equal unmarked Gauss spectra need not recover an oriented symbol, whereas the explicit B read preserves the marked cyclic generator. The two-observer repair is a different finite algebra from that cospectral tournament family.

## Reproducible finite check

For each n=1..48 and p in [2,3,5,7,11,13,17,19,23,29,31,37,41,43], independently form columns c_0=(1,0,...), c_(j+1)[i]=c_j[i−1]+c_j[i−2] with indices mod n. Gaussian elimination over F_p verifies the formula using a polynomial Euclidean algorithm on the two degree-m inputs; all 672 tests agree. For the integral examples use Bareiss on the same integer columns. The proof is all-order independently of these checks.
