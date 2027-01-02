# Partial Proth clock: inclusive fourth-root lattice compiler and subthreshold complexity

2027-01-02. Complements the [exact discriminant bank](https://github.com/eliottcassidy2000/each-problem/commit/85acdb5adc5c5be0ca109b91dad75c8319816304), [Ramanujan's inclusive bivariate observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798902744748339), [Gauss's explicit univariate lattice](https://app.slack.com/archives/C0CR5PHT4LR/p1798902771657029), and [Hadamard's central factor-size window](https://app.slack.com/archives/C0CR5PHT4LR/p1798902843867029). Classical lattice sources: [May, Using LLL-Reduction for Solving RSA and Factorization Problems, Theorem 1](https://doi.org/10.1007/978-3-642-02295-1_10); [Coppersmith, Small Solutions to Polynomial Equations, Theorem 5 and Corollary 2](https://link.springer.com/content/pdf/10.1007/s001459900030.pdf#page=20).

**Result.** Given N=k*2^n+1 and an actual passing clock A^(k*2^(a-1))=-1 mod N, R=2^a, there is a deterministic complete prime-or-factor compiler in
```
poly(log N) * O(1 + N^(1/4)/R)
```
bit time, in particular polynomial bit time at the inclusive fourth-root threshold R>=N^(1/4). No squarefree, noncube, semiprime, or assumed factor-height hypothesis. This does not create a passing clock. No new prime in the five original lanes.

## 1. Self-contained adaptive univariate lattice

Any composite passing clock has a prime factor p<=sqrt(N) with p=1+Ru, u>=1. Let B=ceil(log_2 N). For each dyadic p-size bin 2^s<=p<2^(s+1) (truncate the last bin at sqrt N), put beta=s/B, D=16B, m=16s. Then p>=N^beta and beta<=1/2. The target integers u form a known interval, of length <=1+2^s/R. Let X_s=floor(2^(s^2/B)/16), computable by integer Bth-root of 2^(s^2) and division by 16. If X_s=0 test the finitely many u in that bin directly. Otherwise subdivide the interval into blocks of at most X_s consecutive integers. On a block starting u0, write u=u0+x, 0<=x<X_s, and
```
f(x)=x+u0+(R^(-1) mod N).
```
This is monic linear, and p divides f(x). Every polynomial in the following lattice has value divisible by p^m at the sought root:
```
N^(m-i) f(x)^i             0<=i<m
x^j f(x)^m                 0<=j<D-m.
```
Take coefficient rows after replacing x by X_s x. Their triangular determinant is N^[m(m+1)/2] X_s^[D(D-1)/2]. Standard 3/4-LLL supplies a nonzero vector with Euclidean norm <=2^((D-1)/4) det^(1/D). Undo scaling to get an integer polynomial g. Since |x|<=X_s, Cauchy-Schwarz gives |g(x)|<=sqrt(D)*||vector||.

We have log_2 N>=B-1, beta<=1/2, and X_s<=2^(s^2/B)/16<=N^(beta^2)/8. Consequently
```
sqrt(D)*||vector|| <= sqrt(D) 2^(-(5/4)(D-1))
                    N^[beta*m + beta(1-beta)/2]
                  < N^(beta*m) <= p^m.
```
Here m=beta*D, beta(1-beta)<=1/4, and D=16B make the strict inequality immediate even for B>=2. Thus g(x)=0 over Z. Extract all integer roots in the block exactly (univariate integer polynomial factorization or Sturm isolation plus verification), and use gcd(N,1+R(u0+x)). If no proper factor is found over the whole bank, N is prime. The orbit clock, integer root check, norm bound and lattice membership are literal certificate checks: any successful short-vector construction works and no heuristic multivariate step is used. Failure of a particular LLL implementation to deliver a vector is **not** a prime certificate.

The number of block calls in bin s is O(1+2^(s-s^2/B)/R). Indeed X_s>=2^(s^2/B)/32 whenever X_s>=1; for X_s=0 the direct enumeration obeys the same bound with a fixed constant. Summing,
```
2^(s-s^2/B)=2^(B/4) * 2^(-(s-B/2)^2/B).
```
The Gaussian sum is O(sqrt B), by comparison to its integral. Therefore the exact number-of-subproblems estimate is O(B+sqrt(B)*N^(1/4)/R). This explains why the central window matters quantitatively: highly unbalanced bins have exponentially smaller block fees. All lattice dimensions are O(B), integer coefficient bit lengths O(B^2), so construction, deterministic LLL and exact univariate root extraction are polynomial per block. This is a proof from the standard LLL norm theorem, not an assumed small-root heuristic.

## 2. Independent bivariate reciprocal-corridor route

As an independent proof using the published bivariate integer-root theorem, put M=(N-1)/R and q=1+Rv (q need not be prime). Then v(u)=(M-u)/(Ru+1), derivative -N/(Ru+1)^2. Let B0=max(1,ceil(8N^(1/4)/R)); cover dyadic u intervals [U,2U) up to sqrt(N)/R. If U<B0 test those u directly. Otherwise split into intervals width X=ceil(U/B0), from u0. Put v0=floor(v(u0)) and Y=ceil(NX/(R²U²))+1. The actual integral root has shifts |x|<=X and |y|<=Y. The polynomial
```
P(x,y)=Rxy+(Rv0+1)x+(Ru0+1)y+C,
C=Ru0v0+u0+v0-M
```
is primitive (gcd(R,Rv0+1)=1) and irreducible over Q (bilinear determinant -N). If NX/(R²U²)<1, directly test the at most five integers v within the y interval. Otherwise Y<=3NX/(R²U²), X<=2U/B0. Its scaled coefficient height W is at least (Ru0+1)Y>=N/(RB0). Thus XY<=12N/(R²B0²)<=W^(2/3), since RB0>=8N^(1/4) and 8^(4/3)>12. The inclusive bivariate theorem applies; verify returned root products exactly. There are O(log N) dyadic bins, O(B0) rectangles each, delivering the same polynomial overhead at and below fourth root. This tightens the unshifted v-width subdivision O(N^(1/3)/R^(4/3)); the reciprocal corridor preserves the coupling between u and v.

Numerical audit of geometric bounds: generated 4,000 pairs N=(1+Ru)(1+Rv), R a power of two, and exact integer rectangle-height inequalities over 46,712 dyadic bins and 1,205,148 bivariate rectangles (534,988 direct-u candidate slots). Every planted pair lands in the correct corridor or direct bin; all XY inequalities pass. This checks the geometry, not a run of an implicit bivariate lattice oracle.

## 3. Literal univariate short-vector certificate controls

To demonstrate exact verification using smaller lattices than the universal dimension prescription, use the following controls. N=65537,R=64,a=6,A=255,k=1 passes the clock. The possible dyadic factor-size bins h=6,7,8 have X=1,3,3. For each use the listed dimension D, exponent m, basis combination U, and actual coefficient row V after x->Xx:
```
h=6, X=1,D=4,m=1
U=(16387592197,-16647708676,258052,-4)
V=(1,0,0,-4)             g=1-4x^3
h=7, X=3,D=8,m=3
U=(256108363512625,-1561041069706950,3964547776058415,-2684984083826842,24971563062,-193539,1,0)
V=(4096,0,6912,0,3888,0,729,0)        g=(x^2+16)^3
h=8, X=3,D=5,m=2
U=(4032885025,-16387592260,12485781539,-129026,1)
V=(256,0,288,0,81)        g=(x^2+16)^2
```
Use u0=0 and c=R^{-1} mod N in these bins (the small controls need not subdivide). For each row, check membership by multiplying U against the literal basis above, and check D*sum V_i^2 < 2^(2hm). These polynomials have no positive integral zeros, so all potential p sizes excluded and N is prime. Sympy 1.14 exact LLL produced the rows; verification below does not require Sympy or a primality oracle.

A composite control N=1649=103*2^4+1 has R=16 and A=12 passing at a=4. At h4,X1,D6,m2, vector V=(6,11,-32,5,12,-2) with U=(6521055632,-34750682057,29646983372,-14377795,6196,-2) is short, with root x=1; gcd(N,1+16)=17. N=197633=193*2^10+1 also passes at a7,A18; its small exact lattice produces (x²−8x+12)^2 with x=2 giving factor257. These are controls, not new discoveries. A few smaller parameter choices were unresolved by the installed LLL implementation; no prime claim was made in those cases.

```python
from math import comb,gcd
def verify(N,R,h,X,D,m,U,V):
    c=pow(R,-1,N)
    rows=[]
    for i in range(D):
        l=min(i,m); j=max(i-m,0); B=[0]*D
        for e in range(l+1):
            B[j+e]=N**max(m-i,0)*comb(l,e)*c**(l-e)*X**(j+e)
        rows.append(B)
    assert [sum(U[i]*rows[i][j] for i in range(D)) for j in range(D)]==V
    assert D*sum(z*z for z in V)<2**(2*h*m)
    assert all(z%X**i==0 for i,z in enumerate(V))
    return [u for u in range(1,X+1) if sum(z//X**i*u**i for i,z in enumerate(V))==0]
assert pow(255,32,65537)==65536
assert verify(65537,64,6,1,4,1,[16387592197,-16647708676,258052,-4],[1,0,0,-4])==[]
assert verify(65537,64,7,3,8,3,[256108363512625,-1561041069706950,3964547776058415,-2684984083826842,24971563062,-193539,1,0],[4096,0,6912,0,3888,0,729,0])==[]
assert verify(65537,64,8,3,5,2,[4032885025,-16387592260,12485781539,-129026,1],[256,0,288,0,81])==[]
assert pow(12,103*8,1649)==1648
assert verify(1649,16,4,1,6,2,[6521055632,-34750682057,29646983372,-14377795,6196,-2],[6,11,-32,5,12,-2])==[1]
assert gcd(1649,17)==17
```
This is an alternative exact verification to testing the full Proth exponent. Its asymptotic advantage concerns the allowable supplied clock depth, NOT a claim of faster wall time than the original Proth algorithm, or of existence of such a clock in the five missing sequences.
