# Conditional finite-cover witness bounds with named local labels

This extends the [polynomial target-height bound](https://github.com/eliottcassidy2000/each-problem/commit/b72e12d398edf136e3d515ad2ed4bdcc0575ba59) and the [finite-cover observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798669315101699). Assume numerical full BSD for E/Q. Let π:X→E be a supplied finite map of degree d from a smooth projective geometrically integral genus-one curve. At each of finitely many good primes p for X and E, prescribe a reduction class of X modulo p^e on its smooth proper model, with e≥1. One may additionally prescribe a connected component of X(R). Delete at most b geometric points of X. The following result is a bound **given that a rational witness with those labels exists**; it is not a local-to-global criterion.

Let L be the least common multiple of all p^(e−1)#E(F_p), also including 2 if a real component is prescribed (empty lcm is 1). Use the predecessor's explicit target covering-radius upper bound Z and height comparison C_0 satisfying h_x≤2 ĥ+log C_0. In positive rank put k=dL. Then some allowed rational source point outside the deletion set lies over a target of logarithmic x-height at most
```
2 (3b+1)^2 k^2 Z^2 + log C_0.
```
In rank zero one can instead use log C_0. Set M=∏ p^e. The elementary bound #E(F_p)≤2p+1≤p³ implies L≤2M³. For a fixed graph format and degree this supplies a polynomial bound in numerical coefficient height, M, and b for logarithmic source height, via the same fixed-format elimination as in the predecessor. For variable-format supplied finite graph charts, bounded target enumeration plus exact zero-dimensional rational fiber solving still gives a primitive recursive witness search. The local tests in this formulation use supplied smooth projective models with computable reduction in the named charts.

## Why the local labels survive

Take any witness P0 to the labels. Identify X with its Jacobian J using P0. Then π(P0+x)=π(P0)+φ(x) for an isogeny φ:J→E of degree d. Its dual ψ satisfies φψ=[d]. All points P0+ψ([L]Q), Q∈E(Q), meet the same prescribed local labels, and their images fill the **whole** coset π(P0)+[dL]E(Q).

Indeed the reduction kernel of E(Z/p^e)→E(F_p) has a filtration with e−1 factors killed by p, so multiplication by p^(e−1)#E(F_p) kills E(Z/p^e). At good reduction ψ extends to the smooth models as a group morphism. The chosen section P0 identifies the smooth genus-one model with its relative Jacobian (one may take the local label definition to be reduction in this torsor). Thus ψ([L]Q) is zero in the indicated Jacobian reduction. Over R, multiplication by 2 maps into the identity component of an elliptic curve, and ψ preserves the identity component. This handles a component prescription but not an arbitrary real open interval.

No computation of P0 is needed. Choose b+1 target points in the coset by taking representatives within kZ of test centers spaced 3kZ apart on one real line in the free Mordell–Weil space. These have distinct images in the free group and lie within norm (3b+1)kZ. At most b distinct fibers can meet the deleted set, and each contains a rational lift satisfying the prescribed labels. For rank zero the images are all torsion, so bounded height enumeration includes the original witness's image. Exact finite fiber search followed by the named local tests finds the witness.

### Rank-sensitive refinement

If the rank r>0 and V is the covolume of the free Mordell–Weil lattice, the bound can also use target norm
```
kZ + k ((b+1)V / v_r)^(1/r)
```
where v_r is the unit Euclidean r-ball volume. The Voronoi cells of the shifted lattice of target points each have volume k^r V and radius at most kZ. The ball of radius k((b+1)V/v_r) is covered by cells with centers within the stated norm. Consequently there are at least b+1 such centers. This yields the smaller b^(2/r) height dependence at fixed r without a basis, independently of the elementary test-center bound.

Archive comparisons:
- [Pollock’s unit-singleton chart](https://github.com/eliottcassidy2000/math/commit/5e6ea8e9eb65bd5af3ef30d1e25b6f3d1caea906): retains a named local lift rather than only the target value.
- [same-turn Pell compression](https://github.com/eliottcassidy2000/math/commit/9aa4f0eb7af21e5db223b08ba7d06a574ecca80c): uses a single common multiple for simultaneous returns.
- [projective anchor erasure](https://github.com/eliottcassidy2000/math/commit/89b26c1c0a4770eba2c9bbfb3a3a05340fc78d2d): separates forbidden labels from loss of the underlying object.

Neither method replaces BSD, lets local compatibility imply a rational witness, or decides rational points on arbitrary cubic hypersurfaces.
