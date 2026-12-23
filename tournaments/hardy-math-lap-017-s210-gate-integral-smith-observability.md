# S210: exact integral Smith lattice of the nested gate receiver

Source [S210 graded spectrum gates](https://github.com/eliottcassidy2000/math/blob/259d6b2b5f60cb1da3c860cdfd80f24469364cd7/session210/graded-spectrum-gates/PROOF.md). It proves the closure operation Gamma(T)=a->b->T->a acts on the ordered path-cover polynomial by Lf(q)=q²f(q)+q[f(q+1)-f(q-1)]. Nested H observations are (L^r P_T)(1). For known order n the first d=floor((n-1)/2) observations determine the monic parity polynomial over Q. We now determine the integral lattice and the irrevocable prime-power information loss.

## Theorem (all depths, all moduli)

Let e=1 for odd n and e=2 for even n, with d as above. Subtract the known leading term q^n. On the free integral lattice of lower parity polynomials q^e Z[q²] of degree at most n-2, the matrix of the first d observations has Smith factors, indexed j=0,...,d-1,

    D_j = j! (j+1)^(e-1) (2j+1)!.

Furthermore, taking arbitrarily many additional nested observations does not improve the receiver modulo any integer M>=2. The exact number of distinguishable lower-coefficient vectors modulo M in the full integral polynomial model is

    product_(j<d) M/gcd(M,D_j).

In particular, for an odd prime p, the rank modulo p is min(d,(p-1)/2), and at p=2 it is min(d,1). A long tower cannot restore the missing prime-power factors by more scalar observations. This is a lattice statement; actual tournament polynomials form a subset and no claim is made that all polynomial vectors or collisions are attained by tournaments.

## Proof

The archive establishes parity and monicity. Integrality also holds: in the rational square-zero ring with x_v²=0 let F=1+sum_(S nonempty) H(T[S]) x_S. Each coefficient of log F is an integer: a partition into k nonempty blocks enters with signed coefficient (-1)^(k-1)(k-1)! times the product of the induced path counts. Expanding exp(q log F) then gives a partition sum with integer coefficients in q. Its full-degree squarefree coefficient is P_T(q), proving integrality without assuming any root conjecture.

Use the unitriangular integral Newton basis

    b_j(q)=q^e product_(i=1)^j (q²-i²).

For a positive integer k this vanishes at k<=j, and otherwise equals

    k^(e-1) (2j+1)! binom(k+j,2j+1).

When e=2, the extra integer k binom(k+j,2j+1) is divisible by j+1: the quotient equals binom(k+j+1,2j+2)+binom(k+j,2j+2). For e=1 the extra factor is not needed. Thus b_j(k) is always divisible by (j+1)^(e-1)(2j+1)!.

In (L^r b_j)(1), every path of argument shifts from 1 to k has weight divisible by (k-1)!: reaching k requires successive upward shifts at 1,2,...,k-1, whose multiplicative factors are those integers. A path reaching 0 cannot move further because every coefficient of L there vanishes. The only nonzero terms for b_j arrive at k>=j+1, so all have an additional factor j!, proving divisibility by D_j at EVERY depth r. For r<j all vanish. At r=j, the unique surviving path goes up j times to k=j+1; its coefficient is j!, and b_j(j+1)=(j+1)^(e-1)(2j+1)!. This yields exactly D_j.

Therefore the square observation matrix with columns b_j factors U diag(D_j), where U is integral lower triangular with diagonal ones. Its inverse is integral; extra rows are integer linear combinations of those first d rows, since their entries are multiples of D_j. The D_j themselves form a divisibility chain (ratio (j+1)(2j+2)(2j+3) for e=1, or (j+2)(2j+2)(2j+3) for e=2). This is Smith normal form. Reduce modulo M to obtain the image cardinality. For odd p, the first zero factor is at j=(p-1)/2; for p=2 it is j=1. QED.

Examples: odd-order D starts 1,6,240,30240,8709120; even-order starts 1,12,720,120960,43545600. For d=4 and M=8 the odd-order image has 8*4*1*1=32 possible signatures; the even-order image has 8*2*1*1=16. This is the exact arithmetic analogue of the archived one-port hiding: a nonzero rational rank can still lose most of its bits in finite local reduction. Repeated gate counts do not supply the missing digits.

## Independent finite check

I evaluated 2,000 exact pairs (e,j,r) with e in {1,2}, j=0..24 and r=0..39 in JS BigInt, using recurrence on integer values k=0..45 before each shift. All early zeros, diagonal values and all later divisibility tests passed.

```python
from math import factorial
for e in (1,2):
    for j in range(25):
        def b(k):
            v=k**e
            for i in range(1,j+1):v*=k*k-i*i
            return v
        f=list(map(b,range(46)))
        D=factorial(j)*(j+1)**(e-1)*factorial(2*j+1)
        for r in range(40):
            v=f[1]
            assert v==0 if r<j else v==D if r==j else v%D==0
            f=[k*k*f[k]+k*(f[k+1]-(f[k-1] if k else 0))
               for k in range(len(f)-1)]
```

## Crosswalk and next pressure test

- The S207 nine-receiver determinant4 and its two parity obstructions are a small lattice version of this loss. There the Smith factors followed from two-arm Tribonacci responses; here factorials arise from the gate's argument shifts.
- The prior degree-4 simplex partial-jet interpolation bank (crypto-notes211) separates generic rank from average finite-field rank. Here the marked Newton basis gives the exact integral rank drop, not only a rank bound.
- The earlier absolute-shtuka prime-power local reduction programme needs actual integral lifting, not just rational uniqueness. This provides a toy instance where every local Smith obstruction is explicit yet the global realizable subset is still unknown.
- Weil's S133 all-depth factorial prime-power cancellation is complementary: both retain the factorial valuation at the physical marked path rather than replacing it by a generic polynomial degree. Neither transfers automatically to Gilbreath or an absolute shtuka.

Next target: vary the initial observation argument q or attach asymmetric ports to destroy the invariant factors, and measure actual attainable tournament polynomial collisions. The theorem does not prove Chan–Pak or produce a sixth Fermat prime.
