# Nonlinear named-root sections still do not give an affine plane

A complementary class to the [linear-section obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4b0e9161560b18f9de3a4bfc18be94d505b29c97) follows from the [global projective incidence](https://github.com/eliottcassidy2000/each-problem/commit/103de10365ee778fa8d6e89a506c662cd4aa56ab). Let s=s(a,b) be any polynomial over C and take the nonlinear target graph

    c=2a s³−b s²+2s.

It is an affine plane in the target, and v=s(a,b) is a named projective root in the inverse incidence. Its simplicity is measured by

    D_s=6a s²−2b s+2.

This polynomial is nonzero since D_s(0,0)=2. If s is nonzero it is nonconstant: otherwise s(3as−b)=0 identically, which is impossible since b is not divisible by a. The simple part of the named root gives an actual irreducible component of the pulled-back source isomorphic to {D_s≠0}⊂A²: the corresponding section of the projective incidence is closed, and it is locally open in the unramified incidence because a finite étale map has locally separated sheets. Equivalently, divide the equation by (v−s); the other factor at v=s is D_s, so the two components do not meet on the simple locus. The named component is not an affine plane when s≠0, because D_s restricts to a nonconstant unit.

There are also generically two other simple roots in the inverse incidence. At most a proper algebraic set can have a multiple root on this graph: specialize a=0 and vary b. The polynomial there is −b v²+2v−c and the third projective root at infinity is simple for b≠0. Its named root has derivative 2−2b s(0,b), a polynomial with value 2 at b=0, so the quadratic also has distinct roots for generic b. Hence the named component is proper, and the entire pulled-back source is reducible, so cannot itself be an affine plane. If s=0 the named plane is genuinely A², but its restriction is the original automorphism on x=0. Thus even a nonlinear graph with a polynomially programmed projective root cannot use that root to produce a planar collision, nor can its full inverse image be a planar source. This leaves nonlinear sections without such a root and questions about individual other components open.
