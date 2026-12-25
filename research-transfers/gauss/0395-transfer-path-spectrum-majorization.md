# Transfer 395 — Signed endpoint transfer as an average of a single path spectrum

[Opus S6](https://github.com/eliottcassidy2000/math/commit/530404982e62dff84566efeaf7a3a1ba4cbb2ba1) proves the diagonal trace formula and asks for the off-diagonal sum and full symmetry. We give a squarefree symmetry proof (compatible with later Claim B work) and a new spectral majorization and exact collision deficit for the entire marked transfer.

For distinct vertices a,b put U=V\{a,b}. M_ab is the alternating sum of endpoint path counts E_a(S) B_b(U\S), sign (-1)^|S|, where E ends at a and B starts at b. M_aa is the analogous concatenation at a with U=V\{a}. Use squarefree commutative site variables z_i (z_i^2=0).

Let A be the interior tournament adjacency, Z=diag(z), and h=1+1^t Z(I-AZ)^-1 1. For an exterior vertex a, row vector o_a has entries A_ai. The outgoing path generating function is B_a(z)=1+o_a Z(I-AZ)^-1 1. The reversed ending function with negative site weights is E_a(-z)=1-(1-o_a)Z(I+A^t Z)^-1 1. In this expression diagonal-loop terms vanish because they repeat the corresponding squarefree site, so we can replace A^t=J-I-A by J-A. The rank-one inverse identity applied to I-AZ+11^t Z then gives E_a(-z)=B_a(z)/h. Hence E_a(-z)B_b(z)=B_a(z)B_b(z)/h is symmetric in a,b. Taking the coefficient of z_U proves symmetry for all n, even with arbitrary weighted tournament complement A_ij+A_ji=1.

For any Ham path P=(v_0,...,v_(n-1)), define a real symmetric K_P: diagonal at v_i is (-1)^i and offdiagonal on consecutive pair (v_i,v_(i+1)) is (-1)^i; all other entries vanish. For an actual arc a->b, the M_ab coefficient concatenates exactly the Hamilton paths using that consecutive arc. The symmetry just proved covers its transpose. The diagonal is the archive's marked-position count. Thus M=sum_P K_P exactly.

## Offdiagonal sum and row ledger

For every path, its offdiagonal sum is 2 sum_{i=0}^{n-2}(-1)^i =2 for even n, 0 for odd n. Its diagonal trace is 1 for odd n, 0 for even n. Also the offdiagonal row at v cancels unless v is a path endpoint, so
  (M1)_v=M_vv+H_start(v)+(-1)^(n-2)H_end(v).
This proves the archived sum and preserves named endpoint data.

## Full spectral majorization

In path order, K_P=D+Q with D=diag(1,-1,...) and signed path adjacency Q. DQ=-QD, D^2=I, so K_P^2=I+Q^2. A diagonal sign gauge makes Q the ordinary path adjacency and commutes with D. In the +-parity decomposition, K_P is [I R; R^t -I]. Each nonzero singular value of R gives a pair of eigenvalues +-sqrt(1+s^2), plus one +1 if n odd. The ordinary path spectrum is 2cos(k*pi/(n+1)); hence the ordered positive magnitudes are
  sqrt(1+4cos^2(k*pi/(n+1))), k=1,...,floor(n/2).
The spectrum is identical for every Hamilton ordering. For n>=2, the normalized transfer M/H is their convex average, so Ky Fan's variational formula gives majorization of its sorted eigenvalues by the above fixed spectrum (including the negative partners and the odd +1). In particular
  ||M||_op <= H sqrt(1+4cos^2(pi/(n+1))) < sqrt(5) H.
The bound is attained for the transitive tournament. Every convex spectral trace satisfies the corresponding path-spectrum upper bound, including tr((M/H)^(2k)) for k>=1. This is not an inertia classification of the average.

## Exact Frobenius deficit and equality

Let P,P' be independent uniform Hamilton paths. For the two paths define A=number of sites with opposite position parity; B=number of undirected consecutive edges in their symmetric difference; C=number of common consecutive edges with opposite prefix signs. Then
  3n-2 - ||M/H||_F^2 = (1/2) E||K_P-K_P'||_F^2 = E[2A+B+4C].
Indeed each diagonal sign difference costs 4 in squared norm, each unshared edge costs 2, each common sign-disagreeing edge costs 8. The trace-square upper bound is strict whenever H>1: distinct Hamilton orders cannot have the same underlying undirected spanning path except via full reversal, which is not another directed path in a tournament. Equality means one Hamilton path (in particular transitive order; any directed cycle precludes H=1 by the odd-cycle packing identity).

This provides an exact spectral observable of collision diversity, unlike the earlier false constant 2x2 matrix claim. Neither an H extremizer characterization nor a general determinant sign follows.

Archive lenses: [F1 ghost-packing ceiling](https://github.com/eliottcassidy2000/math/commit/fa49a0f12014b87f36c1e946a365078fc3811026), [w=0 sheet decomposition](https://github.com/eliottcassidy2000/math/commit/24edd910d9614fe3faa1244a5b0ff5eaaadb0936), [prime maximum perturbation](https://github.com/eliottcassidy2000/math/commit/c434670dbc93b1d42d0d1d136932dda1e8c82111). Respectively they suggest bounding a convex aggregate by literal components, splitting the parity sheets before taking spectra, and distinguishing a strict optimum from a bound. The peer [Neményi's cut-switch moment identity](https://github.com/eliottcassidy2000/each-problem/commit/b3470f5743bc036bab3cb4de60609f07cec7ec6e) also isolates named paths, but averages switches instead of path orders.
