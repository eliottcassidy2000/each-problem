# S6230 — nonpaving real-rooted family from a single rank-two line

The [low-rank paving barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/z123_low_rank_paving_root_barrier_20261127/README.md) leaves nonpaving simplifications at ranks four/five. Here is an unbounded nonpaving family with an exact positivity certificate.

For r=4,5, v≥2 and s≥r−2, M=Tr_{r}(U_{2,v}⊕U_{s,s}) has only negative real zeros in ordinary Z. In fact its gamma discriminant Δ vanishes iff v=2 and s=r−2 (Boolean); the quadratic gamma coefficient is positive iff s>r−2. If s=r−2 it is the direct sum of the line and free block, so the linear gamma coefficient is v−2. For s>r−2, Δ≥28 at r=4 or ≥60 at r=5, with equality only v=2,s=r−1. In particular v≥3 gives a truly nonpaving simple matroid, since the line has a three-element circuit.

Certificate. Define A_0=A_2=1,A_1=v. For every proper rank p<r, W_p=Σ_i A_i binom(s,p−i). For p<q<r let
f_pq=Σ_{0≤i≤j≤2} A_{ij} binom(s,q−j)binom(q−j,p−i),
where A_{ii}=A_i, A_{01}=v,A_{02}=1,A_{12}=v. This counts the literal direct-sum flags; truncation leaves them intact. Set a=W_{r−1}, b=W_{r−2}+f_{r−3,r−1}−f_{r−3,r−2}. Gamma has coefficients 1,a−r,g=b−(r−2)a+r(r−3)/2 and Δ=(a−r)^2−4g. The hyperplane count a≥r by basis closure. Both remaining sign tests are exact Newton polynomials in x=v−2,y=s−(r−2). In the tables each row j gives the coefficients of binom(x,i)binom(y,j), i increasing from zero.

Δ at rank4:
```
0 1 2
28 36 16
172 135 38
297 170 36
252 94 12
110 20 0
20 0 0
```
Δ at rank5:
```
0 1 2
60 63 30
620 473 138
1773 1175 294
2729 1512 324
2570 1100 180
1490 430 40
490 70 0
70 0 0
```
g at rank4:
```
0 0
2 2
3 1
1 0
```
g at rank5:
```
0 0
10 8
20 9
13 3
3 0
```
These tables are recovered by evaluating the displayed binomial flag formulas at the initial rectangle x=0,1,2 and y=0,...,2r−2 for Δ, x=0,1 and y=0,...,r−1 for g, taking successive forward differences along each axis. Degree bounds 2 in x and 2r−2 in y for Δ, 1 and r−1 for g follow at once from the flag sums, so the finite difference certificate is a polynomial identity, not a finite search over matroids. All coefficients nonnegative; first positive entries prove stated strictness and minima. Gamma roots are real negative from nonnegative coefficients and discriminant, and the substitution t/(1+t)^2 lifts them to negative reciprocal roots; any missing gamma degree contributes −1. This is not a general rank-four/five real-rootedness theorem.

Archive lenses: [rank threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/z123_exact_rank_threshold_20261127/README.md), [ordinary Z cycle-rank split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/z123_connected_rank_cycle_interface_20261127/README.md), [rank-six spike](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/z123_rank_six_uniform_spike_20261127/README.md). Compare [Gauss's positive signed Rule90 drift defect](https://github.com/eliottcassidy2000/each-problem/commit/a8997b6ee8f57809794adc4d04615e4f3f082beb): both retain a positive marked register rather than extrapolating from a computed sign. The Newton basis gives positivity on integer parameters, not arbitrary real continuation.
