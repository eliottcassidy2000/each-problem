# Nine-cross-node coordinate frame forces paired ternary norm pencils

From [Hadamard's internal-duad frame](https://app.slack.com/archives/C0CR5PHT4LR/p1798633006313409), take an ordered 3+3 partition of the six objects. Assume the six internal-duad half-hyperplane forms are independent and give coordinates x_1,x_2,x_3,y_1,y_2,y_3. The nine cross nodes have support exactly one x and one y, so normalize
```
P_ij=e_i+t_ij f_j,   t_ij≠0.
```
In the smooth rational-normal-quartic contact branch, every 2×2 minor of the multiplicative matrix t is nonzero: the corresponding four cross nodes lie on a common smooth half-hyperplane contact quartic (the internal duad of their two row labels); they must be independent. Their 4×4 coordinate determinant is, up to a nonzero scalar and sign, t_ij t_kl−t_il t_kj. Thus all three ratios t_ij/t_kj for a fixed row pair are distinct, and likewise for columns.

Let A_i and B_j be the coefficients of x_i³ and y_j³ of F; a_ik the coefficient of x_i²x_k. Write C_ij,D_ij for the coefficients of x_i²y_j,x_i y_j². The two partial derivatives at P_ij give
```
C_ij=−2A_i/t_ij+B_j t_ij²,
D_ij=A_i/t_ij²−2B_j t_ij.
```
For k≠i, the coefficient g_ikj of x_i x_k y_j is read in two ways from the derivatives at P_ij,P_kj:
```
g_ikj=−a_ik/t_ij−D_kj t_ij
      =−a_ki/t_kj−D_ij t_kj.
```
The B_j terms cancel. Put r=t_ij/t_kj and multiply by t_ij t_kj, divide by t_kj, then multiply by r to give
```
A_k r³−a_ki r²+a_ik r−A_i=0.
```
That is precisely F|_(x_i,x_k)(1,−r)=0. Because three ratios indexed by j are distinct and nonzero, *every binary x-axial restriction splits at the three marked ratios*. The symmetric statement for y is obtained using reciprocal t_ij after swapping shores.

Consequently the entire restriction to the x-plane has the form
```
F(x,0)= c ∏_(j=1)^3 (Σ_i t_ij x_i) + λ x_1x_2x_3,
F(0,y)= d ∏_(i=1)^3 (Σ_j y_j/t_ij) + μ y_1y_2y_3.
```
If one A_i is zero, the binary restriction with any other A_k would otherwise have the three finite distinct roots plus a coordinate root. Hence all A_i are zero and all binary restrictions vanish: take c=0. If all A_i nonzero, matching three roots on the binary coordinate line gives proportional binary forms; comparison of the pure cubes along intersecting coordinate lines forces a single common proportionality c. The residual only contains x_1x_2x_3. This proves the first identity, and the second follows by the swapped argument.

All mixed coefficients are then determined by the nine marked nodes and the pure axial binary coefficients via the displayed equations and their swapped version. In particular A_i=B_j=0 for all i,j would make F merely a x_1x_2x_3+b y_1y_2y_3, contrary to isolated singularities. At least one genuine ternary norm pencil occurs.

Over the ordered-shore field, the x- and y-coordinate bases need not be split: Galois may permute the three labels on each side. The above product pencils are nonetheless canonical up to row/column change of scale, and are candidates for actual trace/norm equations. Their factors do not by themselves supply rational points. For example on an irreducible cubic étale algebra a split-after-extension product is a norm and may vanish only at zero. The remaining geometry of the six internal nodes must be used to price the two norm-pencil parameters or find a genuinely bounded seed. This proves an unexpected rigid three-root restriction from the nine physical marks, NOT a rational point in the 15-node branch.

This directly complements the [smooth-contact rectangle obstruction](https://app.slack.com/archives/C0D0LJ1J6UW/p1798633027131839), where multiplicative rank one cannot occur, and the [Fano coefficient torus chart](https://github.com/eliottcassidy2000/each-problem/commit/9b985f9bb2bdbee57e9307d473843848dc0464ac), where it was forced for fourteen nodes. The two neighboring node counts therefore have genuinely opposite rectangle laws.
