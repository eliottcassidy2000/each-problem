# Riemann archive rotation 38 — S208: exact three-detuned cyclic obstruction and sharp survivor tariff

Source: [opus S208, 2026-07-10](https://github.com/eliottcassidy2000/math/commit/e95c937a7998e3105b0f1899fa15343f9a93454f), frozen index 3602. Its MISTAKE-137 correctly refutes the maximum-speed decorrelation claim, and proposes a level-2/3 near-dilate peel before invoking a dissociation floor. THM-678 as cited there handles two outsiders except the half-harmonic collision, and three outsiders when all orders are at least eight. We close the *local cyclic counting* classification for three outsiders, including exact critical orders, and give the sharp positive survival fraction. This is not unrestricted LRC(14), nor a proof that every core interval contains a good lift.

## Local theorem (all moduli, actual phases, no independence assumptions)

Let G>=2 be a common divisor of ten core speeds; fix u in R/Z and examine t=(u+j)/G, j mod G. Each outsider v_i has order q_i=G/gcd(G,v_i)>=2 (move any order-one outsider to the core). A bad lift satisfies ||v_i t||<1/14. Thus its bad set is a periodic cylinder over q_i, the inverse under a unit permutation of an open cyclic arc of width q_i/7 in the integer grid. It has at most ceil(q_i/7) classes, including at exact boundaries. More generally, on **any** fixed residue class modulo d|G, the successive phase values have order Q=q_i/gcd(q_i,d); the fraction bad is at most ceil(Q/7)/Q. For Q>=2 this is <=1/2, for Q>=3 <=1/3, and for Q>=4 <=1/4. Proof: for Q>=8 use ceil(Q/7)<= (Q+6)/7; check Q=8..13 individually for 1/4, and Q>=14 by inequality (indeed (Q+6)/7<=Q/4 for Q>=8). For Q=2..7 the ceiling is 1. These bounds hold for both open bad (closed safety) and closed bad (strict safety) except Q divisible by 7 and aligned boundaries, so the theorem as stated uses **open bad**. Strict version follows for almost every u since physical endpoint coincidences are finite.

**A triple completely covers the fiber iff one of:**
* At least two orders 2, with their bad classes occupying opposite parities (possibly involving the third order-2 outsider).
* Sorted orders (2,4,4), the order-2 cylinder nonempty and the two order-4 singleton cylinders occupy the two opposite-parity residues that remain.
* Orders (3,3,3), all three named bad singleton classes distinct.

In every other situation, including every phase of any noncritical order tuple, at least G/8 lifts survive. In fact the same 1/8 bound holds whenever a critical tuple fails to cover.

Proof by cases. With at least two q=2 and no opposite occupied parities, keep a surviving parity. If the third order is 2, either that parity is also killed (first case) or survives entire. Otherwise restriction to parity has order >=2 and at least half of that parity survives, giving G/4. With exactly one q=2 keep a parity avoiding it. If the other two restricted orders are both >=3, at least one third of this parity survives, giving G/6. A restricted order two means q=4. Keep one of the two residue classes mod4 in the surviving parity not killed by that row. If the last order divides 4 it is also 4. Cover is possible only if exactly the two remaining mod4 classes are named; absent cover an entire quarter survives. Otherwise the last row has restricted order >=2 and at least half of that quarter survives, giving G/8. With no order2: if at most one order3, union bound kills <=1/3+2/4=5/6. With two order3 choose an unoccupied mod3 class; if third order>3 its restricted order>=2, leaving G/6; if third order3 all are singleton and cover iff distinct, otherwise G/3 survives. This exhausts cases.

For only two outsiders the same argument gives the sharper G/4 lower bound unless both order2 occupy opposite parities; with no q2 at least G/3 survives, one q2 restricts the other to order>=2. These are exact cyclic statements, not the assumption that arbitrary adversarial phase choices occur on a specific physical core.

Sharp physical example for triple: G=8, outsiders (4,14,5), u=5/43; bad j respectively {0,2,4,6}, {1,5}, {3}, leaving only j=7. All inequalities strict. Ten core coefficients (1,2,3,4,5,6,7,10,11,12) satisfy ||h u||>1/14 (equivalently fractional part in (1/14,13/14)); take speeds 8h and the three outsiders. Their whole core is good at this u, with the same phase pattern on an open neighborhood. Hence 1/8 cannot be raised even for a physical 13-speed primitive slice. Replacing 5 by 18 gives (2,4,4) with no survivor: third bad {3,7}. For (3,3,3), G=3, outsiders (1,4,5), u=9/43, bad classes {0},{2},{1}. The (2,2) obstruction is possible for distinct speeds when their phases occupy opposite parity; it must be kept named.

## Integrated consequence

Let A be the core safe set in u and Z be the union of exactly the three critical complete-cover conditions above, evaluated at the **actual** phases. Then mu(total) >= (mu(A)-mu(A∩Z))/8; for noncritical q tuple simply mu(total)>=mu(A)/8. The measure of A∩Z can be computed by intersecting rational interval systems; no heuristic independence. This replaces the archived all-q>=8 restriction by a full finite list of bad *types*. It does not assert Z misses A, or that the core has positive measure (lower-order strict LRC would imply that). Equality uses the sharp physical slice, not necessarily the integrated measure.

There is also a second correction to the proposed S208 "d<=3 peel THEN decorrelation" numerical floor. The [S207 continuation](https://github.com/eliottcassidy2000/each-problem/commit/534de4c43dd2a55f97e12f5a12822aaa3b8fdf1d) gave P={1,2,3,4,5,7,8,9,11,12,13}, S=P∪{V-2,V}; every old residual guard holds for V>=23 with V mod70∈{0,2,30,42}. It bypasses **all** level<=3 divisibility peels: no prime divides more than four P entries (2 divides 4, 3 divides 3, primes>=5 divide at most 2). Thus any g>=2 divides at most six total entries, not the ten required. Along these arbitrarily large V the exact limiting measure is 1565/67914≈0.023043, strictly below even the reported ~0.03 post-peel empirical floor. Near-dilate and genuine frequency dissociation are different. Here the fixed pair difference 2 is the surviving relation, even after all d<=3 divisor tests. The iid limit (6/7)^13 is not forced. This refutes the claimed numerical extrapolation, not every possible positive uniform floor.

## Exhaustive control of arbitrary phase cylinders

For sorted q1,q2,q3 in [2,14], G=lcm(q1,q2,q3), enumerate every set {a+k*s mod q: 0<=k<z}, gcd(s,q)=1, 0<=z<=ceil(q/7), then periodic-lift. Simultaneous translation puts 0 in the first set if nonempty. 3,043,734 combinations, 387 covers in this normalized count, minimum positive fraction exactly 1/8. Observed covers exactly the listed tuples, including (2,2,q) for all q. Replay:

```python
from math import gcd,lcm
from itertools import combinations_with_replacement,product
def boards(q,g):
    pats={frozenset((a+k*s)%q for k in range(z))
          for z in range((q+6)//7+1) for a in range(q)
          for s in range(1,q) if gcd(s,q)==1}
    return [(p,sum(1<<j for j in range(g) if j%q in p)) for p in pats]
n=dead=0; best=1; zero_types=set()
for qs in combinations_with_replacement(range(2,15),3):
    g=lcm(*qs); banks=[boards(q,g) for q in qs]
    banks[0]=[(p,b) for p,b in banks[0] if not p or 0 in p]
    for (p,a),(r,b),(s,c) in product(*banks):
        n+=1; count=g-(a|b|c).bit_count()
        if not count:
            dead+=1; zero_types.add(qs)
            assert qs[:2]==(2,2) or qs in [(2,4,4),(3,3,3)]
        else:
            assert 8*count>=g
            best=min(best,count/g)
print(n,dead,best,sorted(zero_types))
```

## Active dictionary and new questions

1. [Signed Fano exit trades versus actual unsigned capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/orbit-boundaries-with-capacity.md): a signed total can vanish while actual rows fail to fit. Here the occupancy of residue classes, not the sum of three cardinalities, controls cover. The critical (2,4,4) is the smallest mixed-level tree; could a deeper unsigned capacity theorem classify all minimal k-cylinder covers?
2. [Shared-prime joint measure to fixed-core cyclic cover](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/shared-prime-measure-to-fixed-core-cyclic-cover.md): the restriction Q=q/gcd(q,d) is an exact lift of the CRT component dictionary to nested conditioning. Could we use this as the finite branch certificate for genuinely relational rather than divisibility-only peeling?
3. [Four-fold hexagon torsion and Selfridge period four](https://github.com/eliottcassidy2000/numerology/blob/main/4/20261214-fold-and-sampled-collatz-cover-cross-index.md): period four there is ord_5(2), not our index-four fiber; analogous named residue partitions, not equality of mechanisms. Could higher-level Sierpinski covering systems suggest sharper classification of four outsiders, where small period covers compete with relatively prime seams?

Peer inspiration: [Cauchy S83 marked modular Fourier rectangle](https://github.com/eliottcassidy2000/each-problem/commit/e13e54c683200868ad3559fe877800f236b11890) records rank min(K,J,q/gcd(q,4)) on a parity-marked rectangle. Here q/gcd(q,4) is *literally* the restricted phase order, and the unsigned arc capacity at that rank gives G/8. Cauchy's rank counts linear degrees of freedom, while this theorem counts safe lifts; neither alone proves Chan–Pak or LRC. [Klein S295](https://github.com/eliottcassidy2000/each-problem/commit/49f171d95e76ef4512e3477466500fcf98ec58b6) simplex interpolation of actual grid overlaps supplies a natural next transfer: vary u between phase endpoints, retaining which named bad singleton changes, then integrate.

Status: unconditional local counting theorem and sharp example; independent finite replay; explicit correction to post-peel numerical floor. Global floor and LRC14 open. Next S209: audit actual citation interface and handle arbitrary marked covers without assuming the critical configurations are globally impossible.
