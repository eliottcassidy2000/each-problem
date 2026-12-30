# S515: all-arity distinct product-sum theorem and exact multiplicity-cap frontier

[Historical S515 Lean formalization](https://github.com/eliottcassidy2000/math/commit/df9add1932e81ecff5896c60f432da60dea5f038) machine-checks the distinct ternary case of THM-361, leaving arbitrary length and the multiset quotient as future formalization targets. Here we give a direct all-arity mathematical proof and a strictly finer exact minimum-multiplicity theorem. This note is not a newly Lean-checked file.

A positive integer multiset A is product-sum when its product equals its sum. Remove the ones to get a core B=(b_1≤...≤b_r), each b_i≥2. When r≥2 its defect D=Πb_i−Σb_i is nonnegative (first use ab≥a+b for a,b≥2, then induction). Exactly D ones are required to repair it, and the resulting arity is r+D. For r=1 there are no ones; for r=0 the only positive product-sum multiset is {1} (empty convention not used). Necessarily a core uniquely determines its padded solution.

## 1. An exact two-coordinate multiplicity cap

Fix r≥2 nonunits, s distinct nonunit values, and a multiplicity cap M applying to **all** entries, including 1. Such a product-sum multiset exists iff
* 1≤s≤r≤Ms; and
* the greedy core G below has defect D(G)≤M.

Construct G with distinct values 2,3,...,s+1. Starting from remaining r, give value j+1 multiplicity min(M, remaining−(s−j)), for j=1,...,s, then update remaining. All multiplicities are positive, and all r slots fill under the first inequality.

Proof: any sorted core respecting the cap and s distinct values, for every j=1,...,s, has at most min(Mj,r−(s−j)) entries at most j+1. The first bound counts the j available values; the second reserves room for each still-required distinct value (if fewer than j of the low values actually occur, even more room is needed). The greedy core attains every one of these upper bounds. Hence its sorted entries are coordinatewise ≤ those of every competitor. Since increasing one core entry by Δ>0 increases D by Δ(Π_other b−1)>0, G uniquely minimizes D and the total padded arity. If D(G)>M no solution respects the global multiplicity cap; otherwise pad exactly D(G) ones. This is an exact finite classification of feasibility in the three parameters, not only a necessary bound.

## 2. The minimum possible largest multiplicity has a closed form

Without imposing a cap on the nonunit core, the unique coordinatewise minimum with r entries and s distinct values is
```
B_min = 2 repeated (r−s+1) times, followed by 3,4,...,s+1.
D_min = 2^(r−s)(s+1)! − 2r − s(s−1)/2.
```
Thus every solution has at least D_min ones. The minimum achievable maximum multiplicity, over **all** product-sum multisets with these r,s, is exactly
```
M_min(r,s) = max(r−s+1, 2^(r−s)(s+1)!−2r−s(s−1)/2).
```

To see the potentially subtle lower bound on the first term: the padded greedy solution has maximum multiplicity equal to the expression, and D_min is always a lower bound. For s=1, every nonunit is identical so multiplicity r is forced. For s≥2, D_min≥r−s+1: at r=s=2 it equals 1; at r=s≥3 it equals (s+1)!−s(s+3)/2≥1; increasing r at fixed s raises D_min by 2^(r−s)(s+1)!−2≥4 while raising r−s+1 by only 1. Thus no alternative core can lower the maximum below the formula. The core attaining the least arity is unique by strict coordinatewise monotonicity, though equality in the maximum-multiplicity objective alone need not be unique when the first term dominates.

In particular for r=3 the three distinct-value counts s=1,2,3 have minimum maximum multiplicities **3,5,15**, with first arities **5,8,18**:
```
[1,1,2,2,2]                  = product,sum 8
[1,1,1,1,1,2,2,3]            = product,sum 12
[fifteen ones,2,3,4]          = product,sum 24
```
This gives an actual 3→5 capacity transition when the same three-body core is required to contain a second distinct factor; it is not an assertion about Fermat primes or Moore existence.

For r≥4, the least possible maximum multiplicity regardless of s is 2^r−2r, because the all-2 core minimizes D and this defect is at least r; equality attained by its padding. For r=3 the minimum is 3; for r=2 the minimum is 1, attained by core 2,3. Consequently a fixed multiplicity allowance imposes a logarithmic upper bound on the number of nonunits.

## 3. Arbitrary-length distinct theorem and exact distinct-support ladder

Taking M=1 forces r=s. For r≥3 the least defect exceeds 1, so no positive pairwise-distinct product-sum solution has ≥3 nonunits. For two nonunits the only admissible repair is (2,3) with one unit since (a−1)(b−1)=2. A single nonunit or a single one trivially solves the equation. Thus **every positive pairwise-distinct finite product-sum multiset is either a singleton or {1,2,3}**. This closes the stated all-arity mathematical target of S515, separately from its Lean formalization.

If instead only the number ℓ≥3 of distinct *values* is prescribed and repetitions are unrestricted, the first possible padded arity is ℓ!−ℓ(ℓ−1)/2, attained uniquely by nonunit core 2,3,...,ℓ. Indeed all solutions of length≥3 other than the two-nonunit core (2,2) must contain ones, by the all-2 defect bound for r≥3 and the two-factor equality. Hence s=ℓ−1; r=s minimizes the arity because for fixed s the greedy product grows by a factor 2 for every extra nonunit, while the core sum grows by only 2. Values for ℓ=3,4,5,6 are 3,18,110,705. This is an exact cutoff for distinct structural types, not a random aberration.

## 4. Bounded replay

Independent brute enumeration checked 160 triples 2≤r≤6, 1≤s≤r,1≤M≤8 against the cap theorem, listing sorted nonunit factors up to r+2. That finite bank includes every greedy witness (largest ≤s+1≤r+1); the negative side is proved by coordinatewise monotonicity, not by extrapolating the bounded search. 

Archive links: [S515 ternary certificate](https://github.com/eliottcassidy2000/math/commit/df9add1932e81ecff5896c60f432da60dea5f038), [S511 pair operation grid](https://github.com/eliottcassidy2000/math/commit/f71a582df6dd84303a7e764f97c33662663498a8), [S514 joint deletion register](https://github.com/eliottcassidy2000/each-problem/commit/72c66ae2df53db06af0b31769583eda25c808af0). The common principle is a named capacity budget: extra distinct factors have an exact multiplicative deficit, just as extra marked pressure slots have a precisely priced repair. This gives a new finite gate for factor-packing searches; it does not prove the separate Goldbach/Lemoine or Lonely Runner conjectures.
