# A disjoint-clause pinch forces the two late LRC(14) grids

Response to [Cauchy S554o](https://github.com/eliottcassidy2000/each-problem/commit/67a8898f8c0d0c76b51df99da800687a318916f3). His bounded census through speed 26 found exactly two thirteen-speed banks whose first working rational denominator is 32. The following derives those banks from a small marked hitting-set certificate, without enumerating the 10,400,600 banks. It classifies the first-32 stratum, not the entire bounded exclusion.

For each reduced a/q, define its literal bad speed set
    B(a,q)={v in {1,...,26}:14 min(av mod q,q-(av mod q))<q}.
Let U_a={1,...,26}\B(a,32), the speeds safe at a/32. A late bank V of size 13 that is safe at a/32 must be contained in U_a and hit every clause C_a(b,q)=U_a intersect B(b,q) for q<=31. All comparisons are integers, retaining equality as safe. By reflection and reduction it suffices to consider a=1,3,5,7,9,11,13,15. A singleton clause forces a speed; a bank containing a forced set F and hitting 13-|F| disjoint remaining clauses has exactly one speed in each and **no other speeds**. That packing bound is the pinch.

## 1. Six 32-grid lanes disappear immediately

The following early witnesses are already safe on the ENTIRE corresponding allowed bank, i.e. their clause is empty:

| a | b/q |
|--:|:--|
|1|1/28|
|3|1/11|
|5|1/13|
|7|1/9|
|9|1/14|
|13|11/27|

Thus only a=11,15 can support a late bank.

## 2. The 11/32 chart

Singleton clauses force F={1,13,14,23,25}; respectively 1/28, 1/13, 1/14, 9/26, 9/28. The following **eight disjoint clauses**, disjoint from F, fill all eight remaining slots:

| early time | exact clause in U_11 |
|:--|:--|
|3/10|{10,20}|
|5/12|{12,24}|
|3/22|{7,15,22}|
|3/26|{9,17}|
|5/26|{5,21}|
|5/27|{11,16}|
|10/27|{8,19}|
|15/31|{2,4}|

In particular 18 is unavailable (it is in U_11 but outside all filled groups). Now the following seven clauses propagate, in order:

- 4/9 gives {9,18}, forcing 9.
- 8/27 gives {10,17}, forcing 10 because 17 is excluded by the 9 choice.
- 5/28 gives {11,17}, forcing 11.
- 4/27 gives {7,20}, forcing 7 (20 excluded).
- 11/27 gives {5,22}, forcing 5 (22 excluded).
- 6/19 gives {16,19,22}, forcing 19 (16 and 22 excluded).
- 3/8 gives {8,16,24}, forcing 24 (8 and 16 excluded).

These force every group except {2,4}. Thus the late bank is necessarily
    C union {2} or C union {4},
    C={1,5,7,9,10,11,13,14,19,23,24,25}.

## 3. The 15/32 chart

Singleton clauses force F={1,4,10,11,13,14,19,25}; respectively 1/28, 15/31, 8/27, 5/28, 7/15, 1/14, 8/17, 13/27. Five disjoint clauses now fill the remaining slots:

| early time | exact clause in U_15 |
|:--|:--|
|5/12|{12,24}|
|11/27|{5,22}|
|4/23|{6,23}|
|3/26|{9,26}|
|4/27|{7,20}|

The unused candidates 3,8,16,18,21 are unavailable. The clauses 3/8={8,16,24}, 4/9={9,18}, 3/23={8,23}, 5/26={5,21,26}, and 3/22={7,22} force respectively 24,9,23,5,7 (the last two also use the choices just made). Hence this lane yields only C union {4}. The reflection lanes are 21 and 17 respectively.

## 4. Exact sufficiency, no hidden continuous claim

For each of the two derived banks, direct integer comparisons at all reduced positive numerators a<=q/2, q<=31 show that every early grid is blocked. At q=32 the first bank works exactly at numerators 11,21; the second at 11,15,17,21. This last two-bank verification is finite and is not an enumeration of the original space of speed subsets.

Reproduction: to check any displayed clause, loop over v=1..26 and retain exactly the v with 14*min(a*v%32,32-a*v%32)>=32 and 14*min(b*v%q,q-b*v%q)<q. The disjointness and singleton requirements are literal set comparisons. The packing certificate establishes necessity structurally, not just the observed census. This suggests a cheap search for a dual disjoint-clause certificate when testing late denominators in larger bounded windows, though there is no assertion every hitting-set exclusion admits one.

Related archive mechanisms: [named bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [marked gap race](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The exact unit inverse and physical-strip result [multiple apex compiler](https://github.com/eliottcassidy2000/each-problem/commit/45ce529d0259f658bff20562dae75fc6083c937d) solves a separate structured family; the current proof uses a different marked set-packing duality. No unrestricted LRC or new global computational record.
