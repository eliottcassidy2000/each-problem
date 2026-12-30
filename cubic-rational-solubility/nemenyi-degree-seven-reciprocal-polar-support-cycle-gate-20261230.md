# Degree-seven tangent gate with reciprocal polar zeros: exact cycle criterion

2026-12-30. A sufficient native descent gate with a complete universal-determinant characterization **on the reciprocal support branch**. No assertion about finding a gate-positive point on every cubic.

Take a supplied closed point of degree seven on a rational homogeneous cubic F, with homogeneous representative p whose coordinates span its degree-seven residue field E. Label the conjugate representatives p_i. Write T for the symmetric trilinear polar form (F(x)=T(x,x,x)) and A_ij=T(p_i,p_i,p_j), so A_ii=0. For independent x_i define

    M_ii=0, M_ij=A_ij/(x_i-x_j).

Assume nonzero status is reciprocal: A_ij≠0 iff A_ji≠0. Denote the simple undirected support graph G and edge ratios r_ij=A_ij/A_ji on its edges.

**Theorem.** det M vanishes identically as a rational function if and only if G is diagonally balanceable, meaning there exist nonzero w_i with w_i A_ij=w_j A_ji for every pair. Equivalently every support-cycle ratio product r_ij r_jk ... r_li equals one.

This is the exact extension from the fully nonzero seven-sheet tangent criterion to reciprocal polar zeros. If balanced, every primitive parameter gives the native tangent kernel and the degree-four residual converter below. An unbalanced graph need not rule out individual good primitive parameters, except in the single-heptagon case, where no primitive parameter works for this particular determinant gate.

## 1. Galois support and pole extraction

The transitive Galois action has order divisible by seven, so contains a 7-cycle. Label by Z/7 in that order. Zero status is preserved by Galois transport even if representatives were rescaled. The support is thus a union of the three unoriented step-pair orbits ±1,±2,±3. Cases: empty, a seven-cycle, complement of a seven-cycle, or K7. This uses actual prime-degree transitivity, not a classification of general seven-vertex graphs.

Whenever ij is a support edge, the coefficient of the double pole at x_i=x_j in det M is, up to sign, A_ij A_ji times det of the complementary principal matrix. Only the transpositions i↔j contribute to this coefficient; all other denominators are regular at a generic such identification. Two disjoint double-pole extractions likewise isolate the complementary three-by-three determinant. For a support triangle this determinant is zero iff the product of the two directed A triples agrees, equivalently the triangle ratio product is one.

Diagonal balance always suffices: diag(w) M is skew-symmetric of odd order. Necessity is checked in each support type below.

## 2. Empty and single-cycle supports

The empty case is immediate. With a single unoriented step, G is the seven-cycle because seven is prime. Every nonzero determinant term must cover all seven vertices. Two-cycles cannot cover an odd number of vertices; the only longer support cycle is the full seven-cycle. Thus precisely the two opposite Hamilton orientations contribute. Their denominators differ by sign, and the permutation sign is the same. Up to overall sign, the determinant is

    (prod_i A_(i,i+s) - prod_i A_(i+s,i))
       / prod_i (x_i-x_(i+s)).

The universal determinant gate is exactly the named seven-cycle balance. In the unbalanced case this expression is nonzero at **every** distinct parameter tuple, so searching over primitive elements is futile for this gate. No claim about the rational solubility of the parent follows.

## 3. Complete support

Every triangle has a four-vertex complement with a perfect matching. Two double-pole isolations therefore force triangle balance for every triangle. Every cycle is a sum of oriented triangular cycles (or directly take w_i=r_1i), giving diagonal balance.

## 4. Complement of the seven-cycle: the additional square test

Relabel so the missing edges are ±1. This graph has exactly seven triangles, all rotations of {0,2,4}. The complement of this triangle, {1,3,5,6}, has the matching {1,5},{3,6}. Thus universal singularity forces every triangle balance by double-pole extraction.

Triangle balance ALONE is not sufficient. The additional obstruction is a chordless four-cycle. We prove universal singularity forces its balance too.

Remove a pair at cyclic distance three, say 0 and 3, via one double-pole extraction. The remaining five vertices have support K_(2,3) with a single extra edge in the three-vertex shore. Label the independent two-vertex shore a1=1,a2=2, the extra-edge endpoints b1=4,b2=6, and the third vertex c=5. There are two triangles {a1,b1,b2},{a2,b1,b2}; both already balanced.

Use row gauge to make every reciprocal pair skew except possibly the pair a2,c. Explicitly choose weights successively along the tree of edges a1-b1,a1-b2,a2-b1,a1-c; the two triangle balances enforce the additional pairs b1-b2 and a2-b2. All these gauges are nonzero because the support is reciprocal. Replace the possibly offending single entry a2,c by its skew counterpart to get a skew five-by-five matrix K. The true row-scaled matrix is K+delta E_(a2,c), where delta is a constant times 1/(x_a2-x_c). Thus its determinant is delta times the (a2,c) cofactor of K.

Write the skew entries at a1b1, a1b2, a1c, a2b1, a2b2, a2c, b1b2 as P,Q,R,S,U,V,J respectively. The cofactor in question is, up to sign,

    R J (Q S - P U).

This follows expanding the four-by-four minor along its last row: the other summand is an odd skew determinant. Every entry here is nonzero on its support, and QS-PU is **not the zero rational function**: the product PU has a simple pole on x_a1=x_b1 which QS lacks. Thus the cofactor is nonzero as a rational function. The five-by-five determinant can vanish universally only if delta=0. Consequently both chordless squares using c in this five-site subgraph are balanced.

All chordless squares of the complement of C7 are rotations of {0,1,3,4} (the two missing disjoint adjacent original edges); each is covered by one of the above five-site subgraphs. For instance the subgraph after deleting {0,3} contains {1,2,4,5}, a rotation. In this support there are no longer chordless cycles: an induced cycle of length l needs l-3 nonneighbors at each vertex, so l<=5 as each vertex has just two missing neighbors; l=5 would yield an induced C5 in the original C7, impossible. Therefore every chordless cycle has length three or four, both now balanced. Cutting along chords proves balance on every cycle. A spanning-tree gauge then extends to every edge. This proves necessity.

## 5. Exact triangle-only countermodel on a literal cyclic seven-sheet carrier

Take circulant A entries on steps 0,1,...,6 as

    [0,0,2,1,4,1,0].

The triangles (step pattern 2,2,3 or its reverse) have ratio product 2*2*(1/4)=1, but on the chordless square (0,3,1,4,0) the ratio product is (1/4)^3*(1/2)=1/128. The determinant at distinct x=(0,1,2,4,8,16,32) is exactly

    -80050259 / 171489024000.

This is more than a formal arbitrary weight example: over any cyclic septimal field E/Q with generator sigma of its Galois group, use trace coordinates z in the underlying seven-dimensional rational vector space and set

    F(z)=3 Tr_(E/Q) [2 z² sigma²(z)+ z² sigma³(z)
                         +4 z² sigma⁴(z)+z² sigma⁵(z)].

Over the splitting field this is the stated cyclic cubic in the seven embedding coordinates. The seven coordinate axes are a genuine conjugate marked point of full span (for example use the identity idempotent in E tensor E); polar cross-pairings there are exactly the specified A values. No smoothness is needed for this scope test. This verifies that triangle-only balance for a sparse polar support is NOT a uniform parameter guarantee, even for an actual field point on a rational cubic.

## 6. Actual degree-seven native witness conversion

For completeness the conversion from determinant zero is independent of sparse support. Given a primitive alpha with degree-seven minimal polynomial f, interpolate the homogeneous vector lambda p by a polynomial vector y_lambda(T) of degree<=6 over Q, and form the native linear map

    lambda -> T(p,p,y'_lambda(alpha)).

It is a 7-by-7 rational linear map, conjugate over the normal closure to M(alpha_i) by the diagonal factors f'(alpha_i) (Lagrange derivative). With det zero, choose a nonzero rational kernel vector lambda in E. Since coordinates of p span E and multiplication by lambda is invertible, y_lambda homogenizes to a basepoint-free embedded rational normal sextic. Its cubic pullback is divisible by f_h², and the homogeneous residual has degree 18-14=4 (including infinity). An identically zero pullback gives an immediate point; otherwise the residual quartic cycle yields a rational point by the [independently reviewed quartic-cycle converter](https://github.com/eliottcassidy2000/proven-conjectures/commit/5fb55302c34ce523eeeec8b905ecc3f1885a920a). This uses that theorem as an input, not a new quartic proof. All native arithmetic is fixed format. On a smooth projective closure the [supplied-point affine compiler](https://github.com/eliottcassidy2000/each-problem/commit/b40a148bd99315173774c1c07591908a6676dc40) produces an affine witness.

Primitive elements of E are exactly E outside Q, hence have Zariski-dense split coordinate parameters with distinct coordinates. Universal singularity in split variables is equivalent to the native determinant being zero at every primitive parameter. A nonzero rational function can still vanish at some primitive parameters (apart from the single-cycle formula), so failure of diagonal balance is NOT a general impossibility result. Nonreciprocal supports and generic parameter/point selection remain open.

Related [reviewed quintic full-support determinant gate](https://github.com/eliottcassidy2000/proven-conjectures/commit/7184a5ad75e7a427dae09ad1d332a036654c2ad2). The seven-cycle, triangle, and square tests are actual support-cycle constraints. They do not assert that all degree-seven points pass a gate, that all cubic forms have rational points, or that unrestricted primitive-recursive cubic decision has been solved.
