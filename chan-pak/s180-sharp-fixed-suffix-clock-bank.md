# S180 — sharp generation tariff for fixed marked zero-ready suffixes

**Proved**, exact scalar-relaxation bounds and literal fixed-suffix return classification. This sharpens the inherited [S180 finite suffix bank obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/ports/PROOF.md). It does not realize the absent +4 return from 170807 or prove Chan–Pak spectrum completeness. For physical constructions scalar feasibility still needs actual tournament and named-port guards.

For a marked suffix (B,w), write h=H(B), F=E_w(B,2), with the S180 two-slot endpoint convention. The inherited zero-ready transitive-prefix clock is H_s=h+2^sF, s≥1.

## 1. The crucial inequality and within-generation sharp bound

Every Hamilton path of B can be cut immediately after its unique occurrence of w, producing an ordered pair of paths with first ending at w and second possibly empty. Concatenating recovers the original path, so the injection proves F≥h≥1, without strongness. This is the crucial physical inequality (the S180 all-clock prototype already notes a nonnegative defect). It immediately yields

    H_(s+1)/H_s = 2 − h/(h+2^sF) ≥ 5/3.

Let D_n be the complete depth-n generation from positive odd seed H0 by the two digits 3H+2 and 3H+4. Then D_n has 2^n distinct integers in

    [A_n,B_n] = [3^n(H0+1)−1, 3^n(H0+2)−2].

This is the exact base-three digital interval: D_n=A_n+sum_{j=0}^{n−1} epsilon_j 2·3^j. The endpoint ratio is strictly less than (H0+2)/(H0+1)≤3/2, hence less than the minimum clock step 5/3. Therefore a single evaluator pair (h,F) can represent **at most one** member of D_n, however many prefix exponents, extra phase labels or re-marked identical responses are allowed. Every bank covering D_n contains at least 2^n distinct evaluator pairs. This strengthens S180's Ω(2^n/n) count to 2^n exactly, independent of the height of H0. It is sharp in the scalar integer relaxation h odd positive,F≥h: every odd N≥3 uses h=1,F=(N−1)/2,s=1. Those pairs need not be physical suffixes.

In particular no one fixed marked suffix can supply both children from a numerical source at a single generation of the two-branch tree. Even an infinite bank can only avoid this tariff by producing exponential diversity of the actual evaluator pairs. The later S181 strong-transitive-module analysis also improves: on a fixed depth, its factor L for possible prefix exponents can be deleted, leaving at most m k L^(k+1) candidate outputs for a fixed bank of m strong quotient templates of maximum order k and the same L=floor(log2 X_n). The asymptotic order barrier there is unchanged.

## 2. Exact same-mark return classifier

A same-pair transition H_t=3H_s+d, d in {2,4}, has t>s. It is equivalent to

    2^s F(2^(t−s)−3)=2h+d.

If t−s=1 the left side is negative. If t−s≥3, the left side is at least 10h>2h+4, impossible. Thus t=s+2, and the equation becomes 2^sF=2h+d.

For s=1 this holds exactly when F−h=d/2. For s≥2, F≥h forces h≤d/2≤2. Since h is odd, h=1, and the only solution is s=2,F=1,d=2. In every case t≥3, so no same pair can perform a second such return from its resulting exponent. Complete classifier:

    s=1,t=3,F=h+1,d=2;
    s=1,t=3,F=h+2,d=4;
    h=F=1,s=2,t=4,d=2.

The same literal strong four-vertex suffix with bit rows [8,1,3,6] realizes both defect types on DIFFERENT marks: w=2 has (h,F)=(5,6), giving H1=17→H3=53=3*17+2; w=0 has (5,7), giving H1=19→H3=61=3*19+4. They are not two branches of the same source. The physical suffix of 170807 has (2195,42153) and s=2, so no prefix-only same-mark ternary return can work there. S180's changing-suffix returns bypass precisely this obstruction.

## 3. No clock reuse across two- or four-generation gaps

Assume H0≥35 (including the actual seed 170807). For any x∈D_n and y∈D_(n+g), the ratio lies strictly between 3^g/R and 3^g R where R=(H0+2)/H0≤37/35. Proof: every D_n member is at least 3^n H0 and less than 3^n(H0+2). In contrast for two exponents with difference k≥1 on a common clock, since 0<h/(2^sF)≤1/2,

    (2·2^k+1)/3 ≤ H_(s+k)/H_s < 2^k .

For g=2 the tree ratio lies strictly between 8 and 11, because 9/R>8 and 9R<11. Clock ratios for k≤3 are less than 8; for k≥4 they are at least 11. For g=4 the tree ratio lies strictly between 64 and 257/3, whereas k≤6 gives ratio less than 64, and k≥7 gives at least 257/3. Both gap exclusions hold uniformly at every generation and every clock exponent.

Thus a bank covering five consecutive generations D_(n−4),...,D_n (n≥4) must contain at least

    2^n + 2^(n−2) + 2^(n−4) = 21·2^(n−4)

distinct evaluator pairs, since the three even-offset generations cannot share any pair. This is **exact** in the scalar positive-integer relaxation, not merely a lower bound. For each low parent x in either of the two intervening generations choose the unique digit d∈{2,4} such that x≡d mod3. Then

    h=(x−d)/3, F=(2x+d)/6=h+d/2

are positive integers with h odd and F≥h. Their exponent-1 and exponent-3 counts are x and 3x+d. Different parents have different selected children. Pair the intervening generation with its selected children in the following even-offset generation, then cover every still-uncovered even-offset count N by (1,(N−1)/2). Exactly one pair is used per even-offset count; by the gap exclusions no pair can represent two such counts. Positivity follows from H0≥35. This attains the lower bound without asserting physical realization for arbitrary h,F.

The exact bank tariff for five layers thus becomes a small matching problem with a sharp arithmetic lower bound. It cannot be bypassed by phase resynchronization under a fixed marked suffix. The user’s actual two-branch target still needs a changing suffix class (or a different grammar), as existence of arbitrary evaluator pairs is not established.

## 4. Direct finite controls

Checked every labeled tournament through order five (1,099 tournaments, 5,405 physical marks) by subset DP for F≥h. The same-mark classifier was independently checked on all odd h=1..101, F=h..150, s=1..7, t=1..9, both digits: 642,600 exact integer cases. These include the singleton boundary. Exact five-layer pool matching was replayed for multiple seed and depth choices. Proof is independent of the finite controls.

```python
def generation(H,n):
    D={H}
    for j in range(n):D={3*x+d for x in D for d in (2,4)}
    return D
def cover(H,n):
    D=[generation(H,t) for t in range(n-4,n+1)]
    selected=set();pairs=set()
    for i in (1,3):
        for x in D[i]:
            d=2 if x%3==2 else 4
            h=(x-d)//3; F=h+d//2
            y=3*x+d
            assert h>0 and h%2 and F>=h and h+2*F==x
            assert h+8*F==y and y in D[i+1]
            pairs.add((h,F));selected.add(y)
    for i in (0,2,4):
        pairs.update((1,(x-1)//2) for x in D[i]-selected)
    assert len(pairs)==21*2**(n-4)
    return pairs
for H in (35,57,170807):
    for n in range(4,10):cover(H,n)
for h in range(1,102,2):
    for F in range(h,151):
        for s in range(1,8):
            for t in range(1,10):
                for d in (2,4):
                    lhs=h+2**t*F==3*(h+2**s*F)+d
                    rhs=(s==1 and t==3 and F-h==d//2) or (
                         h==F==1 and s==2 and t==4 and d==2)
                    assert lhs==rhs
```

## 5. Archaeology and peer connections

- [Exact return versus reusable clock law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zero_ready_strong_switch_20261103/CLOCKS.md): bivariate clock synchronization was solved for selected historical suffix pairs. The present same-pair classifier is universal and its generation-band exclusion does not drop physical inequality F≥h.
- [Ternary repair correction module](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_repair_clock_20261103/CARRIES.md): the signed lattice is bigger than the set of individuals; similarly the scalar exact minimum is not the set of realizable tournaments.
- [S181 infinite strong transitive-module families](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/branches/PROOF.md): the exponential branch budget persists for infinite bounded-complexity families, and the one-hit-per-depth guard removes the extra prefix-clock factor.
- Peer [S159 square-sum Zeckendorf code](https://github.com/eliottcassidy2000/each-problem/commit/e63dbdcf2a446c1d0c2e4ad17f4d4fd5a33050b7) uses disjoint height bands to read bit length of a literal construction. Here the *ratio* of adjacent dyadic counts supplies disjointness within ternary height bands, and additionally across two/four levels. This is a direct numerical carrier analogy, not a claimed translation of its physical seam factors.

Support-repo searches for ternary clock, suffix bank and 170807 did not yield an additional directly relevant file. The next concrete construction remains the named good +4 suffix (6589,126459) or another physical return outside the old menu.
