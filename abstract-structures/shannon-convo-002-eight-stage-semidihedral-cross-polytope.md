# C002: a minimal real/complex carrier of the eight-step and three-step clocks

Conversation source lines 382–624: the philosophical eight-stage model introduces two simultaneous axes, a three-position opposition, and real/complex periodicities. The labels are interpretive; nothing here establishes a psychological law or derives Bott's theorem. We give an exact finite geometry that clarifies what is forced once the clock and its interaction symmetry are specified.

## 1. The precise extra axiom that distinguishes three

The temporal clock is C_8=Z/8 with T:n→n+1. Consider an interaction symmetry S:n→a n fixing the origin, a²=1 mod8. All four units are involutions. Modulo four, requiring reversal of the quarter-turn means a=−1 mod4, so a=3 or7. If S must NOT reverse the entire temporal orientation (exclude a=−1 mod8), then a=3 is forced. Without this additional constraint the number three is not forced by periodicity or orthogonality alone. This symmetry conjugates T to T³; it is not itself an advance by three steps. Both descriptions are available in the same group.

## 2. Minimal orthogonal realization, and why the eight sites are literally a cross-polytope

More generally let N=2^k, k>=3, a=N/2−1, the unique involutive unit that reverses mod N/2 without being total reversal. Put z=exp(2πi/N). On C² with its real Euclidean metric define
    T=diag(z,z^a), S(z1,z2)=(z2,z1).
Then S²=1, T^N=1, STS=T^a, and this representation of C_N⋊_a C_2 is faithful: T has exact order N and all nontrivial off-diagonal words T^iS lie outside <T>.

Its real dimension four is minimal. In any faithful real orthogonal representation, the restriction to T has an eigenvalue of exact order N, because all possible orders are powers of two and their lcm is N. Let it be z^b with b odd. Complex conjugation and the S-action force all four eigenvalues z^(b),z^(−b),z^(ab),z^(−ab), distinct because a is neither +1 nor −1 mod N. Thus at least four real dimensions. Our realization reaches this bound. It is irreducible over R: the two real conjugate-eigenvalue planes are irreducible under T and exchanged by S. Its real endomorphism commutant is exactly C, since commuting with T forces separate complex scalar multiplications on the two different planes and commuting with S makes those scalars equal. Hence a real four-dimensional carrier genuinely has a shared complex structure.

Mark the phase vertices
    v_n=(z^n,z^(a n))/sqrt(2), n∈Z/N.
Then Tv_n=v_(n+1) and Sv_n=v_(a n). For d=n−m their real inner product is
    <v_n,v_m>=(cos(2πd/N)+cos(2πad/N))/2
              = (1+(-1)^d) cos(2πd/N)/2.
Thus the even and odd phases belong to two orthogonal real planes, each forming a regular N/2-gon. In fact the second coordinate on each parity class equals ±conjugate of the first, giving those two orthogonal planes explicitly. For k=3 each polygon is a square and its vertices are opposite orthonormal basis vectors. Hence the eight stage vertices are EXACTLY the eight vertices of a regular four-dimensional cross-polytope, not merely a drawing of a spiral. At higher powers two larger orthogonal polygons replace the squares; the four-dimensional representation stays minimal, but the cross-polytope identity does not persist.

At N=8, n→n+3 is T³ and n→3n is S; these distinct operations satisfy STS=T³. On a real orthonormal basis v_0,v_1,v_2,v_3 the advance T is the signed four-cycle v0→v1→v2→v3→−v0, and S fixes v0, negates v2 and swaps v1,v3. The center v_n and −v_n=v_(n+4) have the same projected parity but opposite physical sign. Keeping both parity planes and the phase sign is a genuine marked geometry. Period-eight real phase and a real representation admitting a complex structure coexist exactly; these are elementary representation statements, not Bott periodicity in K-theory.

## 3. Full unit-coordinate extension

For any subgroup U of units modulo 2^k, the same argument gives the minimal real dimension of a faithful representation of C_(2^k)⋊U as |<U,−1>|, where −1 denotes inversion. A primitive eigencharacter of T forces the orbit under U and conjugation to occur, proving the bound. Conversely choose the character space on that orbit, permute it by U and impose conjugate-pair real coordinates. Its restriction to T is faithful, and a nonidentity automorphism acts as a nontrivial permutation of the primitive character labels, hence cannot be canceled by T. This generalizes the two-phase mark without pretending that a finite clock is the physical process it models.

Three structural sources: [Bott/exterior ungraded repair](https://github.com/eliottcassidy2000/each-problem/commit/01d6c8cfdb498b1185c3a31d3e930b71f4d4e448) distinguishes actual anticommutation from a period analogy; [dual root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) keeps both named coordinates; [the parent/three-child branch](https://github.com/eliottcassidy2000/math/commit/a64a29a233980143ca5df41acf65363abf03d3f0) supplies a distinct marked simplex lens. The [peer's F4 spread/triality](https://github.com/eliottcassidy2000/each-problem/commit/424117a4b13db01db9e1db543c587c26c26ee3f0) similarly separates linear combination from literal permutation. Our cross-polytope is a different representation (characteristic zero) with an explicit real/complex commutant. No interpretation of developmental stages, no Collatz equivalence, and no claim about automorphism tower looping follows.
