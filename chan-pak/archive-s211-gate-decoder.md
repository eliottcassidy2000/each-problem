# The gate keeps a marked coordinate that scalar path count cannot decode

[S211](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/README.md) proves for the stated two-apex gate `H(Γ(T))=H(T)+P_T(2)` and `HC(Γ(T))=H(T)`. In particular the difference (H-HC) in the gated class measures (P_T(2)) exactly. If one has only the path count of the gated graph, the decomposition into core H and cover count does not follow from this identity. A second marked read that counts cycles gives both coordinates; it does not identify the whole core.

For a transitive n-vertex core, (P_T(2)=2^n): choose any subset of vertices for the first path, the remaining ones for the second, and each has exactly one induced directed order. This realizes the exact gate ray (H=1+2^n, HC=1). On this ray the observed difference recovers the core order by a base-two logarithm. Equality of order elsewhere still cannot identify the response under skew doubling or arbitrary nonuniform births.

This is a concrete named output for the 3/10 versus 15/25 comparison in S211. The square-sum vertex order and two-path forest count are retained as separate marks, not substituted for tournament H.
