# S141: exact annular single-twist defect via cycle fragments

Logical index 2327, chronological lap 45/5413. [Historical merged S141](https://github.com/eliottcassidy2000/math/blob/51365a5386abbea4108b3a4e298849c2ac74ff54/07-reflections/lrc14-regular-solid-tiling-recursion-carrier-codex-s141.md) proposes the 14-sided annulus and asks whether the C27 H12 branch conflict can be expressed by a twist. We formulate an exact common-order twist problem, stronger than matching vertex counts. Two boundaries must use the **same cyclic labeling** of the named shell set: otherwise independent relabeling trivializes the problem. A prism/antiprism's two shores can carry this labeling; no polyhedral isometry or shortest geometric route is claimed.

## General theorem: balanced-box fragment count

Let P be a permutation with cycle lengths a_1,...,a_r summing to n. A solid annular twist by k slots has uniform cycle length L=n/gcd(n,k), with s=n/L cycles. Minimize d_H(P,Q) over all conjugates Q of the twist, i.e. over all common label orders. Assume no a_i equals L. Let C be the largest number of nonempty groups in a partition of the named P-cycles such that each group total is divisible by L. Then

    min d_H(P,Q) = r + s - C.

Proof: the common directed edges form disjoint directed paths (including isolated vertices), since a common complete cycle would have length L, excluded. Their count is exactly the number d of noncommon outgoing edges. Each path lies in one row-cycle of P and one column-cycle of Q. Form the bipartite transportation support graph of occupied intersections, with respective margins a_i and L. It has at most d edges. Each connected component is balanced in total mass, so at most C components; hence d>=r+s-C. Conversely choose C balanced groups of rows and allocate the appropriate number of columns to each. Within a group make an integral transportation table by sequentially filling column deficits from remaining row mass, using at most (#rows + #columns - 1) positive entries. Cut each physical P-cycle into contiguous paths having the positive cell lengths of its row, then concatenate the assigned paths cyclically within each column. The resulting Q has L-cycles and differs on at most one outgoing edge per path. Combined with the lower bound gives equality. This exactly preserves named within-fragment edges, no requirement that fragments retain their geometric coordinates in a previously fixed annulus.

## C27: tight and near branches meet the bound on the same order

Write shells as 0,...,13, and identify residue x with -x. P(x)=min(2x mod27,27-(2x mod27)). AP/GW are two alternative names for the zero-slot marks on the two shores. P lengths are 9,3,1,1. The actual P(12)=3 is GW, the K33 alternative maps 12 to 9. To make a permutation with that branch and retain all other transfer edges except a single forced compensating one, swap P(9) with P(12). Call the resulting permutation R. Its lengths are 9,4,1. This compensation is a chosen geometric packet, not a claim that every underlying runner row has transfer 9->3.

For allowed rotational cycle lengths L=2,7,14 the exact minimum distance is respectively

    L       2  7  14
    P       9  5   4
    R       8  4   3

For L=1 (identity) distances are 12 and 13 by direct fixed point count. The lower bound 4+3 on the simultaneous sum over common rotation models is attained by using this one cyclic order:

    0, 1, 2, 4, 8, 11, 5, 10, 7, 13, 3, 6, 12, 9

A one-slot translation sends 12->9, keeps 9->0 as the wrap to the zero slot, and disagrees with P on 4 outgoing arrows, R on 3. In particular there is no unbroken rotational chart, yet one order attains both individual optimum defects. Even a reflected annular identification cannot do better: a fixed-point-free involution can preserve at most floor(l/2) directed edges of an l-cycle for l>=3, a named fixed point only with a fixed site. For P the seven-transposition shore matches at most 5, the two-fixed-six-transposition shore at most 7. For R the corresponding maxima are 6 and 7. Each upper bound is attained by matching disjoint consecutive paths of length two vertices on the long cycles and completing the unused points. Distances are therefore 9/7 for P and 8/7 for R, not a better twist.

## Recursive extension: ternary modulus

For C=3^a and n=(C+1)/2, signed multiplication-by-two plus zero has one cycle of each length 3^j for j=0,...,a-1 and the zero fixed point. Indeed v_3(2^(3^j)+1)=j+1 by the cubic factorization of x^3+1, so the first signed return modulo 3^b is 3^(b-1); the units modulo 3^b have exactly that many signed classes. Multiplying by powers of 3 gives all other layers.

For every a>=2, any nonidentity uniform twist has L>1 dividing n, hence 3 does not divide L and none of the P-cycles has length L. Every one of the a+1 cycles must have a broken outgoing edge. A full n-cycle obtained by concatenating the P-cycles attains a+1. Identity distance n-2>=a+1. Thus the globally optimal rotational defect is *exactly a+1*, logarithmic in C, despite the exponential number of shell labels. At a=1 identity is exact. This is a precise arithmetic-to-geometric bridge independent of the unital representation; it says nothing yet about maximin runner margins.

## Reproducible exhaustive checks

An independent direct permutation sweep compared the fragment formula against every permutation with equal cycle lengths for all target integer partitions of n<=8 having no common cycle length: 124 (partition,L) cases, 140308 comparisons. The following concise Python reproduces it.

```python
from itertools import permutations
from functools import cache
def parts(n,m=1):
    if not n: yield ()
    for k in range(m,n+1):
        for p in parts(n-k,k): yield (k,)+p
def cycles(p):
    seen=set(); out=[]
    for i in range(len(p)):
        if i in seen: continue
        j=i;c=[]
        while j not in seen: seen.add(j);c.append(j);j=p[j]
        out.append(c)
    return out
def canon(a):
    p=[];z=0
    for k in a:
        p.extend(z+(j+1)%k for j in range(k));z+=k
    return tuple(p)
def groups(a,L):
    @cache
    def f(m):
        if not m: return 0
        bit=m&-m;s=m;best=-100
        while s:
            if s&bit and sum(x for i,x in enumerate(a) if s>>i&1)%L==0:
                best=max(best,1+f(m^s))
            s=(s-1)&m
        return best
    return f((1<<len(a))-1)
def distance(p,q):return sum(x!=y for x,y in zip(p,q))
cases=comp=0
for n in range(2,9):
    pool={}
    for q in permutations(range(n)):
        l=[len(c) for c in cycles(q)]
        if len(set(l))==1:pool.setdefault(l[0],[]).append(q)
    for a in parts(n):
        for L,bank in pool.items():
            if L in a:continue
            assert min(distance(canon(a),q) for q in bank)==len(a)+n//L-groups(a,L)
            cases+=1;comp+=len(bank)
assert (cases,comp)==(124,140308)
P=[min(2*x%27,27-2*x%27) for x in range(14)]
R=P.copy();R[9],R[12]=R[12],R[9]
q=[0]*14
o=[0,1,2,4,8,11,5,10,7,13,3,6,12,9]
for x,y in zip(o,o[1:]+o[:1]):q[x]=y
assert (distance(P,q),distance(R,q))==(4,3)
for a in range(2,10):
    C=3**a; n=(C+1)//2
    p=[min(2*x%C,C-2*x%C) for x in range(n)]
    cs=cycles(p)
    assert sorted(map(len,cs))==[1]+[3**j for j in range(a)]
    o=sum(cs,[]);q=[0]*n
    for x,y in zip(o,o[1:]+o[:1]):q[x]=y
    assert distance(p,q)==a+1
```

## New historical links

* [Signed double-strip cycle fiber product](https://github.com/eliottcassidy2000/math/blob/966cc02519b197aade99ebf702f7922bd03f533c/research/heraclitus-signed-cycle-double-cover-marked-fiber-product.md): positive/negative marked registers glue only over a shared binary quotient; here signed-shell cycles must agree across a common cyclic order, and fragment breaks quantify the price of a mismatch. Unlike that integral gluing, this construction permits explicit outgoing-arrow defects.
* [Prime-layered twisted holonomy](https://github.com/eliottcassidy2000/math/blob/c6036cfc59d128c6c5925f2f25cfcc4ea00e0dbd/research/erdos-crypto-cycle-000180-prime-layered-cyclic-leg-seams.md): a system of local dial congruences has one component factor per prime layer. Here cycle lengths are the row capacities, and balanced connected components replace those prime layers in the exact fragment tariff.
* [Nested 61/63/65/67 polygon cycles](https://github.com/eliottcassidy2000/math/blob/f04aade881e17f46204ff07b754ff5ac4a1e6bed/05-knowledge/results/polygon67_nested_blue_61_63_20261130/README.md): signed return 2^j=±1 controls projected chord degrees, while absolute return controls rotations. This supplies exactly the distinction needed for the ternary tower's signed lengths rather than the ordinary 2*3^j cycles.
* Peer [#142 exact parity-lane gluing](https://github.com/eliottcassidy2000/each-problem/commit/86164350814c45211f6b8e2ce782f975e4393c12): locally optimal lanes cannot necessarily glue, so preserve named rounded midpoint shadows. Our simultaneous 4+3 twist is an attained joint optimization and depends on named edges, not merely each permutation's separate cycle-type optima.

The unital raw split (S140) and annular fragility are different invariants: one extra signed pair resolves simultaneous unique-block incidence, whereas four/three arrow disagreements are forced by common-order geometry. To use either for LRC a further theorem connecting actual runner time to admissible twists is required.
