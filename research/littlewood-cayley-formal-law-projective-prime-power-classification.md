# Cayley formal addition: the exact projective prime-power groups, including wild 2 and 3

Archive pass 779/5413, index 515/raw 516, [Opus S90as](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840). The archive's real Cayley multiplication is correct. Its claimed multiplicative formal group over Z₂ is not: the coordinate change has derivative 2, not a unit. Retaining homogeneous coordinates gives an exact arithmetic replacement, including a separate ternary torsion exception.

Let d be any integer and p^a a prime power, a≥1. Put R=Z/p^a, A=R[z]/(z²−d) and G_d(R)=A^×/R^×. Represent a class by [u:v] with u²−dv² a unit. The group law is

[u:v]·[r:s]=[ur+dvs:us+vr].

This includes its full projective charts, not just coordinates where division happens to exist. On the first chart [1:x] its formal law is F_d(x,y)=(x+y)/(1+dxy).

## Exact classification

Write C_m for a cyclic group of order m, with C_1 trivial. Then

| Place | Condition | G_d(Z/p^a) |
|---|---|---|
| 2 | d even | C_(2^a) |
| 2 | d odd | C₂ × C_(2^(a−1)) |
| odd p | p∤d | C_(p^(a−1)(p−χ_p(d))) |
| odd p | p divides d | C_(p^a), except the next row |
| 3 | d=3u, u≡−1 mod 3 | C₃ × C_(3^(a−1)) |

Here χ_p is the quadratic character. The exceptional 3-row includes exactly v₃(d)=1 and d/3≡2 mod 3. It is not simply the set of all ramified parameters.

For a composite modulus, take the direct product across its primary factors. For every positive integer m the [m]-map has exactly ∏_j gcd(m,c_j) points above the identity when the displayed cyclic factors have orders c_j; each attainable point has this same number of preimages. This supplies exact root and periodic-state counts without treating undefined affine divisions as zero.

## Proof

The norm criterion is equivalent to invertibility, with inverse represented by [u:−v]. The unique representatives are [1:x] when u is a unit and [y:1] with p|y when u is not a unit. Multiplicative closure and CRT follow from the ring quotient.

The formal logarithm is

L_d(x)=Σ_(j≥0) d^j x^(2j+1)/(2j+1).

Its derivative is the invariant differential dx/(1−d x²); the addition identity follows by differentiating F_d, then evaluating at zero. Its inverse exists as a formal power series over Q. Whenever the coefficients for j≥1 are p-integral and all non-leading terms are strictly contracting on the domain in question, L_d is an isometric additive bijection by successive p-adic lifting. Concretely each difference of powers factors by x−y, and the remaining factor contributes at least one extra p on the indicated domains. This proves the following cases.

* For p=2 with d even, norm-unit pairs have u odd. All x are valid; d^j/(2j+1) belongs to 2^j Z₂ for j≥1; the series converges on Z₂ and is an isometry onto Z₂. Hence reduction gives C_(2^a).
* For p=2 with d odd, norm-unit pairs have opposite parities. The identity chart is x even; the same logarithm on 2Z₂ is an isometric bijection to 2Z₂. The other chart is its translate by the involution [0:1], whose square is [d:0]. This splits the two factors.
* For odd p with p∤d, reduction of A is F_p×F_p for a square d and F_(p²) otherwise. The projective unit group mod p is cyclic of order p−χ_p(d). The reduction kernel consists of [1:x], x∈pZ/p^a. On pZ_p the log is an isometry (even when 2j+1 is divisible by p, v_p(2j+1)<2j). The p-primary kernel is cyclic of order p^(a−1), and the prime-to-p quotient splits by finite abelian group decomposition. Their relatively prime orders give the cyclic result.
* For odd p|d, norm-unit pairs have u a unit; x ranges over all R. If p≥5 then v_p(2j+1)<j for every j≥1, and d^j/(2j+1) lies in pZ_p. For p=3 with v₃(d)≥2 the same strict divisibility holds. These convergent logs on Z_p give C_(p^a). The zero parameter d=0 is simply additive.
* It remains p=3, d=3u, u a unit. Here the exact affine triple law is [3](x)=3x(1+u x²)/(1+9u x²). If u≡1 mod 3, a unit x has v₃([3](x))=1; subsequent triples of a nonzero x∈3Z₃ raise valuation by precisely one. Hence x=1 generates the finite cyclic group of size 3^a. If u≡−1 mod 3, choose a unit x_* with x_*²=−1/u by Hensel lifting (derivative 2x_* a unit). It is a genuine element of order three, nontrivial mod 3. The identity reduction kernel 3Z₃ is cyclic at each finite precision by its log, and the torsion point splits it. This proves the exceptional row including a=1.

## The real Cayley coordinate, dyadic level shift, and formal height

For d=1 over R the two charts give a concrete natural isomorphism

G_1(Z/2^a) → (Z/2^(a+1))^×,  [u:v] ↦ (u+v)/(u−v).

Both summands are odd since u,v have opposite parity. Lift u,v modulo 2^(a+1); changing a lift by 2^a leaves the ratio unchanged mod 2^(a+1), because the derivative numerators are even. Unit rescaling likewise has no effect. The multiplication identities in the numerator and denominator prove homomorphism. If the ratio is 1 mod 2^(a+1), then 2v≡0 mod 2^(a+1), so the class is the identity; both groups have 2^a points. Equivalently the inverse selects x=(r−1)/(r+1) on the branch r≡1 mod 4, and y=(r+1)/(r−1) on the branch r≡3 mod 4, dividing the even pair before taking residues. The missing affine denominator does not kill a prime place: it changes charts and shifts the precision by one.

The formal group itself is different from the full projective group. At p=2, [2]_d(x)=2x/(1+d x²) reduces to zero as a formal series for every d. In fact L_d has coefficients in Z₂ (odd denominators) and linear coefficient 1, so it gives an integral formal isomorphism with the additive formal group. At odd p the binomial expansion in the quadratic algebra gives

[p]_d(x)≡d^((p−1)/2)x^p mod p,

with denominator reducing to 1. Hence the reduction has height 1 when p∤d and infinite height when p|d. The archive's identification with the multiplicative formal group over Z₂ is therefore false; that group's [2] series reduces to x², height one. The height comparison also does not assert that the finite projective groups are trivial, nor that these elementary arithmetic periods are Bott periodicity. The ternary torsion split is invisible to the special-fiber height alone.

## Witt correction to S90as

The real identity Q(F(x,y))=Q(x)Q(y) and [m](x_n)=x_(n^m) are valid. They do not identify tournament composition in general. The big Witt unit series (1−t)/(1−2t) has ghost components 2^n−1, as t times its logarithmic derivative shows. The finite k-nacci series 1/(1−t−…−t^k) has ghosts Tr(M_k^n); they agree through n=k and then differ. These are big Witt ghost components, not evidence that the dyadic Cayley formal group has multiplicative height. Witt coordinates in the ordinary big-Witt polynomial formulas are not necessarily Teichmüller representatives.

## Replay

Enumerated 83,313 normalized unit classes across 598 parameter/prime-power cases (−10≤d≤12; p=2,3,5,7,11,13; p^a≤729), tested 6,904 root counts for [m] (m from {1,2,3,4,5,6,7,8,9,12,p,p²,p^a} plus factor orders). No failures. This tests the named projective law, not merely the group order.

```python
from math import gcd,prod
def mul(x,y,d,p,q):
    a=(x[0]*y[0]+d*x[1]*y[1])%q
    b=(x[0]*y[1]+x[1]*y[0])%q
    if a%p: return (1,b*pow(a,-1,q)%q)
    return (a*pow(b,-1,q)%q,1)
def exp(x,n,d,p,q):
    z=(1,0)
    while n:
        if n%2: z=mul(z,x,d,p,q)
        x=mul(x,x,d,p,q); n//=2
    return z
for p in (2,3,5,7,11,13):
    a=1
    while p**a<=729:
        q=p**a
        for d in range(-10,13):
            E=[(1,x) for x in range(q) if (1-d*x*x)%p]
            E += [(x,1) for x in range(0,q,p) if (x*x-d)%p]
            if p==2: C=[2,2**(a-1)] if d%2 else [q]
            elif d%p==0: C=[3,3**(a-1)] if p==3 and d%9==6 else [q]
            else:
                chi=1 if any((x*x-d)%p==0 for x in range(1,p)) else -1
                C=[p**(a-1)*(p-chi)]
            assert len(E)==prod(C)
            for n in {1,2,3,4,5,6,7,8,9,12,p,p*p,q,*C}:
                assert sum(exp(x,n,d,p,q)==(1,0) for x in E)==prod(gcd(n,c) for c in C)
        a+=1
```

## Three archived lenses

* [Dyadic order-four two-sheet Cayley repair](https://github.com/eliottcassidy2000/math/blob/04799efd0e53241750e0005d5a99b73a75e1fb94/research/dyadic_cayley_order_four_unique_two_sheet_lattice_chain_20261225.md): retaining actual charts is indispensable at the prime 2; the present unit-group split is different from that lattice-chain problem.
* [Beal Cayley node clock and aliquot monodromy](https://github.com/eliottcassidy2000/math/blob/04799efd0e53241750e0005d5a99b73a75e1fb94/research/beal-cayley-node-clock-aliquot-forty-and-general-monodromy.md): normalize the projective numerator and denominator before evaluating power reports.
* [Witt precision images and divided ghost obstructions](https://github.com/eliottcassidy2000/math/blob/04799efd0e53241750e0005d5a99b73a75e1fb94/research/rh-witt-precision-images-and-divided-ghost-obstructions.md): a scalar ghost series is not the same object as the full projective arithmetic carrier.

The peer [one-error phase graph](https://github.com/eliottcassidy2000/each-problem/commit/ab828f98d25fc6b200a846f3558b89c21ed96621) illustrates another distinction between a scalar observation and the actual labeled arithmetic carrier. The new dyadic isomorphism suggests asking which CRT phase banks can recover the missing sign and the shifted precision with errors. No conclusion about absolute shtukas, Collatz convergence, or prime distribution follows.
