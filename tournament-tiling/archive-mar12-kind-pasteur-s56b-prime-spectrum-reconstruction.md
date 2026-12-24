# At prime order one spectral radius already reconstructs a circulant tournament up to scaling

[March 12 S56b](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52) proposes that the Hamiltonian count is a function of the unordered squared Fourier magnitudes. At prime order there is a stronger explanation: the multiset already identifies the entire board up to multiplication of the vertex labels by a unit. This is not a variational theorem about which radius profile maximizes H.

Let S,T be skew step sets on Z/p for an odd prime p. Put ζ=e^(2πi/p), λ_k(S)=Σ_(s∈S)ζ^(ks). If

    |λ_1(S)|² = |λ_k(T)|²  for some k≠0,

then S=kT or S=−kT. For every nonzero k, the skew condition implies λ_k(T)+overline{λ_k(T)}=−1, and likewise for S. Two complex numbers of real part −1/2 and equal absolute value are equal or conjugate. Thus λ_1(S)=λ_(±k)(T). Subtract the two 0/1 polynomials evaluated at ζ. Their difference has degree at most p−1 and vanishing constant term. If it were nonzero it would be a nonzero rational multiple of 1+x+⋯+x^(p−1), the minimal polynomial of ζ, impossible at the constant term. Their coefficients coincide. Consequently no permutation of all spectral entries needs to be recovered: pick a single nontrivial magnitude of S and find it in the nontrivial spectrum of T.

For the same reason repeated magnitudes within one board occur **exactly** in the cosets of ±Stab(S) in (Z/p)*: k/k' must carry S to itself or its converse. These two unit cosets are disjoint. Thus if the multiplier stabilizer has order h, every distinct nontrivial radius has multiplicity 2h. For Paley(7), the value is repeated six times; for the order-13 carousel it is repeated twice in each of six groups; for the order-13 quartic board three residues stabilize its steps, so there are two groups of six equal radii. This is an exact inverse, not a correlation.

## The first composite obstruction mechanism within this construction

At order 25 take the block quotient via residues modulo 5. Use all steps in residues 3,4 mod 5, and take internal steps {5,15} (board X) or {20,10} (Y). The labelled autocorrelations Σ_x 1_S(x)1_S(x+h), for h=0,…,12, agree exactly:

    12,7,2,2,7,10,7,2,2,7,11,7,2.

To see this without enumeration, the filled residue fibers' autocorrelation is unchanged, their cross terms with the internal fiber depend only on its cardinality, and the internal autocorrelation is unchanged by reflection. Hence even named squared Fourier magnitudes coincide. But no multiplier identifies X with Y: it would have to preserve {3,4} on the nonzero residues mod 5, so would be 1 mod 5 and would fix both internal steps. The boards *are* ordinarily isomorphic by reflecting each internal fiber r+5t↦r−5t. Thus this refutes the multiplier-strength conclusion at composite order, **not** the composite spectral determination of H.

The same obstruction works at p² for every odd prime p: use a skew quotient set U and any skew internal set V whose converse is not obtained by the multiplier stabilizers of U. Simultaneous inner reflection preserves the graph up to isomorphism and the exact labelled autocorrelation, while the constraint on the shared multiplier can break. Taking the quotient carousel U={1,…,(p−1)/2} ensures trivial multiplier stabilizer for p≥5: its absolute sum modulo p is nonzero, so any stabilizing multiplier is 1. The internal V then cannot turn into −V.

Three archive roots: S56's six order-13 multiplier orbits, S51's marked translation charts, and S36's distinction between vertex and spectral registers. This prime inverse gives structural content to HYP-457 while separating it from the open optimization problem.