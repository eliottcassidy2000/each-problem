# C036: the 6–3–6 Petersen register has an exact intermediate symmetry repair

Full source segment C036 (lines 17501–18000 of the verified owner-supplied corpus, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674) was read. This note builds on the source's signed square ladder 7*3^j, toric power on Pythagorean parameters, three-cycle secants, and its two endpoints of the triality/involution tradeoff. It only uses the specified finite group/color model, not an equivariance assumption about arithmetic labels.

Let V=F4², tau scalar multiplication by a primitive cube root and rho any nonidentity SL₂(F4) involution. Their commuting action on V minus zero has one 3-orbit (rho fixes it pointwise) and two 6-orbits (each is a pair of tau-triples joined pointwise by rho). For a coloring with three named colors A,B,C define D_tau and D_rho as numbers of points whose colors change under each operator. Thus a rho mismatch costs two sites; a tau-triple contributes 0,2,3 for mono, bichrome, rainbow respectively.

**The complete Pareto frontier** for prescribed color counts (7,4,4) is
    (D_tau,D_rho) = (3,4), (4,2), (6,0)
with respective labeled multiplicities 48,24,36. For (5,6,4) it is
    (2,2), (4,0)
with multiplicities 12,6. The missing intermediate (4,2) is not a convex interpolation of the endpoint repairs: it uses two bichrome triples instead of one rainbow. Under the common C6 action these become respectively 8,4,12 and 2,2 orbits.

## Direct count of the frontier

For (7,4,4), D_tau≥3 by the residues modulo 3. D_tau=3 uses one rainbow and monos A,A,B,C. A rainbow in the fixed triple forces a disagreement between two mono partners at every point of at least one paired orbit, costing ≥6. Otherwise choose the rainbow's slot among the four paired triples, choose its permutation (6), let its mono partner and the fixed triple receive B,C in either order, and the remaining pair A,A. This costs exactly four rho mismatches, giving 48. No smaller rho defect is possible with D_tau=3 because a rainbow against a mono disagrees twice.

For D_tau=4 there are two bichromes. With rho=2, if both occupy the same pair, their words disagree at just one position. The two common positions must have the same color: if distinct, the two variants must complete one or the other common color (else a rainbow), making combined counts divisible by three. Identical common positions of color X give combined counts 4X+Y+Z, where Y,Z are the other two colors. If X=A, the remaining mono counts are A,B,C, incompatible with a fully equal other pair. If X=B or C, the remaining paired monos are A,A and the fixed mono is the other minority. Choose the pair (2), X (2), the disagreement position (3), and order of Y,Z (2): 24. If the two bichromes are in different pairs, rho≥4. If one is fixed and the other paired against a mono, that pair has counts 5X+Y, while the fixed triple has counts 2U+W. To leave counts divisible by 3 after removing these two pieces, the two repeated colors must agree and the two singleton colors differ (checking the six possible two-one residue vectors). This gives 7X+Y+Z, leaving six identical points in the final pair, inconsistent with target (7,4,4). Hence all 24 are the only D_tau=4, rho=2 cases.

For rho=0, the fixed triple must have the same parity profile as (7,4,4), i.e. 3A, or A+2B, or A+2C. With 3A the two paired words together have color counts (2,2,2), so both nonmono, costing ≥8. With A+2B or A+2C their combined counts are respectively (3,1,2) or (3,2,1); minimum one mono A word and one bichrome, costing 4 in addition to 2 on the fixed triple. Choose its minority pattern (2), position of A (3), which orbit is mono (2), and bichrome ordering (3): 36. D_rho is always even, so all other feasible pairs are dominated by the three listed.

For (5,6,4), D_tau≥2 by residue, and D_tau=2 uses one A,A,C bichrome and remaining monos A,B,B,C. If mixed triple fixed, the mono pairs cannot all match. If paired, to have rho=2 its partner must be mono A, with the other pair B,B and fixed C; 4*3=12. For rho=0 the fixed triple must be 3A or A+2B or A+2C. To obtain D_tau≤4, a bichrome fixed triple would have to have all paired triples mono (their counts would be multiples of six, impossible); 3A leaves paired word counts (1,3,2), so B mono and one word A,C,C. Exactly 2*3=6 possibilities. Smaller tau impossible. The orbit counts follow because nonzero defects for both generators imply trivial stabilizer in C6, whereas rho=0 and tau nonzero give stabilizer C2.

## All sizes: one 3-by-3 and one 9-by-9 transfer

Write x_i for named color occupancies, u,v for D_tau,D_rho. Define M_ij=x_i u^[i≠j] on three color states. Define K_(i,j),(k,l)=x_i x_j v^(2[i≠j]) u^([i≠k]+[j≠l]) on nine ordered color pairs. For an action with a fixed tau-triples and b paired tau-triples, the entire joint polynomial is
    tr(M³)^a tr(K³)^b.
This follows by walking the named triples cyclically; a paired column contributes its rho mismatch exactly twice and two tau transitions. Coefficient extraction for the prescribed color totals reads the exact defect histogram. Hence for the Petersen register (a,b)=(1,2) the two factors are sufficient at arbitrary weights, without independently combining the separate marginal histograms. The proof is not specific to the names of the arithmetic colors.

Independent exact enumeration of the 27 three-color words on one triple and 729 on a pair, convolution of their occupancy and defect vectors (10 and 86 distinct states) gives totals 450450 and 630630 respectively, and reproduces all five frontier coefficients. Reproduction:
```python
from itertools import product
from collections import Counter
def block(n):
    out=Counter()
    for x in product(range(3),repeat=n):
        d=sum(x[i]!=x[3*(i//3)+(i+1)%3] for i in range(n))
        e=sum(x[i]!=x[(i+3)%6] for i in range(n)) if n==6 else 0
        out[(x.count(0),x.count(1),x.count(2),d,e)]+=1
    return out
P,Q=block(3),block(6)
for target in [(7,4,4),(5,6,4)]:
    R=Counter()
    for a,v in P.items():
        for b,w in Q.items():
            c=tuple(x+y for x,y in zip(a,b))
            if all(c[i]<=target[i] for i in range(3)): R[c]+=v*w
    T=Counter()
    for a,v in R.items():
        for b,w in Q.items():
            if all(a[i]+b[i]==target[i] for i in range(3)): T[a[3]+b[3],a[4]+b[4]]+=v*w
    print(target,sum(T.values()),[(a,b,c) for (a,b),c in sorted(T.items()) if not any(x<=a and y<=b and (x,y)!=(a,b) for x,y in T)])
```

The source's separate signed-square uniqueness is also valid: for j≥1, y²−1=7*3^j forces even y, hence coprime odd y±1, with the two prime powers on different factors unless a factor is one (then product 3). Their difference two gives 3^j=9 and j=2, the unique (63,16,65) rung. At j=0 the upper neighbor 8 is not square; lower neighbors are excluded by mod3 or direct check. The 6–3–6 orbit sizes and the normalized square-root word coincide as a named partition, not as a conjugacy of Pythagorean or Collatz iterations.

Archive connections: [exceptional Coxeter prime ledger](https://github.com/eliottcassidy2000/math/commit/b32257d02ba66ecdb2ea7edce5906e8a687d0cee) treats 63 as a root count; [Cayley-Dickson property loss](https://github.com/eliottcassidy2000/math/commit/48eecff9281c07b88912011780ba96e7a91960de) provides the distinction between preserving two separate operations and both; [Vitali witness hierarchy](https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233) motivates the two-coordinate joint statistic. Their analogies are not mathematical equivalences. The prior [C034 scalar defect and geometric flag](https://github.com/eliottcassidy2000/each-problem/commit/6aaefcccd13034c2b6727043a8dac82e36fde73f) established minimum scalar defect and A5 stabilizer for its minima; the present subgroup tradeoff is a different problem. Nemenyi's [named associator incidence](https://github.com/eliottcassidy2000/proven-conjectures/commit/408c76e47b54e89b25d7db24a1d697990a7d10a2) similarly retains named edges prior to reducing to a sum. No claim about Moore57, Fermat, Collatz or Chan–Pak follows.
