# Opus 2026-11-09 S88: bivariate tight-word census, exact binomial mixtures and variance

Cauchy chronological rotation 95/5413. Source [S88 closeout](https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578), [THM-5021 five-state trim automaton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5021-tight-colourings-as-a-markov-chain.md) and [THM-5020 all-order word law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5020-word-law-for-tight-lines-at-every-order.md). The historical unweighted word counts and Jordan spectrum are credited. This extends them to the full marked packing-split distribution, not merely a count of tight words.

Write L=3k−s (s=0,1,2), n=L+2, P(A),P(B) the two greedy 3-separated packing numbers, tight iff sum=k. Count both first letters. Let P_(k,s)(y)=sum over tight words y^P(A). Then:
```
P_(k,0) = (1+y)^k.
P_(k,1) = (1+y)^k + 2(k−1)y(1+y)^(k−2).
P_(k,2) = (1+y)^k + (7k−8)y(1+y)^(k−2)
                    +2(k−2)(k−3)y²(1+y)^(k−4).
```
The s=1 formula holds k≥2, s=2 k≥4; the obvious zero-coefficient terms can be omitted for smaller k, with k=1 giving 1+y. For every eligible k, setting y=1 recovers the precise historical totals. Both packing numbers are read off because P(B)=k−P(A). This is an exact count of named triple words, not all lines realizing each word.

## Weighted trim automaton proof

Use THM-5021's state (s_A,s_B,E), distances capped at3 and prefix excess E≤1. Greedy selection of a 1 now multiplies by y; other letters multiply by1. In the live order (3,3,0),(3,1,1),(3,2,1),(1,3,1),(2,3,1), enumerating each of the eight three-letter blocks gives weighted transfer
```
T(y)= [1+y  y 2y y 2y]
      [0    1 0  y y ]
      [0    0 1  0 y ]
      [0    1 1  y 0 ]
      [0    0 1  0 y ].
```
The discarded dead state (3,3,1) cannot finish tight at the block boundary or after one or two further letters (the first letter picks a new element and leaves E=1; a second letter cannot drop it). This is why trimming remains valid in the weighted setting.

Let v_r=(a,b,c,d,e) be the row state after r blocks starting (1,0,0,0,0), and put A=1+y, B=b+d, C=c+e. Then a=A^r and
```
B_(r+1)=2y a_r+A B_r,        B_r=2yr A^(r−1).
d_r+y b_r = y a_r+2y B_(r−1)   for r≥1.
C_(r+1)=4y a_r+A C_r+d_r+y b_r.
```
With C_1=4y, solve by induction:
```
C_r=(5r−1)y A^(r−1)+2y²(r−1)(r−2) A^(r−3),  r≥1,
```
omitting zero-coefficient terms. Exact terminal weight columns for zero, one, two remaining letters are respectively (1,0,0,0,0), (A,1,1,1,1), (A,1,0,1,0). Therefore at r=k−1, the residual one-letter case s=2 is A·a+B+C, residual two-letter case s=1 is A·a+B. The zero-slack case is a_k. Substitution gives all three formulas; direct initial words handle k=1. This is a symbolic finite-state proof, not a fit to unweighted data.

## Exact sampling law and variance

Uniform named tight words induce a MIXTURE of binomial distributions: each term y^i(1+y)^(k−2i) corresponds to i+Bin(k−2i,1/2), weighted by its total mass. In particular every term has mean k/2, so the mean is exactly k/2. The exact variances are
```
s=0: k/4;
s=1: k/4 − (k−1)/(2(k+1));
s=2: k/4 − (k²+2k−2)/(k²+9k−2).
```
For s=2 the three mixture weights are 8/(k²+9k−2), (14k−16)/(k²+9k−2), (k−2)(k−3)/(k²+9k−2). The largest-defect binomial component overwhelmingly dominates: its mass tends to1 but its variance is k/4−1. Consequently the centered standardized split is asymptotically Gaussian in all three slack regimes by the ordinary binomial CLT. For sufficiently large k both parity classes of P(A) are exactly equinumerous because these polynomials all vanish at y=−1. This is a different measure from uniform actual tilings, converse classes, or distinct H; a word multiplicity correction is still needed for those.

Controls: an independent integer DP tracking separate greedy counts (not the weighted polynomial formulas) enumerated distributions through k=10 for s=1,2. For k=10 the s=1 coefficients are 1,28,189,624,1218,1512,1218,624,189,28,1; s=2 gives 1,72,653,2528,5362,6832,5362,2528,653,72,1. The symbolic recurrence supplies the all-k proof.

## Crosswalk

* S87 [junction bijection](https://github.com/eliottcassidy2000/each-problem/commit/49c7ad852b606d219ce179e2e924cfa1db526193) counts the named marked-boundary subfamily by its split. This formula counts every tight word, with zero, one or two free slack marks.
* S220 [conditioned binary chamber mass](https://github.com/eliottcassidy2000/each-problem/commit/9c5978026effb87fe266c24d1e4080c0aac292c0) and S227 program decoder distinguish the named-word measure from scalar support. The present binomial mixture is exact only in its own named ensemble.
* KPS S17 [attachment Walsh moments](https://github.com/eliottcassidy2000/each-problem/commit/82ac61223cde247b5f55ffd31a1ebee01be4f39c) shows why keeping the linear and quadratic coefficients of a measure matters. Here the full bivariate polynomial gives the variance defect that erased counts cannot supply.
* Peer [S250 fixed switching Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/1ce73f7e673164df02fbd9eb1287235b01f6bb16) and [S438 score-fiber measure gap](https://github.com/eliottcassidy2000/each-problem/commit/42207659fc0fac213fec15ea5dbd081bbe559911) use different sampling ensembles. The precise mixture here cannot be imported into them without checking actual run-window line multiplicities.

Next: derive weighting by the count of actual framed tilings above each tight triple word, and tackle the blue both-odd non-tight pair gaps. No global Chan–Pak result is claimed.
