# GLN cone duality: the exact spectral-point asymptotic-rank envelope

Complete actual source reads: [SpectralPoints/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/Defs.lean), [ConeDuality.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/ConeDuality.lean). Uses the stated cone compactness and multiplicative-selector theorems, not a new Lean rebuild. This completes the earlier [finite normalized gauge envelope](https://github.com/eliottcassidy2000/each-problem/commit/8ab80270203a67f4a2e903d34ffc5db1a0976f71). It is a Strassen-type conclusion for the source's exact axioms (ordinary addition subadditivity, not presumed direct-sum additivity).

For tensor T≠0 over any field with nonempty finite leg set, let R(T) be ordinary tensor rank, and α=inf_(m≥1) R(T^⊗m)^(1/m), its asymptotic rank by submultiplicativity. Then the set of all values φ(T) for the source's Sp is exactly [1,α]. In particular the upper endpoint is attained, not merely an upper bound.

Proof:
1. Every normalized gauge satisfies 1≤ψ(T)≤R(T) by the previous pure-factor argument. Hence multiplicative φ satisfies φ(T)^m≤R(T^⊗m), giving φ(T)≤α.
2. For n≥0 form the real normalized-power translates of rank, p_n(U)=α^(-n) R(T^⊗n⊗U). These are gauges by translation and nonnegative scaling. By definition of α, p_n(1)≥1 for n≥0 (including the identity).
3. Normalize their sums: A_N=sum_(0≤n<N) p_n(1)≥N and g_N(U)=sum p_n(U)/A_N. These normalized gauges lie in the compact base in the actual source (Gauges.gauge_cone, Cone.compact). The exact telescoping identity is
 g_N(T⊗U)=α g_N(U)+α[p_N(U)−R(U)]/A_N
 ≥α g_N(U)−α R(U)/N.
 This lower error is uniform in N for each fixed named context U. Thus every cluster point g of the compact normalized base satisfies g(T⊗U)≥α g(U) for ALL U. One may use the source's Cone.lim instead of sequential compactness: the bound is pointwise in U, and product compactness supplies the generalized limit. No assumption of a countable tensor format is required.
4. Apply the actual Gauge.sp (equivalently Cone.cut then Cone.mult) to this whole context inequality, written α g(1⊗U)≤g(T⊗U). It returns an Sp φ with φ(T)≥α. The bound in step 1 gives equality.
5. For 0<t≤1 the pointwise power φ^t is also an Sp: monotonicity and multiplicativity are immediate, and (a+b)^t≤a^t+b^t for nonnegative a,b gives ordinary-addition subadditivity. At t=0 use the nonzero indicator (already an Sp). This fills the interval [1,α]. For T=0 the reading is always zero.

Thus the finite envelope max Gauge=ordinary rank and asymptotic envelope max Sp=asymptotic rank are distinct sharp variational principles. The maximizing object may depend on T. Neither formula solves computational rank complexity nor verifies the arithmetic tensor-geometric hypotheses: the exact all-context inequality was proved here specifically by tensor-rank translates, not inferred from a pointwise bound.
