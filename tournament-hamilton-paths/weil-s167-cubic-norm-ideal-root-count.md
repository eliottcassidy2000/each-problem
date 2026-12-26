# S167 transfer: exact norm-shell root count and sharp descent cone constant

Source: [S167 cubic norm](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/norm/NOTE.md). The source proves a finite nonnegative descent-root catalogue, unique C-chain decomposition, and the norm-two shell. This strengthens the search bound and identifies the *number of roots of every shell* with an ideal norm coefficient. The classification concerns endpoint triples, not which arbitrary triples have actual guarded tournament realizations.

Keep C(s,u,d)=(u,s+u+d,s), real root alpha>1 of f=X³-X²-X-1, z=(alpha²-alpha)s+alpha u+d. The source proves N=Norm(z), C multiplication by alpha, and the exact cubic
N=d³+2d²s+d²u+2ds²-2dsu-du²+2s³-2su²+u³.
A descent root has nonnegative integral coordinates and u<s+d.

## Sharp real-cone bound

Set t=s+d>0, a=s/t in [0,1], r=u/t in [0,1]. The boundary is included temporarily. With L=s+u+d,
N/L³ = P(a,r)/(1+r)³,
P=1-a+a²+a³ + (1-4a+3a²)r -(1+a)r²+r³.
The sign of its r derivative is the sign of
(-2-a-3a³)+(-4+6a-6a²)r+(4+a)r².
This is a convex quadratic in r; its value at 0 is negative and at 1 is -2+6a(1-a)-3a³<=-1/2. So the normalized norm strictly decreases with r and its minimum is on r=1. There the objective is (2-6a+4a²+a³)/8, uniquely minimized in [0,1] at a=(sqrt(34)-4)/3. The exact value is (199-34sqrt(34))/108. Hence the sharp constant for the real cone is
C0=108/(199-34sqrt(34))=(4/11)(199+34sqrt(34))=144.45540524536...,
and every descent root has L³ < C0 K for norm K (strict because r<1). The constant cannot improve on the nonnegative real cone or on all integral descent roots collectively: approach the boundary minimizing ratio by rational points in the strict cone, then clear denominators. This improves the archive's cube constant 1792 more than twelvefold. Norm-one roots need only L<=5; norm-two roots L<=6. Direct exact minima at L=1..6 in the strict cone are 1,7,4,19,11,32, so the unique norm-one root is (0,0,1) and the unique norm-two root is (1,0,0).

## The whole catalogue has a closed arithmetic count

The discriminant of f is -44. Since f is irreducible and has signature (1,1), the only possible proper integral-basis index is 2, which would give field discriminant -11. The standard [Minkowski bound, Sharifi's algebraic number theory notes, Chapter 4](https://www.math.ucla.edu/~sharifi/notes/algnum.pdf#page=76) is (4/pi)*(3!/3³)*sqrt(|disc|). At -11 it is <1, impossible because every ideal class contains a nonzero integral ideal of norm at least 1. Thus the ring of integers is O=Z[alpha]. At discriminant -44 the bound is <2, proving class number one.

All positive real units of O are precisely alpha^j, j in Z. To prove this directly, the coefficient change from (s,u,d) to (1,alpha,alpha²) is unimodular. The real evaluation z is the positive left Perron eigenfunctional of the primitive nonnegative matrix C; the other eigenvalues have absolute value alpha^(-1/2)<1. Consequently for any ring element with positive real evaluation, iterating C sufficiently far makes every coefficient in the (s,u,d) coordinates positive. For a positive real unit the norm is +1 because the two other embeddings are complex conjugates. The nonnegative norm-one shell is a unique forward orbit of (0,0,1) by the source's descent theorem and the root check above. As that root corresponds to z=1, the unit equals alpha^j. Multiplication by -1 accounts for every negative real unit separately.

Now send a descent root of norm K to the ideal (z) in O. Every nonzero integral ideal of norm K has a generator (class number one); choose its sign so its real embedding is positive. Multiplying by some alpha^j brings it to the nonnegative cone, then the source's inverse descent finds its unique root. Two roots yielding the same ideal differ by a positive real unit alpha^j, so they lie in the same C-orbit and must be the same root. Thus there is a bijection
{arithmetic descent roots of norm K} <-> {integral ideals of O of norm K}.
In particular the count is the K-th Dirichlet coefficient of the Dedekind zeta function of the tribonacci cubic field.

Because O is monogenic and maximal, local prime ideal residue degrees are the degrees of the distinct irreducible factors of f mod p. Each distinct factor contributes one Euler denominator. The multiplicities encode ramification but do not occur again in the ideal-norm count. For K=product p^e, the number of roots is multiplicative with local factors:

- p=2: f=(X+1)^3 mod2, one degree-one prime ideal, coefficient 1.
- p=11: f=(X-7)^2(X-9) mod11, two degree-one prime ideals, coefficient e+1.
- unramified p, split 1+1+1: coefficient binom(e+2,2).
- unramified p, split 1+2: coefficient floor(e/2)+1.
- unramified p, irreducible cubic: coefficient 1 if 3 divides e, else 0.

No global ideal enumeration is needed to count roots once the rational integer K is factored. The integer-root search can still recover the literal endpoints, rather than just their count. For example K=11 has exactly two roots (0,1,2),(2,2,1); K=47 has three roots because f splits into three distinct linear factors. These are arithmetic states, not guaranteed physical tournament sources.

## Finite controls
The following direct exact enumeration computes the root counts through Kmax, using C0<145:
```python
Kmax=100
Lmax=0
while (Lmax+1)**3 <145*Kmax:Lmax+=1
roots={}
for L in range(1,Lmax+1):
    for s in range(L+1):
        for u in range(L-s+1):
            d=L-s-u
            if u>=s+d:continue
            K=d**3+2*d*d*s+d*d*u+2*d*s*s-2*d*s*u-d*u*u+2*s**3-2*s*u*u+u**3
            if K<=Kmax:roots.setdefault(K,[]).append((s,u,d))
assert roots[1]==[(0,0,1)] and roots[2]==[(1,0,0)]
assert len(roots[11])==2 and len(roots[47])==3
print(sum(map(len, roots.values())))
```
The total is 56 roots for K<=100. The asymptotic real-cone bound and the all-shell count use the exact calculus and algebraic number theory above, not a finite extrapolation.
