# Three marked central characters can require an extra sheet bit: a parity ladder

31 December 2026. This extends [Erdős's virtual central-lift and cyclic-kernel theorem](https://github.com/eliottcassidy2000/each-problem/commit/546780301762fb1c69339b05ea5046da3c115ee2), motivated by the actual Long tensor-factor attachment and its coherent central-character bank. The results here are finite-dimensional linear algebra and actual central-isogeny lift obstructions, not verification of Long's proposed Hecke comparison.

## 1. Two character forms with a symplectic member

Let V over a field carry alternating forms B,C, with B nondegenerate. Write C(x,y)=B(Tx,y). Then T is self-adjoint for B. There exists a common Lagrangian (dimension dim(V)/2).

Proof: any cyclic T-span of one vector v is isotropic for both forms. For all a,b>=0, B(T^a v,T^b v)=B(v,T^(a+b)v). If a+b=2q this is B(T^q v,T^q v)=0. If a+b=2q+1 it is C(T^q v,T^q v)=0. Thus the cyclic span W is B-isotropic and T-invariant. So W^perp_B is T-invariant, and the quotient W^perp_B/W inherits a nondegenerate alternating B and induced self-adjoint T with alternating C. Induct on dimension, lifting the common Lagrangian on the quotient. This proof works also in characteristic two; self-adjointness alone would not justify the odd-power identity without alternation of C.

In particular, for a commutator bank valued in (Z/p)^2 with at least one nondegenerate scalar form, a single cover of degree p^(dim(V)/2) suffices to lift both marks.

## 2. A binary triple that defeats all individual and pairwise tests

Use V=F_2^6, basis 0,...,5, and let each form be represented by the following unordered edges, meaning B(e_i,e_j)=1 for both orientations, all other entries zero.

```
B: 01, 23, 45
C: 03, 05, 12, 14, 23
E: 02, 05, 13, 15, 24
```

All seven nonzero F_2-linear combinations are nondegenerate (exact determinant/rank verification below). Thus every nonzero individual character sees the same square-root cost 8, and any pair has a common Lagrangian by §1. Nevertheless, all three together have no 3-dimensional common isotropic subspace. Their common maximum is 2.

For explicit certificates, use integers 0..63 as six-bit vectors with bit i for coordinate i. The two operators T=B^(-1)C, U=B^(-1)E act by columns
```
T = [20,40,5,10,1,2]
U = [24,20,34,1,8,3].
```
T satisfies T^3+T^2+I=0; its cubic is irreducible over F_2 (neither 0 nor 1 is a root). Thus every T-invariant subspace has dimension divisible by 3 and V is two-dimensional over F_8=F_2[T]. The nine F_8 lines are enumerated below. The first column gives a binary basis of the line; the second gives two elements in it with E(x,y)=1.

```
basis          E-witness
1,20,4         21,20
2,40,8         42,34
3,60,12        63,51
6,45,25        52,45
7,57,29        62,57
9,30,38        56,49
11,54,46       61,46
13,27,55       58,55
14,39,59       59,53
```

A B-Lagrangian L which is C-isotropic is T-invariant, since B(TL,L)=0 implies TL subset L^perp=L. So L must be one of the nine lines, every one excluded by E. Conversely 60 and 63 are linearly independent and pair to zero under all three forms. Hence maximal common isotropic dimension is exactly 2, not 3.

This is the first binary even-dimensional example with a symplectic member for three forms. In dimension two any line is automatically isotropic. In dimension four the three forms give at most three linear constraints on Λ^2(F_2^4), so their kernel has dimension at least three. A bivector is decomposable precisely when its Plücker quadratic x01*x23+x02*x13+x03*x12 vanishes. Restricted to any three-dimensional subspace the quadratic has an even number of zeros: over F_2 sum its values on the eight points, and every monomial of degree <=2 contributes an even integer. Zero is one zero, so a nonzero decomposable bivector remains. It represents a common 2-plane.

## 3. Odd/even repetition law (all seven scalar forms still perfect)

Repeat the same triple on s mutually orthogonal six-dimensional summands, keeping the named three characters the same across the copies. A common isotropic subspace has dimension at most 3s, since B is nondegenerate. The exact dimension is
```
alpha_s = 3s       when s even,
          3s-1     when s odd.
```

To prove the obstruction, the pair T,U on one V is irreducible as an operator family. Any nonzero proper invariant subspace would be one of the nine T-lines. Every such line is B-isotropic by the cyclic-vector argument, and invariance under U would imply E-isotropy, contradicted by the displayed witnesses. A subspace of V^s invariant under the simultaneous block T,U has dimension divisible by 6: project to the first V, whose invariant image is zero or all V, and induct on s for the kernel. Any common 3s-dimensional Lagrangian must be invariant under both operators by the argument above. For odd s that dimension is not divisible by 6, so size 3s is impossible. For even s, pair the summands and use their diagonals, dimension six per pair: every form evaluates twice and vanishes in F_2. For odd s append the displayed two-dimensional common plane in the remaining summand. This attains the upper bound.

## 4. Actual lift covers, not merely form ranks

Let the source lattice be Z^(6s), and the kernel K=(μ_2)^3. The commutator pairing factors through V^s, with scalar coordinate forms B,C,E just defined. A sublattice lifts precisely when every commutator vanishes, by choosing commuting lifts of its free basis. Passing to reduction modulo 2, any lift sublattice has index at least 2^(6s-alpha_s), and the inverse image of a maximal common isotropic subspace attains this. Thus minimum joint cover degree is
```
2^(3s)      s even
2^(3s+1)    s odd.
```
Every one of the seven nonzero scalar projections alone needs exactly 2^(3s), and any pair can share a cover of that degree. The extra simultaneous sheet bit alternates with s, invisible to the entire scalar character rank bank.

These commutators can be realized by actual complex connected algebraic-group isogenies. For any one of the nondegenerate binary forms on 6s coordinates choose a symplectic basis, realize the 3s coordinate pairs by Pauli clock and shift matrices on (C^2)^(tensor 3s), and use products to assign the original lattice generators. Rescale generators by scalars to determinant one (commutators unchanged). Their pairwise commutators are the desired ±I. The quotient SL_(2^(3s))/μ_2 has commuting images, hence defines the source representation. Take the product of these three isogenies from SL_(2^(3s))^3 to (SL_(2^(3s))/μ_2)^3. This supplies the actual K-valued obstruction and the minimum cover proof. The representations need not be Zariski dense; no geometric-origin or descent claim is made.

## 5. Exact replay (Python 3)

```python
from itertools import combinations
B=[(0,1),(2,3),(4,5)]
C=[(0,3),(0,5),(1,2),(1,4),(2,3)]
E=[(0,2),(0,5),(1,3),(1,5),(2,4)]
def b(F,x,y):
    return sum(((x>>i)&1)*((y>>j)&1)+((x>>j)&1)*((y>>i)&1) for i,j in F)%2
def sop(Fs,x,y): return sum(b(F,x,y) for F in Fs)%2
def T(F,x): return sum(b(F,x,1<<(i^1))<<i for i in range(6))
def span(bas):
    s={0}
    for x in bas: s |= {y^x for y in s}
    return frozenset(s)
for mask in range(1,8):
    Fs=[F for i,F in enumerate([B,C,E]) if mask>>i&1]
    assert all(any(sop(Fs,x,1<<j) for j in range(6)) for x in range(1,64))
for x in range(64):
    assert T(C,T(C,T(C,x)))^T(C,T(C,x))^x==0
lines={span([x,T(C,x),T(C,T(C,x))]) for x in range(1,64)}
assert len(lines)==9 and all(len(L)==8 for L in lines)
assert all(all(not b(B,x,y) and not b(C,x,y) for x,y in combinations(L,2)) for L in lines)
assert all(any(b(E,x,y) for x,y in combinations(L,2)) for L in lines)
assert all(not b(F,60,63) for F in [B,C,E])
print("seven nondegenerate forms, nine lines rejected, common plane verified")
```

The above checks were run independently using binary linear algebra and enumeration (135 B-Lagrangians, nine survive C, none survive E). The proof for every s is structural rather than extrapolation from small s.

## Three archived structural lenses

- [Central commutator orbit price](https://github.com/eliottcassidy2000/math/commit/35a37841dd788c03e4242bd69987fd9eceb02a37): its projective equality blocks are simultaneous diagonalizable families, whereas the T,U pair here is irreducible and fails the scalar rank sufficiency.
- [Adaptive quadratic reads and symplectic rank](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath_quadratic_apex_exact_adaptive_xor_price.md): the polar rank gives a single-form geometry, not a common Lagrangian across separately named characters.
- [All-digit alternating-form score repair](https://github.com/eliottcassidy2000/math/commit/23b8c7ba1fffe1ee5a7f21eac90cc8520e98e968): projection can repair an individual alternating register. Here choosing repairs individually loses a shared lift; the even diagonal repairs every register at once.

The conceptual next question is whether similar named-character repetition laws can force other periodic cover-defect sequences, rather than merely parity.
