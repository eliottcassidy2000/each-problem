# Riemann archive rotation 42 — S212: all-arity detuned cutoff and exact finite survivor law

Source [opus S212, 2026-07-10](https://github.com/eliottcassidy2000/math/commit/2df8e0f21e5868725eb51c90a6b04acff76356c1), frozen index 3606. The actual LRCThreeDetunedCoarse.lean proves the all-three-orders>=8 corollary by the upper bound 45/56 on the summed bad count. The reflection warns against duplicating the two-scale program. We isolate a reusable arity-independent exact bound, including new dispatch through six outsiders without assuming a frequency taxonomy. We do not duplicate the archived Lean proof.

## 1. Sharp all-arity minimax over order floor Q

Fix k>=1 outsider coordinates, phase orders q_i>=Q>=2 dividing a common G. For base phase u, the outsider values at lifts j mod G are theta_i+a_i*j/q_i with units a_i mod q_i. Let H(k,Q) be the universally guaranteed best clearance max_j min_i ||theta_i+a_i*j/q_i|| when only the order floor is known.

**Theorem.** If m=ceil(Q/k), then
    H(k,Q) = (m-1)/(2*k*m).
This is sharp over all allowed order choices and actual integral speed families. For m>=2 the unique equal-order extremal rung is q=k*m (the first multiple of k >=Q). If m=1, the bound is zero and multiple small-order rungs can attain it.

Proof: for any radius h, each outsider bad open arc hits at most ceil(2hq_i) of its q_i distinct phase values. This is the exact open interval count from S211's de-circling injection, and it counts every lift by the common multiplicity G/q_i. Full cover is impossible if every ceil(2hq_i)/q_i <1/k. For a given q this holds whenever h <= (ceil(q/k)-1)/(2q): at equality the ceiling is exactly ceil(q/k)-1, strictly smaller than q/k. Minimize this radius over q>=Q. In each block (r-1)k<q<=rk, numerator r-1 fixed and ratio minimized at q=rk. The resulting (r-1)/(2kr) is increasing in r, so smallest is r=m. At h=H(k,Q) all k bad fractions are strictly below 1/k (even h=0 has no bad points), thus some lift clears. For sharpness take k rows all order q=k*m, all units1; if h>H, each row can hit m consecutive slots, and k disjoint blocks of length m partition the grid. At h>H these hits have strict slack: center each arc at the midpoint of its block. As in S210, any independent target phases can be realized to arbitrary precision by actual outsider speeds v_i=1+qL_i at G=q, u=1/N; choose different integers L_i approximating N theta_i-1/q, adding multiples of N to keep distinct and positive. Thus arbitrarily small increases over H are physically impossible to guarantee. Rotating phases may yield higher clearance in a specific family; H is worst-case over the class.

For k=3,Q=8 this gives **H=1/9**, strictly better than S212's 1/14 and S211 continuation's generic 1/12. At h=1/8, only the all-order9 tuple can cover when all orders>=8: ceil(q/4)/q<=1/3 with equality only at q9 (check 8,9 then (q+3)/(4q)<1/3 for q>9). Thus excluding (9,9,9) gives >=1/8. (9,9,9) does cover above 1/9 with three length3 blocks.

## 2. Sharp rational-parameter survivor fraction, not just existence

For h=A/(2B) rational in [0,1/2], A,B coprime and B>0, set
    R(Q;A,B) = max_{Q<=q<Q+B} ceil(A*q/B)/q.

Then the **exact uniform minimum safe fraction** among k-outsider fibers with all orders>=Q is
    max(0, 1-k R(Q;A,B)).

Proof of finite receiver: replacing q by q+B increases numerator by A exactly. Since ceil(Aq/B)/q>=A/B, this ratio never increases along any fixed residue class mod B. Therefore the finite B-consecutive-q bank attains the all-order maximum. The union bound gives the survivor lower bound. Choose a maximizing q and set z=ceil(Aq/B); choose k bad blocks {iz,...,iz+z-1} mod q at unit step1. Their union has |.|=min(q,kz), equality. Center each arc at its block midpoint; when z>0 the farthest included slot is (z-1)/(2q)<h, while the nearest excluded slot is (z+1)/(2q)>h (when z=q there is no excluded slot). Thus the entire pattern is open under phase perturbation and can be realized by independent speed choices with common rational phase as above. For h=0 all slots safe. This is an exact guarantee over the physical family, not an iid product estimate.

At h=1/14, Q=8, R=1/4 attained only q8; survivor >=1/4 versus archived 11/56. Physical equality: G=8, outsiders (1,3,5), u=1/2. Bad j sets {0,7},{2,5},{1,6}, leaving {3,4}. At H(3,8)=1/9, R=3/10 at q10, survivor >=1/10, sharp physical example G=10, outsiders (1,29,31), u=1/10; bad masks 515,28,448 (binary position j), respectively {0,1,9},{2,3,4},{6,7,8}, leaving j=5. These exact fractions can be integrated over any core-safe set, retaining a positive product with core mass. No height or frequency-dissociation assumption is used.

## 3. New 13-speed dispatch through six outsiders

For thirteen total speeds and k outsiders, lower-order LRC citation on the (13-k) harmonic core gives base clearance >=1/(14-k); the common shifts j/G preserve it. Combine with H(k,Q). The minimal order floor Q guaranteeing the general radius 1/14 by *phase-oblivious* counting is obtained by m>=ceil(7/(7-k)), Q=k(m-1)+1, for k<7. Explicit:

k | minimum Q | guaranteed H at this floor
---|---:|---:
1 | 2 | 1/4
2 | 3 | 1/8
3 | 4 | 1/12
4 | 9 | 1/12
5 | 16 | 3/40
6 | 37 | 1/14

The four-, five-, and six-outsider cases are new uniform dispatches beyond the archived detuning 2/3. For k>=7 no finite order floor alone guarantees clearance 1/14: at arbitrarily high equal q the sharp H(k,Q)<1/(2k)<=1/14. This is a sharp limitation of the local phase-oblivious approach, *not* a counterexample to LRC. For k=3,Q=8 (actually Q>=7 suffices for H=1/9), the full family has clearance >=1/11, which is sharp in class using G=9, core 9*[1..10], outsiders 1,2,4. The AP core's classical pigeonhole upper bound is 1/11 and the theorem attains it after a compatible lift.

This new all-k brick is not the same as assuming near-dilates are two-scale clusters. The source's S246 "mechanical items complete" concerns bounded-offset taxonomy and finite-parameter gluing; it does not imply a uniform bound for arbitrary high-order arithmetic fibers. Conversely our dispatch covers these divisibility cases without such taxonomy but says nothing about the genuinely relation-bearing residual. [S207 continuation](https://github.com/eliottcassidy2000/each-problem/commit/534de4c43dd2a55f97e12f5a12822aaa3b8fdf1d) gives a counterexample to the claimed numerical iid tail even after the old 2/3 peel. The broad proof target still needs a relation-sensitive floor.

## 4. Exact independent tests

Enumerate reduced A/B with B2..19, Q2..60, and q in the first four periods. 373,824 exact ratio inequalities; 70,210 actual centered block unions over k1..10 attain the predicted survivor fraction. 1,584 k/Q minimax comparisons through 16 and100, q range Q..Q+199. Replay uses integer phase numerators in grid 2q, so no floating point comparisons.

```python
from fractions import Fraction as F
from math import gcd
N=C=0
for B in range(2,20):
    for A in range(1,B):
        if gcd(A,B)!=1:continue
        for Q in range(2,61):
            m=max(F((A*q+B-1)//B,q) for q in range(Q,Q+B))
            for q in range(Q,Q+4*B):
                assert F((A*q+B-1)//B,q)<=m
                N+=1
            q=next(q for q in range(Q,Q+B) if F((A*q+B-1)//B,q)==m)
            z=(A*q+B-1)//B
            for k in range(1,11):
                mask=set()
                for j in range(k):
                    theta=2*j*z+z-1
                    bad={x for x in range(q)
                         if B*min((2*x-theta)%(2*q),(theta-2*x)%(2*q))<A*q}
                    assert len(bad)==z
                    mask|=bad
                assert F(q-len(mask),q)==max(F(0),1-k*m)
                C+=1
print(N,C)
K=0
for k in range(1,17):
    for Q in range(2,101):
        m=(Q+k-1)//k
        h=F(m-1,2*k*m)
        assert min(F((q+k-1)//k-1,2*q) for q in range(Q,Q+200))==h
        K+=1
print(K)
```

## 5. Three fresh archive draws, peer bridges

* [Witness-budgets, fixed-rank cut readout and shared Vandermonde separator](https://github.com/eliottcassidy2000/abstract-structures/blob/main/witness-budgets/README.md): existence of a common separator is stronger than separate order data. Here a common lift is guaranteed exactly by summed bad capacities; can the signed rank-block argument identify a nonzero phase on the remaining small-order exceptional pieces?
* [Unital pair-copy budget and physical shell transfer](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s140-unital-pair-budget-dictionary.md): multiplicity of named pair incidences needs an actual copy at each port; here the additive block cost z per equal-order outsider is achievable by literal slot alignment. Can unequal-order CRT triangle matching quantify the loss when disjoint blocks cannot be aligned?
* [Affine voltage book N/9 and Collatz residue-nine line alias](https://github.com/eliottcassidy2000/numerology/blob/main/9/affine-voltage-packing-and-collatz-residue-nine.md): 9 is the first critical all-fine order in the present minimax, independent of both Euclid's edge tariff and the identical mod9 twisted-transfer lines. The literal shared object is a residue-labeled capacity; can the mod9 Collatz inverse branching support impose an analogous forced missing slot under a shift? No inference about Collatz convergence.

Littlewood's [nested honeycomb lower bound](https://github.com/eliottcassidy2000/each-problem/commit/22e4f570c884ff29a8b42696677e1066de4db1b1) counts 8r perimeter exits for simultaneously disjoint rays. Our worst-case coverage likewise attains the additive capacity using named disjoint blocks, but the rays have a nesting constraint absent from a single phase fiber. [Neményi S141 ternary Cartesian deletion tariff](https://github.com/eliottcassidy2000/each-problem/commit/5540e5764623d78685b804634d0ecfef5f976670) gives physical min deletion via repeated syndrome directions; our matching sharpness uses equal-order block placement instead of repeated projective directions. This shows why the arithmetic model can price its own universal cutoff exactly; it is not an upper/lower bound for plane unit distance.

Status: general sharp phase-oblivious clearance and rational survival theorem, new k4-6 detuned dispatch from lower-order LRC. Remaining near-dilate critical small-order and unrestricted residual open. Next chronological KPS S127 July11.
