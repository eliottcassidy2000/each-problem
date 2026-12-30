# Composite gate ladders: exact all-scale gap and mass (Codex S560)

Transfer 1860, [S560](https://github.com/eliottcassidy2000/math/commit/60458c7a8ec407ec003269822a3bc280af735ef3). The archive observes the best n=14 scale 7,14,28 ladders all omit 6. The mechanism is an exact theorem valid on every sufficiently large coprime scale, not only the three sampled scales.

## General dilation theorem

For integer n≥5, let δ=1/n, W_s={1,…,n−1} minus {s}. Write G(W) for its greatest strict-safe component length, M(W) for the measure of strict-safe times; zero width if none. Let q≥7, 1≤r<n and gcd(r,q)=1. Then for V={r}∪qW_s,
[
G(V)=G(W_s)/q.
]
Moreover |M(V)−(1−2/n)M(W_s)|≤M(W_s)/q, with equality of M(V) and (1−2/n)M(W_s) whenever n divides 2q.

Proof. The n phases 0,τ,…,(n−1)τ cannot have every mutual distance strictly greater than 1/n, by circle packing. Thus ||sτ||≤δ throughout any strict-safe core component. Equality at an internal point is impossible: the tent at δ is locally strictly monotone, and one adjacent side would make the full AP strictly safe. Therefore the component is contained in one of the omitted speed's strict danger intervals, each of length 2/(ns). Its inverse image under τ=q t consists of q copies of length L/q; the breaker can only shorten. Choose a longest component of length L. Over its midpoint, the q lifted breaker phases form a full equally spaced grid, one of which is at circular clearance at least (q−1)/(2q). Over its entire lift, movement from midpoint is at most rL/(2q)≤r/(nsq)<1/q. Thus clearance is strictly above (q−3)/(2q)≥2/7>1/n. This whole lift is strict-safe and proves exact equality, including the zero case.

For each τ, the count of unsafe grid phases is one of floor(2q/n), ceil(2q/n), by the usual equally spaced interval count (except finitely many endpoint contacts when counting the closed danger set). The Jacobian is 1/q. Integrating over the core shows the mass assertion; if n|2q, the count is constant almost everywhere. No distributional independence between runners is assumed.

## Exact n=14 specialization

The following finite core table uses the closed bad intervals [(14k−1)/(14v),(14k+1)/(14v)] clipped to [0,1], for v in W_s and 0≤k≤v. Sort and merge using exact cross products; positive complementary gaps are the strict-safe components.

| Omitted speed | Maximum gap | Positive components | Total strict-safe mass |
|---:|---:|---:|---:|
| 1 | 1/28 | 2 | 1/14 |
| 2 | 11/728 | 2 | 11/364 |
| 3 | 1/84 | 4 | 11/273 |
| 4 | 9/1232 | 4 | 97/4004 |
| 5 | 1/140 | 8 | 103/2860 |
| 6 | 5/1848 | 4 | 7/858 |
| 7 | 3/208 | 6 | 4319/51480 |
| 8 | 2/147 | 4 | 950/21021 |
| 9 | 1/91 | 6 | 3273/56056 |
| 10 | 4/637 | 4 | 1520/63063 |
| 11 | 1/112 | 10 | 4733/76440 |
| 12 | 1/245 | 4 | 426/35035 |
| 13 | 1/168 | 12 | 6617/194040 |

For s=6 the four gaps are (29/182,9/56), (29/168,27/154), and their two reflections. The maximum is 5/1848, the sum 7/858. Every other row is strictly larger; next is s=12 with 1/245. Consequently for every q≥7 and every primitive breaker 1≤r≤13:

* the gap is uniquely minimized by s=6, with exact maximum strict-safe component width 5/(1848q), normalized width 5/(132q);
* for q a multiple of 7 the total strict-safe mass is (6/7)(7/858)=1/143, forbidden measure 142/143, regardless of the coprime breaker;
* every successive doubling of q halves the maximum interval length while keeping that mass unchanged.

The scale family is infinitely tall but the core is finite, a concrete contrast to the bounded-height search. This proves the S560 gate-depth prediction in the stated archive family, not LRC for arbitrary thirteen speeds. Nor does skipping the predecessor give a universal even-order law: the finite core table at n=8 gives a strictly smaller maximum for s=6 than for s=3, and the dilation theorem retains it at all q≥7.

## Replay

```python
from fractions import Fraction as F
def core(n,s):
    B=sorted((max(F(0),F(n*k-1,n*v)),min(F(1),F(n*k+1,n*v)))
       for v in range(1,n) if v!=s for k in range(v+1))
    e=F(0); gaps=[]
    for a,b in B:
        if a>e: gaps.append((e,a))
        e=max(e,b)
    lengths=[b-a for a,b in gaps]
    return max(lengths, default=F(0)),len(gaps),sum(lengths,F(0)),gaps
assert min(range(1,14),key=lambda s:core(14,s)[0])==6
assert core(14,6)[:3]==(F(5,1848),4,F(7,858))
assert core(8,6)[0]<core(8,3)[0]
```

Links: [prime skip-half](https://github.com/eliottcassidy2000/proven-conjectures/commit/97623201911df48a4838684222068558522d6470), [AP-prefix collar](https://github.com/eliottcassidy2000/abstract-structures/commit/0631f0115b9862b4ad85bb75254c990ce65af8f9), [folded two-odd component bank](https://github.com/eliottcassidy2000/each-problem/commit/ef3a03db63cbd20da93fd5c543b812f69651bb1b). The component length and total mass are distinct invariants; a new runner can alter the component count even when the measure is exactly preserved under scaling.
