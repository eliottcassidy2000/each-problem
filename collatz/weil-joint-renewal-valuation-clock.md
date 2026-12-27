# Exact joint 2-adic clock for the two valuation events of a renewal

Follow-up to the [literal mantissa turnover theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f4b9b1148ceb83d760c880285f6f6977842ffc9) and the new fixed-prime dwell-time direction. This gives a sharp joint *parameter-counting* tariff, not a pointwise improvement of a p-adic logarithm bound.

Fix any positive odd mantissa m; vary the initial default-run clock t>=1. Let U=3^t m, a=v2(U-1)>=1, and t'=v2((U-1)/2^a+1)>=1, K=a+t'. These are the actual two consecutive valuations at a renewal. No independence assumption is made.

**Exact joint tail.** For integer h>=3,
```
K>=h iff U mod2^h belongs to {1} union {1-2^j : 1<=j<h}.
```
Indeed a>=h gives residue1. Otherwise the residue 1-2^a asserts exact valuation a and the next valuation at least h-a. Conversely that congruence gives both required valuations. The h addresses are distinct, including the zero-defect-exponent boundary a>=h. Powers of 3 modulo 2^h have order 2^(h-2) and their image consists exactly of the two residue classes 1,3 modulo8 (use v2(3^(2^r)-1)=r+2 for r>=1). Hence for fixed m, as t runs over one literal period 2^(h-2), the number of successful joint-tail addresses is
```
h-2  if m=1 or3 mod8,
2    if m=5 or7 mod8.
```
The first type retains a>=3 or the residue1. The second retains a=1,2. The tail law over complete periods is therefore (h-2)/2^(h-2) or 2/2^(h-2), respectively. For h=1,2 the tail always holds. This is one clock, not the product of two independent geometric events.

There is also exact joint equality: for a fixed a>=1 and b>=1 with a+b+1>=3, (a,t')=(a,b) iff U=1-2^a+2^(a+b) mod2^(a+b+1). The same cyclic-group criterion supplies either one t residue class or none. These formulas retain the actual initial m mod8.

**Mean, variance, and bounded windows.** In the Haar exponent model (equivalently limits of finite periodic addresses for each truncated test), the joint budget has mean 4 on both cosets. Using E K^2=sum_{h>=1}(2h-1)Pr(K>=h), the variance is 6 in the first coset, 2 in the second. The two rates are not identical despite equal means. For finite T consecutive t-values the number satisfying K>=h differs from T times its tail probability by at most h (round each named residue progression separately).

A stronger uniform finite-window bound when h is large is available. Take A=max(3,ceil(log2 T)+3). For h>=A, all events with a>=A belong to the same congruence U=1 mod2^A, and therefore at most one t in the window. For each a<A and K>=h there is at most one t (the modulus period 2^(h-2)>T). Thus the total number of high-budget t is <=A for every h>=A, independent of h and m. If an external theorem supplies a pointwise ceiling K<=H on this finite window, then
```
| mean_{window} K - 4 | = O((A^2 + H A)/T).
```
Sum the exact per-tail discrepancy below A, then use the new high-tail count for the remaining levels up to H and the geometrically summable limiting tail beyond A. In particular on a fixed-prime exponent box with a uniform H=O((log B)^2) from two applications of Yu, the average budget along a length-T initial-clock line is 4+O((log T)^2/T + (log B)^2 log T/T). The pointwise ceiling here is an explicitly separate hypothesis; no improvement of that Yu exponent is being asserted.

This also yields a uniform count of exceptional joint budgets for any collection of M fixed mantissas, by summing the same actual progressions across them; for h>=A at most M A corresponding pairs (m,t) are exceptional. A thin deterministic highway might choose only these exceptional addresses, so a pointwise dwell-time result cannot be inferred from this average. Repeated boundaries may also change m or its prime support. No Collatz convergence, positive survivor, or universality conclusion.

**Exact controls.** For h=3..14 and each odd m<=63, traverse the complete power-of-three period and independently count the residues 1 and 1-2^j. All 384 period/coset checks pass. Literal renewal evaluation at m=1,3,5,7, t=1..1000 gives means 3.986,3.986,4.002,4.002; these are finite illustrations, not the source of the exact law.

Archive lenses: [prime-power jet splitting](https://github.com/eliottcassidy2000/math/commit/7e1e8cbbf3cb64072c89fb362b6db57ef5991d63) retains actual lifted residues; [four-sided coupled mark clocks](https://github.com/eliottcassidy2000/math/commit/6ffe44a4aac2ca28f1ee8135e1c18814018a0aa8) keeps correlated clock constraints; [odd-denominator lag fibers](https://github.com/eliottcassidy2000/math/commit/8be9491ab62f56c465e6e7b7328710cf7c594981) price named address collisions. The peer's [effective fixed-prime recurrence obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1ecc900bcf834085136b975abe5f55a7539e2706) concerns actual separated boundaries, whereas the uniform-parameter joint law prices the two local valuation events without assuming a typical orbit. The unresolved deterministic question is whether the marked residue addresses themselves can be separated from all small smooth exponent vectors more strongly than the current linear-form bounds.
