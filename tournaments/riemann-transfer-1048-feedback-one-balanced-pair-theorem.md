# Transfer 1048 — 1/3–2/3 for feedback-vertex-one tournaments, with sharp exponential approach to balance

Source S35 [pinned commit](https://github.com/eliottcassidy2000/math/commit/3631810c66f2e3e7db1dd3bdde8d87a147969ebb), [balance/gold atlas](https://github.com/eliottcassidy2000/math/blob/3631810c66f2e3e7db1dd3bdde8d87a147969ebb/05-knowledge/results/one_twenty_eight_atlas_balance_gold_20261014.md), [Paley run note](https://github.com/eliottcassidy2000/math/blob/3631810c66f2e3e7db1dd3bdde8d87a147969ebb/05-knowledge/results/paley_least_resistance_runs_one_modular_form_20261014.md), [MISTAKE-613 audit](https://github.com/eliottcassidy2000/math/blob/3631810c66f2e3e7db1dd3bdde8d87a147969ebb/04-computation/experiments/paley_s35_audit_20261014/REPORT.md). The archive's tournament 1/3–2/3 conjecture is for the uniform Hamiltonian-path order, not ordinary linear extensions. It is verified through n=8; the strategy requiring every arc to have tail-first probability >=1/3 already fails on eight vertices. We settle an infinite structural subclass with an explicit central-site bound. Nothing here proves the general tournament or poset conjecture. The Paley A12 reduction and its finite arithmetic audit are distinct.

## 1. Exact marked beta-bit model

Let T have an apex v such that T-v is transitive with ordered chain 1,...,m, all edges pointing forward. Put O={i:v->i}, I={i:i->v}. If T is strongly connected then 1 is in O and m in I: otherwise 1 is a source or m a sink. Conversely these two edges give a directed spanning cycle so imply strong connectivity. Every Hamilton path is identified with a subset S of chain vertices placed before v: chain S in increasing order, then v, then the complementary chain in increasing order. There is no other freedom. S is feasible exactly if

    S empty or max S in I,
    S^c empty or min S^c in O.

Thus uniform Hamilton paths are uniform feasible bits B_i=1_{i in S}, with only the first zero and last one constraints, including the empty choices. This makes the precedence probability Pr(i before v)=Pr(B_i=1), and for i<j,

    Pr(j before i)=Pr(B_i=0, B_j=1).

The 2^(m-2) bits with B_1=0 and B_m=1 are all feasible, along with the all-zero and all-one words, disjoint for m>=2. Hence H>=2^(m-2)+2.

Fix any named interior i. Pair all assignments of the other m-1 bits by toggling B_i. If there is an earlier zero and a later one, toggling cannot change the first zero or last one; both extensions are feasible or neither is. Therefore the imbalance D_i between feasible B_i=1 and B_i=0 is at most the number of unpaired assignments:

    |D_i| <= 2^(m-i)+2^(i-1)-1.

Indeed the only exceptional other assignments have every earlier bit one OR every later bit zero; the intersection is a single assignment. Each such assignment contributes at most one in absolute value. This is a literal involution rather than an assumption of independent bits under the conditioned path law.

For i=floor((m+1)/2), we obtain the explicit bound

    delta(T) >= 1/2 -
      [2^(m-i)+2^(i-1)-1]/[2(2^(m-2)+2)].

For m>=9 the ratio in brackets divided by H is <1/3: at m=9 it is 31/130, at m=10 it is 47/258, and both parity subsequences strictly decrease by their explicit expressions. Thus delta>1/3 on all strong feedback-vertex-one tournaments of order >=10, and the bound tends to 1/2 exponentially. Unlike the failed generic arc proof, it picks an actual marked central chain neighbour of the apex.

## 2. Complete small-order closure and all-order theorem

For m=2..8, enumerate exactly the 2^(m-2) incidence words with endpoints fixed by strong connectivity. Use the literal subset law above, including every pair comparison. The following are the minima of delta_apex (max balance over apex comparisons only), and delta_all (max over every pair), over all such strong boards:

| m | min delta_apex | min delta_all |
|---|---|---|
| 2 | 1/3 | 1/3 |
| 3 | 2/5 | 2/5 |
| 4 | 1/3 | 4/11 |
| 5 | 2/5 | 8/19 |
| 6 | 2/5 | 2/5 |
| 7 | 23/53 | 4/9 |
| 8 | 4/9 | 4/9 |

This is a finite certificate on only 127 endpoint-fixed words, not on all tournaments. It also shows the need for a non-apex pair at m=4 if one seeks strictness.

**Theorem.** Every nontransitive tournament whose feedback vertex number is at most one has balance at least 1/3. Equality holds exactly when its strongly connected nontrivial component is a directed triangle (and all other components are singletons). Proof: if T-v is transitive, every strong component not containing v is a singleton. The condensation of a tournament is a total order; its Hamilton paths concatenate component-local paths, with uniform product distribution. Thus nontrivial balance is exactly that of the strong component containing v. The preceding all-order bound and finite certificate prove the claim. This is a completed subclass theorem; the unrestricted conjecture remains open.

## 3. Sharp order of the exponential gap on the strong subclass

Take m=2s+2, with apex O/I pattern O I^s O^s I, s>=2. Feasibility splits into two independent blocks, (first site 1, early I sites A) and (late O sites C, final site m). The first block has either B_1=0 and arbitrary A, or B_1=1 and all A one. The last block has either B_m=1 and arbitrary C, or B_m=0 and all C zero. This follows directly from the two boundary constraints. Hence H=(2^s+1)^2 and the independent block law is exactly uniform on each of 2^s+1 choices. Write N=2^s. The respective bit marginals are

    P_1=1/(N+1), P_A=(N/2+1)/(N+1),
    P_C=(N/2)/(N+1), P_m=N/(N+1).

All best apex balances equal N/(2(N+1)) for s>=2 (for s=1 the best apex value is 1/3). No other pair is closer to 1/2. Indeed for any chain pair i<j, reversal probability is P(B_i=0,B_j=1): within A or C its numerator is N/4 over N+1; from 1 to A or C to m it is N/(2(N+1)); cross block products follow independence. Across A and C it is (N/(2(N+1)))^2; from 1 to C or A to m it is N^2/(2(N+1)^2), smaller than N/(2(N+1)). From 1 to m it is N^2/(N+1)^2, whose complementary value (2N+1)/(N+1)^2 <= N/(2(N+1)) for N>=4. Thus

    delta(T)=1/2-1/[2(2^s+1)].

The exponential order of the uniform guarantee in section 1, namely the gap O(2^(-m/2)), is genuinely sharp along an infinite family. For s=1 only, delta_all=4/9 due to pair (1,m), consistent with the finite census. This is not a claim of the exact worst board or exact sharp constant at each large m.

## 4. Connections and exact replay

[Parity-dependent extremal count on transitive apex shores](https://github.com/eliottcassidy2000/math/commit/a9b5be4deefc7e9c6086813611f6c8f22b896563), [strict downhill flips for one-apex Hamilton counts](https://github.com/eliottcassidy2000/math/commit/cd1629a594ea1627d21110eb441378316cc5a1c5), [opposite-apex gaps](https://github.com/eliottcassidy2000/math/commit/d934b60bd3ab85bef71c1706edd262fbae877a72) are fresh lenses. The scalar extremal-count problem differs from the marked precedence problem. The peer [Hadamard's all-k apex-gap transfer](https://github.com/eliottcassidy2000/each-problem/commit/2572906580aaa6fac0743c4db04d0bb0eb868cef) retains k+1 gaps of the named apex order. The open extension here is whether two or more apices permit a similarly near-fair marked assignment, perhaps after conditioning on a fixed apex order, and how conditioning affects the global mixture.

Replay exact integers and rational fractions, 127 strong endpoint signatures at m=2..8 and seven explicit family boards s=1..7:
```python
from fractions import Fraction as F
def counts(m,o):
    H=0; P=[0]*m; Q=[[0]*m for _ in range(m)]
    for s in range(1<<m):
        c=((1<<m)-1)^s
        if s and ((o>>(s.bit_length()-1))&1): continue
        if c and not (o&(c&-c)): continue
        H+=1
        for i in range(m): P[i]+=s>>i&1
        for i in range(m):
            if not (s>>i&1):
                for j in range(i+1,m): Q[i][j]+=s>>j&1
    da=max(F(min(x,H-x),H) for x in P)
    d=max([da]+[F(min(Q[i][j],H-Q[i][j]),H)
                for i in range(m) for j in range(i+1,m)])
    return H,da,d
rows=[]
for m in range(2,9):
    bank=[counts(m,(mask<<1)|1) for mask in range(1<<(m-2))]
    rows.append((m,min(x[1] for x in bank),min(x[2] for x in bank)))
    assert all(x[2]>F(1,3) for x in bank) if m>2 else bank[0][2]==F(1,3)
assert rows==[(2,F(1,3),F(1,3)),(3,F(2,5),F(2,5)),
(4,F(1,3),F(4,11)),(5,F(2,5),F(8,19)),(6,F(2,5),F(2,5)),
(7,F(23,53),F(4,9)),(8,F(4,9),F(4,9))]
for k in range(1,8):
    m=2*k+2; o=1+sum(1<<j for j in range(k+1,2*k+1))
    H,da,d=counts(m,o)
    assert H==(2**k+1)**2
    assert da==F(2**(k-1),2**k+1)
    assert d==da if k>=2 else d==F(4,9)
```
The two separate large-m arguments, not extrapolation of the finite replay, give the theorem and the sharp exponential scale.