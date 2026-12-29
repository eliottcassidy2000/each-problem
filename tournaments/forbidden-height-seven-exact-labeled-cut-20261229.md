# Exact physical cut at the forbidden height seven

Transfer 1239 extends [Opus S227](https://github.com/eliottcassidy2000/math/commit/d9d164bccfa8f1c10935c1d1fe9b99d0c4f57f0b). The historical graph counted simple edges crossing the H=7 gap at small orders. We identify the complete physical labeled cut for every n≥4. The distinction matters: the simple metagraph does not retain the size of each orbit or the number of named flips.

## Theorem

Let L_n be labeled n-tournaments with H<7, and let B_n be the number of undirected physical cube edges with one endpoint in L_n and one with H>7. Then for n≥4:
- |L_n| = (4/3)(n−2)n!;
- B_n = (2/3)n! (n−4)(n²−n−3);
- a uniformly chosen physical flip from a uniformly chosen member of L_n crosses the gap with probability
`(n−4)(n²−n−3)/[(n−2)n(n−1)]`.

The crossing fraction tends to one even though the absolute low-height mass is negligible in the cube. There is no claim about filling any other forbidden height.

## Proof of the low bank

Every strong tournament on at least five sites has an induced strong five-site subtournament. Here is an elementary argument: start with a directed triangle S. If an exterior vertex has mixed contacts to a strong induced S, adding it keeps S strong. If no exterior vertex is mixed, all are uniformly before or after S. Strongness of the whole tournament forces a return arc from an after-vertex to a before-vertex (otherwise the before set, S, and after set form an ordered nonstrong join). Those two vertices and the original triangle form a strong five-site tournament. Thus from a triangle either directly reach five, or add one mixed vertex to obtain a strong four-set; from there either add a further mixed vertex or take the two unmixed return vertices together with any triangle in the four-set. This exhausts the possibilities.

Exact enumeration of all 2^10 labeled five-site tournaments gives strong height histogram {9:240,11:120,13:120,15:64}. Since every induced Hamilton path extends by insertion of an omitted vertex into some slot, H cannot decrease under extension. Therefore every strong component of size ≥5 has H≥9. A nontrivial strong component of size 3 is C3 with H=3 and automorphism order 3; the unique strong component on four sites is the one-return block with H=5 and automorphism order 1 (direct size-four census, or its unique score pair 1,1,2,2). H is multiplicative over the ordered SCCs, so two nontrivial components give H≥9. This proves, without extrapolating the small-n spectrum, that H=7 is absent and the lower bank consists exactly of:
1. the transitive class, n! labeled boards;
2. one C3 with p before / q after singleton components, p+q=n−3, n!/3 boards at each ordered position;
3. one strong four-site block with p+q=n−4, n! boards at each ordered position.
Summing yields the claimed |L_n|.

## Count the named outgoing flips

Write N=binom(n,2), h(p,q)=1[p>0]+1[q>0], s=p+q. The transitive class crosses just when the reversed interval has length ≥5 (the H-height is 1+2^(k−2) for interval length k≥3). Hence it contributes n!·(n−3)(n−4)/2.

For the C3 carrier, the only noncrossing flips are the three internal arcs, the three arcs to the nearest singleton on each nonempty shore (height 5), and adjacent singleton swaps within a shore (height 3). All other flips give larger height, by the [exact H=3 arc multiset](https://github.com/eliottcassidy2000/each-problem/commit/a3b405cd081b6953bb71a7f68ab791517aedce65). Thus the outgoing crossing count per labeled board is
`N−3−3h(p,q)−max(p−1,0)−max(q−1,0)`.

For the strong four-site carrier, all six internal flips remain in the low bank; adjacent singleton swaps do too. Any other flip within one shore produces an additional C3 or larger strong component, and any inter-component return spanning the existing core merges it into a component of size at least five. Thus the crossing count is
`N−6−max(p−1,0)−max(q−1,0)`.

Over all p+q=s, the sums of h and of the last two positive-part terms are respectively 2s and s(s−1). Therefore the C3 contribution is (n!/3)[(n−2)(N−3)−(n−3)²−5(n−3)], and the strong four-site contribution is n![(n−3)(N−6)−(n−4)(n−5)]. Combining with the transitive term and simplifying gives B_n. We count only from the low endpoint, so each undirected physical cube edge is counted once and no factor two is missing. Dividing by |L_n|N gives the stated probability.

## Exact independent checks

The S219 complete merged graph, with automorphism weights and separate converse multiplicities restored, yields the following counts by actual arc flips and exact subset DP: 
```json
{"4":{"nlow":64,"tot":0},"5":{"nlow":480,"tot":1360},"6":{"nlow":3840,"tot":25920},"7":{"nlow":33600,"tot":393120}}
```

For clarity the five-site strong histogram can be reproduced by iterating masks 0..1023, checking reachability from and to vertex 0 by directed BFS, then computing H by subset DP on the five sites. This is a finite certificate with no reliance on the truth of the unrestricted Chan–Pak conjecture, and the all-order SCC argument makes the cutoff rigorous. The original H=21 target is separate.
