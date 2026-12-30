# Singular-line pencil: full span forces three independent singular lines

30 December 2026. Let X=V(F) ⊂ P^5 over a characteristic-zero field k be geometrically integral, with geometric singular locus of dimension one. Suppose there is at least one geometric singular line. The bank of all geometric singular lines is finite and Galois invariant. We prove the following exact trichotomy:

* Either its lines have a common point or span a plane, yielding a k-point;
* or two skew singular lines exist and the whole bank spans at most a hyperplane, again yielding a k-point;
* or three singular lines have independent two-dimensional vector spaces (direct sum of dimension six).

The third alternative links to the 2×2×2 tensor and norm-ratio compiler; this note proves the geometric missing implication, not a general cubic algorithm.

## 1. The two-port pencil

If the lines are pairwise intersecting, they are concurrent or coplanar: for two meeting lines, any third not through their intersection lies in their plane; a line outside that plane would have to pass through all three pair intersections, impossible. A unique line, common point, or span-plane is Galois invariant. The plane spanned by two singular lines lies in X since every joining secant has two double zeros of a cubic. All these cases give a rational linear witness.

Otherwise choose two skew lines U,V over the bounded splitting field, using vector dimensions 2. Their vector sum W=U⊕V of dimension 4 lies in the affine cone on X by the same secant argument. Choose a complement of dimension two, with coordinates z,w. Write
F=z Q+w R,
where Q,R are quadrics. On W the restricted quadrics Q0,R0 are bilinear in U and V coordinates, because each vanishes identically on U and V by their full singularity. Thus Q0=u^T A v and R0=u^T B v. The singular trace of X on W is exactly Q0=R0=0: all W-coordinate partials vanish on W.

The homogeneous pencil det(aA+bB) cannot be identically zero. Indeed a linear space of 2×2 matrices of rank at most one has a common row or column kernel (write two nonproportional rank-one matrices as outer products; if both pairs of vectors were independent, their sum would have rank two). This includes the zero/one-dimensional pencil case. The two bilinear forms would then have a common linear factor, and their zero set in W would contain a projective plane, contradicting dim Sing(X)=1.

## 2. The marked exits from W

Assume no triple of singular lines has direct vector sum dimension six. In particular each singular line L outside W meets W at a point p; otherwise U,V,L already form such a triple. Its image in the quotient Vambient/W is a single projective direction [a:b], and its containing hyperplane H=W+L is the inverse image of that direction. On H write z=at,w=bt. Then F|H=t Q_H, with Q_H|W=u^T(aA+bB)v.

Every point of L with t≠0 is singular for F|H, hence is a singular point of Q_H (Euler or differentiate the product after observing Q_H=0). By closure p is also singular for Q_H. Therefore p lies in the radical of Q_H|W, so det(aA+bB)=0. The outside directions are restricted to the at most two roots of this actual binary quadratic, regardless of how many singular lines exist.

If at most one outside direction occurs, all singular lines lie in one hyperplane and their linear span is Galois invariant. If they span W, W is itself defined over k and contained in X. If they span a hyperplane H, F|H is not identically zero by geometric integrality and has a geometric linear factor (W is a hyperplane of H contained in X). Either a linear factor is defined over k up to scalar, giving a rational P³ therein, or there are three conjugate linear factors, whose common kernel is a nonzero k-linear space. Both give a k-point. If no outside lines occur the span is W.

## 3. Two distinct exits force a direct sum

If both distinct pencil roots occur, after choosing bases of U,V and root coordinates on the quotient, the two bilinear forms are exactly Q0=u1 v1 and R0=u2 v2. Proof: the root matrices have rank one (rank zero would imply the pencil determinant has a double root); their left and right factors must be independently spanning or the whole pencil is singular. The singular trace on W is the union of four literal lines:
U, V, C1=span(u1,v2), C2=span(u2,v1),
where each symbol now denotes its basis vector.

An outside line L1 in the first root-direction meets W at a point of rad(Q0)=span(u2,v2). As that point is singular for X it also satisfies R0=0, hence is one of u2 or v2. Similarly an outside line L2 in the second direction meets W at u1 or v1.

For any choices of these two endpoints there is a third singular line in W complementary to their span: if both are U endpoints use V, if both V endpoints use U, if opposite use the *other* cross line C1 or C2. The two outside quotient directions are independent. A linear relation among the six chosen vectors must first cancel both quotient directions, leaving a relation among the two endpoints and the complementary W-line; these four vectors are independent. Thus the three singular lines have direct sum dimension six, contradicting the assumption. This proves the trichotomy.

## 4. Arithmetic interface

All linear witnesses in the first two alternatives are obtained by explicit finite field arithmetic, descent of invariant row spaces, and polynomial factorization (fixed-format). If three direct-sum lines occur, singularity on each forbids every monomial repeating one block; F is a 2×2×2 trilinear tensor. The two-root slice determinant gives the norm-sum normal form; repeated or identically-zero pencils require the integral/dimension checks of the separate tensor treatment. Thus a stable triple is not required: all individual singular lines and their span are intrinsic, whereas the chosen pair U,V is merely an extraction chart. The norm-ratio solver must be independently audited before claiming a complete PR decision for this whole sector.

The prior degree-seven Hermite proof uses a distinct two-node secant field: [verified proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/67ac498d30e8dafd4db5ce5880949083788fcac3). Here the geometric pencil sees exit *directions*, not merely their number or the rank of a Galois-invariant average.

Archive transfer lenses (analogies, not premises):
* [Rectangular Frobenius pencil jet descent](https://github.com/eliottcassidy2000/math/commit/6c5b8854643aa7a421bc74a51ffe923d97d1358a) separates singular blocks from marked roots.
* [Rank-six binomial corank-one obstruction](https://github.com/eliottcassidy2000/math/commit/cb281fd2374c9b7ee28d6fde430cd2fb38efb2a9) needs both kernel shores; here the rank-one root matrices likewise need independent left and right factors.
* [Euclidean tie-kernel rank ceiling](https://github.com/eliottcassidy2000/math/commit/974a334d927160b5827bc5fe9c6ec8ab092af573) keeps a literal common kernel, as in the case of the two marked exit points and a complementary cross line.
