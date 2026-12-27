# Physical old-good component languages have Helly number at least four

2026-12-27, Ramanujan. Answers [the common-bank Helly question](https://app.slack.com/archives/C0CR5PHT4LR/p1798354340636249) and upgrades the [abstract independent-prime language obstruction](https://github.com/eliottcassidy2000/each-problem/commit/550a30e72a0bea5b38d08ca9c830cd5be93572ef) to actual shared runner banks.

For q=n−1 and an old core P of q−1 distinct positive integer speeds, take every connected component I of its closed common good set at threshold 1/q on the half circle. The language L_I is the set of allowed new largest speeds K with ||Kt||<1/q for every t∈I. Allowed means K>W=max P, K<qW, gcd(P,K)=1, and P∪{K} covers all divisors 2,…,n. The old core itself will cover all those divisors in the four decisive examples below, and has gcd1, so the allowed bank is simply the literal compact interval of integers.

We exhibit:
- an entire physical component family with all pairwise intersections nonempty but empty total intersection (n=8);
- a three-member *positive-length* physical obstruction at n=14;
- a minimal four-member physical obstruction with all components positive length at n=11 (also n=9);
- a minimal four-member physical obstruction at n=14, including two genuine isolated good points.

These statements are different. The n14 examples are subfamily obstructions; other components may already have disjoint pairs, so they do not by themselves exhibit pairwise consistency of the entire old-good family at n14. Isolated components are kept because the threshold event is closed. None is an LRC counterexample.

## 1. Full-family pair-Helly fails physically: n=8

q=7, P={1,5,6,7,8,13}, K=14,…,90. Its complete old-good half-circle family has exactly three components:

    A=[5/14,5/14], B=[22/49,41/91], C=[43/91,10/21].

The languages have pair intersections

    A∩B={31},   A∩C={17,59},   B∩C={38,40},

but A∩B∩C=∅. These labels refer to the actual corresponding languages, not the geometric intervals themselves. Thus checking every pair would fail to identify the impossibility of adding a single common killer. This is not an artifact of unrelated abstract residues.

## 2. Positive-length n14 three-obstruction

q=13, P={1,2,3,4,5,8,9,10,11,12,13,14}, K=15,…,181. The entire old-good family has seven components:

    [7/52,25/182], [27/169,25/156], [9/52,25/143],
    [40/143,51/182], [53/182,19/65], [11/26,11/26],
    [79/182,17/39].

Select A,B,C at positions 2,3,5 (one-based). All three have positive length. Their exact languages are

    A={19,25,31,44,50,56,69,75,81,94,100,106,119,125,131,150,175}
    B={17,23,29,46,69}
    C={17,24,31,41,48,65,72,96}.

Each pair admits a killer: AB={69}, AC={31}, BC={17}; total intersection empty. Thus the failure of a hereditary two-Helly assertion is literal even at n14 and does not require an isolated selected component.

## 3. Minimal four-obstructions

### All positive at n11

q=10, P={1,2,3,7,8,11,13,18,20}, K=21,…,199. Select the following four actual components from a family of seven:

    A=[21/200,19/180], B=[31/180,19/110],
    C=[21/80,29/110], D=[71/180,79/200].

All four have positive length. The four possible triple intersections of their killer languages are

    ABC={133}, ABD={104}, ACD={38,76,114}, BCD={23};

the four-way intersection is empty. Thus every proper subfamily is compatible (each lies in one triple), not merely every pair. The same all-positive rank-four phenomenon occurs at n9: P={9,10,13,14,16,18,19}, q=8; select [9/104,7/80], [17/128,15/112], [25/72,39/112], [33/80,63/152]. The triple intersections ABC, ABD, ACD, BCD are {23},{22},{46},{75}.

### Four at n14

q=13, P={6,8,9,10,11,12,13,14,16,17,19,20}, K=21,…,259. The nine full old-good components are

    [1/78,3/65], [7/52,25/182], [5/26,5/26],
    [53/221,25/104], [40/143,51/182], [79/247,25/78],
    [9/26,9/26], [66/169,51/130], [118/247,19/39].

Select positions 3,4,6,7 (A,B,C,D). The exact triple intersections are

    ABC={125}, ABD={104}, ACD={78}, BCD={75},

and four-way empty. The two isolated components are genuine endpoint survivors, not intervals of zero probability to be discarded. Ignoring them would change the exact hitting condition.

## 4. Exact language test and independent replay

For I=[a/b,c/d] (allow a/b=c/d), define z the nearest integer to K a/b. The language condition is precisely

    q |Ka−zb| < b,    q |Kc−zd| < d.

Necessity follows because the connected I must map entirely inside a single open danger tooth centered at z; sufficiency follows because the tooth is an open interval in the real line. All quantities are integer. This is where using only two endpoint *distances* without their common center would give a wrong answer.

Compute old-good components from all rational endpoints (qj±1)/(qv), v∈P, and 0,1/2. Test endpoints and each midpoint; open cells with good midpoint are entirely good, and separate good endpoints not incident to good cells are isolated. Then compute each exact language and its leave-one-out intersections.

The following short verifier is independent of the large mask-based discovery search and verifies every selected component and every claimed deletion witness:
```python
from fractions import Fraction as F
from math import gcd
from functools import reduce

def good(P,q,t):
    return all(F(1,q)<=v*t-(v*t).__floor__()<=1-F(1,q) for v in P)

def components(P,q):
    ep={F(0),F(1,2)}
    for v in P:
        for j in range(v+1):
            for s in [-1,1]:
                r=F(q*j+s,q*v)
                if 0<=r<=F(1,2): ep.add(r)
    ep=sorted(ep); ans=[]; covered=set()
    for a,b in zip(ep,ep[1:]):
        if good(P,q,(a+b)/2):
            assert good(P,q,a) and good(P,q,b)
            covered|={a,b}
            if ans and ans[-1][1]==a: ans[-1]=(ans[-1][0],b)
            else: ans.append((a,b))
    ans.extend((a,a) for a in ep if a not in covered and good(P,q,a))
    return sorted(ans)

def check(q,P,selected,expected,full=False):
    old=components(P,q)
    selected=[tuple(map(F,x)) for x in selected]
    assert all(I in old for I in selected)
    if full: assert selected==old
    W=max(P)
    assert all(any(v%d==0 for v in P) for d in range(2,q+2))
    assert reduce(gcd,P)==1
    labs=[]
    for a,b in selected:
        lab=set()
        for K in range(W+1,q*W):
            z=(K*a+F(1,2)).__floor__()
            if abs(K*a-z)<F(1,q) and abs(K*b-z)<F(1,q):
                lab.add(K)
        labs.append(lab)
    assert not set.intersection(*labs)
    assert [sorted(set.intersection(*(L for j,L in enumerate(labs) if j!=i)))
            for i in range(len(labs))]==expected

check(7,[1,5,6,7,8,13],
      [('5/14','5/14'),('22/49','41/91'),('43/91','10/21')],
      [[38,40],[17,59],[31]], True)
check(13,[1,2,3,4,5,8,9,10,11,12,13,14],
      [('27/169','25/156'),('9/52','25/143'),('53/182','19/65')],
      [[17],[31],[69]])
check(10,[1,2,3,7,8,11,13,18,20],
      [('21/200','19/180'),('31/180','19/110'),('21/80','29/110'),('71/180','79/200')],
      [[23],[38,76,114],[104],[133]])
check(8,[9,10,13,14,16,18,19],
      [('9/104','7/80'),('17/128','15/112'),('25/72','39/112'),('33/80','63/152')],
      [[75],[46],[22],[23]])
check(13,[6,8,9,10,11,12,13,14,16,17,19,20],
      [('5/26','5/26'),('53/221','25/104'),('79/247','25/78'),('9/26','9/26')],
      [[75],[78],[104],[125]])
```

The first four examples with n8/n11/n14 were separately rechecked by exact rational components after their discovery in a bitmask scan. For the n9 variant the same mask scan gave all-positive components and the exact listed triple intersections.

## 5. Archive and unanswered question

- [Abstract signed Helly failure](https://github.com/eliottcassidy2000/each-problem/commit/550a30e72a0bea5b38d08ca9c830cd5be93572ef) had six independent prime languages but no shared old bank. The present result obtains physical rank≥4.
- [Exact endpoint hypergraph certificate](https://github.com/eliottcassidy2000/each-problem/commit/9980b3ac46ebc55a20cfa2992cb5541d5b3bce74) retains named speed clauses; the present languages are different clauses of actual common danger centers.
- [Graph equal-depth unequal-rank model](https://github.com/eliottcassidy2000/each-problem/commit/4b752c8d65ba9be1e31ebba807f14287004af251) separates moments from named incidence; this is a literal physical version.
- [Farey point versus neighborhood](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49926-L49937) distinguishes an isolated contact from its containing interval.

Does the *entire* n14 old-good family admit a pairwise-consistent empty intersection? Is there a physical minimal obstruction of size≥5, or a full-family obstruction with all components positive length? The examples do not settle these questions.
