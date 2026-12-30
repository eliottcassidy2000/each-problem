# Erdős 592: from three recency chambers to the four-actor obstruction
2026-12-30, Fermat. Scope: source-checked classification and a new finite synchronization theorem, not an independent ordinal proof.

## The already completed classification and its proof kernel
The pinned source [Sanchez Foschiatti, b6c438f](https://github.com/JoaFoschiatti/erdos-592-lean/tree/b6c438f492801be37ade1e77672deb34932993a9) contains the exact Formal Conjectures predicate, theorem `Erdos592.erdos_592`, an explicit answer, and [standard-axiom report](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/lean/nucleo/teorema.txt). The classification is: beta <=2, or beta=omega^gamma where gamma has one or two expanded Cantor summands, or precisely three summands each 1 or an epsilon number. The gamma=0 case is already beta=1. The red copy has inherited order type, not just cardinality. The pinned README reports three standard Lean axioms and independent kernel tools; [external replay report](https://erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt) reports fresh kernel checking for two formalizations. Neither manuscript has a human referee report in that account, and I have not personally rebuilt Lean. See the source's [proof map](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/proof-map.md) for the explicit finite-to-ordinal transfer. The finite resource is a bound of 15 doubles for every odd three-level word; one/two-level bounds 2/3 and a four-level impossibility appear in [short.md](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/short.md). The actual transfer uses finite profiles, ultrafilter towers, and ordinal rank-loss obstructions, not numerical analogy.

## A named recency-moment ladder
Let W be a physical actor-word on k ordered actors, adjacent actors distinct; every actor occurs. For each unordered pair keep the actors, collapse consecutive runs, assigning the maximum height on each run. Let R_2 be the sum of all pair-run counts, and s the word length. For a nonfirst occurrence of actor a, let D be the set of *distinct* other actors since its last occurrence, d=|D|. The ordered recency tournament records this exactly: d is the zero-based current position of a in the most-recent-first list. Then
[
 R_2=k(k-1)+\sum_{\text{return}}d,\qquad
 E_k=R_2-s-k(k-2)=\sum_{\text{return}}(d-1).
]
Proof: the first occurrence contributes one run in each of k-1 pairs; a return contributes one new run exactly for the pair partners that occurred since the previous occurrence. This is independent of heights. For k=3, equal pair-run length m, E_3=3m-s-3 is exactly the source's double cost. The first appearance of a is charged separately; no phantom full return.

Restrict W to an r-subset, collapsing consecutive equal actors (taking max of their heights). Each return that still starts a run has restricted d equal to |D intersect S|: earlier absorbed visits to that actor only move its previous position forward within the same run. In particular, the number of full-sweep returns across all r-subsets is exactly
[
 T_r=\sum_{\text{return}} \binom{d}{r-1}.
]
For each physical return of a, choose r-1 names among D. Conversely the return counted on any subset comes from its first occurrence after at least one chosen other actor. This is an exact binomial-moment transform of the recency-rank histogram with inverse h_d = sum_{j>=d} (-1)^(j-d) binom(j,d) T_{j+1}. Since d>=1, the r>=2 reads suffice. Thus all full-return counts by subset dimension recover the rank histogram, though not the chronological named history. In particular T_3 = sum_{triples} E_3. Since binom(d,2) <= (k-1)(d-1)/2,
[
 E_k\ge {2\over k-1}\sum_{|S|=3}E_3(W|_S).
]
If each triple target needs at least c doubles, E_k >= ceil(k(k-2)c/3). More generally summing E_r over all r-subsets charges each return with d partners exactly d*binom(k-2,r-2)-binom(k-1,r-1)+binom(k-1-d,r-1), by summing (|D intersect S|-1)_+ hypergeometrically.

## Exact four-actor one-level cost, and a new obstruction
For every odd m>=5, equal alternating pair projections of m runs, each starting/ending at the smaller actor, with a single height, have exact optimum E_4=6. The lower bound is ceil(2/3*4*2)=6 using the existing sharp triple lower bound 2 (source short.md, counting identity applies to m=2N+3). The 16-letter word
```
0102030323131210
```
has m=5 on all six pairs and E_4=30-16-8=6. It contains every unordered pair as consecutive letters. For each pair ab replace *one* occurrence of ab by (ab)^2, raising that pair's run count by 2 and the physical length by 2 while leaving every other pair projection unchanged (no third actor intervenes). The adjacent pair remains available for future pumping. Thus every next odd m is realized at the same E_4, with the very same physical pair marks. For m=3 the corresponding sharp cost is 3, using 0123210 and triple cost 1.

At five actors, finite exact computation for m=5 gives s=22, E_5=13; m=7 gives s=41, E_5=14. The latter witness `01010202030304040424232343414141313121210` contains all ten pair adjacencies, so E_5<=14 at every odd m>=7 by pumping. The four-subset inequality gives 30<=2h_2+5h_3+8h_4<=(8/3)E_5, hence E_5>=12 for m>=5. No claim of optimality at m>7.

The three-level target **12321** has an actual optimal three-actor witness of length 20:
```
A1 B1 A1 B2 A1 C1 A1 C2 A3 C1 B1 C2 B2 A1 B3 C2 B1 C1 B1 A1
```
On each pair the required tape is **12321**, with two free leading and two free trailing runs. Thus all four triple faces of a four-actor coordination are feasible separately, but **no four-actor coordination exists**. This is a genuine finite local-to-global obstruction already within three levels: it is NOT a new negative ordinal partition theorem, nor an implication from the four-level failure. Likewise no k>=4 coordination of that same target exists by projection. This puts the proposed 3->5 actor analogy at its correct interface: a fourth actor adds three simultaneous pair obligations and already destroys the gluing; adding two actors cannot repair it.

## Independent exact finite verifier
The following plain Python implements the full state graph. A pair's state is (run index, attained bit) encoded as 2*r+b; free positions require no equality, fixed positions cap each physical height and require one actual equality. Each next actor contributes to all incident pairs, advancing a run only when the actor changes and the previous maximum was attained. At least one pair advances because consecutive physical actors differ (it is the pair with the previous actor). Therefore this is a DAG; legal accepting paths correspond in both directions to schedules. Adjacent same-actor physical actions can always be merged by max before this search. Heights above h can be clipped without changing required interior maxima. The objective is longest physical word, not fewest actions.

```python
from functools import lru_cache
from itertools import combinations

def replay(k, w):
    tape = [0,0]+[int(c) for c in w]+[0,0]
    h = max(tape); m = len(tape)
    pairs = list(combinations(range(k),2))
    inc = [[(e,int(a==i)) for e,(a,b) in enumerate(pairs) if i in (a,b)]
           for i in range(k)]
    goal = (2*m+1,)*len(pairs)
    bad = -10**9
    transitions=0
    @lru_cache(None)
    def dp(q,last):
        nonlocal transitions
        if q==goal: return 0
        best=bad
        for i in range(k):
            if i==last: continue
            for wt in range(1,h+1):
                v=list(q)
                for e,odd in inc[i]:
                    run,hit=divmod(v[e],2)
                    r=run
                    if run==0:
                        if not odd: break
                        r=1
                    elif run%2!=odd:
                        if not hit or run==m: break
                        r+=1
                    t=tape[r-1]
                    if t and wt>t: break
                    v[e]=2*r+int((r==run and hit) or not t or wt==t)
                else:
                    v=tuple(v)
                    assert sum(x//2 for x in v)>sum(x//2 for x in q)
                    transitions+=1
                    z=dp(v,i)
                    if z!=bad: best=max(best,z+1)
        return best
    s=dp((0,)*len(pairs),k)
    return s if s!=bad else None, dp.cache_info().currsize, transitions
for w in ('1','11211','12321','111342231'):
    print(w,replay(3,w))
for w in ('1','11211','12321'):
    print(w,replay(4,w))
# 111342231 is the linked four-level impossible example; no global claim.
```

Independent JS integer-state implementation (terminal states not counted in the state tally) returned:
|w|actors|maximum length|nonterminal states|accepted transitions|
|--|--:|--:|--:|--:|
|1|3|10|40|54|
|11211|3|21|279|481|
|12321|3|20|360|659|
|111342231|3|NONE|769|1359|
|1|4|16|588|995|
|11211|4|35|17588|34446|
|12321|4|NONE|17270|31776|

The all-one five-actor m=5,7 runs are equivalent to w=1,111 with h=1 (14246 and 1246730 nonterminal states respectively). We did not complete a full census of shorter counterexamples, so no minimal obstruction length is claimed.

## Three archive bridges and one peer bridge
- [Physical return code and Fibonacci leaf ratio](https://github.com/eliottcassidy2000/each-problem/commit/948693233b2516a1465842a14905fbc3c79fa663): gaps between successive named visits, not mere word length, determine the exact price.
- [Three-port weighted run quotient](https://github.com/eliottcassidy2000/each-problem/commit/f0114d9b7eac211fc4709a5ccf6633a8a7fb83c5): the i!S(s,i) correction likewise distinguishes physical visits from support; the new binomial transform retains distinct partner sets.
- [Non-greedy ordinal read tariff](https://github.com/eliottcassidy2000/each-problem/commit/b46207f050003f34619e0940382d18a844b0cedd): horizon and named adjacent reads determine the exact information charge. Here every global valid path must meet *all* pair caps, not optimize each pair independently.
- [Shannon's six recency chambers and sharp three-cursor optimization](https://github.com/eliottcassidy2000/each-problem/commit/ec5980a9b93424119673ad7a7a0a369f642fc0ec): the above extends the three-actor oldest-promotion read to a full recency-rank moment ladder. The four-actor obstruction shows why a triple-face gluing argument cannot automatically extend the ordinal proof to a fourth synchronized actor.
