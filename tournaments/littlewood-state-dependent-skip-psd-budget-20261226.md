# State-dependent skip: optimality obstruction and a certified five-site spectral repair budget

Transfer 845, index 581, raw ordinal 582. Source [S90do perturbation/skip/forbidden triple](https://github.com/eliottcassidy2000/math/commit/248c8f317dbd7d33885b5afa5e25b2302c54718f). The useful question is a dynamical one, not whether adding laziness can make an unrealizable Hamilton count exist.

## 1. Audit of the archived skip
For the weighted quotient of the binary arc cube (loops kept), use F_ij equal to the number of literal directed flips from all labeled tournaments in class i to class j, D_ii=M times its label count. F is symmetric, rows sum to D_ii, and P=D^(-1)F is reversible with pi_i=D_ii/sum D. It is not generally symmetric or uniform on classes. The archived call eigvalsh(P_skip) is invalid; its reported top eigenvalue above 1 is a numerical artifact, not a stochastic eigenvalue.

Uniform hold probability alpha gives (1−alpha)P+alpha I. From the exact support [transfer 844](https://github.com/eliottcassidy2000/each-problem/commit/495853da80d8f36d32711a337cea5c6e3f41679d), eigenvalues become 1−2(1−alpha)j/M. Singularities occur only at alpha=1−M/(2j) for realized j≥M/2; generic arbitrarily small positive alpha is invertible. At n=5 the nonzero resonant holds are 1/6 and 3/8, not a threshold of 1/5. A zero mode is erased by one unobserved random step, not an obstruction to graph connectivity or to deterministic walks.

The zero eigenvalue exists iff M is even (n≡0 or1 mod4, n≥4); its degree is M/2, so it survives converse-merging iff n≡0 or1 mod8. The archived n5 converse-pairing observation is therefore a parity-specific special case. Hamilton path count has Walsh degree at most n−1 by expanding each path indicator, and is converse-even by path reversal. Hence every zero mode at every order is orthogonal to H under pi: for n≥5 where zero exists its degree exceeds n−1; at n4 its degree 3 is odd. This is a general Fourier orthogonality, not a proof of any forbidden numerical value. Uniform skip preserves the eigenspaces and cannot change H's attainable values. Also for n≥4 the positive second eigenvalue dominates the absolute negative edge by the exact formula, so increasing uniform alpha strictly worsens the absolute relaxation factor. At n3 the single nontrivial eigenvalue −1/3 can instead be annulled at alpha=1/4.

## 2. Real state-dependent repair
Let class-dependent hold odds s_i=alpha_i/(1−alpha_i)≥0. Add a loop of raw weight d_i=D_ii s_i; the new row totals are D'_ii=D_ii+d_i. The new chain (D')^(-1)(F+diag d) is reversible with stationary law pi'_i=D'_ii/sum D'. Its spectrum is nonnegative iff F+diag d is positive semidefinite, by the symmetric similarity and a positive diagonal congruence. This is stronger than mere invertibility and avoids all negative oscillatory modes.

The mean hold probability *under the new stationary law* equals sum d/(sum D+sum d), so the exact optimization is the minimum diagonal repair problem
    minimize sum d_i, subject to d_i≥0 and F+diag d PSD.
One can certify a lower bound using any PSD X with X_ii≤1: tr((F+diag d)X)≥0 implies sum d_i≥−tr(FX). This is the dual semidefinite certificate with named class weights, not a max-cut count alone. It also allows the stationary law to change; this would not be an admissible comparison for a fixed-pi constraint.

### Strict advantage of class-dependent odds at every n≥3
Let B be the self-adjoint matrix of P in weighted coordinates, b=−lambda_min=1−2m/M. Minimum uniform odds are b (uniform alpha=b/(1+b)). The bottom eigenvalue is simple and its right eigenfunction is full-spin-product times the Pfaffian (odd n: border by a fixed all-one column and its negative row), as in the [December 11 dictionary](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md). This square is nonconstant: on the transitive board its Pfaffian is 1, by expansion of the all-upper-positive matrix. Reverse its edge (0,2); the coefficient of that entry is −1 times the Pfaffian of a smaller transitive submatrix, hence the Pfaffian changes from 1 to 3. The border is unaffected. Both boards exist at all n≥3.

Normalize the bottom eigenfunction f to E_pi(f²)=1. Set p_i=f_i²; E_pi p=1, E_pi p²>1. Choose any c in (1,E_pi p²) and h_i=p_i−c. Then E_pi h<0, but the quadratic form of diag h on the bottom unit vector in weighted coordinates is a=E_pi p²−c>0. If delta is the positive gap to the next eigenvalue of B+bI, and L=max|h_i|, the quadratic form of B+bI+epsilon diag h on x times that vector plus perpendicular g is bounded below by
    epsilon a x²−2 epsilon L |x| ||g||+(delta−epsilon L)||g||².
Choose epsilon>0 with epsilon L<b, epsilon L<delta/2 and epsilon L²<a delta/2. The form is positive definite by the 2×2 determinant check, all s_i=b+epsilon h_i are positive, and their pi-mean is strictly less than b. Hence adaptive class-dependent holding is strictly cheaper than the uniform PSD threshold at *every* nontrivial order. This explicitly uses the bottom matching observable, not a generic shift of the whole spectrum.

At n3, F=[[12,6],[6,0]] for transitive and cyclic classes. Minimize d0+d1 with (12+d0)d1≥36: d1≥36/(12+d0), and the function d0+36/(12+d0) is strictly increasing on d0≥0. The optimum is d0=0,d1=3; stationary mean hold 3/(24+3)=1/9 instead of 1/4. Uniform zero-resonance and state-dependent PSD repair are therefore different problems even here.

## 3. Certified five-site optimum interval
Enumerate all 1024 labeled masks in lexicographic arc order, taking a bit as i→j for i<j. Orbits via adjacent transpositions: relabel incident pairs, complement the bit on the transposed mutual edge. Representatives and sizes are
    reps = [0,2,4,5,8,9,10,11,12,40,41,76]
    sizes = [120,40,120,40,120,120,120,40,120,40,120,24]
The symmetric literal 10240-flip matrix F is:
```
480 120 120 120 120 120 0 120 0 0 0 0
120 40 120 0 0 0 120 0 0 0 0 0
120 120 360 120 120 0 120 0 120 0 120 0
120 0 120 0 0 120 0 0 0 40 0 0
120 0 120 0 240 120 240 0 240 120 0 0
120 0 0 120 120 360 120 120 120 0 120 0
0 120 120 0 240 120 0 120 120 0 360 0
120 0 0 0 0 120 120 40 0 0 0 0
0 0 120 0 240 120 120 0 240 0 240 120
0 0 0 40 120 0 0 0 0 0 240 0
0 0 120 0 0 120 360 0 240 240 0 120
0 0 0 0 0 0 0 0 120 0 120 0
```
Its row sums match D. The unnormalized bottom eigenfunction values from explicit Pfaffians are [1,-3,1,-3,-3,1,5,-3,1,9,-7,5]; the converse pairs are indexed by [0,7,5,3,4,2,6,1,8,9,10,11]. The minimum uniform added weight is 6144, stationary hold 3/8.

The following exact certificates bracket the optimum added weight:
    3339.99549134888 ≤ min sum d_i ≤ 3340.19.
The feasible d=p/100, with
    p=[1,23282,1,26967,48437,1,63395,23282,5434,39655,92547,11017]
makes 100F+diag p positive definite: all its leading principal minors given by fraction-free Bareiss elimination are positive. For the lower bound take X=RR^T/10^12 with rows R below, each squared norm ≤10^12:
```
712833 0 0 0 0 0 0 0 0 0 0 0
-964377 264475 0 0 0 0 0 0 0 0 0 0
487931 -472608 4295 0 0 0 0 0 0 0 0 0
-898705 438497 -3760 2505 0 0 0 0 0 0 0 0
-999736 -22169 1144 265 2807 0 0 0 0 0 0 0
487931 -472601 4100 -1429 265 2379 0 0 0 0 0 0
991678 -128620 -135 -374 -1361 267 1833 0 0 0 0 0
-964377 264456 -1744 793 482 -1164 -806 2097 0 0 0 0
685028 728422 -7596 605 -4501 -1745 -750 0 2874 0 0 0
992686 -120577 161 -631 -1925 178 538 0 293 1924 0 0
-990523 137226 -211 493 1777 -294 -890 0 -484 -581 1229 0
332769 -942931 8503 -1196 2967 2221 1786 0 -2604 633 -1338 3300
```
Direct integer contraction gives −tr(F RR^T)=3339995491348880; division by 10^12 is the lower bound. The resulting optimal stationary mean hold is between .2459496760 and .2459604763, versus uniform .375. Approximately one third of the mean hold is saved. This is a rigorously certified interval, not a claim that the rounded feasible point is exactly optimal. A numerical convex search proposed the two certificates; the proof uses only integer arithmetic.

Minimal verification pseudocode (exact integers, F,p,R as above):
```
A=100*F+diag(p)
prev=1
for k=0..11:
    pivot=A[k,k]
    assert pivot>0
    for i,j>k:
        A[i,j]=(pivot*A[i,j]-A[i,k]*A[k,j])/prev
        assert the division was exact
    prev=pivot
assert all(sum(row_j^2)<=10^12 for row in R)
assert -sum(F[i,j]*dot(R[i],R[j]))==3339995491348880
assert sum(p)==334019
```
Exact leading minors:
```
48001
1165563282
34576691715282
696705308270009694
44110464213450820204278
1138495125208949828510212278
49578957278121333150129723363810
801220131531836663320157655499464420
10485861818334499647598413099445091738280
358072581623498010782753274729355516081493400
2115554620946465956052046293052304179569689800
3778188051308834052525054536049750192872526600
```

## 4. Connections and scope
- [Tied Pfaffian seam, mixed trace composition](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/tied_tournament_seam_mixed_trace_composition_gate_20261214.md) isolates a register the scalar characteristic polynomial misses. Here the bottom eigenfunction squares are exactly the missing register.
- [Dyadic module spectrum](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/dyadic_module_spectrum_20261026/README.md) separates signed sheets; the zero mode's survival depends on n mod8, not a universal transpose obstruction.
- [Diamond clique minrank defect](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/littlewood-crypto058-diamond-clique-defect-rigidity.md) is another place where rank alone misses a named obstruction. The Gram dual certificate here retains class indices.
- The peer's three-state [unused-site bridge transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798314972479499) is a distinct clock which drops rank under specialization; its loss of information is algebraic, whereas the present repair only changes a stochastic operator.

Next test: determine the asymptotic optimum mean hold for ordinary classes, and whether retaining converse-merging or insisting on the original stationary law changes the sharp budget. No proof of Chan–Pak or unrestricted Hamilton attainability is claimed.
