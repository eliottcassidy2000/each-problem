# S221: exact growth exponent for the crossing-matching pair grammar

Source: [archived gate report](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/gates/REPORT.md), whose exact continuant is h_j=(q_j+1)h_(j-1)+q_j h_(j-2), q_j=2^e_j, e_j≥2, h_0=1,h_(-1)=0. The archived pair decoder is injective on programs even when scalar counts collide.

We prove that the number P(X) of programs with terminal h≤X (equivalently distinct reachable ordered pairs, including the empty word) is X^(sigma+o(1)) for a uniquely specified pressure root sigma, and certify

    0.635 < sigma < 0.650.

This sharpens the archived upper exponent log2(phi)=0.69424..., and gives a genuine matching pair-count exponent. The scalar support has the same improved upper exponent but its lower exponent may be smaller, since scalar collisions are real. No claim of arbitrary-count coverage.

## 1. Almost multiplicativity

Write M_q=[[q+1,q],[1,0]] and h(V) for the top coordinate of M_V(1,0)^T, with matrices in chronological multiplication order. If V is nonempty, its first column dominates its second entrywise: true for one gate, preserved by further positive multiplications. Thus the top-right entry beta_V satisfies 0≤beta_V≤h(V). For U nonempty put p(U)=its preceding count. The recurrence gives p(U)/h(U)≤1/5; the same holds for empty U by p=0. Applying V to the state after U yields

    h(U)h(V) ≤ h(UV) = h(V)h(U)+beta_V p(U)
                    ≤ (6/5) h(U)h(V).

Empty V also satisfies the inequality. This bounded product defect is uniform in every parameter and every length.

## 2. Pressure and exact exponent

For s>0, set Z_k(s)=sum_{|V|=k} h(V)^(-s) over the countably infinite dyadic parameter alphabet. It is finite since h(V)≥prod q_i. Then

    (6/5)^(-s) Z_k(s)Z_l(s) ≤ Z_(k+l)(s) ≤ Z_k(s)Z_l(s).

Subadditivity of log Z_k and superadditivity of log Z_k−s ln(6/5) give a common limit log lambda(s)=(1/k)log Z_k(s) as k→∞, satisfying for every k

    ((6/5)^(-s) Z_k(s))^(1/k) ≤ lambda(s) ≤ Z_k(s)^(1/k).

The log is convex in s by Hölder and finite for all s>0 (one fixed word provides a lower bound, the dyadic series an upper bound), hence continuous there. Since h(V)≥5^k, lambda(s+t)≤5^(-t)lambda(s). As s goes down to zero Z_1(s)→∞ so lambda(s)→∞ by the lower bound, and as s→∞ Z_1(s)→0. Thus a unique sigma has lambda(sigma)=1.

If s>sigma, choose a block length k with Z_k(s)<1, so sum_j Z_j(s)<∞ by the product upper bound. Hence P(X)≤X^s sum_j Z_j(s). If 0<s<sigma, some k has (6/5)^(-s)Z_k(s)>1. Select finitely many k-letter block words with total sum of [(6/5)h(V)]^(-s)>1. Give each block weight w_V=(6/5)h(V)>1 and probability proportional to w_V^(-s). For independent concatenated blocks, stop just before the running weight product would exceed X. The stopped prior word has h≤X by almost multiplicativity; its product lies in (X/w_max,X], and the probability of any particular stopped prior word is at most its ordinary prefix probability, which is at most (X/w_max)^(-s). Stopping is almost sure because weights exceed one uniformly. Thus there are ≥(X/w_max)^s distinct stopped prior block words, and fixed block lengths ensure distinct full programs. This proves lim log P(X)/log X=sigma. All these programs decode to distinct pairs by the archived inverse.

## 3. Rational numerical certificate (three-gate blocks)

Truncate e_1,e_2,e_3 to 2..18. There are 17³=4913 blocks. For s=127/200, sum floor(10^9 [(6/5)h]^(-s))=1,008,897,576, proving lambda(s)>1. At s=13/20, sum floor(10^9 h^(-s))=994,910,603. Since each floor loses <1/10^9, the retained sum is <0.994916. The omitted blocks' total is bounded by 3 r^19/(1-r) [r²/(1-r)]², r=2^(-s)<319/500 (verify by exponentiating the positive rational inequality); this is <0.00206. Hence Z_3(13/20)<1. This gives the displayed strict interval.

Integer rational replay; approximate floating values only seed the exact integer bracket, and cannot certify it:
```python
from fractions import Fraction as F
from itertools import product
S=10**9
def floor_read(n,d,p,q):
    j=int(S*(n/d)**(-p/q))
    rhs=S**q*d**p; z=n**p
    while j**q*z>rhs:j-=1
    while (j+1)**q*z<=rhs:j+=1
    assert j**q*z<=rhs<(j+1)**q*z
    return j
hlist=[]
for es in product(range(2,19),repeat=3):
    h,p=1,0
    for e in es:
        q=2**e
        h,p=(q+1)*h+q*p,h
    hlist.append(h)
assert sum(floor_read(6*h,5,127,200) for h in hlist)==1008897576
assert sum(floor_read(h,1,13,20) for h in hlist)==994910603
r=F(319,500)
assert 2**13*r**20>1
tail=3*r**19/(1-r)*(r*r/(1-r))**2
assert F(994910603+4913,S)+tail<1
```

The bracket can be tightened to arbitrary precision using longer blocks, because the log uncertainty is at most s ln(6/5)/k and fixed truncations have explicit geometric tail bounds. No external thermodynamic-formalism assumption is needed.

## Historical links

- [S116h4 rapidity/Mersenne saturation](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5): finite accuracy with a rigorous tail rather than treating the asymptotic as exact; the geometric alphabet tail here supplies that certificate.
- [S52 fourteen-fold ladder](https://github.com/eliottcassidy2000/math/commit/d09d46dbfd13e2de3b7de00f1dbd08f888b7a3cd): keep the correct marked scale in a recursive law; the pair's preceding-count register keeps the exact product defect.
- [S284 algebraic no-wrap budget](https://github.com/eliottcassidy2000/math/commit/b3b8ed235fa44ca4561cca944bb966048030f5d8): a finite rational decision budget can certify a continuous exponent; here explicit rational exponent brackets, not unverified floating tolerance, do this.
- [S322 serial chart capacity](https://github.com/eliottcassidy2000/each-problem/commit/222cc9214f7adf4c36b1c61bf3d9a6e46e5fff91): serial scalar composition and the present crossing continuant are different grammars. Both can have a sublinear exponent even with unbounded programs. Unlike a scalar multiplicity count, our exact pair pressure counts configurations before projecting away the continuation coordinate.
