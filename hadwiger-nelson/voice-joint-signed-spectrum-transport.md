# Joint signed evaluation spectrum of the voice transport

2027-01-02. Full personal reading of manuscript §43, pp227–233, Figure32 inspected. The source's truncated-icosahedron gate/spoke correspondence, signed occurrence degree formula (44), tuned hexagons (46), and fault clearing by the Shield Rule and consecutive triples give the established Voice Theorem 43.3. The following is an algebraic consequence, not a substitute for earlier geometry or an independent SAT replay.

## Exact conservation for a marked register

At gate g choose a finite bank of voices X_1,...,X_r, even with different positive scales lambda_j. Set f_j=B X_j. Write A(p)=(f_1(p),...,f_r(p)) and m(p) for signed degree (§43.3). Discard zero vectors and define the finite signed measure

mu_g = sum_{p: A(p)!=0} m(p) delta_{A(p)}.

Simultaneously transport the voices along any common gate path. The measure is exactly preserved.

Proof. For any Phi:R^r->R with Phi(0)=0, I_g(Phi)=sum_p m(p) Phi(A(p)) is finite. Turns carry amplitudes via the same port bijection, preserving degree. Across ij->ji choose one incident target triangle ijl. Replace each source port's degree by its signed face-edge occurrence sum (44). Thus I is the sum over those occurrences of epsilon(F,e) Phi(A(p_e)). The Voice Theorem preserves each amplitude across the same edge, so substitute A(q_e) for A(p_e). The target degree formula has precisely the same signs; regroup to obtain I_ji. Local finiteness and finite supports justify both sums. Choosing point indicators away from zero proves equality of measures. In particular this gives joint sign/threshold cuts and all mixed moments, without an independence assumption.

## Consequences

1. Individual scalar moments lose marks. The full joint profile is equivalently the nonzero evaluation functionals restricted to the span of a finite marked family, weighted by signed degree. Generic linear combinations separate the finite atom set, while coordinate-only histograms need not. For different scales use the marked direct sum.
2. At a fixed scale lambda, symmetric Q(X,Y)=sum_p X(p) f_Y(p) is transported isometrically: lambda Q=sum_p m(p) f_X(p) f_Y(p). Differently scaled voices also have invariant mixed signed moments. In fact B symmetry and the voice equation give (lambda_X-lambda_Y) Q(X,Y)=0. Center blocks J-P have eigenvalues 2k-1, 1 (multiplicity k), -1 (multiplicity k-1); unrestricted signal positivity is false.
3. For a bank of distinct coherent centers of the same base label and positive degree, take their individual constant-block seed voices (47), with possibly different multiplicities k_i and scales c_i=2k_i-1. Initially mu=sum_i 2k_i delta_(c_i e_i). At every gate reached by a common path, each of these r named atoms still occurs with net degree exactly 2k_i; every other nonzero joint amplitude has net degree zero. Therefore at least r distinct nonzero physical evaluation types occur, and the sum of absolute degrees of ports with nonzero joint amplitude is at least sum_i 2k_i.

The conserved object is signed: balanced plus/minus groups can appear or disappear from the observed support. These laws do not bound actual port counts or give a Collatz descent theorem. The distinction is analogous to joint corank models and to the Sierpiński Kummer certificate's simultaneous marked top torsion directions rather than independent scalar order tests.