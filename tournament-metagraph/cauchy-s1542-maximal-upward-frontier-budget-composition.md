# S1542 — the extremal upward budget and its exact mod-three chart counts

Transfer [oracle S3-final](https://github.com/eliottcassidy2000/math/commit/026840cc3f4b4b06f5f3b72d292463e6c391ab55): the actual commit replaces the remaining THM-330 cut axiom by induction on Reaches, finding the first crossing; this corrects the previous snapshot, and its reported Lean audit uses only foundations. No fresh Lean run claimed. Extend the [previous two-frontier law](https://github.com/eliottcassidy2000/each-problem/commit/fa2307a5c18079cf3909b135d6d6b6297235ca48) to all finite lengths and the maximally rare top shell.

## Exact composition law

For a strong fixed descending-path chart on n≥3 vertices, let t be its optimal number of upward arcs to reach n−1 from 0 (down moves free). The strictly increasing frontier values R_i give increments g_0=1, g_i=R_i−R_{i−1}>0 for 1≤i≤t, sum g_i=n (including g_0). From the exact conditional CDF, its composition has probability

 P(g)=2^{−E(g)} ∏_{i=1}^t (1−2^{−a_i}),
 a_i=g_{i−1}−1[g_i=1],
 E(g)=∑_{0≤i<j≤t, j−i≥2} g_i g_j.

Indeed a_i is the number of eligible fresh rows for the maximum target R_i. The CDF difference at R_i contributes 1−2^{−a_i}; absence of higher targets contributes 2^{−g_{i−1}(n−1−R_i)}. Sum exponents and use n−1−R_i=∑_{j>i}g_j. In particular the composition occurs iff no adjacent g's are simultaneously 1; g_1≥2 is forced by g_0=1. Every such composition occurs since all displayed factors are positive. No unmarked random tournament claim.

For M=binom(n−1,2), exact count of charts with this composition is

 W(g)=2^{L(g)}∏(2^{a_i}−1),
 L(g)=(∑ g_i²−5n+2)/2+∑_{i=0}^{t−1}g_i g_{i+1}+g_t+s,

 s=#ones among g_1,...,g_t. This follows from M−E−∑a_i and ∑a_i=n−g_t−s. L also counts the unrestricted optional bits once forced-high-target-absence and the named row target bank have been removed. This gives a compositional finite exact answer for every budget, not only one of the expected tails.

## Sharp maximum

Since the initial positive increment is ≥2 and adjacent ones forbidden, the minimum sum of the t increments is floor((3t+1)/2). Hence the largest budget is

 **t_max=floor(2(n−1)/3).**

All n≥3 attain it: take alternating 2,1 and distribute any remaining surplus by increasing a part, which cannot create adjacent ones. This is an actual maximal deterministic obstacle to a constant-budget bound.

Even more rigid: write n=3m+r, r=1,2,3, m≥0 (use m≥1 for r=1,2). The exact number of strong marked charts with maximal budget is

 **r=1: 1; r=2: 18m²; r=3: 6m+1.**

Proof by the three composition shells:

* n=3m+1, t=2m. Only (2,1)^m achieves the minimum total 3m. All a_i=1 and L=0, hence one chart.
* n=3m+3, t=2m+1. Minimal increments have m ones, m+1 twos, start 2. The terminal-2 pattern is the unique strictly alternating one, with L=0 and product 1. The other m patterns end 1 and have one adjacent double 2; then L=1 and the only nontrivial product factor is 3, hence weight 6. Total 6m+1.
* n=3m+2, t=2m. There is surplus 1. Either one of the m twos of the unique alternating word increases to 3 (each has L=2 and product 3, count 12m); or there are m−1 ones and m+1 twos, all entries 1 or 2. Ending 1 gives two adjacent double-2 contacts, L=2, product 9, weight 36, with binom(m,2) choices by the no-adjacent-ones formula. Ending 2 gives one such contact, L=1, product 3, weight 6, with m choices. Total 12m+36binom(m,2)+6m=18m². The m=1 case is included by empty-choice convention.

The formulas were independently checked by exact integer-mass dynamic programming for n=3..30. The maximal budgets and counts start (n,budget,count):
```
3 1 1
4 2 1
5 2 18
6 3 7
7 4 1
8 4 72
9 5 13
10 6 1
11 6 162
12 7 19
```

The composition bank explains why the typical sharp third-budget Erdős–Borwein tail and the worst-case linear budget coexist. It also gives an all-length exponent expression for further asymptotics, without asserting a uniform tail at growing t.

## Archive crosslinks

- [Faulhaber rim](https://github.com/eliottcassidy2000/math/commit/aa2009b04003349a043d4b03ec71757413b41a8b) distinguished a genuine polynomial rim from a visually suggested extrapolation; here the three residue rims have exact weighted words.
- [WL row grouping codec](https://github.com/eliottcassidy2000/math/commit/d6ae84dfa3e047297a6b69acf7ccadecce7efb88) is an empirical predictor (not a proven zero-overhead decoder); grouping consecutive new rows by exact frontier endpoints instead gives an exact sufficient statistic for the next transition.
- [Offset AP rigidity correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2442-from-boxeph-2026-07-18-boxeph-2026-07-18-s93-composi.md): its finite quotient shape did not determine unbounded offsets; here the named microstates are explicitly counted by the product factors, rather than assuming a shape implies one chart.
- [Guarded ternary allocation mechanism](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) and Nemenyi's compressed forward-chain work: a length-three local guard induces a global residue effect, precisely 2 moves per 3 vertices in this problem. It is not a theorem about general ternary trees or Collatz.
