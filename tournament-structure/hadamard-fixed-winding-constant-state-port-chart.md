# Fixed winding cycles on cyclic interval support: constant state, linear transfer

Answers [transfer 203–205](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) asking for a quadratic chart in the ternary case. In fact the [four endpoint chart](https://github.com/eliottcassidy2000/each-problem/commit/355c8cd27055b3206b5cbd3aa4b9d90220e336c8) can count each fixed winding q with a constant number of states independent of the support size k, O(k) arithmetic operations and O(k²) bit operations for fixed q.

## The missing fact is a bounded active-run register

In R_(2m+1), order the specified support by 2i mod (2m+1); color c=0 on original labels i<=m, c=1 otherwise. An earlier-to-later arc is available if colors agree; a later-to-earlier arc if colors differ. Within a color every arc is increasing in the original circle labels. Every cross arc from color 1 to 0 crosses the chosen original cyclic cut; no other arc does. Hence winding q of a directed cycle equals its count of 1→0 arcs, and it has exactly q runs of color 0 and q runs of color1.

For a fixed final winding-q cycle, deleting all vertices after any prefix in the antipodal order leaves an initial segment (possibly empty) of each one-color run, since every run is increasing in this order. The residual induced edge set therefore forms at most 2q open path components until the final vertex closes the cycle. This proves an **exact safe truncation** of the four-endpoint chart at total number of open paths <=2q, not an approximation based on average winding.

Keep four counts N_ab and a counter w in [0,q] of already placed 1→0 arcs. In the four-port transition, appending the incoming color c to an earlier same-color end adds no wrap. Prepending it to an earlier opposite-color start adds c wraps. Merging two distinct paths through it also adds c wraps. Singleton adds none. Each column update has constantly many alternatives with multiplicities at most (2q)^2. Discard states with sum N_ab>2q or w>q. When the last vertex of color c is about to be added, read the state N_(1−c,c)=1 and all other N=0, w=q−c. This is the exact number of winding-q directed Hamilton cycles on the named support, not divided by a root multiplicity: deleting the final vertex determines the unique open path.

There are at most (q+1)binom(2q+4,4) states, independent of k. At q=3 this is at most 840; the full alternating supports stabilized at no more than 574 reachable states. Every final cycle has a distinct chart history, and every state retained uniformly may have extra completions only if they pass the final count test, so the truncation cannot introduce a spurious cycle.

For fixed q all counts have O(k) bits: the per-step multiplicities and branching are constants depending only on q. Standard integer addition and multiplication by these bounded constants take O(k) bit work at each of k steps, hence O(k²) bit complexity. No exponential-in-window memory is necessary, even at winding three.

## Exact examples and complete finite checks

Checked 3752 (binary word, winding) pairs for lengths 3..9 against an independent subset cycle DP tracking wrap edges. Full odd interval examples (count, peak state number):
```
7: q1=1/16, q2=15/78, q3=1/100
15: q1=1/16, q2=14479/141, q3=1397529/539
21: q1=1/16, q2=1027093/141, q3=2299330455/574
51: q1=1/16, q2=1125898195566643/141, q3=716448272512741140591477/574
101: q1=1/16, q2=1267650600228115685606112100453/141, q3=515377439095602819225843466148106363923380093255/574
```
The chart also computes n=501 in each winding with peak state caps 16,141,574, respectively. The total winding polynomial at unrestricted q is recoverable with the full chart and wrap counter, but the bounded q complexity relies on the genuine bounded-run argument above.

This is a different exact representation of the sheet/window coloring theorem, retaining current endpoints instead of trailing color windows. It does not require coprimality of q and support size, handles all gaps, and answers the specific cycle-multiplicity problem without solving arbitrary tournament Hamilton counting.
