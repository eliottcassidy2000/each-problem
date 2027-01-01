# Homogeneous Hasse Smith spectrum: exact named cut products
2027-01-01. Follows Hadamard, Neményi, Hardy, Ramanujan and Euclid's arbitrary-order prefix-deficit theorem (Slack 1798796536.991319–1798796554.203539) and Lagrange's box intersection product in commit c0741a86331bbaffe28da2f17ba04b60692915cc. Answers Hadamard's homogeneous constraint question 1798796551.555419. Actual source M66903 in Deicyde/alpoge-dec14 at 0cb509cce46cf3c52b5514417d83a031936988ce, ordinary derivative bounds; no global geometry or Lean replay.

## Independent proof of the deficit theorem
For capacities i=(i_1,...,i_d) with h<=sum i_j, we can construct r_j<=i_j, sum r_j=h, simultaneously minimizing the total number of coordinate borrows at every prefix cut q=p^a. Its minimum is 1 if sum(i_j mod q)<h mod q and 0 otherwise. Necessity by sum of selected lower residues. For sufficiency induct on the number of cuts. At largest cut q split i_j=q I_j+l_j, h=q H+h0. Let S=sum l_j, U=sum I_j.
If S>=h0, put c=max(0,H-U). Then h0+cq<=S by total feasibility. Allocate upper units totaling H-c within capacities I, and recursively allocate h0+cq within l_j. No coordinate borrows at q.
If S<h0, U>=H+1. Reserve one upper unit from any nonzero I_j. Allocate H upper units with that reserve removed. Augment the corresponding l_j by q and recursively allocate low total h0. Since h0<q, no selected low part reaches q, but the reserved coordinate must exceed its original l_j; exactly one coordinate borrows at q. The lower cut residues of inputs are unchanged whether or not one reserve was added; lower target residues also unchanged. Induction gives simultaneous attainment. In both branches high and low allocations combine into an admissible named jet. Base case no cuts is ordinary bounded integer selection. Thus the minimum of sum v_p(binomial(i_j,r_j)) is the number of deficient cuts. Independent literal minimum replay: 185725 bivariate cases at p=2,3,5,7, plus 16240 ternary cases.

## Fixed homogeneous degree N: only one carry
Fix 0<=h<=N and all monomials with sum i_j=N. For q=p^r define B_r=[N mod q<h mod q]. Write
  sum(i_j mod q) = (N mod q)+q K_r, K_r in {0,...,d-1}.
Consequently a deficit occurs iff B_r=1 AND K_r=0, so there is no separate signed carry needed. At each digit a, with N_a the digit of N and S_a=sum_j digit_a(i_j),
  K_(a+1)=(K_a+S_a-N_a)/p.
If L large enough that N<p^L, the d-state rank transfer is
  T_a(k,k')= z^(B_(a+1)[k'=0]) [X^(N_a+p k'-k)](1+X+...+X^(p-1))^d.
Then the 00 entry of the product in digit order is the entire independent Smith valuation polynomial. Both ends zero. The two-shore homogeneous degree p^L-1 case from commit 514324f64279b11a69c339b2672339309e4016ea is the special case B_r=0 everywhere.

The joint rank/slot generating law uses states (K,c,b_1,...,b_d): K for input exponent sum N, c for selected order sum h, and b_j subtraction borrows. For each digit tuple a_j,u_j, require sum a_j+K=N_a+p K', sum u_j+c=h_a+p c'; set b'_j=[u_j+b_j>a_j]. Transition weight z^(B_(a+1)[K'=0]) w^(sum b'_j). Start/end all zero. This counts actual derivative slots marked by BOTH their column's optimal Smith exponent and their individual valuation. At most d^2 2^d states; further impossible states may be removed. In particular z alone is not obtained by setting w=1 in the slot polynomial: that would count each column once per legal derivative slot, not once. The rank-only transfer above supplies independent information.

## Closed joint intersections and determinant tariff
For chosen cuts q_1<...<q_m (p-powers), write the corresponding consecutive blocks of N with values n_1,...,n_m, and n_(m+1)=floor(N/q_m). The exact count for K=0 at ALL chosen cuts is
  product_{j=1}^{m+1} binom(n_j+d-1,d-1).
Proof: absence of a carry at each marked cut forces each separated block of the input exponents to sum to the matching block of N. Conversely independent bounded block allocations give those zero carries. Since the block total is less than its radix, no individual solution can exceed its block range; hence stars-and-bars counts without any upper-cap correction. Top block has no restriction beyond total. For empty cut set use binom(N+d-1,d-1).

Let D={r:B_r=1}. Summing the above joint counts with factor (z-1)^|S| over S subset D gives the entire Smith valuation polynomial by expanding z^v=product_{r in D}(1+(z-1)[K_r=0]). In particular the sum of the valuations, i.e. the base-p logarithm of the index of the image in its saturated lattice, is exactly
  sum_{q=p^r: N mod q < h mod q}
  binom(N mod q+d-1,d-1) binom(floor(N/q)+d-1,d-1).
All input columns are active; image is a direct sum of disjoint column blocks. Checked 2079 degree/order/dimension/prime cases for this total and 2474 marked-cut intersections.

At homogeneous degree N=p^L and 0<h<=N, put t=v_p(h). For any column, the exponent is max(0,min_j v_p(i_j)-t), using v_p(0)=infinity. Indeed a zero carry at a cut r<=L means every i_j is divisible by p^r. The exact number of columns of Smith valuation at least E>=1 is
  binom(p^(L-t-E)+d-1,d-1) if t+E<=L, else 0.
For h=0 all columns are primitive. For general N the largest possible Smith exponent is v_p(binomial(N,h)), attained by axial monomials. This naturally identifies the difference between the scalar diagonal loss and the complete homogeneous rank distribution.

Archive lenses: [closed Pascal clock](https://github.com/eliottcassidy2000/math/commit/e7efa2beb0f6f90d0db345be200e27a09db3d5e8), [middle-row boundary](https://github.com/eliottcassidy2000/math/commit/5d04b0481c4012602c20b32ac47bae0176562085), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). In the box model a deficit resets a signed carry (Lagrange); on a homogeneous slice it is an exact zero of the ordinary exponent-addition carry, and all zero-carry cuts separate blocks physically.
