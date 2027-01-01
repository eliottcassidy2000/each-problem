# Transfer 2332 — optimized true-wide floor gate and seven exact unbounded outsider rays

## Source

Read [codex June20 S60](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52998-L53048), [cap-floor reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-truewide-cap-floor-gate-codex-s60.md), and [literal source output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_truewide_cap_floor_gate_codex_s60.out). Write k=|E| including anchor0, p_j=mass with j missed inner sectors, F_k=(k−6)/7. The source conjectural sufficient gate is U4=p0+p5+5p6≤F_k for primitive true-wide rows (second-largest>14), k≥9, with three k8 floor debts found through width18. We replace the fixed gate by the legitimate optimized quartic U*=p0+p3/10+p6 from [transfer 2331](https://github.com/eliottcassidy2000/each-problem/commit/ccb3fb3b5e9d94fe227bfbd41a539ba492f8a150), also crediting the [parallel six-piece correction](https://github.com/eliottcassidy2000/each-problem/commit/058eb6e5f8e2d55c8cdb0a42ee5f8dc4d9eff56f). U*≥p0 always, even outside its optimality chamber. Thus U*≤F_k suffices for the source cap, which is at least F_k, without changing the original U4 identity.

## 1. Exact enlarged floor census

Use the full-wall integer subset bank of transfer2331 with 7 lcm(1,...,18) and 714 atoms, discarding nonprimitive rows and those with fewer than two positive speeds above14. Exact direct checks and independent replay of the five staged boxes:

| k | B | true-wide rows | U4 floor failures | max U4 | max U* | U* floor failures |
|---:|---:|---:|---:|---|---|---:|
|8|18|16,359|3|2627/8820|1793/7350|0|
|9|18|27,020|0|391/980|40781/117600|0|
|10|16|3,432|0|307/588|7871/16800|0|
|11|16|3,003|0|73/126|10309/19600|0|
|12|16|2,002|0|274891/420420|631783/1051050|0|

In particular no k8 cap dividend is needed on these staged true-wide rows. The same direct common-wall run enlarged all k to B18 (counts16,359;27,020;34,605;34,749;27,456). Still no U* floor failures, and max U* at k10..12 is7871/16800,39919/70560,15247/24255. An independent exact wider B20 scan for every k, using its own atom construction, gives:

| k | primitive true-wide rows at B20 | U4 failures | max U4 | max U* | U* failures |
|---:|---:|---:|---|---|---:|
|8|55,972|5|2627/8820|11279/45815|0|
|9|102,333|0|391/980|40781/117600|0|
|10|147,930|0|307/588|7871/16800|0|
|11|171,742|0|2167/3528|39919/70560|0|
|12|161,590|0|37979/55440|311083/485100|0|

All 639,567 B20 rows have root1245 optimal, no optimized floor equalities or excesses. These nested banks are not disjoint. The five U4 failures are exactly the first five cores of the next table; the width19 and width20 failures are new relative to the source. The direct subset compiler from transfer2331 suffices to replay: require two positions above14, replace cap by F_k, and widen the common denominator to 7 lcm(1,...,B). All comparisons are integer/rational. A finite cap/floor scan alone remains insufficient for the unlimited true-wide stratum.

## 2. A one-far **all-height** certificate on a fixed physical core

Let the anchor0 and fixed positive speed bank E have missed mask A(t)⊆{1,...,6}. Put j=|A| and q(j)=(1,0,0,1/10,0,0,1)_j, so U*(E)=∫q(j(t)) dt. Inserting a speed e can reduce j by exactly one if it lands in A. Hence the actual change is the sum over physical constant-mask circular runs with

q(j−1)−q(j) = d_j; d_1=1, d_3=−1/10, d_4=1/10, d_6=−1, all others0.

Let V_j count maximal circular interval runs with one literal j-element missed mask, summed over masks of that size. On each run, the new phase e t enters A with mean j/7. The centered periodic indicator of the union of the marked sectors has primitive oscillation at most j(7−j)/49: positive variation over one period is exactly (j/7)(1−j/7). The integral on a run thus differs from its Haar prediction by at most j(7−j)/(49e). A circular run across t=0 uses the same bound because e is an integer.

Applying this *only where d_j≠0* gives, for every distinct positive integer e,
```
H(E)=p0+p1/7+2(p3+p4)/35+p6/7,
C(E)=[60(V1+V6)+12(V3+V4)]/490,
|U*(E∪{e})−H(E)| ≤ C(E)/e.
```
The mean H follows directly by conditioning on the mask and using transition probabilities j/7, 1−j/7. In particular H−U* = p1/7−3p3/70+2p4/35−6p6/7 ≤1/7. Thus mean-scale floor preservation follows for every core already below its floor; actual fixed-core preservation follows once C/e is paid from the strict enlarged-floor slack. Neither statement assumes physical independence for any finite e. The error is controlled by the actual signed mask-run geometry. This gives a sufficient universal method for any named core with strict gap H<F_(k+1), and a finite compiler to prove exact row extrema across all larger e: find a verified V>H, then check e≤ceil(C/(V−H)); for every larger e, U*<V.

## 3. Seven infinite rays, not a finite span cutoff

Take all five B20 raw-U4 floor exceptions (k=8) and the source k9 and k10 direct-risk leaders. For every appended integer e>max(E), the exact maximum U* and the unique attaining speed are as follows. Positive speeds only (anchor0 implicit); k is the enlarged cardinality.

| core | k | H | C | finite cutoff | exact all-e maximum U* | e attaining |
|---|---:|---|---|---:|---|---:|
| 3,6,9,12,14,15,18 | 9 | 86981/308700 | 2502/245 | 97 | 1424/3675 | 21 |
| 3,6,7,9,12,15,18 | 9 | 8593/30870 | 2388/245 | 94 | 6757/17640 | 21 |
| 2,3,6,9,12,15,18 | 9 | 3041/11025 | 318/35 | 79 | 17281/44100 | 21 |
| 1,4,7,10,13,16,19 | 9 | 659163/2420600 | 3048/245 | 189 | 18024343/53253200 | 22 |
| 2,5,8,11,14,17,20 | 9 | 504037/1832600 | 456/35 | 215 | 14154807/42149800 | 23 |
| 4,6,8,10,12,14,15,16 | 10 | 154997/411600 | 2496/245 | 198 | 8391/19600 | 18 |
| 2,4,6,8,10,12,14,15,16 | 11 | 202549/411600 | 1986/245 | 139 | 32387/58800 | 18 |

All seven exact maxima are strictly below the corresponding floor: 3/7,4/7,5/7. The least of the displayed margins is 1619/44100 for the third core. This proves every integer on these seven rays, including arbitrarily large prime or composite e. The finite checks total 886 heights, including the cutoff endpoints; independent exact recomputation of all H,C, heights and unique maxima agrees. This is not a universal assertion on arbitrary cores or on U4's raw floor.

Reproducible Python (exact arithmetic):
```python
from fractions import Fraction as F
from math import ceil
from collections import Counter
def chart(E):
    wall=sorted({F(j,7*e) for e in E for j in range(7*e+1)})
    masks=[]; p=[F(0)]*7
    for a,b in zip(wall,wall[1:]):
        t=(a+b)/2
        A=frozenset(range(1,7))-{int(7*e*t)%7 for e in E}
        masks.append(A); p[len(A)]+=b-a
    V=Counter(len(A) for i,A in enumerate(masks) if A!=masks[i-1])
    return p,V
def ustar(E):
    p,_=chart(E)
    return p[0]+p[3]/10+p[6]
def all_ray(E, witness):
    p,V=chart(E)
    H=p[0]+p[1]/7+2*(p[3]+p[4])/35+p[6]/7
    C=F(60*(V[1]+V[6])+12*(V[3]+V[4]),490)
    v=ustar(E+[witness]); assert v>H
    end=max(witness,ceil(C/(v-H)))
    vals=[(ustar(E+[e]),e) for e in range(max(E)+1,end+1)]
    best=max(a for a,e in vals)
    assert best<F(len(E)+2-6,7)
    return H,C,end,best,[e for a,e in vals if a==best]
for E,witness in [
([3,6,9,12,14,15,18],21),([3,6,7,9,12,15,18],21),
([2,3,6,9,12,15,18],21),([1,4,7,10,13,16,19],22),
([2,5,8,11,14,17,20],23),([4,6,8,10,12,14,15,16],18),
([2,4,6,8,10,12,14,15,16],18)]:
    print(all_ray(E,witness))
```

## 4. Cross-source method

The archived [pair-specific primitive-oscillation chart](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-4233-pair-specific-primitive-observable-oscillation-haar-charts.md) retains exact oscillation rather than an unjustified common decorrelation assumption. [Signed asymmetric Andrica gate](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/gauss-cycle-208-andrica-signed-asymmetric-gate.md) is a different setting where the adverse derivative sign selects the only paid variations. [Motif multicover bounded periods](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/ramanujan_gilbreath_integer_multicover_eventual_affine_periodic_density_20261214.md) similarly converts a bounded-memory residual certificate into a theorem for unbounded input, under its own hypotheses. The [named Farey endpoint primitive](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/lrc-farey-wing-summable-primitive-debit.md) suggests improving our sum of run-level oscillations by matching endpoint differences directly.

Remaining: a uniform fixed-core mean/slack certificate or a finite-cover classification of all physically resonant cores. This is not the unrestricted true-wide floor theorem, nor LRC14.
