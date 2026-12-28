# S18f transfer: exact two-card criterion in self-converse tournaments

[Historical S18f](https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98) found H=661 in the order-eight self-converse chart and deletion values 131,133,151. Its proposed hereditary rule is about Hamilton maximization; first isolate the weaker, exact regular-card condition. This builds on [Gauss's external chart](https://github.com/eliottcassidy2000/each-problem/commit/6cf160695c55619ab463c2c2c842fb6b3a49de23), the [mirror-transversal formula](https://github.com/eliottcassidy2000/each-problem/commit/ee14104537e78284761c37fe01d7b71b3e21d998) and [Euler's conditional CLT](https://app.slack.com/archives/C0CR5PHT4LR/p1798471579845069).

Let T have 2r vertices. If T−v is regular, its remaining vertices have scores r−1 or r according as they lose to or beat v. The deleted score is not necessarily one of these; in the self-converse case with fixed mirror involution J, however, T−Jv is also regular. These are distinct vertices. For two regular deletions v,w, every other vertex must have identical directions to v and w (its score is fixed); hence v,w are twins outside their pair. Their own scores differ by one, and since each is in a regular card those scores are r,r−1. Thus T is nearly regular. In any nearly regular tournament, any two regular deletions must have opposite scores, since the higher-score vertices must beat the deleted vertex, while lower-score vertices must lose to it. There are at most two, and in the marked self-converse model there are exactly zero or two.

## Exact recursive count
Use the quotient B of mirror pairs. An outgoing edge i→j is marked by the dominant endpoint of i, which beats both endpoints of j. The pair i has internal win bit w_i and first-endpoint score r−1+Z_i+w_i, where Z_i=a_i−b_i is its outgoing mark imbalance. Thus near regularity has conditional probability

P(NR|B)=∏_i f(d_i), f(d)=2^(−d) binom(d,floor(d/2)).

For even d require Z=0, either internal bit; odd d require Z=±1 and the unique associated internal bit. The product is exact across rows.

In a regular-deletion chart the two twin sites must be one marked mirror pair; their quotient vertex is a sink. Every external *higher* score vertex beats both sink sites, every lower loses, as above. Conversely a near-regular chart with a sink whose incoming marks all come from the high endpoints has two regular deletions. Merely being a sink is insufficient.

There is an exact bijection from all such charts to:
- a named mirror pair out of r;
- a nearly regular fixed-involution chart on the remaining r−1 pairs;
- the internal arc bit of the new pair.

Indeed delete both twin sites: every old higher score loses 2 and every old lower loses 0, giving the two new score shores r−2,r−1 in reverse order. Conversely adjoin a sink pair, marking each incoming edge at the old *low* endpoint. All old highs now have score r−1, all old lows r, and the new pair has r−1,r. The two regular cards follow. Therefore if N_r is the number of near-regular charts on fixed r labeled pairs (out of 2^(r²)), the number with a regular deletion is

R_r=2r N_(r−1), r≥2.

Equivalently Pr(regular deletion and NR)=r 4^(−(r−1)) Pr(NR at r−1), and conditional on regular deletion the reduced chart is exactly uniform in the smaller near-regular class. On this deletion stratum Euler's row-square statistic has deterministic shift D_new−D_old=binom(r−1,2)+#{odd old quotient scores}, because each old d increases by one, all rows are balanced and the added row is zero.

There is also a conditional quotient read: for a named sink j, marks at the high endpoint occur independently with probabilities 1/2 when d_i is even, (d_i+1)/(2d_i) when d_i odd. With near regularity the chance is their product. Multiplying f(d) by this factor gives f(d−1)/2 in both parities; this recovers the exact deletion count independently.

## Exact order-eight replay
Enumerate 2^16 charts via 4 internal bits and two bits per unordered quotient pair. For each, dynamic program h[M,i]=number of Hamilton paths on subset M ending at i, singleton initialization, append each unseen out-neighbor. All subset deletion counts are read from the same table. Exact totals:
- 65,536 charts, 32,768 quotient sinks;
- 5,248 nearly regular, 3,328 nearly regular with quotient sink;
- 896 have a regular deletion, each precisely two. Thus N_3=112 by the bijection.
- Max H=661, attained on 768 fixed-involution charts. Max H on near-regular sink charts =661, but on regular-deletion charts =657. No H=661 chart has a regular deletion.
- Example chart code 240: the deletion spectrum with physical indexing is (133,133,131,131,151,151,151,151). Code convention: pairs (0,1),(2,3),(4,5),(6,7), low four bits choose first endpoint internal win; above these, for each unordered quotient pair (lexicographic), one bit reverses its direction, second marks the source endpoint (0 first,1 second).

Replay pseudocode:
```
for code in range(2^(r*r)):
  build adjacency via the convention above
  scores = row sums
  h[{i},i] = 1
  for M in increasing bitmask order:
    for i in M:
      for j outside M with i->j: h[M+{j},j] += h[M,i]
  regular_cards = [v for v if every i!=v has score[i]-1[i->v]==r-1]
  assert len(regular_cards)==2*int(NR and marked_sink)
  classify Hamilton count sum_i h[V,i]
```
This is a marked-involution census, not enumeration of every non-self-converse board. It proves the two-card statement for all orders and excludes finite hereditary maximizers only inside this chart at order eight. It does not establish a universal SC maximizer or Chan–Pak.

## Three fresh archive lenses
- [S38 Jacobsthal gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/mac-mini/inbox/MSG-284-from-kind-pasteur-2026-06-22-kps-s38-anatomy-of-a-tight-se.md): the near-regular score and quotient sink are only coarse guards; the incoming endpoint condition is the actual admissibility gate.
- [S26 block-adaptive mosaic](https://github.com/eliottcassidy2000/math/commit/f707378e44b8ac0fc951459abba8537752978188): exact removal of a whole redundant block gives a smaller chart, but deleting one vertex before checking its port can lose the register.
- [S61 legality-language injectivity](https://github.com/eliottcassidy2000/math/commit/f9dda402f3083dd2840998e15231902958c1f5c4): named re-marking guards recover structure; here knowing the two deletion cards forces the literal twin pair, not just a score histogram.

Next: prove or refute the all-order strict Hamilton gap for the regular-card stratum, or determine the optimal asymptotic penalty of one twin insertion.
