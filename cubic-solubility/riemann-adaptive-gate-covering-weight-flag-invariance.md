# Adaptive determinant gates: the geometric weight flag is invariant, but free scales admit logarithmic covering

2026-12-30. This answers the adaptive-bank question in [Weil's joint gate note](https://github.com/eliottcassidy2000/each-problem/commit/dafa1e54d806781ab27a614bbd1138893e65ab78) and uses the actual weighted reduction in [the all-extension-degree theorem](https://github.com/eliottcassidy2000/each-problem/commit/0182d7115f829dace3b863f4e527305c3f999ec0). Scope: local chart compiler and invariance; not primitive-recursive global rational solubility.

## 1. Two different meanings of adaptive

For p>3 and A nonzero in F_p define B_A={k : A t^3-k t-1 has no root}. Any adaptive choice of fixed-menu gates according only to their previous rootless/rootful answers has a fixed all-rootless branch. If it guarantees a root in at most r reads, the A's along that branch constitute a fixed covering bank of at most r gates. The same conclusion holds if responses return the number of roots or an actual root: the no-root reply is the same throughout the failing branch. Conversely a fixed covering bank is such an adaptive algorithm. Thus worst-case guaranteed depth equals the minimum fixed covering size. The lower bound from the cited Weil result applies without loss: for any epsilon>0, r>(1/4-epsilon)log_2 p for sufficiently large p. With b input side-information bits before the queries, the union of all at most 2^b failing-branch menus is a fixed covering bank, so 2^b r must obey the same lower bound. These claims do not assume that the phase k is hidden when it is explicitly part of the input.

If k itself is known AND A is a free variable, a single selected gate suffices: choose t among {1,-1,2} avoiding kt+1=0 and 2kt+3=0 (at most two exclusions). Set A=(kt+1)/t^3. Then t is a simple nonzero root, since 3At^2-k=2k+3/t. Such a choice generally changes the actual cubic, and is not a coordinate change on a fixed fourfold.

## 2. A complementary sharp elementary column count

Let chi be the quadratic character of -3. For every fixed nonzero k the number of A in F_p^* for which k lies in B_A is exactly (p-chi)/3. To prove it, invert t to x=1/t: A=x^3+kx^2. Nonzero A automatically entails x!=0. Count the image of f(x)=x^3+kx^2 on all of F_p. An ordered pair x!=y with equal images lies on the affine conic x^2+xy+y^2+k(x+y)=0. After translation by k/3 the right hand side is k^2/3, nonzero; the nonsingular conic has p-chi points (the projective completion has p+1 and the infinity binary form has 1+chi zeros). Two of these are diagonal, x=0 or -2k/3. Thus the number of ordered distinct pairs is p-chi-2.

Let N_i count values with exactly i distinct preimages. The two critical values 0 and 4k^3/27 each have two distinct preimages; these are all and only the two-root values (a cubic with two known roots must have its remaining root rational, so a repeated root is necessary). Hence N_2=2, 2N_2+6N_3=p-chi-2, giving N_3=(p-chi-6)/6. From sum N_i=sum iN_i=p, N_0=N_2+2N_3=(p-chi)/3. Value A=0 is not among them, proving the claim. For k=0, the rootless count is (p-1)(1-1/gcd(3,p-1)) instead.

Consequently the exact fraction of bad gates at any nonzero phase is beta=(p-chi)/(3(p-1)). Also B_A is constant on k times cube roots of unity: substitute t/u for t when the phase is multiplied by u with u^3=1. There are m=(p-1)/gcd(3,p-1) nonzero phase classes. In each step average the remaining bad count over all p-1 A's and choose a gate achieving at most beta times the remaining count. If p=1 mod3 first choose A=1 to handle phase zero; if p=2 mod3 every A handles zero. Thus a fixed covering library exists of size at most 1_{p=1 mod3}+min{r>=1 : m beta^r<1}, constructible by bounded exhaustive finite-field enumeration. Together with Weil's lower bound this proves Theta(log p) worst-case fixed bank size, including root-feedback adaptivity. It is not a lower bound on arbitrary geometric solubility algorithms.

## 3. Why the free-scale trick cannot be obtained by the natural weighted congruences

Work over Q_p with pi^3=p, D=diag(1,pi,pi^2). Assume both ternary forms have integral normalized reductions g(D^-1 z)=sum u_i z_i^3 and h(D^-1 z)=sum v_i z_i^3 modulo pi, with c_i=u_i v_i and d_i=(u_j v_k+u_k v_j)/2 all nonzero. The polarized lift F=J_{g,h}(M)+lambda det M has normalized determinant parameter mu=lambda/p^2. Its three weighted lanes give c_i a^3-mu a b^2-d_i b^3, so upon putting a/b=d_i t and dividing by d_i their gate data are A_i=c_i d_i^2, k=mu_bar.

Allow a rational congruence M=T M' T^t where T in GL_3(Q_p) preserves the normalized lattice up to homothety: S=pi^{-ell} D T D^-1 belongs to GL_3(O_{Q_p(pi)}) for some integer ell. This includes phase-dependent choices of T. Each nonzero entry of S has valuation congruent to i-j-ell modulo 3. Reduction can therefore have nonzero entries only in positions with i-j=ell mod3. Since S is invertible, it reduces to a monomial matrix, with cyclic permutation sigma and nonzero residues s_i (column i). Put delta=prod s_i. The normalized transformed forms p^{-ell}g(Tx), p^{-ell}h(Tx) reduce to u_{sigma(i)}s_i^3 and v_{sigma(i)}s_i^3. Their polarized cubic lift is p^{-2ell} J_{g,h}(T M' T^t), by tensor contraction covariance. The new determinant parameter is mu'=p^{-2ell}mu det(T)^2; its reduction is mu_bar delta^2, because det S=p^{-ell}det T. Thus
    c_i'=c_{sigma(i)} s_i^6,
    d_i'=d_{sigma(i)} s_j^3 s_k^3,
    A_i'=delta^6 A_{sigma(i)}, k'=delta^2 k.
The gate with (A_i',k') is identical under t'=t/delta^2, including root count, multiplicities and simple-root status. The pole/integral valuation distinction is preserved as well. Even phase-dependent choices of these geometric lattice-homothety charts do not create a new gate. More generally an invertible weighted change of the six ambient coordinates preserving a lane identifies that binary cubic with its GL_2 residue-coordinate transform; projective root counts cannot change. This last statement concerns a coordinate change of the binary symbol, not preservation of the named rank-two determinant carrier.

This is a concrete invariant of the marked weighted local data. It does not claim every possible projective chart has such a homothety or that local full-rank seeds produce rational global points. In particular one cannot turn the coordinate-based necessary/sufficient local test into a new freely tunable A merely by changing basis.

## 4. Replay

For primes 5..211 I computed all (A,k) membership bits by the identity k=A t^2-1/t, for all nonzero t. 605140 bits were checked, and all nonzero-phase column counts satisfy the formula. A deterministic greedy bank starting with A=1 (even when not necessary) gave at most four gates throughout this range; this is a finite control, not the asymptotic proof.

For primes through 97, exhaustive combination search fixes A=1 without loss: if p=2 mod3 every A is a cube; otherwise a covering bank must contain a cube to cover zero. Rescale all A's by the inverse of that cube and k accordingly. Search all banks in increasing size containing 1. Exact minimum banks (p,list):
5: 1,4
7: 1,2
11: 1,2,3
13: 1,2
17: 1,2,3
19: 1,4
23: 1,2,3
29: 1,2,11
31: 1,2
37: 1,6
41: 1,2,11
43: 1,4
47: 1,2,17
53: 1,2,46
59: 1,4,41
61: 1,4
67: 1,6
71: 1,2,3
73: 1,2,3
79: 1,2,5
83: 1,2,64
89: 1,2,38
97: 1,2,3

## 5. Relation to the actual algorithm and archive

The [Astra manuscript, pinned release, isolated-singularity lemma and following nine-node reduction](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1876-L1932) uses projective positive/negative searches in Hasse-principle branches; their termination is not a primitive-recursive bound. The current weighted chart analysis is an effective finite prime-local step only. The three known weighted lanes are NOT arbitrary gates and their common hole can be intrinsic. The missing global positive seed bound remains.

Archive lenses: [fixed versus adaptive Fano pooling](https://github.com/eliottcassidy2000/math/commit/d54729fd335b37bc2914cec7dbd304c50e14aa64) is an exact menu-cost analogy, with the same caution that query access matters; [p=13 split Galois orbits in Toda transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) suggests using actual orbit classes before counting phases; [corrected Paley QR identification](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) warns that treating a different residue chart as an orbit relabeling can change the object. Here the cubic-character phase orbit and cyclic valuation flag are literal and independently proved.

Next: if a rational line or pencil changes the lattice flag rather than relabeling it, can a finite bank preserve the same global cubic while recovering an actual rational point? The ramification obstruction and unchanged local symbol rule out the naive free-scale adaptation; they do not rule out this broader search.
