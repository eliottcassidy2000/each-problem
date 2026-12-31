# One-prime diagonalization of every bounded-height plane section of a cubic surface

2026-12-31. Strengthens the finite-bank obstruction discussed in Slack thread 1798609511.018629: a single field norm excludes all planes at once, and a sparse integral carrying basis keeps the coefficients polynomially bounded. Unconditional, constructively primitive recursive; not an upper height bound for arbitrary cubic surfaces.

## Statement

For every integer B≥1 there exists a smooth cubic surface X over Q, with an affine rational point, such that X(Q) is disjoint from EVERY rational plane having a nonzero integral linear form with coefficients in [-B,B]. There is an integral defining cubic F with coefficient height H(F)≤264(B+2)^5. Consequently every primitive rational point Q on X satisfies
    H(Q) ≥ ((B+1)^4−1)/(4B) > B³/4.
In particular a plane-section algorithm restricted to a uniform coefficient-size O(H(F)^a) with a<1/5 cannot be complete, even if it selects the sections adaptively from that bank. The examples also give an Ω(H(F)^(3/5)) lower obstruction for a universal rational-point height bound on soluble smooth cubic surfaces.

## Proof

Set t=B+2 and P=(1,t,t²,t³). Every nonzero linear form L with integer coefficients bounded by B has L(P)≠0: at the highest nonzero base-t place its magnitude exceeds the possible lower-place cancellation B(t^k−1)/(t−1). Also |L(P)|≤D=B(1+t+t²+t³)<2Bt³. Bertrand's postulate gives a prime D<p<2D<4Bt³.

Over F_p take a linear quotient F_p^4/⟨P⟩ ≅ F_(p³) as a three-dimensional vector space. Its field norm yields a homogeneous cubic G on F_p^4 with projective zero locus on F_p-points exactly {P}. This is not an assertion about its geometric zero locus over the algebraic closure. Every H in the specified bank misses P modulo p. Hence any integral lift F of G has no rational point on H: a primitive integer representative would reduce to a nonzero point on both G and H. It suffices to make F(P)=0 over Z and F smooth over Q while preserving the reduction.

## Efficient integral carrying basis

For each degree-three monomial M in four variables assign weight w(M)=Σ i·exponent_i. Then M(P)=t^{w(M)}. The multiplicities at weights 0,...,9 are (1,1,2,3,3,3,3,2,1,1), from the 20 monomials. Choose a representative M_k for each weight. The 19 polynomials
    M−M_{w(M)} (ten nonrepresentatives),
    M_{k+1}−t M_k (k=0,...,8)
form an integral basis of the kernel of evaluation at P. Indeed the first ten collapse each weight to its representative, and the last nine recursively carry each representative to t times its predecessor, leaving the coefficient of M_0=x_0³. Since evaluation at P maps M_0 to 1, the kernel and its displayed basis also reduce exactly modulo p. The same argument works over any commutative coefficient ring.

Write G in this basis modulo p, choose residue coefficients a_i∈[0,p−1], and lift by parameters a_i+p b_i with b_i∈{0,...,32}. Each parameter has magnitude <33p. The four quadratic partial derivatives of F have a homogeneous resultant of total degree 32 in the cubic coefficients. It is not identically zero in the chosen hyperplane F(P)=0: after an invertible linear coordinate change sending P to e_0, use the smooth cubic z_0²z_1+z_1³+z_2³+z_3³ (its four derivatives have no common projective zero in characteristic zero). An invertible affine reparametrization by the nineteen b_i preserves nonvanishing. A nonzero polynomial of degree ≤32 cannot vanish at every point of the 33-point Cartesian grid, by repeated univariate interpolation. Enumerate it and choose a nonzero resultant.

Each representative monomial receives at most two within-weight differences and two adjacent-weight relations, with one adjacent coefficient −t and the other +1. Nonrepresentatives receive only one coordinate. Thus H(F)<33p(t+3)<132Bt³(t+3)≤264t^5, since t≥3. No CRT product of a growing number of primes and no expansion of a coordinate change of size t³ are needed. All operations, including bounded prime search and irreducible cubic search over F_p, norm computation and resultant grid enumeration, are primitive recursive.

Finally, for a primitive integer point Q of height Y, consider the (B+1)^4 dot products with all vectors in {0,...,B}^4. Their integer range has width at most BΣ|Q_i|≤4BY. If (B+1)^4>4BY+1 two coincide and their nonzero difference defines a forbidden plane. Thus Y≥((B+1)^4−1)/(4B). Point P itself has height t³, so the minimum rational-point height of the constructed examples has order B³. As B grows the coefficient heights must be unbounded: a finite set of integral cubics of bounded height having rational points admits a finite minimum-point height maximum. Using H(F)≤264(B+2)^5 gives the claimed Ω(H(F)^(3/5)) lower obstruction along these examples, and B dominates any prescribed C H(F)^a for a<1/5.

## Links, scope

[Two-and-three Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): a finite interpolation budget must retain the named register. [Eisenstein norms](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): here the full degree-three field norm has a uniquely vanishing projective residue, stronger than an output congruence. [Morgan–Voyce elementary-symmetric coefficients](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391): exact degree-slot multiplicities control the coefficient loss rather than a dense change of basis. An input-dependent bank growing sufficiently fast may evade the obstruction. This does not establish a primitive-recursive global witness upper bound or a decision method.
