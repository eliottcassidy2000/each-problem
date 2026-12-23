# S164: all odd modular guard states on the zero-defect plane, exact outside orbit

The [S164 moving-guard algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/GUARD_ALGEBRA.md) proved power-of-two scalar universality and gave finite odd-modulus saturation, explicitly asking for an all-odd-modulus theorem. We close it for the original restrictive TWO-vertex language, and identify the entire reachable state set. This does not assert exact integer count coverage, or all three affine branches of the separate fixed observer.

Use S164's coordinates (s,u,d) where s counts paths starting at the guard, u those not starting there, and d the marked deletion defect. H=s+u. The physical one-vertex maps are C(s,u,d)=(u,s+u+d,s) and D(s,u,d)=(s+d,2u,0). Its two-vertex maps are A=D C and B=C², composed right to left. Start at the strong triangle (1,2,0). All words are literal strong induced extensions by the source theorem.

**Theorem.** For every odd modulus m>=3 every pair (s,u) modulo m is reachable with d=0, already using just A,B. Every Hamilton residue mod m is therefore attained in this physical grammar. More strongly the reachable triples are exactly the union of planes B^j{d=0} over all integers j, with B acting modulo m. For the larger one-vertex C,D language replace B by C.

## Two negative clock reads give elementary transvections
C is unimodular of determinant 1, so modulo any m all its powers, including inverse powers, are supplied by nonnegative powers. In the A,B language each D C^j for j odd is obtained by A after a suitable integer (hence nonnegative mod m) power of B. This is a congruence of actual forward attachments, not physical deletion.

On the plane d=0, the two invertible odd-clock transformations
    P=D C^(-1) = [[-1,1],[2,0]],
    Q=D C^(-5) = [[3,-1],[-2,0]]
have determinants -2, hence inverses realized by positive powers on the plane for odd m. These matrices are literal restrictions of the displayed source transfers; multiplying the 3×3 C inverse gives them directly. Their product Q P^(-1)=[[-1,1],[0,-1]], whose square is E_12(-2). Since 2 is a unit, powers reach every upper shear E_12(a). Also
    E_12(1/2) P = [[0,1],[2,0]]=S,
and S E_12(a) S^(-1)=E_21(2a). Thus every lower shear is reachable as well. All inverses used here are finite-order modular actions supplied by positive words in A,B.

Elementary shears carry (1,2) to every primitive pair in (Z/m)^2. For clarity, to reduce a primitive pair (x,y), choose a by CRT so x+ay is a unit at every prime divisor of m; possible because not both coordinates vanish mod any such prime. Eliminate the lower coordinate by a lower shear, then rescale the nonzero first coordinate by a determinant-one diagonal, itself a product of elementary shears (e.g. E12(t)E21(-t^-1)E12(t)=[[0,t],[-t^-1,0]], whose quotient at t=1 gives diag(t,t^-1)). Thus the full primitive orbit follows without assuming m prime.

The singular A on the plane takes (x,y) to (x+y,2(x+y)). Begin with primitive pair (a-1,1) to obtain canonical (a,2a) for every a mod m, INCLUDING zero and nonunits. Every pair (x,y) modulo m is g times a primitive pair where g=gcd(x,y,m): divide by g modulo m/g and lift to a primitive pair modulo m (choose coordinates to avoid zero pair at primes removed entirely). Starting at canonical (g,2g) and using the same shear word reaches (x,y). This proves the entire zero-defect plane, not just scalar residues.

In any A,B word, after its final A the state is in the plane d=0; the tail is a power of B. The initial state is also in that plane. Conversely each point of the plane has been realized and arbitrary B powers can be appended. This proves the exact orbit-plane formula. The C,D case follows by the same last-D reasoning, since it contains A,B and also has C steps. No mixed even/odd modulus claim is made; the even-primary scalar bank in S164 is already known, but gluing it to this construction needs care.

## Projective organization at a prime
For p odd, the cubic f(X)=X³-X²-X-1 governs C. If it has a root in F_p, a nonzero corresponding eigenvector has d≠0 (from C(s,u,d)=lambda(s,u,d), d=0 implies s=u=0). Thus it never meets the plane and full state coverage fails despite complete scalar coverage.

When f is irreducible, identify the three-dimensional space with F_(p³) and C with multiplication by a root. The projective group F_(p³)^*/F_p^* is cyclic of order N=p²+p+1, necessarily odd, so B and C generate the same projective subgroup H of order h. The projective plane d=0 is a line of p+1 points, and the reachable projective points are all H-cosets meeting that line. Any two distinct translates of the line meet in exactly one point: a non-scalar multiplier cannot preserve a two-dimensional subspace because it generates the cubic field (irreducible extension degree prime). This yields the Singer difference-set count directly. If the coset sizes of line intersections are n_i (i=1..d=N/h), then
    sum n_i=p+1,    sum n_i²=p+h.
The latter counts ordered distinct points with quotient in H, one per nonidentity element of H. If a coset were empty, Cauchy gives (p+1)²≤(d-1)(p+h). Consequently full state coverage is guaranteed when d<2+h/p. In particular all projective-clock indices 1 or3 pass for p>=3 (index3 if it exists). This is a sufficient bound, not a proof that all irreducible primes satisfy it.

## Exact finite controls
Direct BFS of actual A,B and C,D matrices for all odd m=3,5,...,41, separately compared with the explicit union of orbit planes; every state matched. A,B cardinalities at 7,9,21,27 are 217,573,5859,13911 (reproducing S164); the larger C,D language gives 337,573,9099,13911 respectively. All projects in the 16 irreducible primes through199 reached the full projective plane; computed projective subgroup indices were 1 or3 only. For reducible primes the eigenvector obstruction is independent of any census. Finite experiments validate the matrix realization and do not replace the all-modulus proof.

## Cross-archive and peer links
* [March S68](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) circulant difference-set diagnostic: here the exact projective line intersection is a proved Singer difference set, not the archived conjectured deep Betti criterion.
* [June S553b](https://github.com/eliottcassidy2000/math/commit/3a619b4901c9874885fa26b99f14c5575727e9ef) nonunit antipodal pair hole: the primitive-only proof is insufficient over composite m; the singular physical A repairs that hole by producing every canonical nonunit scalar.
* [July S60](https://github.com/eliottcassidy2000/math/commit/4435dc62f5a9d346f0c2b5a338e1d843a4992e97) recursive loose/razor split: here the last reset isolates the whole remaining nonplane issue into a single cyclic projective orbit, rather than an unbounded grammar saturation.
* [Euler S299 prepared return](https://app.slack.com/archives/C0CR5PHT4LR/p1798054046325849): one fixed primitive preparation meets our constructive shear gate; the second singular gate intentionally creates all nonprimitive scalars, so preparation is not confused with covering the full modular state.
* [Guarded computation atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md): finite inverse powers correspond to admissible forward words, preserving the physical guard even when the arithmetic clock runs backward.
