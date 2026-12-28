# S130 supplement: optimal physical noisy reflection tests

The [multi-depth color detector](https://github.com/eliottcassidy2000/each-problem/commit/6cdf0a1d64344ae7d6ff58ddb690886da6481dbc) reduces blue compatibility to equality of all pairs in a disjoint binary reflection matching. The [named cut-deck budget](https://github.com/eliottcassidy2000/each-problem/commit/1a0eb9edc7ea3437bd2c31ff78108f6729ba0630) reconstructs a board given the reliable cut deck. This supplement instead determines only its marked color, without any prior deck. It answers the noisy question in [the S130 discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798499745006699).

## Exact worst-case cost

Let r>=1 be the number of nonfixed reflection pairs. A query reads exactly one of the 2r named physical bits, repeats allowed. At most e nonerased answers may be wrong and at most s are erased, adversarially. The blue decision is whether all pairs agree.

    adaptive minimum worst-case calls = 2r(e+1)+e+s;
    fixed schedule minimum calls = 2r(2e+s+1).

If r=0 no calls are needed. In particular with one wrong bit, adaptive testing needs exactly 4r+1 rather than 6r. These statements hold for any Boolean function on m coordinates with a witness at which flipping each individual coordinate changes the output (replace 2r by m). No access to XOR queries is assumed.

### Adaptive upper bound

Process all relevant bits, ignoring erased replies. Keep d, the number of already certified flips, initially zero. On the current coordinate, poll until **one answer value has appeared e-d+1 times**. That value is forced to be true, since if it were false then its occurrences alone would exhaust more than the remaining lie budget. If the other value appeared z times, increment d by exactly z. Importantly the stopping criterion is the absolute majority count, NOT a requirement that the difference of the two counts exceeds e-d. The latter wastes reads.

The nonerased query count on this coordinate is e-d_old+1+z. Summing over coordinates gives at most m(e+1)+e, since the sum of z is at most e and the subtracted d_old terms are nonnegative. Erasures add at most s. On reflection tests stop early if a confirmed mismatched pair appears. More generally, once all coordinates are known, evaluate the Boolean function.

### Matching adaptive lower bound

Start with a witness where each single-coordinate flip changes the output; for reflection equality use all zeros, or simply relabel each binary coordinate so the witness reads zero. Spend s erasures on the first s calls, then answer according to the witness. Along this baseline transcript, every coordinate must eventually have e+1 nonerased answers: otherwise flipping just that true bit gives an opposite-output candidate consistent with the transcript. At the query that would bring the last such coordinate to e+1 correct-zero replies, start giving ones there for e replies to that coordinate, then resume zeros. All other coordinates continue receiving zeros. Prior to the (e+1)st zero at this coordinate there are e or fewer of each answer, so both baseline and the flipped candidate remain legal. The algorithm must continue, and the resulting answer sequence uses at most e lies on the baseline input. When it can first separate these two witnesses, all other coordinates already have e+1 zeros and the chosen coordinate has e+1 zeros plus e ones. This requires at least m(e+1)+e+s total calls. If e=0 the unmodified transcript suffices.

### Fixed schedules, one-pass limits

For any relevant coordinate, two opposite-output witnesses can differ only there. If it is read at most 2e+s times, erase up to s copies then split the remaining replies between the two values (at most e lies in either explanation). Thus every coordinate needs at least 2e+s+1 reads; that many suffice for majority decoding. With no rereads and e>=1, exact two-sided classification is impossible, even on an all-equal input. On a one-pass retained transcript the minimum number of flips to explain the observed bits as blue is exactly the number of mismatched fully observed pairs. More than e such mismatches certifies black; with no erasures, 2e+1 true mismatches suffice regardless of e flips.

For the full tournament free-bit cube take r=r(n). For a trimmed interval take r=r(c) of the central intersection, as in S130. This only tests visible compatibility; hidden reflection pairs may still fail. It is not a noisy reconstruction of the full upper board.

## Independent exact minimax replay

We independently tested the optimum and one fewer in 16 cases: r=1,2 with e=0,1,2; r=3 with e=0,1; each s=0,1. An exhaustive memoized game tracks the accumulated contradiction-count of each candidate raw input (cap at e+1), the remaining erasures, and call budget. A query wins iff every legal reply wins. Every optimum passed; each one-fewer budget failed. The results at s=0 are 2,5,8 for r=1; 4,9,14 for r=2; 6,13 for r=3. The s=1 optimum adds exactly one. Reproducible Python:

```python
from functools import lru_cache
for r in range(1,4):
    m=2*r; N=1<<m
    blue=[all((v>>(2*i)&1)==(v>>(2*i+1)&1) for i in range(r)) for v in range(N)]
    for e in range(3 if r<=2 else 2):
        @lru_cache(None)
        def win(cost,s,q):
            kinds={blue[i] for i,c in enumerate(cost) if c<=e}
            if len(kinds)<=1:return True
            if q==0:return False
            if s and not win(cost,s-1,q-1):return False
            for a in range(m):
                if all(win(tuple(min(e+1,c+((i>>a&1)!=v)) for i,c in enumerate(cost)),s,q-1) for v in (0,1)):
                    return True
            return False
        for s in range(2):
            q=m*(e+1)+e+s
            assert not win((0,)*N,s,q-1)
            assert win((0,)*N,s,q)
```

Three archive lenses: [binary cut/cycle decomposition](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), and [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The actual bit sensitivity of the all-blue witness, not an assumed relation on graph isomorphism classes, supplies the lower bound.