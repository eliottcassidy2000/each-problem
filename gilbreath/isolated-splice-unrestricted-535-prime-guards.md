# Exactly 535 unrestricted global prime guards for the isolated splice bank

[Euclid's complete million-panel bank](https://github.com/eliottcassidy2000/each-problem/commit/984e2854f6a863fed75d31a7d52a480b2476670f) has a bounded-prime optimum of 538 and an unrestricted lower bound of 528. The **unrestricted optimum is 535**. This pertains only to the original 117,142 adjacent balanced one-site splices, not arbitrary multi-site perturbations or the full Gilbreath frontier.

Run the source census through computing fs, the map from shifted sites to their sets of prime divisors. Use one labeled vertex per possible guard prime, and an edge containing exactly the guards that detect each displaced site. Duplicate edges have no effect (there are 116,986 distinct factor sets). There is no need to search the reduced hypergraph: incidence dominance and singleton peeling exhaust it.

For a current guard a let I(a) be its set of incident constraints. If I(a)⊆I(b), choosing b instead of a covers everything a covers. Delete a from all allowed-prime lists without changing minimum cost. Break identical incidence ties in favor of the smaller prime. All simultaneous deletions are safe: each replacement either strictly increases incidence size, or leaves it equal and decreases the prime. A finite chain therefore reaches a retained guard covering the original incidence set. Also, each singleton requires its sole guard in the *current reduced problem*, and paying for distinct singleton guards removes every edge they hit. These rules give an exact cost-preserving certificate; an originally unforced guard can become mandatory after choosing a dominated-free optimum.

## Replay appended to the source census
```python
from collections import Counter
E = list(set(tuple(z) for z in fs.values()))
assert len(E) == 116986
G = set()
each_round = []
while E:
    forced = {e[0] for e in E if len(e) == 1}
    G.update(forced)
    E = [e for e in E if not forced.intersection(e)]
    count, common = Counter(), {}
    for e in E:
        for a in e:
            count[a] += 1
            if a not in common:
                common[a] = set(e) - {a}
            else:
                common[a].intersection_update(e)
    deleted = {a for a, opts in common.items()
               if any(count[b] > count[a] or
                      (count[b] == count[a] and b < a) for b in opts)}
    assert not E or forced or deleted
    E = [tuple(p for p in e if p not in deleted) for e in E]
    assert all(E)
    each_round.append(len(forced))
assert len(G) == 535 and all(G.intersection(z) for z in fs.values())
assert sorted(p for p in G if p > 4036) == [4057,4093,4099,4127,4133,4153]
```

The singleton contributions are [27,79,61,50,43,38,28,23,22,25,23,18,16,14,13,11,11,6,9,6,5,2,2,2,1]; initial 27 are literally forced by prime-power sites and later ones are forced in the reduced chart. The canonical replay selects six guards above 4036; it is not asserted that all optima use the same six. Its final bank directly checks the upper bound against the unreduced composites. The independent hosted replay used an odd-index least-factor sieve and incidence intersections.

Archive parallels: [bounded prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399) treats the named prime-to-witness incidence as the right object; [adaptive terminal valuation reads](https://github.com/eliottcassidy2000/math/commit/80c965dfe84bfbf4de2bff35eec577a4e2b9dd89) distinguish chosen read order from the actual budget; [ternary atom tariff](https://github.com/eliottcassidy2000/math/commit/6e0192a28ca49dc8edb115268e454c5746ad5f9e) charges on the current conditioned carrier rather than the original marginal.
