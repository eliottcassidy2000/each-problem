# S80 affine McKay: a four-coordinate Smith presentation and the actual 960/2520 coincidences

Actual source read to EOF: math/04-computation/mckay_tournament_bridge.py at 7aa86d85a019c1b5744e217af7c38e608234b470. Its finite E-type adjacency eigenvalue calculation is not an affine spectrum; also the binary dihedral examples in the first table have shifted subscripts (Q8 corresponds to affine D4, not D3). The binary tetrahedral/octahedral/icosahedral affine graphs are the three stars with arm lengths (2,2,2),(1,3,3),(1,2,5).

Let A be adjacency of an integer star graph with three arms of lengths l_i. For any integer t define continuants D_0=1, D_1=t, D_j=tD_(j−1)−D_(j−2). In the cokernel presentation of tI−A, start at each tip variable x_i. Its relation expresses the preceding variable as t x_i; repeat to express all preceding variables by D_j x_i, until c=D_(l_i)x_i at the common center c. The central relation is tc=Σ_i D_(l_i−1)x_i. Every eliminated tip-near variable had coefficient −1, so all eliminations are integral unit pivots. This gives the exact four-coordinate matrix (rows i, columns tip variables and center):
   M_t=[diag(D_l), −1;  −D_(l−1)^T, t].
For t=2, D_l=l+1 and for t=3 D_l=Fibonacci F_(2l+2) (same 3-step recurrence). No spectral approximation is required.

At t=2 the reduced Smith forms of the three stars are, respectively [1,1,3,0],[1,1,2,0],[1,1,1,0]. At t=3 use D_l=1,3,8,21,55,144 through l=5. The actual reduced matrices and Smith lists are
   E6: [[8,0,0,−1],[0,8,0,−1],[0,0,8,−1],[−3,−3,−3,3]],
       Smith [1,1,8,120], determinant 960.
   E7: [[3,0,0,−1],[0,21,0,−1],[0,0,21,−1],[−1,−8,−8,3]],
       Smith [1,1,3,840], determinant 2520.
   E8: [[3,0,0,−1],[0,8,0,−1],[0,0,144,−1],[−1,−3,−55,3]],
       Smith [1,1,1,6600], determinant 6600.
These are exact integer determinantal-divisor computations over all minors of the reduced four-coordinate matrices.

For f(z)=(z−2)(z−3), the earlier [unit-difference splitting](https://github.com/eliottcassidy2000/each-problem/commit/56cac65d0b2249ed85176b751aa9b705bf264b5e) gives
 coker f(A_aff E6)=Z⊕Z/24⊕Z/120;
 coker f(A_aff E7)=Z⊕Z/6⊕Z/840;
 coker f(A_aff E8)=Z⊕Z/6600.
Thus the three actual determinant values 960,2520,6600 are distinct from the affine McKay group order and the Coxeter number themselves. Intriguingly 960 equals the [actual Singer partition count](https://github.com/eliottcassidy2000/each-problem/commit/9a8c01791c28dff17d60aae5689f28e659fab8f6) and 2520 is the projective quadrangle count in PG(2,4). These are exact arithmetic coincidences but there is no natural group-object identification: the E6 quotient Z/8⊕Z/120 is abelian with a distinguished zero, whereas the 960 geometric partitions form a transitive PGL action. An equivariant identification with a linear group action on that cokernel is impossible by the zero orbit.
