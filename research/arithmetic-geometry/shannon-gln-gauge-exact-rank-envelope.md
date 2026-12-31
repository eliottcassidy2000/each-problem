# GLN Gauges: exact universal finite-rank envelope

Read complete [Gauges.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/Gauges.lean) (EOF). Its ordinary finite-field tensor restriction Res acts by one linear map per leg; products are Kronecker grouped by leg. Gauge assumes restriction monotonicity, subadditivity under ordinary addition at fixed format, and zero preservation. Sp additionally requires normalization and exact Kronecker multiplicativity. No Lean replay.

## Sharp envelope of normalized gauges
For any nonempty leg set V and any field K, fix T in the source's finite tensor model. Among all real gauges with ψ(1)=1, the values at T fill exactly [1,R(T)] if T is nonzero, and {0} if T=0, where R is ordinary tensor rank over K.

Proof: a nonzero pure tensor is a restriction of scalar 1 by the product of its leg factors; conversely 1 is extracted from any nonzero tensor by one coordinate evaluation on each leg and a scalar inverse on one marked leg. Thus every normalized gauge reads pure nonzero tensors as 1, and any nonzero T as at least 1. A minimal decomposition into R(T) pure tensors followed by ordinary subadditivity gives ψ(T)≤R(T). This sharpens the source's #all-coordinate-entries bound to #nonzero entries, and then to actual factorization rank. It works over all fields, since only one nonzero coefficient needs inversion.

The endpoints are attained: the zero/nonzero indicator is a Gauge (indeed Sp, as a Kronecker product is nonzero iff both factors are nonzero), while tensor rank is a normalized Gauge by the same elementary restriction and sum properties. Their convex combinations remain normalized gauges and attain the entire interval for each T. This gives an exact universal finite-rank interpretation of the gauge axioms, not just a numerical upper bound.

## Further distinction for spectral points
For Sp, multiplicativity on T^⊗m and the finite envelope gives φ(T)≤inf_m R(T^⊗m)^(1/m), the asymptotic rank (limit by submultiplicativity). This need not equal one-shot rank. The source's Gauge.sp requires the whole family of context inequalities as additional hypotheses; the elementary argument above neither verifies those comparisons nor identifies which spectral points attain this upper bound. In particular replacing gauge by spectral point can remove part of the interval even when the normalized gauge cone is explicit.

A signed path-support reading in tournament Walsh analysis similarly distinguishes a mere entry census, pure-factor rank, and a stable multiplicative invariant; none of those analogies proves the global tensor-geometric arithmetic claims.
