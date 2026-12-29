# Transfer 933 — a super-Catalan infinite valuation-blind family, exact dyadic price, and carry Newton compiler

Source: [opus S425, THM-1720/HYP-8530](https://github.com/eliottcassidy2000/math/commit/5ad1080f424397999ee5a4dec6b935abec4cf968). The archived test compares first and double attainable-level Newton-polygon slopes across finite primes, or radii at infinity. The archive itself subsequently corrected the wording in [S426](https://github.com/eliottcassidy2000/math/commit/7dbe3550c3673b22e727d9fe92417594495d46f5): Newton slope separation and residue coprimality differ. We retain that distinction. In particular no finite-prime *valuation* separator is guaranteed, even for first-level equations with just two terms. Here is an infinite theorem, arithmetic certificate, and exact digit compiler. S426 remains the next chronological source, not a second credited transfer here.

## 1. Integer family where every finite-place Newton read is blind

For coprime positive integers u<v, put s=u+v and choose charges

    A=(-uv,u^2,v^2),    L(X)=X^(-uv)+beta X^(u^2)+X^(v^2).

This literally puts two squares and their product in one three-charge lattice. For multiplicities (i,j,k), a balanced total length n implies

    i+j+k=n,      uv i=u^2 j+v^2 k,
    s(uj+vk)=uv n.

Because gcd(s,uv)=1, s divides n. At n=s the only nonnegative solutions of uj+vk=uv are (j,k)=(v,0),(0,u), with i=u,v respectively. At n=2s there are exactly three: (2v,0),(v,u),(0,2u). Put z=beta^v. The two constant-term polynomials after division by their nonzero rational contents are

    P(z)=1+z,
    Q(z)=1+S(u,v) z+z^2,
    S(u,v)=(2u)!(2v)!/(u!v!s!) .

Indeed endpoints at both levels have equal factorial multiplicities up to permutation; the middle double-level coefficient divided by either endpoint is precisely S. These S are the classical super-Catalan numbers (see [Gessel, Super ballot numbers](https://www.people.brandeis.edu/~gessel/homepage/papers/superballot.pdf)), not claimed as new integers. Their occurrence as a uniform first/double CT ratio is the new reduction.

The elementary integrality proof also exposes the exact carry criterion. For q=p^ell write a={u/q}, b={v/q}; Legendre's formula gives

    v_p(S)=sum_{ell>=1} (floor(2a)+floor(2b)-floor(a+b)).

Every summand is 0 or 1: if a+b>=1 then at least one is >=1/2, and when both are >=1/2 their sum is >=1. Hence S is a positive integer. Also S(u,u)=binom(2u,u)>=2, and

    S(u,v+1)/S(u,v)=2(2v+1)/(u+v+1)>=2  for v>=u.

Thus S>=4 for v>u. The finite-place Newton polygons of P and Q are horizontal at every prime: both are monic integral with unit constant. Equivalently all nonzero roots, including roots in beta before passing to z, have zero p-adic valuation. Therefore **no finite prime separates the two levels by root valuations** for this entire infinite family. Yet P(-1)=0 and Q(-1)=2-S!=0, and Q has distinct negative reciprocal roots with neither of modulus one. This is an actual separation theorem for the family, not a counterexample to first/double-level coprimality. On the u=1 branch S(1,v)=2 Catalan_v; the complete two-parameter integer family extends the archived isolated {-2,1,4} example.

More generally [transfer 931](https://github.com/eliottcassidy2000/each-problem/commit/eb3e1e83c89b87e6b6cec9e8678b98f8633c31a4) says that for any trinomial, after stripping monomial factors, every attainable level has simple negative ratio roots. Hence in one common primitive ratio coordinate, equality of archimedean radii is equivalent to an actual common root (negative real). Disjoint radius sets are already equivalent to coprimality at the first and double levels, not merely a sufficient test. The finite-prime slope probes can be convenient certificates but cannot be forced to fire universally. The proof of general first/double coprimality is a different obligation.

Residue separation is distinct: the primitive resultant of P and Q is 2-S. Modulo any p not dividing S-2 the two are coprime, including finite primes despite their coincident valuations. This is consistent with the archive's later S426 correction. Content must first be removed, and an unknown resultant may not be assumed nonzero.

## 2. Sharp dyadic compatibility price: two bits, except four at a power-of-two sum

At p=2, Legendre digit sums give immediately

    v_2(S(u,v))=s_2(u+v),

where s_2 is binary population count, since s_2(2m)=s_2(m). If s is not a power of two, v_2(S)>=2, hence v_2(S-2)=1.

For s=2^h with h>=2, coprimality forces u and v odd. Let O(m)=prod_{j=1}^m (2j-1) and U(m!) be the odd part of m!. Then (2m)!=2^m m! O(m), so

    S/2=O(u)O(v)/U(s!).

Modulo 8, O(m) has period four since 1*3*5*7=105=1 mod8. Because u+v=0 mod4, their odd residues are 1 and 3, giving O(u)O(v)=7 mod8. The odd part of (2^h)! is the product O(2^(h-1))*...*O(1), which is 3 mod8: all factors with argument divisible by four are one, and O(2)=3,O(1)=1. It follows that S/2=7/3=5 mod8, so v_2(S-2)=3.

Consequently the *exact* minimum 2-adic precision separating P and Q in the primitive ratio z is

    ell=1+v_2(S-2) = 2 if s is not a power of two,
                      4 if s is a power of two.

In Z/2^ell, P forces z=-1 and Q is then exactly 2-S. Thus the two share a residue root at every smaller precision and none at this precision. This also certifies no joint zero after substituting z=beta^v: lower-precision attainability is asserted only in independent ratio z (a power root in a smaller residue ring need not exist). It is a literal dyadic carry/observable-depth jump, not evidence for finiteness of Fermat primes or a claim about global root valuations. At the archived (-2,1,4) sample s=3, S=4 and precisely modulus 4 separates the primitive ratio; at s=4 the precision rises to modulus 16, and at s=8,16,... it stays there.

## 3. A finite-state min-plus compiler for the whole Newton polygon

The Kummer read in the source can be made exact without enumerating every representation, and for three or more summands a carry's *magnitude* matters. It is not just a Rule-90 parity stencil.

Fix integer charges a_1,...,a_k, n, prime p. Read the base-p digits b_l of n from least significant to most. At each digit choose d_i in [0,p-1], the next digits of the multiplicities. Keep two integer carry states c,r, initially zero, with transitions

    c' = (c+sum_i d_i-b_l)/p
    r' = (r+sum_i a_i d_i)/p,

allowed only if both are integers, c'>=0. End with c=r=0. The first carry enforces sum m_i=n and the second enforces sum a_i m_i=0; multiplying the digit equations by p^l and summing shows equivalence exactly. All m_i<=n so the number L of digits of n suffices. The state set is finite independently of n: 0<=c<=k-1 and |r|<=B=sum |a_i|, from the transition and digit bounds. For several integer charge constraints keep one such bounded carry per row.

The multinomial valuation is exactly sum_l c_(l+1): the digit equations yield sum digit sums - digit sum n = (p-1)sum carries, and Legendre proves the claim. A carry 2 contributes two, not one. For a trinomial and a chosen named middle exponent e=m_2, every e identifies at most one representation at fixed length because the endpoint charges are distinct. Thus the lower hull of (e, valuation) is the actual polynomial's Newton polygon after stripping any zero monomial, for coefficients 1 in the other slots.

For a rational slope parameter lambda, charge a transition

    c' + lambda p^l d_2.

Then the minimum cost over paths ending at (0,0) is exactly min_e(v_p(multinomial_e)+lambda e). This is a two-carry shortest path in a layered acyclic weighted graph. Retain smallest and largest e among minimizers; we obtain both exposed vertices. For fixed p and charge bank, the arithmetic operation count per oracle is O(L * k(2B+1) * p^k) (bounded states and transitions; rational bit sizes are separate). The min-plus oracle stores only current digit-layer costs and named attaining exponents.

To enumerate the entire lower hull, first use lambda=+/-((k-1)L+1) to expose its extreme exponents (all valuations between 0 and (k-1)L). For two known boundary points A,B call the oracle at minus the slope of their chord. If its cost equals the chord level, A,B form a lower-hull segment; otherwise the returned extremal minimizers expose a new face strictly below, and recur on left and right. Each internal call contributes a new vertex/face; output-sensitive number of calls is O(number of hull vertices). Endpoints and all slope arithmetic remain exact rationals. This gives a literal algorithm for a Newton read with log-height complexity per slope, with no claim of polynomial complexity in an unbounded charge bank or of a small universal number of hull vertices.

For higher rank the same oracle gives the joint *tropical* support if all multiplicity-discriminating marks are retained. After projecting several representations into one monomial it only gives a lower bound on its valuation unless actual coefficient addition mod p^a is tracked. For example the constant coefficient in x of CT(u^-1+1+xu+u^2)^3 is 1+3=4; the minimum two-adic valuation of its separate terms is zero, the sum's valuation is 2. This is exactly the marked/marginal distinction from transfer 932, now at finite places.

## 4. Exact large-prime separator criterion from four endpoint rows

For first length n and double length 2n, primes p>2n divide no multinomial coefficient. Thus finite *slope* separation can only occur at p<=2n (not a bound for residue-resultant primes).

If n<p<=2n, all first-level valuations are zero. At the double level every valuation is either 0 or 1:

    val=0 iff some multiplicity >=p,
    val=1 otherwise.

This follows from Legendre since p^2>2n for n>=2 and at most one coordinate can reach p. Let M1>=M2 be the largest and second-largest row maxima (multiplicities, counted by distinct rows) of the double-level representations. There are at least three rows if first level is tunable. A valuation-zero first-level root can match a second-level slope exactly iff the lower hull has a horizontal segment. The latter holds iff the smallest valuation is attained at least twice. Hence for n<p<=2n

    disjoint root valuation sets iff M2<p<=M1.

In a rank-one fiber each coordinate is affine in the row index, so the row maximum is convex along the line. Its largest value occurs at an endpoint; after removal of that row, the second largest occurs at the remaining two endpoints (either the opposite original endpoint or its neighbor at the removed end). Ties are part of the second-largest definition, so only endpoint and adjacent rows need to be tested. This is a concrete large-prime certificate and a sharp finite search reduction, not a promise that such a prime exists.

## 5. Exact replay and archive connections

The code below compared 2,000 full digit-DP hull readings to direct multinomial valuations (charges -5..5, levels 4,9,16,25 and primes 2,3,5,7). Independently it searched the first attainable nonmonomial cases among primitive distinct charge triples in [-20,20] with min<0<max and endpoint sum>=0. For each triple the earliest attainable positive length was tested, skipping it if only one multiplicity vector occurs. The 122 selected tunable cases all had coprime reduced first/double polynomials; 116 had finite-prime valuation separation, 63 by a prime above the first length; six had no finite-prime slope separation at all. This includes four more super-Catalan examples besides the archived {-2,1,4}, and the unequal-endpoint example {-8,1,19}. The search is not an all-order resultant theorem. The super-Catalan identities and precision formula were separately checked for 2,860 coprime unequal pairs up to u<=75,v<=100, including 49 power-of-two sums.

Three further archived lenses:
- [Klein S25 rank-one Catalan/near-central Pascal ladder](https://github.com/eliottcassidy2000/math/commit/3de2d987a1977a862a403b9a1b102c1dbee3acd3): its Catalan factor becomes the literal first/double amplitude coefficient on u=1; two marked integer sides give the super-Catalan extension.
- [Kind-pasteur S116m6 Sierpinski/fractal meta experiment](https://github.com/eliottcassidy2000/math/commit/3e430e34e8d0bc9ad6a98d582a94a4085e8a39e3): the source itself corrects a golden-rapidity numerical coincidence; likewise parity-only Sierpinski pictures should not be substituted for the weighted carry and its charge constraint.
- [Opus S12 Syracuse four-window alphabet](https://github.com/eliottcassidy2000/math/commit/9e98024d03d7fe9f178d6964746299a2f2f0c579): the named receipt at a window junction matters. Here the two integral carries likewise must be propagated together, but this automaton certifies Newton valuations, not Collatz descent.
- The peer's [two-block joint run compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798579682973479?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) keeps two marked counts on the same admissible ordinary-site order. In the digit compiler the two carries also demand one shared history. Both are optimization over actual feasible joint states, not independent extrema. The peer subsequently [corrected the within-gap tradeoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798579775340209?thread_ts=1797987000.299619&cid=C0CR5PHT4LR): both singleton options already permit the two-mark string; the remaining coupling is the common outside order.

Next: retain coefficient units in a p^r digit state (not just valuations) to obtain residue resultants without expanding every full factorial. The super-Catalan family demonstrates why that extra local register is indispensable. No general TNC first/double finite horizon, ordinary Collatz, or unrestricted Chan–Pak proof is claimed.

```python
from math import factorial,prod,gcd
from itertools import combinations,product
from fractions import Fraction as F
from collections import Counter
from functools import lru_cache
from sympy import primerange, Poly, symbols
def rows(A,n):
    a,b,c=A;out=[]
    for j in range(n+1):
        l=c*n+(b-c)*j
        if l%(c-a)==0 and 0<=l//(c-a)<=n-j:
            i=l//(c-a);out.append((i,j,n-i-j))
    return out
def vp_fac(n,p):
    v=0
    while n:
        n//=p;v+=n
    return v
def points(A,n,p):
    return [(r[1],vp_fac(n,p)-sum(vp_fac(a,p) for a in r)) for r in rows(A,n)]
def hull(P):
    out=[]
    for z in P:
        while len(out)>=2 and (out[-1][0]-out[-2][0])*(z[1]-out[-1][1])<=(out[-1][1]-out[-2][1])*(z[0]-out[-1][0]):out.pop()
        out.append(z)
    return out
def slopes(P):
    return {F(b[1]-a[1],a[0]-b[0]) for a,b in zip(P,P[1:])}
def dp_hull(A,n,p):
    n0=n;digits=[]
    while n0:digits.append(n0%p);n0//=p
    k=len(A);ds=[(sum(d),sum(a*b for a,b in zip(A,d)),d[1]) for d in product(range(p),repeat=k)]
    @lru_cache(None)
    def transitions(b,c,r):
        return [( (c+s-b)//p,(r+t)//p,e) for s,t,e in ds if (c+s-b)%p==0 and (r+t)%p==0 and c+s>=b]
    @lru_cache(None)
    def oracle(lam):
        D={(0,0):(F(0),0,0)}
        for l,b in enumerate(digits):
            N={}
            for (c,r),(cost,lo,hi) in D.items():
                for nc,nr,e in transitions(b,c,r):
                    add=p**l*e;val=cost+nc+lam*add;key=(nc,nr)
                    old=N.get(key)
                    if old is None or val<old[0]:N[key]=(val,lo+add,hi+add)
                    elif val==old[0]:N[key]=(val,min(old[1],lo+add),max(old[2],hi+add))
            D=N
        if (0,0) not in D:return None
        cost,lo,hi=D[0,0];return ((lo,int(cost-lam*lo)),(hi,int(cost-lam*hi)))
    L=(k-1)*len(digits)+1
    result=oracle(F(L))
    if result is None:return []
    a=result[0];b=oracle(F(-L))[1]
    def rec(a,b):
        if a==b:return [a]
        lam=F(a[1]-b[1],b[0]-a[0]);u,v=oracle(lam)
        if u[1]+lam*u[0]==a[1]+lam*a[0]:return [a,b]
        left=rec(a,u);right=rec(v,b)
        return left+right if u!=v else left+right[1:]
    return rec(a,b)
N=0
for A in combinations(range(-5,6),3):
    if not A[0]<0<A[-1]:continue
    for n in (4,9,16,25):
        for p in (2,3,5,7):
            assert dp_hull(A,n,p)==hull(points(A,n,p)),(A,n,p,dp_hull(A,n,p),hull(points(A,n,p)))
            N+=1
print('digit-DP hull cases',N,flush=True)
x=symbols('x');stats=Counter();examples=[]
for A in combinations(range(-20,21),3):
    if not A[0]<0<A[-1]:continue
    # skip common gcd and reflection duplicates
    if gcd(*A)>1 or A[0]+A[-1]<0:continue
    for n in range(1,42):
        R=rows(A,n)
        if R:break
    if len(R)<2:continue
    S=rows(A,2*n)
    def poly(R,n):return Poly.from_list([factorial(n)//prod(factorial(i) for i in r) for r in R][::-1],x)
    P,Q=poly(R,n),poly(S,2*n)
    assert P.gcd(Q).degree()==0,(A,n,P,Q)
    sep=[];large=[]
    maxima=sorted(map(max,S),reverse=True)
    for p in primerange(2,2*n+1):
        yes=not(slopes(hull(points(A,n,p)))&slopes(hull(points(A,2*n,p))))
        if yes:sep.append(p)
        if p>n:
            pred=maxima[1]<p<=maxima[0]
            assert pred==yes,(A,n,p,maxima,yes)
            if yes:large.append(p)
    stats['first tunable pairs']+=1
    if sep:stats['finite separation']+=1
    else:
        stats['arch-only']+=1
        if len(examples)<15:examples.append((A,n,str(P.as_expr()),str(Q.as_expr())))
    if large:stats['large prime separation']+=1
print(dict(stats));print('arch-only examples',examples)
family=Counter()
for u in range(1,76):
    for v in range(u+1,101):
        if gcd(u,v)>1:continue
        s=u+v;A=(-u*v,u*u,v*v)
        assert rows(A,s)==[(v,0,u),(u,v,0)]
        assert rows(A,2*s)==[(2*v,0,2*u),(s,v,u),(2*u,2*v,0)]
        top=factorial(2*u)*factorial(2*v);bot=factorial(u)*factorial(v)*factorial(s)
        assert top%bot==0
        S=top//bot;assert S>=4
        assert (S&-S).bit_length()-1==s.bit_count()
        assert ((S-2)&-(S-2)).bit_length()-1==(3 if s.bit_count()==1 else 1)
        family['pairs']+=1
        family['power-two sums']+=s.bit_count()==1
print('super-Catalan',dict(family))

```
