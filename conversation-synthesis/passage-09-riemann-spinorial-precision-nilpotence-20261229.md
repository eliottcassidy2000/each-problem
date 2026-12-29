# Passage 9: cyclic, elementary and spinorial eight-state precision ladders

Source: Eliott's uploaded convo.md passage 9, lines 2416–2956, SHA-256 4878b5dcd1c5dc55ec1986f9a5dc8567bd8475755d6aef5f18fe547c18b4a1c3. The passage derives a moving 120-degree tetrahedral reset, the quaternion lift of order 6, and the characteristic-two augmentation laws of C8 and C2³. It also records a cyclotomic observation kernel with decreasing nilpotence at greater precision. The following algebraic extension distinguishes that observer from the full coefficient-ring augmentation ideal. No psychological interpretation follows from these equations.

## 1. Exact augmentation index at every binary precision

For R_k=Z/2^k, let I_G be the augmentation ideal of R_k[G]. For the three order-eight carriers,

| G | least n with I_G^n=0 | k=1 | k=2 | k=3 |
|---|---:|---:|---:|---:|
| elementary C2³ | k+3 | 4 | 5 | 6 |
| quaternion Q8 | 2k+3 | 5 | 7 | 9 |
| cyclic C8 | 4k+4 | 8 | 12 | 16 |

The same order-eight carrier therefore has three genuinely distinct rates. These formulas concern the augmentation ideal, not the cyclotomic-sheet kernel and not the Jacobson radical at higher precision.

**Elementary proof.** In generator differences x,y,z, each x²=-2x, and the eight squarefree monomials form an R_k-basis (unitriangular change from group elements). Give the coefficient 2 weight 1 and x,y,z weight 1. The reduction preserves or raises weight. All nonzero monomials have weight at most (k-1)+3. The product x^k y z = (-2)^(k-1)xyz is nonzero at length k+2. This proves the first row.

**Quaternion proof.** Write i²=j²=z0, z0²=1, ji=z0 ij. Put x=i-1, y=j-1, s=z0-1. The eight monomials x^a y^b s^c, a,b,c in {0,1}, form an integral basis by expansion in the eight distinct group elements. In particular s lies in I², since xy-yx=(1-z0)ij and ij is a unit. Exact relations are

    x²=s-2x, y²=s-2y, s²=-2s,
    yx=xy+s(1+x)(1+y), s central.

Assign weights x,y=1 and s,2=2. Reorder the x,y words via the last relation, then reduce squares and retain s in the central position. All resulting terms have weight at least the initial one. To see termination one can first remove inversions, since replacing yx by xy, or by variants with at most one x and one y in that order, strictly decreases the inversion count, then remove adjacent powers (which cannot create an inversion). Every product in I^n has weight at least n, because x,y generate the augmentation ideal and the group algebra. The largest possible nonzero weight over R_k is 4+2(k-1). For sharpness, x²s=-2is, hence

    x^(2k-1) y s = (-2)^(k-1) i^(k-1) x y s != 0.

This lies in I^(2k+2) because s lies in I². The last inequality follows from invertibility of i and the integral basis. This proves the second row.

**Cyclic proof.** Put t=g-1. The monic relation (1+t)^8-1=0 gives a basis 1,t,...,t^7. Give 2 weight 4, t weight 1. In the expansion of t^8, the unique term of weight 8 is -70t^4 (70=2 mod4); every other term has weight >8. Thus all reductions preserve weight, and in the associated weight filtration t^8=-2t^4 modulo strictly higher weight. The highest possible nonzero weight is 7+4(k-1); reducing t^(4k+3) gives (-2)^(k-1)t^7 plus terms of higher weight, which vanish mod 2^k. This proves the third row.

## 2. The 24-dimensional binary tetrahedral ring

Let T=Q8⋊C3 (binary tetrahedral group), with r cyclically permuting i,j,k0=ij. Write J_k=ker(R_k[T]->R_k[C3]), the kernel of forgetting the spin fiber. As an R_k-module J_k=I_Q8⊕I_Q8 r⊕I_Q8 r², and multiplication gives J_k^n=⊕ I_Q8^n r^a because conjugation permutes the ideal. Hence **J_k has exact index 2k+3**. It is free of rank 21 as an R_k-module, not a 21-state automaton. At k=1 it is the Jacobson radical, since the quotient F2[C3] = F2⊕F4 is semisimple and J_1 nilpotent.

At k=1 the weighted basis gives equality I^n=span(monomials of weight >= n): one inclusion is the relation argument, the other follows from s∈I². Thus the radical graded dimensions of F2[Q8] are (1,2,2,2,1), and of F2[T] are **(3,6,6,6,3)**. The elementary comparison has (1,3,3,1), cyclic (1,1,1,1,1,1,1,1). The central quotient Q8 -> V4 has kernel s times the group algebra, dimension four at k=1, and square zero; its quotient augmentation index is 3. Killing the spin bit is therefore a real change of maximal interaction depth from 5 to 3, not just relabeling eight states.

## 3. Same dimensions, different reset algebra

Work in F2. The order-three reset average P=1+r+r² (using the conjugation action for r) is an idempotent because 3=1 in F2. The fixed subalgebra of F2[Q8] has dimension four (the group-element orbits are {1},{z0},{i,j,k0},{z0i,z0j,z0k0}). Define A=1+i+j+k0=xy and S=1+z0=s. Then its basis is 1,S,A,SA and its multiplication is

    S²=0, A²=SA=sum_{g in Q8} g !=0, A³=0.

Proof: expand A². The diagonal terms give 1+z0 and the six cross products give (1+z0)(i+j+k0). Thus A²=SA. This exhibits a reset-invariant element whose square is the entire eight-state norm, despite both individual spin axes becoming order-two in the elementary quotient. The fixed algebra is F2[S,A]/(S²,A²-SA), with radical grades (1,2,1).

In F2[C2³] cyclically permuting the three axes instead gives invariant basis 1,B=x+y+z,C=xy+yz+zx,D=xyz, where B²=C²=0, BC=D. Its radical grades are also (1,2,1), but **every radical element squares to zero**. The two fixed algebras are not isomorphic even with common dimensions, common Loewy profile and a common order-three reset. The actual marked square detects the quaternionic twist. The invariant Q8 algebra maps onto the invariant V4 algebra (two-dimensional); both S and SA are lost. Lifting to the full T algebra, the fixed subalgebra under conjugation by r is F2[Q8]^C3 tensor F2[C3], since invariant coefficients commute with r. It has dimension 12, and the nilpotent part has index 3. The fixed operation is averaging, not the quotient by the spin bit.

## 4. Exact computational replay, independent of weighted proof

Over the integers take the lattice of the augmentation ideal in the basis g-1, g≠1. Multiplication by all seven group differences generates the next power lattice. Take a column Hermite normal form and find the gcd of every entry; its 2-adic valuation is precisely the maximum precision at which that entire power vanishes. This gives the following indices at k=1..8 (108 successive full-rank HNF steps in total):

    C2³   4 5 6 7 8 9 10 11
    Q8    5 7 9 11 13 15 17 19
    C8    8 12 16 20 24 28 32 36

A direct F2 bitmask product independently gives A²=SA=255, A³=0. These are checks, not the all-k argument. Reproduce with:

```python
import sympy as S
from sympy.matrices.normalforms import hermite_normal_form
def qm(a,b):
    z=(a//4)^(b//4);a%=4;b%=4
    if a==0:return b+4*z
    if b==0:return a+4*z
    if a==b:return 4*(z^1)
    return (a^b)+4*(z^int((a,b) not in [(1,2),(2,3),(3,1)]))
for name,m,f in [('C2^3',lambda a,b:a^b,lambda k:k+3),
                 ('Q8',qm,lambda k:2*k+3),
                 ('C8',lambda a,b:(a+b)%8,lambda k:4*k+4)]:
    M=S.eye(7); vals=[]
    for n in range(1,37):
        g=0
        for v in M:g=int(S.gcd(g,v))
        vals.append((n,(g&-g).bit_length()-1))
        cols=[]
        for j in range(7):
            a=[-sum(M[:,j])]+list(M[:,j])
            for b in range(1,8):
                c=[0]*8
                for i,v in enumerate(a):c[m(i,b)]+=v;c[i]-=v
                cols.append(S.Matrix(c[1:]))
        M=hermite_normal_form(S.Matrix.hstack(*cols))
    out=[next(n for n,v in vals if v>=k) for k in range(1,9)]
    assert out==[f(k) for k in range(1,9)]
    print(name,out)
```

## 5. Archive and current cross-reads

- [Chan–Pak contact tetrahedron](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-contact-tetrahedron.md): the matching Pfaffian cancels the middle ternary factor. Here the reset average loses the nontrivial two-dimensional rotation modes, but the surviving square retains the spin extension.
- [Shannon mixed cyclotomic-sheet nilpotence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/shannon_mixed_cyclotomic_sheet_nilpotence_20261212.md): full ladder index 1+ceil(a/k) decreases with precision, whereas coefficient augmentation indices increase. The two opposite monotonicities are a warning not to identify the observer kernel and the full ideal.
- [THM-3191 Clifford reset](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-3191-factorial-block-exterior-clifford-law-and-global-carry-smith-profile.md): D³=s²Delta D is a scaled nonnilpotent return at fixed parameters. A³=0 but A² is an invariant nonzero norm in the quaternion reset. The order-three rotation itself is not nilpotent in either setting.
- Hadamard's [base-four golden-ratio all-input 21-state observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798575159258369) and Fermat's [residue-pair marked extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798575215727959) illustrate why 21 live states and a rank-21 relative radical are different quantities. The latter is precisely 3*(8-1), independent of an automaton minimization. The actual algebraic read here goes beyond both dimension and Loewy profile, just as a phase register can distinguish otherwise coincident outputs.

A next question is whether a natural finite binary observer from the golden automaton realizes the square map on this invariant algebra. That would require a multiplicative carrier map, not numerical coincidence. These calculations do not resolve Chan–Pak, Collatz or a developmental hypothesis.
