# S163: three-module cyclic gluing loses the independent factorial grades

The [S163 interface theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/nonuniform/NOTE.md) guarantees a product of ordinary run-cover gcds for uniform blocks, with marked capacity-two exceptions. [S162's new exact one-hole ideal](https://github.com/eliottcassidy2000/each-problem/commit/bda9ac7f2c1bb8a96fb3d5fab3d5524be30c496e) supplies the extra (j-1)! toll in a single module context. These extra grades are NOT independently multiplicative: three strong product-shore modules with one mixed padding parity give the exact old bound. We characterize the first three 3-adic digits of the gluing for an infinite family, with zero exceptions.

## Cyclic multi-hole run tensor
Replace the vertices of a directed triangle by arbitrary nonempty tournaments A,B,C, uniformly A→B→C→A. The result is always strong. Write C^i_k for ordered covers by k nonempty paths of module i (zero outside its order). Every compressed Hamilton path is a consecutive piece of the repeated cyclic word ABCABC..., since consecutive equal symbols have been collapsed and the only allowed transition is forward cyclic. Therefore the exact count is
    H = sum_(k>=1) sum_(i mod3) sum_(t=0,1,2)
        product_(j=0,1,2) C^((i+j) mod3)_(k+[j<t]).
All three modules must occur; k>=1, and the starting symbol i and surplus t uniquely define the word. Every ordered internal cover independently creates exactly one Hamilton path for that word. This proves the formula. At t=0 the contribution is 3 times the product; at t=1,2 all three correlated increments appear. For equal modules it becomes 3 sum_k (C_k³+C_k² C_(k+1)+C_k C_(k+1)²).

## Infinite square-sum-derived family
Let B_g=I_4⊕I_6⊕T_g for g>=3, using S162's interval tournaments I_d and g singleton padding. Abstractly g can be any such number; for g>=4 one may put four singleton labels in the gap between [6,10] and [15,21] and all remaining singletons after them to get the same tournament and native square-sum backward edges 16,36. That local chart does not assert all cross-module edges of the cyclic wrapper are square-sum-supported. The profile is F_g(r)=r^g F_4(r) F_6(r), with F_d(r)=r^(d+1)+r[(r+1)^(d-1)-(r-1)^(d-1)]. Each B_g has ordinary run gcd v3=2, universal one-hole ideal v3=3, as in S162: F(1),F(2) valuations 3, F(3) valuation g+2, F(4) valuation 2, F(r) divisible by 9 all r. Consequently the unweighted product guarantee for three modules is 3^6, while multiplying their separate one-hole ideals would incorrectly predict 3^9.

**Theorem.** For the actual strong gluing T=C3[B_a,B_b,B_c], a,b,c>=3:
* mixed padding parity: v3(H)=6, with H/3^6 ≡1 mod3;
* all odd: v3(H)=7, with H/3^6 ≡6 mod9;
* all even: H/3^6 ≡9(1+(a+b+c)/2) mod27. Hence v3(H)=8 unless (a+b+c)/2≡2 mod3, in which case v3(H)>=9.
Examples (4,4,5) attain 6, (5,5,5) attain 7, (4,4,4) attain 8, (4,4,8) attain at least 9. Modes are genuine correlations, not missing independent single-module measurements.

## Proof and closed finite reduction
Normalize F_g(r)/9, integer for all integral r. Modulo 27, it depends on g>=3 only modulo 18: if 3|r then r^g is zero modulo 27; otherwise Euler's theorem gives period 18. Thus every normalized sequence on all integer r agrees mod27 with one of g=3..20. The corresponding normalized finite difference bank C^g_k/9 is consequently identical mod27 at every order to that representative. Since representative degree ≤32, all higher differences vanish. This is an exact reduction of all infinite pads to a finite polynomial arithmetic certificate, not a sample-based generalization.

For an analytic check of the first digit, the sequence F4(r)F6(r)/9 modulo3 has period 9 by integer polynomial shift by 9 and both factors divisible3. Its row on 0..8 is (0,0,0,1,1,1,1,0,0). Multiplying r^g for g>=1 yields normalized difference vectors at k=0..8
   E=(0,0,0,0,1,2,0,1,2), O=(0,0,0,0,1,0,0,1,0).
Higher differences vanish since Delta^9=E_shift^9-1 in characteristic 3. Substituting these into the cyclic tensor gives 0 if all even or all odd and 1 for every mixed parity. This proves the exact sharp loss of three isolated prime grades by hand, with no higher digit calculation needed.

The following small complete Python certificate verifies the two finer congruences in the theorem and repeats the mixed case. It uses no graph search and no floating point. The preceding periodicity proof guarantees completeness.

```python
def F(d,r):
    return r**(d+1)+r*((r+1)**(d-1)-(r-1)**(d-1))
def bank(g):
    v=[(r**g*F(4,r)*F(6,r)//9)%27 for r in range(33)]
    c=[]
    while v:
        c.append(v[0])
        v=[(b-a)%27 for a,b in zip(v,v[1:])]
    return c+[0]
B={g:bank(g) for g in range(3,21)}
from itertools import product
hist={}
for a,b,c in product(B,repeat=3):
    R=[B[a],B[b],B[c]]
    S=sum(R[i][k+(0<t)]*R[(i+1)%3][k+(1<t)]*
          R[(i+2)%3][k+(2<t)]
          for k in range(1,33) for i in range(3)
          for t in range(3))%27
    if a%2==b%2==c%2==0:
        assert S==9*((1+(a+b+c)//2)%3)
    elif a%2==b%2==c%2==1:
        assert S%9==6
    else:
        assert S%3==1
    v=6 if S%3 else 7 if S%9 else 8 if S else 9
    hist[v]=hist.get(v,0)+1
assert hist=={6:4374,7:729,8:486,9:243}
```
Independent JavaScript BigInt implementation replayed all 5,832 classes, zero failures. The hist key 9 means >=9, not an exact upper valuation; no claim on those higher digits yet.

## Structural cross-links
* [S71s golden projective ouroboros](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5): golden evaluation retained richer information than H; here normalized ordered-run vectors distinguish same local ideal values, and cyclic order couples them. No implication that the Fano plane itself is the cyclic quotient.
* [June monad-compute S1](https://github.com/eliottcassidy2000/math/commit/6b22accff9c1313438201400d051e25dd33ffe0e): path-reversal halved the exhaustive 8-vertex census; here cyclic rotations give a literal factor3 only in equal-module gluing. The two group actions are not the same.
* [July S118](https://github.com/eliottcassidy2000/math/commit/49655361494cc6581fee544ddae93b9db5a18944): arithmetic first-gap emptiness is not a smooth window-width effect. Here the padded sizes can grow arbitrarily but parity and the half-sum modulo3 entirely govern these first digits.
* [Shannon S134 induced additive obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798053520455249): both distinguish actual simultaneous marks from a scalar total. Our three modules share their run clock; separate local grades must not be multiplied.
* [Hidden mixed direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md): one-hole gluing retains an exact local lattice; the cyclic transport tensor, not products of the local scalar ideals, is the correct next register.

This is a theorem about modular tournament gluing and actual strong counts, not a proof of arbitrary source-closed ternary branch coverage.
