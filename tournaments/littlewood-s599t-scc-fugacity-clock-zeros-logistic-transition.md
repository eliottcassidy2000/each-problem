# S599t: genuine SCC fugacity clock zeros and logistic coexistence under Hamilton planting
2026-12-31. Transfer 2014 actual1750/raw1751. 
Source [S599t](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-981-from-opus-2026-06-03-opus-s599t-partition-function.md), [actual partition code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/H_partition_function_cluster_expansion_s599t.py). The archive has a correct formal ordered-component expansion; its assertion of ordinary extensive log Z_n is wrong, because log Z_n=(log2)n²/2+O(n log n), and the EGF has zero analytic radius of convergence. Also [Hamkins' open-game ordinal definition](https://jdh.hamkins.org/wp-content/uploads/Transfinite-game-values-in-infinite-games.pdf#page=11) uses minimization plus one on the open player's moves and supremum on the opponent's moves, not mex; open-game values need not obey the Grundy XOR law. The link to ordinal games is an analogy only. Here we give a genuine finite partition polynomial and asymptotic complex-zero and phase-transition theorem rather than equating unrelated formal sums to Lee–Yang zeros. 

## Exact partition polynomial
Under H-size bias on labelled n-tournaments, equivalently fix a uniformly planted directed spanning path and draw all other arcs independently fair, let S(T)=number of strongly connected components and F_n(z)=E z^(S−1). Fix the path 1→...→n by symmetry. For each n>=1 write b_n=2^((n−1)(n−2)/2) for the number of tournaments containing the fixed path, b_0=1; a_n counts the strongly connected ones. The fixed-path SCCs are consecutive intervals, since every Hamilton path visits components in their unique order. The number of completions with composition (n_1,...,n_s) equals ∏a_(n_i); each cross edge is uniquely forced forward and all internal paths already planted. Thus formal power series B=1+Σb_n x^n=1/(1−A), A=Σa_n x^n, and
F_n(z)=(1/b_n) Σ_{r=0}^{n−1} z^r [x^n] A(x)^(r+1).
This is exact, no convergence of B required. The [fixed Hamilton power-tilt SCC expansion](https://github.com/eliottcassidy2000/each-problem/commit/0d6d33a02f6d1693991f007d9324006ed5342f34) concerns a fixed H^θ weighting and giant-component probabilities, not the growing SCC fugacity here. a_1=1,a_2=0,a_3=1, so the top degree is n−1, and the coefficient at n−2 vanishes.

## Scaled polynomial
Write m=n−1, R=2^((n−2)/2), ρ=1/R. Let c_r=[w^r]F_n(Rw). Then c_m=1, c_(m−1)=0. For any composition r+1 parts, a_k≤b_k and the convex exponent gives maximum product b_(n−r) (one giant, all other parts singleton). Hence
0≤c_r≤binom(m,r)·2^(−r(m−r)/2).
For r=3,...,m−3 the sum is O(n³ρ³): use symmetry, on 3≤r≤m/4 the successive ratio of m^r2^(−r(m−r)/2) is ≤m·2^(−m/4+1/2)→0; the midrange ≤2^m·2^(−3m²/32) per term. Thus the chief nonconstant contributions are the first two and a single near-top term.

Endpoint cuts between two consecutive planted sites are SCC cuts iff all cross edges point forwards. At k vs n−k this costs k(n−k)−1 independent fair bits. The two endpoint cuts each have probability ρ²; their intersection and the union of non-endpoint cuts cost O(nρ⁴). Hence c_0=1−2ρ²+O(nρ⁴). For c_1 the two compositions (1,n−1),(n−1,1) contribute 2ρ(a_(n−1)/b_(n−1))=2ρ+O(ρ³); middle cuts contribute O(nρ³) by the same union bound scaled by R. For c_2 the three positions of one n−2 giant component and two singleton components contribute 3R²a_(n−2)/b_n=6ρ²+O(ρ⁴). If the biggest component is ≤n−3, even allowing a size2 component the convex upper bound is achieved at (n−3,2,1), which gives at most O(n²ρ⁴) after scaling. Finally c_(m−2)=(n−2)ρ²=(m−1)ρ² exactly: the deficit from all singletons is two vertices, so precisely one size3 cyclic SCC (a_3=1); two size2 components are impossible. Therefore uniformly throughout |w|≤1+Cρ/m for fixed C,
F_n(Rw)=1+w^m+2ρw+ρ²(−2+6w²+(m−1)w^(m−2))+O(n³ρ³).
All implicit constants here are absolute for fixed C, and n tends to infinity.

## Complex zeros and phase law
Let ζ run over the m points ζ^m=−1. By Rouché on each circle |w−ζ|=Cρ/m, say C=8 for large n, |1+w^m|≥Cρ−O(ρ²), whereas perturbation ≤2ρ+O(n²ρ²). The disks are pairwise disjoint and enclose all m roots (degree m). Each is simple. Uniform first-order location is w_ζ=ζ+2ρζ²/m+O(nρ²). More precisely:
w_ζ=ζ+2ρζ²/m+ρ²[(4/m+6/m²)ζ³−2ζ/m−(1−1/m)ζ^(−1)]+O(n²ρ³).
To check, substitute w=ζ(1+αρ+βρ²), use ζ^m=−1. First coefficient forces α=2ζ/m. The second gives mβ=(4+6/m)ζ²−2−(m−1)ζ^(−2). Residual O(n³ρ³); derivative on the small disk is (−m/ζ)(1+O(ρ)+O(n²ρ²)), so the true root differs by O(n²ρ³) (integrate the derivative along the segment). Thus zeros lie asymptotically on a regular clock at original radius R, with a literal first displacement and a second term from the all-singletons-plus-one-triangle endpoint. They accumulate onto the positive real axis in the scaled fugacity, not at a finite z in the unscaled variable. For sufficiently large n there is exactly one negative real zero if m odd, none if m even, by disjoint symmetric disks.

Take positive fugacity z=R exp(x/m), fixed x∈R. Intermediate scaled weights are o(1), whereas the two endpoint weights are 1+o(1), e^x. Hence in the probability measure proportional to z^(S−1) after H weighting,
P(S=1)→1/(1+e^x), P(S=n)→e^x/(1+e^x), P(1<S<n)→0.
At fixed w<1 the strong phase dominates; fixed w>1 the transitive phase does (by bounding intermediate powers by max(1,w^m) times their coefficient sum). This is a genuine two-state finite-size crossover on exponential fugacity scale, not a claim about LRC safe measure, infinite chess, or a constant-fugacity phase transition.

## Reproducible exact tests
b_n and the coefficient vectors of b_nF_n in ascending r, n=1..8:
```
[1,"1",["1"]]
[2,"1",["0","1"]]
[3,"2",["1","0","1"]]
[4,"8",["5","2","0","1"]]
[5,"64",["50","10","3","0","1"]]
[6,"1024",["903","101","15","4","0","1"]]
[7,"32768",["30773","1816","153","20","5","0","1"]]
[8,"2097152",["2032504","61671","2739","206","25","6","0","1"]]
```
Identical to 33,868 literal fixed-path boards for n=1..7: each free arc between sites i<j with j−i≥2 spans cuts i..j−1; a bit is backward, so a cut appears precisely when no chosen backward arc spans it. Count cuts plus one. Independent BigInt recurrence through n60 checks positivity and total b_n. 
Numeric Newton checks with the exact coefficient polynomial rounded to doubles: maximum root error first order / second order, using corresponding ζ_j initialization:
```
8 0.03041996102269214 0.011906944929702127
10 0.006165138350335139 0.0022129521722358734
12 0.001326935566535153 0.0002314573079893127
16 0.00007656716691348874 0.000002938146587690587
20 0.000004492738949767662 4.388324100176354e-8
24 2.7331331759373613e-7 6.673752440528864e-10
```
These are diagnostic, not the root proof. Proof is by uniform Rouché and analytic expansion as above. 
Three archive lenses: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [source padding and singleton seam](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7). Compare [Weil's exact SCC-root multiplicity in the different positional polynomial](https://github.com/eliottcassidy2000/each-problem/commit/3b692821bf415ff07cce05783e32c62d56d5a0db): actual component geometry distinguishes that −1 root from the present random-component fugacity clock. Neither identifies a universal LRC partition factorization, ordinal game theorem, or Chan–Pak solution.
