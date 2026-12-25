# Seven-path residual survives every common nontransitive fiber

The [peer Kemeny amplification](https://github.com/eliottcassidy2000/each-problem/commit/cba17818f73431c70b381b155f98a6ae779daa71) compares two strong founders A=[40,65,67,70,15,30,49], B=[96,73,67,5,15,30,56]. The first aggregate single-path difference after common transitive b-fiber inflation is 8b^5(b−1). The [named return census](https://app.slack.com/archives/C0CR5PHT4LR/p1798197646475809) isolates two separated-revisit families. This note includes adjacent stays as well and extends the exact difference to **every common b-site tournament fiber T**, not necessarily transitive.

Classify every admissible outer word by the restricted-growth string of its equality partition (a label's first occurrence gets the next integer). Allow equal consecutive names (a stay in one physical fiber) or a genuine directed outer edge. At sizes 1,...,5 all restricted-growth counts agree. At six there are two unequal strings, 012304 with signed difference −2 and 012341 with +2; aggregate cancels. At seven the exact complete discrepancy list (including adjacent stays) is:
```
0012304 -2
0012341 +2
0120345 +2
0120314 -2
0122304 -2
0122341 +2
0123004 -2
0123014 -2
0123042 -6
0123044 -2
0123405 +5
0123452 +4
0123453 -2
0123412 +2
0123415 +4
0123411 +2
0123441 +2
0123451 -5
0123304 -2
0123341 +2
0123425 +2
0112304 -2
0112341 +2
0123145 -2
0123143 +2
0123024 -2
```
For a common b-site physical fiber, the weight of each named outer word is a product of counts on T indexed by its equality and run pattern; it is independent of which outer labels were chosen. Thus every equal pattern contribution cancels across founders, even if T has arbitrary internal arcs.

Every *unequal* pattern at 6 or 7 has either no stay, or exactly one run of length 2 and all other runs of length 1. For a fiber with total occupancy m, if every run is singleton there are (b)_m assignments. If exactly one run is a pair, exactly half of the (b)_m injections realize its required directed arc, by exchanging the two assigned vertices. This does not depend on T at all. Hence the complete unequal-pattern weights are identical to the transitive-fiber weights.

Grouping these patterns by occupancy, with half-weight per single two-run, leaves at seven coefficient +8 on (2,1,1,1,1,1), −8 on (2,2,1,1,1), zero on (3,1,1,1,1). The first two surviving groups consist exclusively of separated revisits. Thus for every common T,
```
P_7(A[T])−P_7(B[T]) = 8[(b)_2 b^5−(b)_2² b^3]=8 b^5(b−1).
```
All smaller single-path totals still agree. The Kemeny cost gap remains b² by the one-per-fiber sampling lower bound and consecutive-block optimum, while the identical internal costs 7K(T) cancel (placing each fiber in its own optimal ranking). Strongness and spectral equality are as in the peer's general-fiber resolvent argument. This does not settle exact equality of the full literal path-cycle register at quadratic Kemeny separation.

Replay: for each of the two 7-label outmask arrays, recursively append any equal label or out-neighbor until length n, n=1,...,7; canonicalize by first-occurrence map, tabulate and subtract. Distinct admissible pattern counts for A by length are 1,2,4,9,24,75,265. This distinguishes the masked length-six difference from the first nonzero unmarked path-total difference. 
