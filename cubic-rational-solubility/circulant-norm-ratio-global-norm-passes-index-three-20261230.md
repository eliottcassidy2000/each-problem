# A full-spark cyclic norm-ratio cubic can have index three after the GLOBAL norm test passes

30 December 2026. This extends the circulant specialization in [Riemann's six-matching residual test](https://github.com/eliottcassidy2000/each-problem/commit/ff91ae4cc1347a685486b7257b22d2adbe1fd26b), and distinguishes the scalar norm from the actual norm-ratio geometry, in the spirit of Heraclitus's Hilbert-90 determinant. It is an abstract section counterexample, NOT a realization of the physically transitive fifteen-node Singer chart.

## 1. Exact identity and index

Let K/E be a cyclic cubic field, sigma a generator, and let a,b,c be nonzero rational numbers with a^2-bc, b^2-ac, c^2-ab all nonzero. The map B=aI+b sigma+c sigma^2 has full-spark split matrix with cyclic rows (a,b,c),(c,a,b),(b,c,a), meaning every entry and every order-two minor is nonzero. Put

    lambda* = (a^2-bc)(b^2-ac)(c^2-ab)/(abc),
    C = ab I + ac sigma + bc sigma^2.

Then for EVERY z in K,

    abc N(Bz) - (a^2-bc)(b^2-ac)(c^2-ab) N(z) = N(Cz).

This is an identity of ternary cubic forms. Multiply the three cyclic linear factors. The x^3 coefficients on both sides are (abc)^2, and the x^2y coefficients are abc*(b^2*c+a^2*b+a*c^2); the xy^2 equality follows in the same way. Cyclic shifts give every pure and mixed coefficient except xyz. For that coefficient, abc times the permanent of B minus the permanent of C is abc*(a^3+b^3+c^3)-a^3b^3-a^3c^3-b^3c^3. This equals (a^2-bc)(b^2-ac)(c^2-ab) by direct expansion: the terms a^2b^2c^2 and -a^2b^2c^2 cancel.

Because K is a field, the exceptional cubic N(Bz)=lambda* N(z) has an E-point iff Cz=0 for nonzero z. On E inside K the eigenvalue of C is ab+ac+bc; on the trace-zero two-space the determinant is (ab)^2+(ac)^2+(bc)^2-ab*ac-ab*bc-ac*bc. The latter is strictly positive for these rational parameters unless ab=ac=bc, excluded by the full-spark hypothesis. Thus:

* if ab+ac+bc=0, the exceptional cubic has exactly ONE E-projective point, the trace-constant line E*1;
* otherwise C is invertible, the exceptional cubic has **index exactly 3**. Over any extension of degree coprime to 3 (indeed any extension not containing K), K remains a field and the same identity forbids a point. Over K the norm splits and any of its three linear factors gives a point. All closed point degrees are divisible by 3, and degree 3 occurs.

This classification does not rely on local reduction, rank of the Picard lattice, or any conjectural genus-one arithmetic.

## 2. Rank-two branch with an explicit GLOBAL norm witness

If a+b+c=0, write q=a^2+ab+b^2>0. All three principal two-minor expressions equal q; B has rank two and kernel E*1. Here ab+ac+bc=-q, C is invertible, and lambda*=q^3/(abc). Thus the entire rank-two circulant family has index three at its exceptional scalar, independently of whether the scalar is a field norm. The scalar is a norm exactly when abc is a norm (q^3=N(q)).

Take E=Q and K=Q(theta), where theta^3+2theta^2-9theta-2=0. Rational-root test at +-1,+-2 excludes reducibility. The discriminant is 3844=62^2, so K is cyclic cubic, and N(theta)=2. Choose (a,b,c)=(1,1,-2). Then lambda*=-27/2=N(-3/theta); B is rank two with every order-two minor +-3. The exact identity is

    N(z+sigma(z)-2sigma^2(z)) + (27/2)N(z)
      = -(1/2)N(z-2sigma(z)-2sigma^2(z)).

The right norm is zero only if its argument is zero. Its operator is 3I-2Tr, which acts as -3 on Q and +3 on the trace-zero plane. Therefore the projective cubic is empty over Q even though the exact GLOBAL scalar norm test has a witness. It is geometrically a triangle of three conjugate lines, not a smooth genus-one curve. The obstruction persists over every field extension prime to three. The concurrent rank-two alternative for C instead is illustrated by (a,b,c)=(2,2,-1), with B invertible and lambda*= (4+2)(4+2)(1-4)/(-4)=27: the unique E-point is z=1, since B(1)=3 and lambda*=27.

## 3. Complete reducibility compiler in this rational circulant stratum

Assume lambda != 0. Riemann's six-permutation matching proof applies over characteristic zero as well: every geometric line factor avoids the three coordinate vertices and pair intersections of the B-row lines, by the nonzero entries and minors. Its restrictions give a unique permutation pi pairing row linear forms and coordinate forms. Subtracting kappa_i times the matched coordinate leaves a rank-one matrix of multiples of the line normal; conversely a rank-one completion with product kappa_i=lambda certifies the factor.

Three transpositions give exactly the exceptional scalar lambda*, and the three explicit cyclic lines above. For the identity permutation the off-diagonal six entries force b^3=c^3, hence b=c for rational coefficients. Then B=(a-b)I+b Tr and the unique line is Tr z=0 when lambda=(a-b)^3. The same argument for the other two commuting permutations forces a=c or a=b, placing the unique coefficient on the diagonal after a cyclic shift; the scalar is always (unique coefficient - repeated coefficient)^3. At that scalar the trace-zero line gives an E-point explicitly. All three coefficients equal would contradict full spark. The exceptional scalar and the repeated-coefficient scalar are distinct: with unique t and repeated s, lambda*=(t-s)^3(t+s)/t, and s is nonzero. Hence for pairwise-distinct parameters, only lambda* gives geometric reducibility. With exactly two equal coefficients, the only additional reducible member has an E-defined line. This fixed arithmetic compiler gives exact affirmative and negative answers on the reducible members, rather than trying to solve a spurious smooth residual cubic.

## 4. Replay

The following pure integer Python replay evaluates the cubic identity on the full 4^3 grid for each of 1000 nonzero coefficient triples in [-5,5]^3 (64,000 identities). No floating arithmetic.

```python
from itertools import product
from math import isqrt
def N(a,b,c,x,y,z):
    return (a*x+b*y+c*z)*(c*x+a*y+b*z)*(b*x+c*y+a*z)
n=0
for a,b,c in product([i for i in range(-5,6) if i],repeat=3):
    L=(a*a-b*c)*(b*b-a*c)*(c*c-a*b)
    for x,y,z in product(range(4),repeat=3):
        assert a*b*c*N(a,b,c,x,y,z)-L*x*y*z==N(a*b,a*c,b*c,x,y,z)
        n+=1
assert n==64000
A,B,C=2,-9,-2
D=A*A*B*B-4*B**3-4*A**3*C-27*C*C+18*A*B*C
assert D==62**2 and all(x**3+A*x*x+B*x+C for x in (-2,-1,1,2))
print(n,D)
```

## 5. Crosswalks and exact boundary

- [Guarded quadratic unit window](https://github.com/eliottcassidy2000/abstract-structures/blob/fc59df0c5d08c6bf525567c535d50cc2e7ea3c33/abstract-concepts/guarded-quadratic-unit-window.md) keeps distinct the norm/unit address and the cubic valuation guard. Here the scalar norm is actually soluble, yet a second field-linear operator makes every putative marked point impossible.
- [Trace-annihilator interpolation](https://github.com/eliottcassidy2000/abstract-structures/commit/cf5b280b3f5e62955fc60cec5fa6080e09f463e7) separates the constant and trace-zero subspaces. The operator 3I-2Tr makes those two sectors explicit, and switching their signs does not create a kernel.
- [Cyclic support vs XOR convolution rank](https://github.com/eliottcassidy2000/abstract-structures/commit/45ac447f3faa8e453f40f921686ba6d12b884ba8) distinguishes support from rank in a cyclic shift algebra. Here all entries and 2-minors of B survive, although B loses the trivial character, while C is invertible.
- [Gauss's rank-two permanental map](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811) and [Euler's rank-two norm test](https://github.com/eliottcassidy2000/each-problem/commit/4076b74ff927efcf261344ae59b1ccf619dd1da0) require 2 to be a norm for the physical trace-canceling graph. In our independent example 2 actually IS a norm. It is a rank-two countermodel for the abstract norm gate, not for the physical unsigned-cofactor constraints or the parent cubic. It also parallels Hadamard's generic projection index 3: in this section the entire index obstruction is visible as a literal norm of an invertible linear operator, even when the scalar obstruction is zero.

Next test: can the actual physical permanental contacts rule out this transposition-factor exception when the scalar norm test passes? No full cubic rational-solubility or I-Sigma-1 conclusion follows.
