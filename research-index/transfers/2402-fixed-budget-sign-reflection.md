# Fixed-cardinality reflection: exact sign-average and two-observer law
Transfer 2402. Source https://github.com/eliottcassidy2000/math/commit/dce0520ca9b046b2dc4bde98b556b7a8990223ff, S20 Route 3 v3. The archive's E -> E union (-E) coverage monotonicity follows from inclusion, hence spends extra clocks and cannot directly prove fixed-cardinality extremality. There is instead an exact fixed-budget reflection law for randomly oriented absolute clocks.

Fix odd P=2m+1, distinct positive absolute clocks E={e_1,...,e_n}, and anchor 0. Independently choose one sign per clock; each resulting configuration has exactly n+1 clocks. Ignore the finite sector walls, which have measure zero. At physical x the positive labels j_i=floor(P{e_i x}); a minus sign sends j_i to P-1-j_i. The orbits are the anchor pair {0,P-1}, the m-1 internal pairs {r,P-1-r}, r=1,...,m-1, and middle singleton m. Write c_r for numbers of clocks whose absolute label is in orbit r.

Full cover is possible at that x precisely if c_0>=1, c_r>=2 for 0<r<m, and c_m>=1. The exact fraction of sign words achieving it is
F(c)=(1-2^{-c_0}) prod_{r=1}^{m-1}(1-2^{1-c_r})
when c_m>=1 and all lower bounds hold, zero otherwise. The proof simply counts independent sign choices on the disjoint named orbit groups: for the anchored pair, only the nonanchor sector is needed; for every interior pair both choices must occur; middle signs irrelevant. Integration gives the exact mean of all 2^n sign configurations from only the orbit counts of the unsigned chart, rather than doing 2^n separate interval integrations. This is a genuine fixed-cardinality read, distinct from enlarging E by its negatives.

## Sharp universal pointwise optimum
If n<P-1 no cover is possible at any x. Otherwise let slack s=n-(P-1) and write s=mq+t, 0<=t<m. The sharp local maximum of F is
(1-2^{-(q+1)})^{m-t}(1-2^{-(q+2)})^t.
Proof: take c_m=1 (extra clocks there never increase F), start anchor count1 and internal count2, and allocate s extra clocks among m effective factors. Each factor becomes 1-2^{-(1+e)}. The ratio of consecutive factor values is strictly decreasing with e, so moving a unit from any surplus at least two greater to the smaller increases the product. Equalize the allocations. The local maximum is physically attainable on an interval for some clock bank: pick a rational x=1/L with L a sufficiently large multiple of P, choose required numbers of distinct positive integers strictly within the corresponding label intervals modulo L, include 1 in the anchor sector and extend around x. This does NOT imply a global mean attaining the local bound; all x must use the same clocks.

For P=7, k=n+1=8..13, these pointwise ceilings are 3/16,9/32,27/64,63/128,147/256,343/512. In particular k8 only one clock is spare; allocating it to the middle gives 1/8, allocating to any paired orbit gives 3/16.

## Exact pair of sign contexts
Fix a named flip set T; count simultaneous full cover of sigma and sigma xor T for uniformly random sigma. In orbit r let b_r count flipped clocks. The simultaneous success probability still factors over orbit groups, with middle indicator and:
- Anchor group: 1-2^{-c0} if b0=0, otherwise 1-2^{1-c0}; the two forbidden constant assignments coincide iff none flipped.
- Interior group r: 1-2^{1-cr} if b_r=0 or cr; otherwise 1-2^{2-cr}; two forbidden constants for each assignment coincide iff all or none are flipped, and otherwise there are four distinct forbidden words.
For infeasible original counts joint probability zero. This is exact: when an interior orbit has exactly two clocks, flipping just one makes simultaneous success impossible. The local sign-word autocorrelation therefore depends on the marked orbit flip counts, not just the number of flipped clocks. It can be integrated over the unsigned chart as well. This connects literal signed contexts with the higher-order overlap program; there is no independence assertion between different x or unconditional sign events.

## Exact finite bank
All primitive anchored positive banks inside [0,14] with k=8..13 (9892 total) were scanned using only orbit counts. Result: consecutive absolute clocks uniquely maximize the sign-average for k8 and k9, but NOT k10 onward. Unique winners and exact mean:
| k | positive speed bank | mean |
|--:|--|--:|
|8|1..7|67/672|
|9|1..8|2641/15680|
|10|1..8,10|9335/37632|
|11|1..8,10,14|39999/125440|
|12|1..8,10,11,14|3251719/8279040|
|13|1..10,12,14|1042037/2257920|
For comparison consecutive means at k10..13: 65603/282240,174913/564480,680549/1774080,2837581/6209280. These are fixed-order averaged-sign statistics, not the unsigned full-cover comparison. Exact sign count checked on 10,318 physical intervals for P=3,5,7,9 and 1,540 paired sign contexts. The scanned max for k13 uses 1..10 inclusive as stated, omitted 11 and13. All bounded winners unique; no unrestricted mean extremality.

Links: 2397 named marginal hierarchy, 2398 minimum-mass Boolean quartic, 2401 marked half-sector dilation. The latter maps sector measures under integer scaling; here signed contexts act by complement inside physical reflection orbits, preserving the clock budget. The old S20 higher odd-cycle trace-to-simple-cycle shortcut is not used (see earlier connected overlap-graph correction); no full Lonely Runner, Hamilton extremum, or general symmetrization theorem follows.
