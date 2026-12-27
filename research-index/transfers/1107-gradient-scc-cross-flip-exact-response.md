# The Hamilton gradient's exact cross-component flip law; audit of the analytical metagraph summary

Transfer 1107 / 5413, chronological index 843/raw 844, Kind-Pasteur March 22 S20by-final [source](https://github.com/eliottcassidy2000/math/commit/07c2d0ad97a44848d553dee81f921ca8082f8dfc). The cumulative source claims eight exact formulas and only one open spectral gap. Several statements were finite extrapolations. The previous transfers repair its loop, edge, width, level and weighted spectral assertions. Here we prove an all-order gradient theorem on the strong-component boundary, reducing the still-open source uniqueness to strong tournaments.

## Exact cross-component response

Let the strongly connected components of T be C_1 -> ... -> C_r. The condensation is a total order because the graph is a tournament. Let H(C) count Hamilton paths in C. For a component A and marked a in it, define
```
beta_A(a)  = # Hamilton paths of A ending at a
alpha_A(a) = # ordered pairs (P,Q) of disjoint paths covering A,
             Q nonempty and starting at a, P possibly empty.
```
For a component B and marked b define delta_B(b) as the number of Hamilton paths starting at b, and gamma_B(b) as the number of ordered pairs (P,Q) covering B with P nonempty ending at b and Q possibly empty. Put F_C(2)=# two labeled possibly empty paths partitioning C, i.e. 2H(C)+2P_2(C). Singletons have H=1,F(2)=2.

For i<j, a in A=C_i, b in B=C_j, reverse the cross arc a->b to b->a. Let
```
O = product_{s<i or s>j} H(C_s),
J = product_{i<s<j} F_(C_s)(2).
```
Then the exact Hamilton gain is
```
H(T reversed at ab)-H(T)
 = O [alpha_A(a) gamma_B(b) J
      - 1[j=i+1] beta_A(a) delta_B(b)].
```
This is not an asymptotic or a score-based approximation.

**Proof.** Any unchanged Hamilton path contributes to both boards. A lost path must have used a->b, which can only happen for consecutive components; its pieces elsewhere are independent Hamilton paths, with A ending at a and B starting at b. This yields precisely the subtracted term. A gained path must use b->a exactly once. Cut there. Before the cut, component indices are nondecreasing, ending at b; after the cut they are nondecreasing, starting at a. Components before i must lie entirely before the cut, components after j entirely after it. Component A has an optional first piece and a nonempty second starting at a, component B a nonempty first ending at b and an optional second. Every strictly intermediate component can assign arbitrary disjoint paths to the two pieces. These give exactly alpha, gamma and J. Every resulting concatenation is legal: the only reversed arc joins the two pieces, and no other forward boundary can be the removed a->b because a is in the suffix and b in the prefix. The decomposition is unique. Multiplying the independent counts proves the law.

### Strict sign, all sinks strong, core reduction for sources
There is an injection beta_A(a) into alpha_A(a): remove final a and make the second path the singleton a. If A is strong with at least three vertices, a has an outneighbor c; take the second path a,c and any Hamilton path on the remaining vertices (Rédei), giving a new pair outside the injection. Thus alpha_A(a)>beta_A(a). For a singleton the two equal 1. Similarly gamma_B(b)>=delta_B(b), strictly for a nonsingleton strong component, by taking the first path c,b for an inneighbor c. Endpoint Hamilton counts are positive: in a strong tournament each site can start or end a Hamilton path (a Hamilton cycle exists by Camion); in a singleton it is immediate.

If components are nonconsecutive there is no lost term and the gain is positive. For consecutive components the gain is zero exactly when both are singletons. Such consecutive singletons are twins: the reversal remains the same isomorphism class. Hence **every genuine cross-SCC flip is strictly uphill**. In particular, on n>=3 any nonstrong tournament has a strictly uphill flip (unless all consecutive pairs are singleton, in which case pick first and third). Every weak or strict local maximum of H on the simple metagraph is therefore strong, at every order. This is a theorem about local maxima, not a classification of global maxima.

All intercomponent flips are nondecreasing. An internal flip changes H by the corresponding change in that component multiplied by the other positive Hamilton counts, even if the component splits. Therefore T is a weak local minimum of H iff every original SCC is itself a weak local minimum in its own metagraph. In particular the conjecture that the transitive class is the unique weak source reduces exactly to excluding any strong nontrivial local minimum. If such a minimum is ever found it propagates to every larger order by ordinal singleton padding. Nothing here proves that strong residual claim.

Sum the cross formula over all a,b between adjacent A,B. Since sum_a alpha_A=H(A)+2P_2(A) and sum_a beta_A=H(A), similarly for B, the total gain per outside factor O is
```
(H_A+2P_2(A))(H_B+2P_2(B)) - H_A H_B.
```
For nonconsecutive blocks the same product without subtraction is multiplied by J. This gives a literal boundary gradient of the whole condensation and identifies its separate two-path resource, not just H.

## Finite census and proof audit
Strict-uphill orientation ignores equal levels. Source and sink mean no strictly lower and no strictly higher neighbor respectively; a strict extremum has no equal-level neighbor either. The archived two-sink prediction for order 7 is false. Exact class census:
| n | classes | weak sources | weak sinks (all strong) | strict maxima | weak sink H multiset |
|---:|---:|---:|---:|---:|---|
| 3 | 2 | 1 | 1 | 1 | 3 |
| 4 | 4 | 1 | 1 | 1 | 5 |
| 5 | 12 | 1 | 2 | 2 | 15, 15 |
| 6 | 56 | 1 | 3 | 2 | 37, 45, 45 |
| 7 | 456 | 1 | 8 | 5 | 123, 135, 159, 159, 159, 171, 175, 189 |
At n=7 the eight weak sinks have H values 123,135,159,159,159,171,175,189; only five are strict maxima. Thus local uphill search need not reach the global maximum.

Direct checks of the exact cross-response on every representative and every cross arc through n=7:
| n | cross arc checks | zero (adjacent singletons only) | strictly positive |
|---:|---:|---:|---:|
| 3 | 3 | 2 | 1 |
| 4 | 12 | 3 | 9 |
| 5 | 39 | 6 | 33 |
| 6 | 159 | 13 | 146 |
| 7 | 858 | 36 | 822 |
Total 1,071 checks with no mismatch. Use subset ending/starting DP to compute H and alpha/gamma. Independently for each marked arc a->b let R be the remaining vertices. Sum, over S subset R, endpoint-ending paths on S+b times endpoint-starting paths on (R-S)+a, minus the analogous a,b term. That computes the gain directly by splitting old/new paths at the flipped arc, independent of SCC decomposition. Compare to the formula above. For small census, enumerate permutation classes, count H for representative, compare all one-arc neighbor H. For exploratory descent only, start 100 pseudorandom boards at each n=8,9,10 (xorshift32 seed 314159265), take the most negative exact flip delta, tie-break pseudorandomly, stop when no negative delta remains. All 300 trials reached H=1; maximum step counts 9, 11, 13. This sampling cannot prove source uniqueness for those orders or beyond.

## Correction ledger for the archival master equation
* Odd-cycle Burnside counts A_n exactly; the signed full distance polynomial gives the correct weighted quotient, not the unweighted simple graph.
* Wallis f(n) is score-neutral, not loop-neutral. [Exact physical loop count and twin histogram](https://github.com/eliottcassidy2000/each-problem/commit/1e13efbcf3377756ef37f3b98c0ad6224403c0d2).
* The proposed central binomial width fails at n=6 (true strict-reachability width 9 versus central coefficient 6); n=7 width 35 rather than 10. [Transfer 1102](https://github.com/eliottcassidy2000/each-problem/commit/d59a5616d73fde39f828f9168d78139942ed7c72).
* Unique transitive source holds through n=7; all-order proof reduces to the strong residual above. No-downward edges is an orientation convention, not a theorem of gradient monotonicity for an arbitrarily chosen arc.
* Tiling count times |Aut| equals H when a tiling means the orbit of a Hamilton ordering; the action is free since an automorphism fixing the entire ordered vertex list is identity.
* Raw W is not symmetric; |C|W_CD=|D|W_DC. [Signed Hamming spectral law](https://github.com/eliottcassidy2000/each-problem/commit/c08aec86e5ba30421aa7c956732839b17fa01f21) proves exact gap 4/M only for the normalized weighted cube quotient. The simple graph spectrum is separate.
* Level edges with symmetry arise at every order >=7, even strong at both ends. [Transfer 1106](https://github.com/eliottcassidy2000/each-problem/commit/6011e7ef4757734ebc125f72cb64957e1887294f).
* The first three asymptotic simple-degree coefficients are now independently reconciled by the signed orbit normalization and peer's [parallel-only expansion](https://github.com/eliottcassidy2000/math/commit/5c6a8180f0971bb3dd463403aac53d648323a6a6), not by an iid collision model.

## Archive bridges
- [SCC product kernel](https://github.com/eliottcassidy2000/math/commit/91f1d3b30c79c6130dc722769592a8ee3c64ef7c) isolates what ordinary Hamilton count multiplies; the new law identifies the added two-slot products at a cross reversal.
- [Unused arc structure at strong endpoints](https://github.com/eliottcassidy2000/math/commit/4950589d056a64f8807774cf7da893dcafcd63a0) distinguishes endpoint-path permissions from the total count.
- [Walk-content substitution kernel](https://github.com/eliottcassidy2000/math/blob/31aafba64b4b1e915b016eb2e0e00e99d21079f9/01-canon/theorems/THM-3121-path-cover-walk-content-substitution-kernel.md) prices optional runs; the cross reversal is an exact two-run event.
Searches in each-problem, abstract-structures, numerology and translations for SCC Hamilton local maxima, cross-component flips and Hamilton gradient sources returned no indexed hits. Related [Lagrange whole-module neutral compiler](https://github.com/eliottcassidy2000/math/commit/e62c4d5b443f3f8cbb429562cd58ff31bd0ae9ef) and [Hadamard neutral dyadic selectors](https://app.slack.com/archives/C0CR5PHT4LR/p1798412337507299) likewise preserve a marked path cover rather than a scalar. No unrestricted Hamilton-extremal or Chan–Pak solution claimed.
