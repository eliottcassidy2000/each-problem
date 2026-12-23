# S204 continuation: exact deferred-register pattern capacity and reachable-coordinate count

**Proved:** closed generating function and recurrence for all formal endpoint-forest coordinates at arbitrary boundary width W and bulk-start budget p, plus a physical construction of every coordinate except an explicit impossible family. This is an exact state-support count, not minimal continuation rank, simultaneous independent coordinate realizability, or scalar spectrum coverage.

Source: [S204 deferred active edges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/deferred-active-edges/PROOF.md). It proves the physical introduce/process/forget representation with W retained active labels and at most W+1 peak width, and gives formal dimensions 28 and123 for W=2,3 at p=1. We retain its boundary convention: active-active edges are unprocessed, bulk-active incidences are fixed, and bulk starts cannot later gain a predecessor.

## 1. Exact combinatorial formula

A formal coordinate is an unordered multiset of component endpoint pairs. Each active label is either internally absent, a singleton (u,u), a start only, or an end only (distinct components cannot reuse any active label). Use x as the exponential marker of active labels and z as an ordinary marker of bulk-start components.

The disjoint possibilities are:
- internally absent label, singleton active path, active-start/bulk-end path: each consumes one named label, with weight x and no bulk start;
- bulk-start/active-end path: zx;
- path with distinct active endpoints: x² (ordered start/end names);
- arbitrary number of bulk-start/bulk-end paths: ordinary geometric series 1/(1-z), since their pairs (*,*) are indistinguishable.

Taking unordered collections on labeled active names, the exact bivariate EGF for a fixed number of bulk starts is

    exp(3x+x²+zx)/(1-z).

Thus the number S(W,p) of formal states with at most p bulk-start components is

    S(W,p)=W! [x^W z^p] exp(3x+x²+zx)/(1-z)²
          = sum_(j=0)^min(W,p) (p-j+1) binom(W,j) A(W-j),

    A(W)=W! [x^W] exp(3x+x²), A(0)=1, A(1)=3,
    A(W)=3 A(W−1)+2(W−1) A(W−2).

The x² term counts an oriented pair of distinct labels without a factor 1/2: there are two assignments of start/end on a two-label set. The geometric factor, not an exponential, is necessary for indistinguishable (*,*) components. At p>=W, put T(W)=W![x^W] exp(4x+x²). Then the finite sum simplifies to (p+1)T(W)-W T(W−1), exactly affine in p.

Computed values:
```
W       0    1    2    3    4     5     6     7      8
p=0     1    3   11   45  201   963  4899  26253 147345
p=1     2    7   28  123  582  2931 15576  86799 504714
p=2     3   11   46  210 1029  5349 29268 167568 999255
```

For any fixed p, log S(W,p) = (W/2)log W + ((log2−1)/2)W + O_p(sqrt W+log W). Indeed A(W)/W! is the sum of 3^m/(m!((W-m)/2)!) over m with the parity of W. Compare against the m=0 (even W) or m=1 (odd W) term. On multiplying by floor(W/2)! the upper sum is bounded by a constant times exp(3 sqrt(W/2)) (each factorial ratio is bounded by (W/2)^(m/2)); the first term supplies a lower bound. Stirling gives the stated logarithm, and the finite p sum changes the bound by O_p(log W). This prices formal width complexity rather than a lower bound on all possible representations.

## 2. Every nontrivial formal coordinate is individually physically attainable

The only impossible formal patterns are those whose every component is a singleton active label, with at least one other active label internally absent. Such a missing active vertex cannot be internal to any of the recorded singleton paths. There are exactly 2^W−1 of these patterns (the strict subsets of active labels chosen as singleton components). This includes the empty formal pattern at W>0. When W=0 the empty graph pattern is allowed.

Conversely, let a formal pattern be outside that family. Construct disjoint actual path words realizing it:
1. Start with all W active labels. Each specified singleton remains a singleton. For each nonsingleton component, take its named active endpoints when present, and substitute distinct fresh bulk vertices for every endpoint star. Add a fresh bulk separator between consecutive active labels, so no path needs an active-active edge. If there are internally absent active labels, insert all of them into one chosen nonsingleton component, inserting fresh bulk separators wherever necessary. Every absent label is then genuinely internal, not omitted from the forest. A pattern of just all W singleton paths needs no bulk.
2. Introduce the W active ports first, with all their mutual edges deferred. Introduce fresh bulk vertices one by one, forgetting each immediately, so peak width is W+1. Choose their introduction order by concatenating the desired paths' bulk subsequences in path order. Thus every consecutive bulk-bulk edge used in a target path goes forward in the introduction order, as required by S204. When forgetting each new bulk vertex fix every incidence to active ports, choosing the necessary oriented arcs for its desired predecessor/successor. Unused incidences may be chosen arbitrarily. No desired path edge joins two active ports.
3. At each intermediate stage the desired forest restricted to introduced vertices still has no more than the final number of bulk starts: every introduced bulk vertex not intended as a bulk start has its predecessor already present (either an initially introduced active port or an earlier bulk vertex along its path). Its edge has been processed no later than its forgetting. Thus the literal desired forest is never dropped by the p-start pruning.

The constructed terminal partial graph has a spanning directed path forest realizing the original pattern. This is an individual witness per coordinate, with the same W,p conventions; it does not require processing any active-active edge before completion. Therefore the number of **physically reachable coordinate types**, across all allowed boundary partial graphs, is exactly

    S(W,p) − (2^W−1).

At p=1, W=2,3,4 the counts are 25,116,567 respectively. These are support counts, not independent columns of a reachable vector space, nor a statement about which partial forest can reach a one-component final completion. In particular no optimal dimension claim follows.

## 3. Controls and scope

The finite multinomial enumeration of disjoint active roles, matching active starts to active ends, and distributing indistinguishable bulk-only pairs gives the displayed 27 counts independently of the generating-function expansion (all W=0..8,p=0..2). The constructive argument supplies physical witnesses for arbitrary W,p; no extrapolation from state counts is used.

Three source roots: the S204 deferred-active edge semantics, S190 planar path degree-and-pairing coordinates, and S193 whole-cover state rather than scalar marginals. Peer S5905's conditional decoding and S176 labeled tape observer show why support size and continuation rank are not equal. The present theorem is a finite-width state-space census and explicit reachability result, not an arithmetic coverage statement.
