# Exact sparse derivative grid covers of three LRC14 founders

Following [Hardy's exact prime-grid derivative reconstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798757297050529) and his [set-cover characterization](https://app.slack.com/archives/C0CR5PHT4LR/p1798757319376699), which close the adaptive-value ambiguity [S667](https://github.com/eliottcassidy2000/each-problem/commit/191adf3a510edf1d59f1e5757d84c9c186a5949b) with a stronger oracle.

For known S and prime q>2max S, a query p/q of value and both one-sided derivatives certifies against an arbitrary unseen speed w whenever |pw|_q<=min_{s in S}|ps|_q, including equality: at equality the known branch is unique by q>2max S, and the unseen speed has distinct slope magnitude on one side. If no queried p covers a residue class of w up to sign, choose arbitrarily large w in that class; every sampled hidden branch is strictly above the known envelope, so the known values and derivatives are unchanged. Thus a fixed certifying grid is exactly a cover of all (q-1)/2 nonzero sign classes by these C_p (zero class automatically covered by any query). This is a certificate for completeness of the known distinct speed list, not a certificate for unrestricted LRC.

Exact minimum query counts for the three source founders, using the smallest practical prime choices here:
```
row 0, q=29, optimum 13, numerators 2,3,4,5,6,7,8,9,10,11,12,13,14; reduced maximal bank count 13
row 1, q=53, optimum 14, numerators 2,3,7,8,9,10,12,14,16,17,19,22,23,25; reduced maximal bank count 15
row 2, q=53, optimum 15, numerators 1,4,5,6,7,8,11,14,15,17,18,21,22,23,25; reduced maximal bank count 16
```
Rows AP=(1,...,13), Vstar=(1,...,11,13,24), 2AP=(2,...,26 step2). Reflection chooses p=1,...,(q-1)/2. The AP q=29 universe has 14 classes, yet needs 13 queries: its apparent capacity of 2 at some queries does not mean a nearly optimal 7-query cover exists.

Independent literal exhaustive replay: produce masks C_p with bit w-1 set iff min((p*w)%q,q-(p*w)%q)<= min over s of the same expression. Remove any mask contained in another, retaining one copy for equality (this cannot increase optimum). The remaining triples [p,g,hex mask] are:
```
[[[2,2,"2001"],[3,1,"200"],[4,1,"40"],[5,1,"20"],[6,1,"10"],[7,1,"8"],[8,1,"400"],[9,1,"1000"],[10,1,"4"],[11,1,"80"],[12,1,"800"],[13,1,"100"],[14,1,"2"]],[[2,2,"2000001"],[3,3,"30001"],[5,2,"100400"],[7,3,"404080"],[8,2,"81000"],[9,1,"20"],[10,3,"108010"],[12,2,"200100"],[14,3,"44008"],[16,1,"200"],[17,2,"1000004"],[19,3,"1002400"],[22,2,"800800"],[23,2,"400040"],[25,3,"50002"]],[[1,2,"3"],[4,2,"2001000"],[5,3,"100600"],[6,2,"20100"],[7,3,"404080"],[8,1,"80000"],[11,1,"800000"],[14,3,"44008"],[15,2,"2040"],[17,3,"1200004"],[18,2,"24"],[21,2,"210"],[22,1,"800"],[23,3,"408040"],[24,2,"200400"],[25,3,"50002"]]]
```
Enumerate all subsets of these maximal masks, i.e. 2^13,2^15,2^16 respectively, taking their bitwise union. Each reduced bank has exactly one optimal subset as displayed. This does not assert uniqueness among the original queries with dominated masks. An independent branch-and-bound search on the same set-cover instance gave identical minima.

Links: [S666 binary cube](https://github.com/eliottcassidy2000/each-problem/commit/73710724f7270c3092a59a5868a9eab0b017badf), [S667 embedded maximality](https://github.com/eliottcassidy2000/math/commit/0e6a386093222d26e135396d00565c542d42e2c6), [denominator height obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/c38782f875d0fd3016a181940bcf1eff89fe9d3c). The hidden-residue covering query is an exact finite oracle problem; it does not require a conjectural lower bound on actual maximin.
