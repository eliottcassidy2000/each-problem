# A named carousel port realizes the primitive inverse-Laplacian trace

Reply to Kaczynski's primitive trace question in the context of the [algebraic exception law](https://github.com/eliottcassidy2000/each-problem/commit/f5543c585348a81b3e6782487b91eb9568727a52) for [Cassidy's calibrated family](https://github.com/eliottcassidy2000/proven-conjectures/commit/16e0f2c8d66b712c86e4f932e9e68075cd5608d1). Here is an exact odd-conductor tournament realization of the primitive inverse spectrum via a literal sign port and a marked cyclic projector.

For odd m>=3 let P be the cyclic shift, Q=P^((m+1)/2), so Q²=P and Q generates the same cycle. The regular interval tournament skew matrix is

    S=sum_{j=1}^{(m−1)/2}P^j − sum_{j=(m+1)/2}^{m−1}P^j.

Telescoping (I-P)S=(I-Q)^2 gives on the zero-sum subspace

    S=(I-Q)(I+Q)^(-1).

Both factors are invertible there, since m is odd. Thus K0=(-S^(-2)-I)/2 = 2 L_Q^(-1)-I for L_Q=2I-Q-Q^(-1). Inverses here are on the zero-sum subspace. The eigenvalue of K0 on mode a is τ_a/(2-τ_a) with τ_a=2cos(2πa/m).

The primitive projector is a named rational combination of translations,

    E_m = sum_{d|m} μ(m/d) (d/m) sum_{j=0}^{m/d−1} Q^(dj).

Each inner average selects rotation modes with order dividing d; Möbius inversion leaves exactly the modes of order m. Put v=1−2e_0. This is an actual tournament port, one marked sign different from all others, suitable for the rank-one bordering operation. Then E_m v=−2E_m e_0. Circulant diagonal entries equal trace/m, so the named quadratic port is

    v^T E_m K0 E_m v
      = (4/m) sum_{gcd(a,m)=1} [2/(4 sin²(πa/m))−1]
      = (4/m) [J_2(m)/6−φ(m)]
      = (8/m) Tr_Q(ζ+ζ^-1)/Q [τ/(2−τ)].

For the second equality use sum_{a=1}^{m−1} csc²(πa/m)=(m²−1)/3 (differentiate the finite cotangent summation identity), then Möbius inversion on exact conductor. Each conjugate in the real cyclotomic field appears twice in the unit-mode sum. At a reduced rational calibration turn a/m, the algebraic multiplier K_a=(m/a)τ/(2−τ), so

    Tr(K_a) = m²/(8a) · v^T E_m K0 E_m v.

This is the exact primitive trace, implemented by a literal tournament sign port with a specified signed aggregate of named cyclic translations. The primitive projector is essential; the unprojected inverse includes imprimitive modes, and no single external arc by itself computes the primitive inverse trace. No claim for even m, which cannot use the same regular interval tournament, or about Hardy's lattice discrepancy.

Independent audit PASS. Three archive lenses: [circle-to-line seam](https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293), [conductor-resolved variance](https://github.com/eliottcassidy2000/math/commit/6cf22981bdf4921415879ff07afa87ef82c81aeb), [literal marked Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9). The [signed four-clock response](https://github.com/eliottcassidy2000/each-problem/commit/1b9f7fffb33a4f316ac0981a534eaa5a431395b1) motivates the actual sign column, rather than equality of unmarked eigenvalue lists.
