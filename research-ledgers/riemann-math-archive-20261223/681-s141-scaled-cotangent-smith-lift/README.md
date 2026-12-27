# Transfer 681 — Integral scaled cotangent lift, exact p-adic fiber-bank theorem

Sources: [S141 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/the-counterexamples-anatomy-rigid-kernel-orbit-halo-boxeph-S141.md), [S141 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L776-L787), and [S140 prime-power transfer](https://github.com/eliottcassidy2000/each-problem/commit/2428fba63fdee945c302fccdc17462bbbc2b4501). The archive's Weyl and rational cotangent constructions induce a useful different object over the bad prime: the integral **scaled** cotangent lift. It is conformally symplectic, not symplectic.

## 1. General finite-precision lemma

Let F: Z_p^d → Z_p^d be polynomial with integral coefficients and constant nonzero determinant D. Write e=v_p(D), J=JF and K=adj(J)^T=D J^{-T}. Define L(x,ξ)=(F(x),K(x)ξ).

The full congruence fiber histogram of L stabilizes at precision p^{2e+1}, in the sense that increasing k≥2e+1 by one multiplies every target frequency by p^{2d}, leaving the nonzero cardinalities unchanged.

Proof: partition positions into the p^{d(e+1)} balls x₀+p^{e+1}Z_p^d. Taylor gives F(x₀+p^{e+1}h)=F(x₀)+p^{e+1}(Jh+p^{e+1}R(h)). Because p^eJ^{-1} is integral, h↦h+p^{e+1}J^{-1}R(h) is a bijective isometry at all finite precisions, its perturbation contracting by at least p. Thus the image is precisely F(x₀)+p^{e+1}JZ_p^d, a union of target balls modulo p^{2e+1}. Let a_i be the Smith valuations of J. They are nonnegative, sum to e, hence max≤e. At precision k≥2e+1 each compatible target has p^e positions in that source ball, by the Smith kernel after division by p^{e+1}.

The image lattice K(x)Z_p^d contains p^eZ_p^d, since its Smith valuations are e−a_i. Also K(x) mod p^e is fixed throughout the source ball, so the momentum compatibility is a literal fixed subgroup read modulo p^e. For every compatible momentum target modulo p^k each of the p^e positions has p^{(d−1)e} momentum preimages. The entire source-ball contribution is therefore p^{de}. The number of compatible balls is determined by the target position mod p^{2e+1} and momentum mod p^e, not by later digits. This proves the claim. Each compatible ball contributes one actual p-adic pair, so the congruence fiber cardinality in the stable region is p^{de} times the actual p-adic fiber cardinality.

Differential check: K^T J = D I, hence L pulls back the canonical one-form and its differential to D times themselves. Also det JL = D·D^{d−1}=D^d. Outside primes dividing D this is the invertible linear momentum transport accompanying the original position fibers. At a bad prime the Smith flags of named source balls matter, and a single position-only histogram no longer suffices.

## 2. Exact six-dimensional result for S141

Here d=3 and D=−2. Let t=1+xy and use F=(t³z+y²t(4+3xy), y+3xt²z+3xy²(4+3xy), 2x−3x²y−x³z). The lift L is integral, conformal factor −2, determinant −8. For k≥3 the position targets mod8 and momentum targets mod2 give only 4096 marked pairs. For each of the 64 position source balls mod4 there are four position target classes and two momentum target classes. Thus the entire marked bank is 64×4×2 incidence contributions.

| compatible source balls | marked target pairs |
|---:|---:|
|0|3712|
|1|272|
|2|96|
|3|16|

Consequently for k≥3 the congruence fiber sizes 0,8,16,24 occur with probabilities 232/256,17/256,6/256,1/256 respectively. Equivalently the table of counts at k=3 is 237568,17408,6144,1024, and at k each is multiplied by 64^{k−3}. The image density is 3/32 (rather than the position image 11/32). The mean finite congruence fiber cardinality remains one. The actual Z₂ fiber sizes 0,1,2,3 have the same probabilities and mean 1/8. The normalized second moment is (64·17+256·6+576)/256=25/2.

At k=1 the direct histogram is {0:50,4:13,12:1}; at k=2 it is {0:3616,8:464,24:16}. At odd p the six-dimensional histogram has the same normalized frequencies as the three-dimensional odd-field histogram, since K is invertible. CRT combines all of these distributions exactly.

## 3. Three archive bridges and a peer connection

- [Explicit Bernoulli grid evaluator](https://github.com/eliottcassidy2000/math/commit/7a161ed128f0e822ba42863fb8b778befaa6b2c2): the analytic certificate became literal rational evaluation at a finite grid. Here a p-adic assertion for unbounded precision becomes a literal bank at p^{2e+1}, with the finite-to-infinite step proved by a contraction.
- [n+q pointwise witness and modulus sheaf](https://github.com/eliottcassidy2000/math/commit/5a0cb59c611a0d56ea340b4b5845bdb18961c69c): the named inverse fails at a nonunit. Here dividing by the determinant is exactly the nonunit issue and the adjugate retains the missing momentum lattice, rather than discarding it.
- [Z/2 Buffon / tournament synthesis](https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b): a binary orientation register can be preserved or forgotten. Here the momentum mod2 image is an actual line, so the position and momentum registers may not be replaced by independent scalar probabilities.
- [Peer's joint two-front digit bank](https://github.com/eliottcassidy2000/each-problem/commit/e77a7ed80a1d43dceead4e2ee36f58c136f0d606) also keeps opposite ports jointly marked; the present p-adic bank gives an exact model of a stable joint register.

Scope: the theorem applies to polynomial position maps with constant nonzero determinant; the scaled lift is not an integral Weyl algebra endomorphism at a bad prime with the usual commutator normalization. It does not prove an analogous classification of equivariant Keller maps beyond the source's support cap.

## 4. Exact replay

```python
from collections import Counter
from itertools import product
import sympy as S
x,y,z=S.symbols('x y z');t=1+x*y
F=S.Matrix([t**3*z+y*y*t*(4+3*x*y),y+3*x*t*t*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z])
J=F.jacobian([x,y,z]);assert S.expand(J.det())==-2
K=J.adjugate().T
assert all(S.expand(v)==0 for v in J.T*K+2*S.eye(3))
f=S.lambdify((x,y,z),list(F),'math');k=S.lambdify((x,y,z),list(K),'math')
def fm(v,n):return tuple(a%n for a in f(*v))
def km(v,w,n):
    M=k(*v)
    return tuple(sum(M[3*i+j]*w[j] for j in range(3))%n for i in range(3))
B=Counter()
for v in product(range(4),repeat=3):
    P={fm(tuple(a+4*b for a,b in zip(v,h)),8) for h in product(range(2),repeat=3)}
    Q={km(v,w,2) for w in product(range(2),repeat=3)}
    assert len(P)==4 and len(Q)==2
    B.update(product(P,Q))
h=Counter(B.values());h[0]=4096-len(B)
print('ball histogram',dict(sorted(h.items())))
print('dyadic image density',len(B),'/4096')
for n in (2,4,8):
    c=Counter()
    for v in product(range(n),repeat=3):
        a=fm(v,n)
        for w in product(range(n),repeat=3):c[(a,km(v,w,n))]+=1
    h2=Counter(c.values());h2[0]=n**6-len(c)
    print(n,dict(sorted(h2.items())))
    if n==8:assert h2=={8*j:64*c for j,c in h.items()}
```
