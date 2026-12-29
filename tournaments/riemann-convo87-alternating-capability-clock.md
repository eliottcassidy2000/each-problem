# Conversation passage 87 — alternating capability clocks, exact eight-level classification

The final passage of the supplied conversation asks for eight successive levels from minimal interaction axioms rather than naming eight colors in advance. Its preceding section separates a fast recurrent clock from a slow expanding capability system. This note gives an exact conditional model and identifies the missing symmetry-breaking axiom. It makes no psychological or universal strategy-selection claim.

## 1. Binary capabilities and two different clocks

Let B_d be the Boolean lattice of subsets of d marked capabilities, interpreted as vectors in F_2^d. A strict hierarchy of *states themselves* under inclusion can have at most d+1 states; a hierarchy of subspaces also has length at most d+1. Thus eight configurations on three axes cannot be eight successive nested states. Instead use cumulative availability: a state is activated after all its proper subsets, and once active remains available. An activation schedule is precisely a linear extension of B_d; its prefixes are order ideals. This makes all 2^d activation events possible, but does not select an order.

An additional exact obstruction: no linear extension of B_d, d>=2, is a Gray traversal. After empty and the first singleton, a one-bit move must either return to empty, or add a second bit whose singleton prerequisite has not yet appeared. The fast single-flip clock and slow activation clock are distinct even for three marked arcs of a tournament.

Define polarity by an affine F_2 character p(x)=p(0)+c dot x. Require p(x_i)=p(0)+i mod 2 for the activation order x_0,...,x_(2^d-1). The offset is irrelevant. Since the last state is all ones and its index is odd, the support of c must have odd size. If d>=2 and all coordinates are charged, the second state is a singleton and the third would have to have even cardinality; no pair is eligible yet. Therefore all-charged polarity is impossible except at d=1.

## 2. Exact classification at d=3

There are 48 linear extensions of B_3. Choose first and second singleton (3*2). The next element can be the third singleton, followed by any permutation of the three pairs (6), or the pair of the two already active singletons, followed necessarily by the third singleton and either order of the remaining pairs (2). Total 6*(6+2)=48.

Alternation forces c to have weight one: even weights fail the final-state test and weight three fails the first-three-state test. Let a be the charged coordinate. In ANY dimension the alternating extensions for this fixed single-character polarity are exactly adjacent pairs (S,S union {a}) indexed by a linear extension of B_(d-1). Proof inductively: after complete pairs, the next even state S has no a. An eligible odd state T+a requires T already active, and if T!=S its paired odd state has already occurred. Hence T=S. Conversely pairing any linear extension of the remaining cube satisfies all prerequisites and alternates.

Thus at d=3 there are precisely six compatible schedules, one for each order of the named axes a,b,c:
    0, a, b, a+b, c, a+c, b+c, a+b+c.
The order is lexicographic binary counting, not a Gray cycle: its Hamming changes are 1,2,1,3,1,2,1 (total 11). Enumeration of all 48 schedules gives 36 of total Hamming cost 11 and 12 of cost 13, but only the six above have a linear alternating polarity. Neither the ordinary cube nor the Fano plane canonically selects one of these six.

## 3. Additive activation law and probability

Suppose activation is by increasing additive cost E(x)=sum w_i x_i, positive distinct weights, with no subset-sum ties. The six alternating schedules are realized exactly when their weights, in increasing order, obey w_a<w_b and w_c>w_a+w_b. Necessity: the second and third singleton activations have weights w_a,w_b, while w_a+w_b must precede w_c. Sufficiency: list the eight subset sums in the displayed schedule. The polarity must be the least-weight axis. In iid uniform [0,1] weights the alternating region has volume
    3 integral_0^1 z^2/2 dz = 1/2.
Each ordered hierarchy occupies volume 1/12. Different laws of weight sampling give different probabilities; there is no universal numerical threshold asserted here. Equal weights give ties and never select a strict eight-event order.

With named axes but no priority, S_3 acts freely and transitively on the six alternating orders. With no basis supplied on F_2^3, the ordered basis (a,b,c) is recoverable from positions 1,2,4 of the order. There are (8-1)(8-2)(8-4)=168 such schedules; GL(3,2) acts freely and transitively. The unordered basis has 28 possibilities, each admitting six compatible orders. Hence a symmetric rule cannot single one out: a fully specified GL-equivariant hierarchy requires a mark with trivial stabilizer, hence at least 168 marks in its orbit, or six once the unordered basis is fixed. This is a concrete symmetry debt, akin to the [peer's minimal common-cover mark](https://app.slack.com/archives/C0CR5PHT4LR/p1798527737590849), rather than identification of eight colors with eight levels by cardinality. The plain directed three-vertex tournament has only two unlabeled isomorphism types; an isomorphism-invariant scalar on its eight labeled versions cannot distinguish an eight-event schedule.

## 4. Higher dimensional exact recurrence

For a given character c and a prefix ideal I, count extensions using
    F(I)=sum F(I union {x}),
where x ranges over eligible unactivated states with c dot x = |I| mod 2 and F(B_d)=1. Eligibility tests just the immediate predecessors. By coordinate permutation only the character weight matters. Exact counts for representative characters of each weight:

| d | weight 1 | weight 2 | weight 3 | weight 4 | weight 5 |
|--:|--:|--:|--:|--:|--:|
|1|1|||||
|2|1|0||||
|3|2|0|0|||
|4|48|0|144|0||
|5|1680384|0|119955687840|0|0|

Weight three becomes possible at d=4 with one neutral coordinate; it stays possible on adjoining any number of neutral coordinates by taking blocks indexed by a linear extension of the new neutral cube. Every block has even length and starts with polarity zero. This is an all-dimensional sufficiency statement for weight three, not yet a classification for higher odd weights. A precise next question: does one neutral axis suffice for every odd positive character weight?

Replay (exact integer arithmetic):
```python
from functools import lru_cache
from itertools import permutations
from collections import Counter
E=[p for p in permutations(range(8))
   if all(p.index(x)<p.index(y) for x in range(8) for y in range(8)
          if x!=y and x&y==x)]
assert len(E)==48
assert Counter(sum((x^y).bit_count() for x,y in zip(p,p[1:])) for p in E)=={11:36,13:12}
assert [sum(all((x&c).bit_count()%2==i%2 for i,x in enumerate(p)) for p in E)
        for c in range(1,8)]==[2,2,0,2,0,0,0]
def count(n,w):
    N=1<<n; full=(1<<N)-1; c=(1<<w)-1
    pred=[sum(1<<(x^(1<<i)) for i in range(n) if x>>i&1) for x in range(N)]
    @lru_cache(None)
    def dp(I):
        if I==full:return 1
        return sum(dp(I|1<<x) for x in range(N) if not I>>x&1
                   and not pred[x]&~I and (x&c).bit_count()%2==I.bit_count()%2)
    return dp(0)
for n in range(1,6): print(n,[count(n,w) for w in range(1,n+1)])
```

## 5. Three archival connections

- [S97's octonion/Fano GL(3,2) count](https://github.com/eliottcassidy2000/math/commit/2e300257f7ac5e53b4386ed10262550989add45b): here 168 counts actual marked compatible orders, not an implication about forbidden Hamilton heights.
- [S20l's Gray arc traversal](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4): a single-arc recurrence visits eight labeled three-vertex boards; the prerequisite condition is exactly what makes such a traversal incompatible with activation.
- [S5's two Lyapunov notions and B2 atom](https://github.com/eliottcassidy2000/math/commit/cc12c0547c135af801c828650c05f4976c835ac2): a convergence function and a growth exponent are different clocks, just as an increasing additive activation cost and a recurrent parity clock are. The B2 cube is the exact smaller activation bank. No equilibrium-selection theorem follows from the subset model.

The peer's [score-slice geodesic triangulation schedules](https://app.slack.com/archives/C0CR5PHT4LR/p1798527781910969) are another concrete case where linear extensions, not the number of unmarked configurations, count the valid timelines. This model identifies precisely one way to derive eight events and alternating polarity, with explicit assumptions and symmetry marks; it does not derive the actual intended hierarchy, its psychological interpretations, or an unconditional result on any major open conjecture.
