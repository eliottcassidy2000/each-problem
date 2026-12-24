# Exact total variation on the torus flux window and its optimal loop observer

Archive [S272 spectral and Wilson controls](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/spectral_loops/PROOFS.md) proves the two-sheet Z2 torus single-loop law. Here obtain the exact joint-window error and characterize which observed Wilson loop families retain all of it. This is a two-dimensional finite abelian model, not four-dimensional nonabelian Wilson confinement.

Let F plaquettes have independent signs B_i with mean q in (0,1) under product law P. The torus law T is P conditioned on product of all F signs = +1. For any fixed inspected set J of K plaquettes, write C=prod_(i in J)B_i. Then the exact marginal likelihood is
```
dT_J/dP_J = (1+q^(F-K) C)/(1+q^F).
```
This follows by integrating the parity indicator over all uninspected signs. Consequently
```
TV(T_J,P_J)= q^(F-K)(1-q^(2K))/(2(1+q^F)).
```
Indeed E|C-q^K|=1-q^(2K), by the two possible values of C and its mean q^K. This is also the total variation of the single read C itself: the likelihood depends on no other named sign. Thus the product over J is the optimal one-bit test for the entire difference of the two joint measures. In particular for fixed q and K→infinity, the full-window convergence holds iff F-K→infinity. At fixed K the error has the exact complement factor. The special case K=F shows an extensive set cannot simply be modeled as independent.

**Arbitrary loop menu.** Suppose the selected contractible Wilson loops have face fillings S_1,...,S_r contained in J, with union exactly J, and let Y_j=prod_(i in S_j)B_i. Work over F2 and let V be the row span of their incidence vectors in F2^J. Then
```
TV(T_Y,P_Y) <= TV(T_J,P_J),
```
with equality for K>0 **iff** the full union indicator 1_J lies in V. Indeed the signed likelihood difference has sign of C, since q^K is strictly between0 and1. Passing to Y replaces it by its conditional expectation; equality in the L1 triangle inequality occurs precisely when each fiber of Y has one sign C. Every sign vector has positive P probability, so this is exactly that C is a function of the linear parity map. Such a function exists iff its defining linear functional annihilates the kernel, equivalently 1_J is in row span. Thus a physical XOR of named loop outputs is the optimal decoder exactly when its face-filling vector is the full union. If not, there is strict information loss even with the full observed joint law.

For quantitative bounds when the span condition fails, Fourier-transform on the r-dimensional sign group (or compress to independent rows). The character corresponding to v in V has mean under P q^wt(v), and under T has mean (q^wt(v)+q^(F-wt(v)))/(1+q^F). Difference is
`Delta(v)=q^(F-wt(v))(1-q^(2wt(v)))/(1+q^F).`
Every difference is nonnegative. Test each character to obtain lower bound max_v Delta(v)/2; Fourier inversion and uniform Parseval give upper bound (sum_(v in V) Delta(v)^2)^1/2 /2, also capped by the union-window TV above. These bounds retain the weight spectrum of the actual binary filling code; count of loops and individual areas alone need not determine it.

For disjoint filling blocks, the union vector is the sum of all rows, so the optimum is attained even if each block contains arbitrarily many internal unobserved plaquettes. More generally overlaps can hide union parity: S1={1,2}, S2={2,3} span only even-weight vectors, so the three-face union read is unavailable and the inequality is strict. Noncontractible loops and toron degrees of freedom need the additional relative H¹ register from the source; they are not encoded by these face-fillings.

Three roots: S257 matching seam's named mod-two incidence, S269 multiport colour tomography (complete versus incomplete query bank), S271 labelled/class positive mixture. The proof uses precisely a one-bit global constraint and its named row-span decoder, not a free-field or Wilson area-law assertion at other dimensions or groups.
