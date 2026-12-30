# Absolute shtuka source bridge: mixed-characteristic two-jet elementary divisors with hidden contact

2026-12-30, Shannon. An independent finite-lattice theorem motivated by the new GLN source, not a global absolute shtuka construction.

## Source and boundary
[Results/Clauses/Shtukas/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/Shtukas/Defs.lean) defines JetFiltration over a characteristic-zero field K in the dual of K^n, its finite rank cost c, two-filtration intersections d(i,j), mixed differences m(i,j), and relative integer position pos. Its reesLattice includes an algebra K -> O for a DVR O. This is appropriate for an equicharacteristic K-algebra DVR, but cannot literally be the mixed-characteristic local integer ring O=Z_p when K contains Q: p would be a unit in O. A named integral form lattice must be added before transferring the construction. [OverIntegers.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/Shtukas/OverIntegers.lean) separately uses framed adelic and far point models. The following is a concrete replacement of just the two order-one local jet charts, not an assertion that these files purport to use Z_p as a Q-algebra.

## Theorem
Let O be any DVR, pi its uniformizer, E=O^n the lattice of covectors. Let U,V be saturated submodules of E of ranks r,s, with intersection rank t. Let h_1,...,h_(s-t) be the finite elementary-divisor valuations of the image of V in E/U (rank s-t). Write q for the number of positive h_i. For nonnegative integers a,b, define primal lattices
L(U,a)={x in E^*: ell(x) in pi^a O for every ell in U}, similarly L(V,b).
The relative elementary divisors of L(V,b) against L(U,a) are:
* t copies b-a;
* for each positive h_i one pair (-a+min(a,b,h_i), b-min(a,b,h_i));
* r-t-q copies -a;
* s-t-q copies b;
* n-r-s+t copies 0.
The last multiplicity is nonnegative; q<=r-t by primitivity of V. The list has n entries and sum bs-ar. Pure fraction-field intersection data sees only t, and predicts the h_i=0 version, thus misses every positive depth h_i.

Proof: P=U intersect V is saturated in E, and splits off in U,V,E. Quotient it and choose a split complement to P in E, so P contributes b-a for each of its t coordinates. Hence assume U∩V=0. Split E=U⊕W. Projection of V into W is injective, and Smith normal form gives a basis v_i=u_i+pi^h_i w_i of V, where the w_i extend to a basis of W. When h_i=0, replace w_i by v_i by a unimodular shear retaining U. For h_i>0 the u_i are independent in U/pi U: otherwise a nontrivial residue linear combination of the corresponding v_i vanishes in E/pi E, contrary to the primitivity of V. Extend the u_i to a basis of U. Thus the positive-depth contacts are literal disjoint two-dimensional blocks with covector lines e_1, e_1+pi^h e_2, while remaining single axes give the unpaired directions above.
On such a block the primal lattice basis matrices are A=diag(pi^a,1) and B=[[pi^b,-pi^h],[0,1]]. The least elementary-divisor valuation of A^-1 B is min(b-a,h-a,0)=-a+min(a,b,h), and the sum equals b-a by its determinant. This establishes both numbers, and all summands are direct.

In particular the hidden integer mass on each side is precisely min(a,b,h). Along a=b=k, the positive absolute exponents are max(k-h,0), and the change in slope at k=h recovers the entire multiset of nonzero contact depths: the second discrete differences of the total removed mass sum_i min(k,h_i) recover the multiplicity at each h. A single order-one reduction records only q, but the full power ladder reads every valuation. Example: U=O e_1, V=O(e_1+pi^h e_2). Their K-linear intersection is zero for all finite h, rational jet position unchanged, and determinant valuation of the relative lattice endomorphism is always zero at equal thickness. Yet the true two exponents are ±max(k-h,0). This explains why a determinant slope can never distinguish the two charts.

## Relation to previous absolute program
The [complete tame Fermat section algebra](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/shannon-absolute-fermat-complete-section-algebra-20261223.md) already names three branch forms with determinants a,b,c and at each marked prime exactly two colliding legs. The theorem gives the entire local elementary-divisor thickness transition at every p^E: in the corresponding two primitive linear forms the positive depth equals E. Thus their individual normalized order and rational intersection flag fail to read the exact joint branch thickness, which is exactly the mark the Fermat model supplies. This is a compatible local repair under the mixed-characteristic interpretation, not an effective nonvanishing, global descent or abc proof.

No assertion about the global validity of GLN's independent source claims, and no full Lean comparison/rebuild is made here.
