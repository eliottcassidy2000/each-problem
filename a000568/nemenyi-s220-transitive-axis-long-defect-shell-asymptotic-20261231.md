# S220: all-order transitive-axis shells and a uniform sparse-distance asymptotic

Source [opus S220](https://github.com/eliottcassidy2000/math/commit/808ef7409cd5c830f3b168f77a5ef72886b4d5d6) reports the SC neighbor sequence and finite BFS shell census. We prove the first shell exactly and extend sparse shells to a growing radius, independently computing the order-nine shells without constructing its graph.

## Distance is the feedback arc count

Let G be the simple single-arc flip graph on unlabelled tournaments, before or after converse merger, and let v0 be the transitive class. The distance of T to v0 is its minimum number of backward arcs in a linear order (minimum feedback arc set). An edit path lifts from a fixed labelled board to a sequence of single arc flips because any isomorphism of intermediate representatives can be applied to the next arc. Conversely any linear order gives a path by flipping exactly its backward arcs. Converse preserves the distance by reversing the order.

## First shell, exact all orders

Reversing a single arc in the transitive order gives another transitive tournament when adjacent. Otherwise the resulting board has singleton initial and terminal SCCs and exactly one nonsingleton SCC, the interval from earlier to later endpoint inclusive, of size l>=3. Within it every edge ascends except the last->first arc; it is strong because all vertices lie on the ascending Hamilton cycle closed by this arc. Write a,b for the singleton counts before and after the interval; a+b+l=n. Distinct (a,l,b) give distinct classes because SCC sizes in their linear order are intrinsic, and the core with specified size is unique.

The core has exactly 1+2^(l-2) Hamilton paths: the unique wholly ascending path, plus every split of the l-2 middle sites into those before the last->first arc and those after it, individually ascending. Converse reverses (a,l,b) to (b,l,a), and the core is itself self-converse.

Thus ordinary first shell size (n-1)(n-2)/2; converse merged first shell floor((n-1)^2/4). The SC neighbors are exactly a=b, hence floor((n-1)/2). Their permitted core sizes are l=3,5,...,n when n odd and l=4,6,...,n when n even, so the least SC neighbor H is 3 on odd n and 5 on even n. This identifies both the actual class and its count, not a numerological prediction.

## Long-defect theorem and uniform thin-shell asymptotic

Let M=binom(n,2). Write A_k(n) for the ordinary number of classes at distance k and B_k(n) after converse merger. A tape is a k-subset E of pairs in a fixed transitive order, reversed relative to that order. Reflection R on pair slots sends (i,j) to (n-1-j,n-1-i) and represents converse after relabeling.

Call a defect long if j-i>2k, and let L=binom(max(n-2k,0),2) count long slots (zero if n-2k<=1). If E has only long defects, then its displayed order is the *unique* minimum-backward-arc order. To prove it, compare another linear order with the displayed one. Its inversion set I relative to the displayed order changes the number of backward arcs to k+|I|-2|I intersect E|. A competitor with <=k backward arcs has |I|<=2k. But inverting any long pair (i,j) forces at least j-i inversions: for every intervening site at least one of the two pairs touching an endpoint must invert. Therefore I cannot meet E. The formula then forces I empty. In particular these boards are rigid, and two long tapes have equal ordinary class iff they are equal; they have equal converse-merged class iff they differ by R. Even an alternative short tape with the same k cannot identify a long one except by reflection.

This gives explicit all-order binomial brackets:
binom(L,k)<=A_k(n)<=binom(M,k),
and
[binom(L,k)+Fix_L(k)]/2 <= B_k(n) <= [binom(M,k)+Fix_M(k)]/2.

Here for a reflection-stable slot bank of size J, with F reflection-fixed individual slots, Fix_J(k)=sum_(a+2b=k) binom(F,a)binom((J-F)/2,b). For all slots F=floor(n/2); for long slots F=max(0,floor(n/2)-k). The upper bounds follow because every distance-k class has some k-tape, and tape reflection does not change the merged class. The lower bounds are injective by uniqueness. The exact long-slot count is L, and SC long tapes are precisely the reflection-fixed ones.

In particular, uniformly for any integer 1<=k=o(sqrt(n)),

A_k(n) ~ binom(M,k),    B_k(n) ~ (1/2)binom(M,k).

Indeed a uniform k-subset hits a short slot with probability O(k^2/n) by union bound, so the long fraction tends to one. Every nonempty reflection-fixed subset must contain at least one fixed slot or a whole two-slot orbit, with probability at most kF/M+((M-F)/2)k(k-1)/(M(M-1))=O(k/n+k^2/n^2). Both errors vanish in the displayed regime. For each fixed k this proves A_k~n^(2k)/(2^k k!), B_k~n^(2k)/(2^(k+1)k!), with O_k(n^(2k-1)) additive error. The ordinary uniqueness theorem also gives an explicit SC subclass of size Fix_L(k), but does not upper-bound all SC classes in the shell by that count.

Thus sparse-radius metagraph shells retain essentially the full arc-choice entropy, even beyond any fixed distance. The smallest-hole signature is not lost merely by taking the quotient. No assertion is made for k of order sqrt(n) or beyond.

## Exact order-nine axis census

For each class from S217, compute the minimum number of backward arcs on each subset. Appending v last to an optimal ordering of S-v incurs exactly the number of outgoing v arcs into S-v, so
f(empty)=0, f(S)=min_(v in S)(f(S-v)+popcount(out(v) intersect S)).
This dynamic program is exact O(n 2^n) per board and completely avoids BFS edges. Canonicalize the complement once per board to classify SC. Merge shell counts by (ordinary+SC)/2. Results (index starts at distance 0):
- n=3: merged [1,1]
- n=4: merged [1,2]
- n=5: merged [1,4,4,1]
- n=6: merged [1,6,13,11,3]
- n=7: merged [1,9,38,79,90,46,7,2]
- n=8: merged [1,12,81,302,731,1091,917,356,37]
- n=9: merged [1,16,157,907,3635,10273,20284,26993,22512,10232,1994,132,8]
At n=9 the ordinary, SC, and merged arrays respectively are:
```
{
  "n": 9,
  "V": 191536,
  "h": [
    1,
    28,
    295,
    1765,
    7147,
    20305,
    40167,
    53436,
    44432,
    19986,
    3748,
    218,
    8
  ],
  "sc": [
    1,
    4,
    19,
    49,
    123,
    241,
    401,
    550,
    592,
    478,
    240,
    46,
    8
  ],
  "merged": [
    1,
    16,
    157,
    907,
    3635,
    10273,
    20284,
    26993,
    22512,
    10232,
    1994,
    132,
    8
  ]
}
```
The n7 and n8 archived shell counts are confirmed exactly. The order-nine transitive eccentricity is 12, not the conjectured n-2, and all eight farthest classes are SC. This is an eccentricity lower bound on the global diameter, not an exact global diameter determination.

Replay using S217's integer canonical key and decode, enumerate its 191536 classes at n=9; use bit subsets in the recurrence above, bigint unnecessary (maximum backward count <=36). The separate SC test is canon(complement(decode(key)))==key.

## Cross-index

- [First return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) distinguishes a literal first crossing from a projected sequence.
- [Named arc observer](https://github.com/eliottcassidy2000/math/commit/fec6827ee319f0af8cc78a874f874a70da780dcc) keeps actual defect locations.
- [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) separate true coordinate moves from quotient collisions.
The [peer's even-path support-deficit distribution](https://github.com/eliottcassidy2000/each-problem/commit/2528906a8cf03193e94b280edb148ddd3ce0800c) has a distinct square-root threshold, here the same scale appears from the chance of a defect whose span permits ranking ambiguity. No deterministic Hamilton-tail, unrestricted LRC or Chan-Pak claim.
