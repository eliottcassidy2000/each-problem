# Third trace defect at all orders, no regression

Archive index 84: [Opus S29](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2) extracted w_2 at n=9 by regression. The [S27 tanh transform](https://github.com/eliottcassidy2000/each-problem/commit/bc3d3b1ed8963f8dbe3761881ac195ac8026d4a8) proves this coefficient universally and explains the apparent penalty hierarchy.

Let n>=7, use half-skew normalization S=(A−Aᵀ)/2. Let W(r) be total weighted Hamilton paths, equal to transfer trace for odd n. Let Q_d be the weighted defect histogram of odd-cycle packs, with each cycle contributing weight 2, defect d=covered sites minus cycle count.
```
Q_0=1,
Q_2=2c3,
Q_4=2c5+4 b33,
Q_6=2c7+4 b35+8 a3,
```
where c_j counts directed j-cycles, b_ij disjoint pairs of cycles of respective lengths (unordered if equal), and a3 counts disjoint triangle triples.

Put L=n−6. From W(r)=Σ_d (n−d)! Q_d [z^(n−d)] G(z)/(1−rG(z)), G(z)=2tanh(z/2), the coefficient r^(n−7) is Σ_{j=0..3} (n−2j)! Q_(2j) b_(3−j), with
```
b0=1
b1=−L/12
b2=L/120 + L(L−1)/288
b3=−17L/20160 − L(L−1)/1440 − L(L−1)(L−2)/10368.
```
This is the first four terms of (G(z)/z)^L: choose one cubic, one quintic, one septic, or products of these in distinct labeled factors. Valid for both parities of n, with the trace interpretation only at odd n. In particular n=9, L=3, gives exactly
```
w_2=462 c3−60 c5+12 c7−120 b33+24 b35+48 a3−2640.
```
The integer factors and all n extension follow directly from the formal series, not from fitting; the general formula also specifies noninteger weighted coefficients when present (e.g. n=7).

At n=9 the constant term W(0) is
```
31−(17/4)Q2+Q4−Q6/2+Q8.
```
The ordinary H=W(1/2)=1+Q2+Q4+Q6+Q8, so
```
H−W(0)=−30+(21/4)Q2+(3/2)Q6.
```
In particular the apparent penalty ignores Q4 and Q8 altogether; it can be negative (transitive tournament has H=1, W(0)=31). It is a signed contrast, not a nonnegative structural repair cost.

## Replay
12 sampled tournaments at each n=7,9,11. Independently enumerate all directed cycles of lengths 3,5,7 fixing their least vertex, and count literal disjoint pairs and triples. Independently compute coefficient r^(n−7) by subset endpoint dynamic programming on weighted arcs 2r+S_sign, then divide by 2^(n−1). Compare to the displayed formula (rational denominators only, exactly representable after multiplying by 2^(n−1)). 36 coefficient comparisons; sample triples of (n,Q0..6,value): (7,[1,22,74,18],−5/4), (9,[1,48,490,1038],−24), (11,[1,80,1732,11330],−5700). The all-n derivation is independent of sampling.

## Archive lenses
[Directed overlap cluster expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) likewise weights named supports before taking scalar traces, but this is disjoint packing rather than connected overlapping cycles. [Hypergeometric Hankel reversal](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/01-canon/theorems/THM-3056-product-gamma-reciprocal-hypergeometric-and-hankel-reversal.md) suggests a formal series inversion instead of a regression. [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) keeps binomial multiplicities. [Four-cycle trace correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) links the preceding coefficient to score registers. No determination of distinct named cycle configurations or Hamilton extremum follows.

Next: exploit the full defect transform to characterize distinct boards with identical weighted Hamilton polynomial but different odd-cycle independence polynomial.
