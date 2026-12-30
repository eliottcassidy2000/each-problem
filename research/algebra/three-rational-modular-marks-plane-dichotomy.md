# An effective three-j test on every rational plane, before choosing the cubic

Use the [modular defect coordinates](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/Modular/Statement.lean#L14-L23) but work just over the rationals. A triple (x,y,z) of rational j-invariants is called **thin here** if, after discarding the CM coordinates, at most one complex isogeny class remains. Equality is allowed. Thus this is special dimension ≤1, not just a single modular relation. The following proof uses classical inputs, not the new global conjecture claims.

**Dichotomy.** Let ax+by+cz=d with rational coefficients and abc≠0. There are infinitely many thin rational triples on the plane exactly in these cases:

1. a+b+c=d=0 (the full diagonal);
2. up to permutation a+b=0 and d/c is a rational CM value (a diagonal with a fixed CM coordinate).

Otherwise there are at most **97,187** ordered thin rational triples, obtainable by a primitive-recursive procedure. In the exceptional cases remove the indicated lines and the same bound holds for what remains.

For example (x,y,x+y+1) is nonexceptional since −1 is not CM. One fixed finite list suffices for the entire subclass of rational plane cubic witnesses whose three displayed marks are thin, **independently of the coefficients of the cubic**. This is an upper bound, not a list already enumerated. For a general plane the exceptional lines can also be tested against any given cubic by substitution. There is no claim that an arbitrary soluble cubic must have such a witness.

## Rational input and the common endpoint

Use the [13 rational CM values](https://arxiv.org/pdf/1410.1806#page=3), [rational cyclic isogeny list, Theorem 2.1](https://arxiv.org/pdf/1711.00412#page=3) and [classical modular polynomials](https://math.mit.edu/~drew/ClassicalModPolys.html). For two isogenous non-CM rational j's, choose models over Q. Their geometric Hom is free of rank one: composing with a fixed dual embeds it in the integers. A generator has cyclic kernel (a noncyclic kernel would contain full p-torsion and the map would factor through multiplication by p). Galois changes it by at most a sign. Its **kernel** is therefore Q-rational even if the isogeny between the chosen models is not. The possible degrees are in

    S={1,...,18,21,25,37}.

For three non-CM marked values let N,M be primitive degrees from x to y,z and K the primitive degree from y to z. Composing via x gives NM=u²K for some integer u≥1. In fact u divides gcd(N,M). The u-torsion of the source lies in the composite kernel; under the first map it has kernel and image both cyclic, each of size at most u. Their sizes multiply to u², so both are exactly u, dividing N and M respectively. This leaves just 167 of 441 ordered pairs of levels (not a claim they are all realizable).

## Why no extra curves hide in the resultant

For fixed N,M, multiply

    aX+bY+cZ−d

over all Y with Φ_N(X,Y)=0 and Z with Φ_M(X,Z)=0, with multiplicity and Φ₁(X,Y)=Y−X. This is a polynomial in X by monicity. If the diagonal is exceptional, handle (N,M)=(1,1) directly instead. On X=j(τ) the other entries are branches j((hτ+s)/k) with hk=N or M, 0≤s<k, gcd(h,s,k)=1. This follows by indexing cyclic sublattices by triangular normal form.

If a factor vanished identically then the three positive pole orders at infinity would coincide. Indeed a lone highest pole cannot cancel; if just two tie and cancel, the third is the sole remaining negative power. Thus all have order 1. With q=exp(2πiτ), the three series now look like j(ζq) in q-series notation with phases ζ roots of unity. For powers q, q², q³ the coefficients of the j-series are nonzero (196884, 21493760, 864299970). The Vandermonde equations force the sum of weights in each phase group to be zero. Three nonzero weights allow only one phase group, giving identical functions and a+b+c=d=0. The cyclic branch giving j itself has level one, since h=k and s=0 force h=k=1. This proves nonvanishing off the indicated diagonal. The identical two-term argument applies after fixing one CM coordinate: the only identity is precisely the second exceptional line.

A non-CM X is not a branch value 0 or 1728 of j. The local branches in the product are analytic there, and each distinct solution over that X accounts for at least one order of vanishing. Thus polynomial degree bounds the number of tuples, not just the number of distinct X. For each factor the pole order is at most the maximum of its constituent pole orders; cancellation only helps. The sum over allowed levels is 72422 for the three-variable case and 622 for the two-variable case. There are 3·13 choices of the one CM mark. At least two CM coordinates give at most 3·13² points. Hence 72422+39·622+507=97187.

Necessity and sufficiency of the exceptional cases follow since either indicated line itself gives infinitely many rational triples. Products for the other levels remain nonzero. For an algorithm, use the finite bank of fixed integral modular polynomials. Apply the rational-root test to each nonzero resultant (peel any zero root first), then to its finitely many fibers, and substitute back. Treat two CM marks directly. Each operation is bounded in the input data; no oracle for deciding whether unrelated elliptic curves are isogenous is required. The resulting candidate pairs can be filtered exactly by substitution in the defining cubic.

## Reproducible pole count

```python
from fractions import Fraction as F
from math import gcd
S=[*range(1,19),21,25,37]
def poles(n):
 return [F(n,d*d) for d in range(1,n+1) if n%d==0 for b in range(d) if gcd(n//d,d,b)==1]
P={n:poles(n) for n in S}
I=[(n,m) for n in S for m in S if any(n%m0==m%m0==0 and n*m//(m0*m0) in S for m0 in range(1,gcd(n,m)+1))]
R=sum(max(1,u,v) for n,m in I for u in P[n] for v in P[m])
L=sum(max(1,u) for n in S for u in P[n])
print(len(I),R,L, R+3*13*L+3*13**2)
assert all(sum(P[n])==len(P[n]) for n in S)
# 167 72422 622 97187
```
