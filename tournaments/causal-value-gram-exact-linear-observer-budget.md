# Exact causal value-Gram budget for linear probes

Fix a real value table V with row vectors v_1,...,v_n in R^d. A varies over all causal row-stochastic matrices, strictly positive on permitted sites. Let Y=AV and C=Y^T Y, the uncentered value covariance used in a fixed attention-map rank approximation. An exact deterministic linear-measurement algorithm needs and suffices with

    R = sum_(i=1)^n dim span{v_j-v_1 : 2<=j<=i}

scalar reads of A, even if reads combine rows and are chosen adaptively as arbitrary functions of earlier exact answers. The same lower bound holds merely to read tr C.

Indeed the tangent space T for A consists of causal row-sum-zero perturbations. Its image under A -> AV is the direct sum of the displayed row spaces, of dimension R. Run a deterministic strategy on any interior A0. Fewer than R queries on that branch have a common null space in T that is not contained in the kernel of A -> AV. Take E from that null space with Z=EV != 0. Both A0+epsilon E and A0-epsilon E still lie in the causal stochastic interior for small enough epsilon. The first query and its response are fixed; inductively both signs take exactly the original transcript, including stopping. Yet

    C(A0+epsilon E)+C(A0-epsilon E)-2C(A0) = 2 epsilon^2 Z^T Z,

which is nonzero and has positive trace. Thus an exact output fails for at least one of the three indistinguishable inputs. For an upper bound, read the affine coordinates of each y_i in v_1+span(v_j-v_1:j<=i) with a row-dependent spanning bank, then take the Gram sum.

It is unnecessary to preserve attention rows: their kernel is discarded optimally. There is no further exact saving over the flattened value output under arbitrary linear probes on the full causal interior, even though the requested answer is one Gram matrix rather than all output rows. This restriction is not a lower bound for a specific low-dimensional softmax manifold, nonlinear row-squared probes, approximate sketches, or practical inference.
