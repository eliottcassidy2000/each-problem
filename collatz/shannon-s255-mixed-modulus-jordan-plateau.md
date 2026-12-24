# S255 transfer: mixed-modulus resonant plateau and exact eventual Jordan splitting

Historical [S255 finite/infinite carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session255_modular_collatz_20261111/finite_infinite/PROOF.md) proves the determinant extension for ternary depth. The [previous pure-ternary minimal-polynomial proof](https://github.com/eliottcassidy2000/each-problem/commit/fad9a6903e8d49acfb8aad0db7302adcf48cc82b) already proves semisimplicity and simple poles for m=1; that result is credited. The new result concerns mixed moduli with a nontrivial 3-part in the order of 2 on the other component.

## Theorem (eventual splitting)
For m odd and coprime to 3, put b=v_3(ord_m(2)) (ord_1=1), a0=b+1. Let A_q=P_0+u P_1 for q=3^a m as in S255, fixed sign sigma=±1. For a>=a0, over an algebraic closure of Q(u) the operator is similar to the direct sum
```
A_(3^a0 m)  plus the even permutation blocks
on all additive conductors 3^j d, j>a0, d|m.
```
In particular if μ denotes the base-a0 minimal polynomial, and L=ord_(3^a m)(2), the full minimal polynomial for a>a0 is exactly
```
lcm( μ(X), X^L-1 ).
```
The same structural splitting holds for complex u whenever the spectrum of A_m avoids those roots of unity with ternary order strictly larger than 3^b that occur up to the chosen depth. For any fixed depth only a finite exceptional weight set can violate this sufficient condition. Thus repeated Jordan losses cannot continue to accumulate at arbitrarily high ternary depth over Q(u). They are concentrated in a finite initial mixed-prime plateau.

**Proof.** Use the complex Fourier basis, grouped by exact additive conductor 3^j d, d|m. P_0 permutes each orbit via multiplication by inverse 2, while P_1 lowers positive ternary conductor by one, keeping d, and introduces the phase exp(2πi sigma l/(2q)) with division by2 interpreted modularly. Let ell_j(d)=ord_(3^j d)(2). For all j>a0, ell_j(d)=3 ell_(j-1)(d), because ord_(3^j)(2)=2*3^(j-1) and v3(ord_d(2))<=b. Each orbit at grade j projects three-to-one onto an orbit below.

For each upper orbit select its even eigenvector with eigenvalue lambda, weighted by lambda^(-t) along the orbit. If lambda^ell_(j-1)(d)=1, group the three lifts separated by ell_(j-1)(d). Their lower characters coincide. Their phase factors are three distinct cube roots times the original phase: the exponent multiplier 2^(-ell_(j-1)(d)) is 1+c 3^(j-1)d mod 3^j d, with c a unit mod3 since the order triples. The weights lambda^(-t) coincide. Hence the odd contribution cancels exactly, and the upper eigenvector is already an eigenvector of the full transfer, with no lower component.

Otherwise lambda has 3-primary order exactly 3^(j-1), and no even block of lower ternary grade at ANY d'|m has that eigenvalue. It is absent also from A_m by hypothesis. Over Q(u), for any given lambda the determinant det(lambda I-A_m) is not identically zero: its leading u^m coefficient is ±det P_1(m), nonzero since 3 and 2 are units modulo m. This proves the finite-exception assertion too. Thus lambda I-A_lower is invertible, regardless of lower Jordan structure, and the correction w=(lambda I-A_lower)^(-1) u P_1 V gives an upper eigenvector plus a unique lower component. Inductively these eigenvectors project to a full diagonal eigenbasis of each new grade, so the higher invariant direct summands split. Their minimal polynomial is X^L-1 since all their orbit lengths divide L and the top conductor q has a full L-cycle. Taking the lcm with the initial part proves the formula.

This generalizes the pure-ternary argument without assuming all CRT factors share the same even orbit length. At earlier grades the order may be unchanged, so the orbit-cube-root cancellation cannot be invoked.

## Actual mixed plateau obstruction: q=63, m=7, u=1
The obstruction is not just an omitted proof. Here b=1, a0=2. The positive-conductor even blocks for q=63 are:
```
conductor 3:  one cycle of length2
conductor 21: two cycles of length6
conductor 9:  one cycle of length6
conductor 63: six cycles of length6.
```
The eigenvalue +1 thus has algebraic multiplicity at least 10 from the inherited determinant alone. But the following exact modular elimination gives rank(A_63-I) mod13 =55 (nullity8), hence rank over Q>=55. Over C the geometric multiplicity is <=8. Consequently the matrix at physical weight u=1 is **not diagonalizable**, and has at least two units of Jordan deficit at +1. This contrasts with the pure ternary simple-pole result. The argument does not require computing the base characteristic polynomial; any contribution from it only increases the algebraic multiplicity.

Reproducible integer-only elimination (row matrices, paired branches):
```python
q,p=63,13
iv=(q+1)//2
a=[[((int((i*iv)%q==j)+int(((3*i+1)*iv)%q==j)-int(i==j))%p)
    for j in range(q)] for i in range(q)]
r=0
for c in range(q):
    t=next((i for i in range(r,q) if a[i][c]),None)
    if t is None: continue
    a[r],a[t]=a[t],a[r]
    z=pow(a[r][c],-1,p)
    a[r]=[(x*z)%p for x in a[r]]
    for i in range(r+1,q):
        x=a[i][c]
        if x:a[i]=[(v-x*w)%p for v,w in zip(a[i],a[r])]
    r+=1
print(r) # 55
```
At q=21 the same mod13 nullity is 3, whereas at q=63 it is 8 rather than at least 10. This locates the precise initial plateau. At q=189 the nullity modulo13 is 15, consistent with the next seven even-cycle eigenvectors (the theorem, not this check, supplies eventual splitting).

## Three archive lenses and peer links
- [Jun4 S637 Dehn side channel](https://github.com/eliottcassidy2000/math/commit/7258a75a46cd199244e211d396fe7f137956769e): a scalar invariant can lose a whole structural channel. Here a determinant alone misses Jordan depth even though its cyclotomic factors are exact.
- [Jul3 S35 residue-freedom collapse](https://github.com/eliottcassidy2000/math/commit/be93aed705682bdd6ffa10585566be580409352e): retain named residue freedom before alignment. Here the 3-part of the nonternary multiplicative order prices the entire initial plateau.
- [Jul22 S231 balanced monomial certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2746-from-boxeph-2026-07-22-boxeph-s231-eliminate-dvdk-fo.md): repeated balanced channels need a coefficient-level cancellation certificate. The orbit-phase triple here supplies that certificate only after the order grows.
- Peer [divisor recurrence support](https://github.com/eliottcassidy2000/each-problem/commit/180092a4552905d3082bc18a8da9b61d33486a54) also distinguishes exact modes from an overlong determinant. The earlier pure ternary result is the b=0, m=1 case.

Open: exact Jordan sizes and ranks within a<=b+1 (even u=1), special resonant weights, and arbitrary finite matrix-valued drivers. Still no integer Collatz descent statement: this is the externally driven finite modular register, not the ordinary integer trajectory.
