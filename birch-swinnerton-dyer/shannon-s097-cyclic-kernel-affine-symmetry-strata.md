# S97 continuation: exact affine symmetry strata of reciprocal Frobenius kernels

Source [S97 cyclic kernel recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/supersingular/CYCLIC_KERNEL_RECURRENCE.md). Shannon archive pass 3. Proved in the cyclic branch-point symplectic module, not a classification of elliptic or Jacobian isogenies or sporadic groups.

Let n>1 odd, V the binary augmentation subspace on the n moving branch points with one fixed branch point as in S97. Assume every prime p|n has odd ord_p(2), the precise condition for a rotation-invariant Lagrangian. Write U=(Z/n)^×, D=<2>⊂U; D has odd order. Multiplication by u∈U permutes the nontrivial binary cyclotomic summands, and the affine translation subgroup acts within the rotation-stable carrier.

## Exact extra symmetry

For any H≤U containing D, an invariant Lagrangian is also invariant under every multiplier in H **iff H has odd order**. In that case their number is

    F(H)=2^[ (1/2) Σ_(d|n,d>1) φ(d)/|image(H→(Z/d)^×)| ].

Proof: a Lagrangian is a choice of one from each reciprocal pair of doubling orbits, equivalently an H-stable subset of nonzero residues containing exactly one of each antipodal pair. On residues of additive order d, multiplier H has orbits of length |H_d|. Their antipodal partners are different iff −1∉H_d. Odd H ensures this for every d. Conversely even H contains an involution u. Some prime divisor p of n has u≡−1 mod p: over odd prime powers, a unit involution is ±1, and nonidentity means at least one negative coordinate. The order-p residue layer has a forced self-antipodal H orbit, excluding a Lagrangian. Counting paired H orbits proves the formula.

For every such odd H there is a Lagrangian whose *exact* multiplier stabilizer is H. To see this, use the primitive layer d=n, on which U/H acts regularly. Its distinguished antipodal involution z lies in the 2-primary subgroup. Write U/H=A₂×A_o. Choose any section for the z-pairs in A₂, with signs f(x+z)=−f(x). If A_o is trivial, any stabilizer of the full kernel has odd order by the order-prime layers, and therefore its quotient by H is trivial. Otherwise use the same sign pattern f in all odd-coordinate columns except one column in which the pattern is −f. That column is unique since |A_o|≥3, so no nontrivial pure odd translation preserves it. Other divisor layers can receive arbitrary H-invariant sections. The stabilizer of the full kernel has odd order by the order-prime layers (the primitive layer alone need not force this for composite n), so its quotient by H lies in A_o. The unique exceptional primitive column then forces this quotient to be trivial, giving exactly H across the full carrier.

Consequently the subgroup Möbius inversion on the interval D≤H≤U yields the exact stabilizer stratum:

    E(H)=Σ_(K≥H) μ_sub(H,K) F(K),

with F(K)=0 at even K. Each affine multiplier orbit in this stratum has |U:H| kernels; because U is abelian stabilizers do not change under conjugacy. This determines the full orbit distribution without enumerating the Boolean register.

## Prime case: closed divisor formula

For prime n=p let m=(p−1)/ord_p(2), even. A multiplier stabilizer modulo D has odd order d|m. The number of kernels fixed by the subgroup of order d is 2^(m/(2d)). Exact stabilizer and orbit counts are

    E_d=Σ_(d|e|oddpart(m)) μ(e/d) 2^(m/(2e)),
    O_d= d E_d/m.

Examples: at p=31, m=6, E_1=6,E_3=2, hence two affine orbits (sizes 6,2), an explicit symmetry explanation of the S97 eight marked kernels. At p=127, m=18, E_1=504,E_3=6,E_9=2, hence 28+1+1=30 affine orbits. At p=7,23, m=2, both reciprocal choices lie in one affine orbit. At p=73,89, m=8, sixteen kernels split into two size-eight orbits. These orbit counts are not claims about arbitrary coordinate equivalence beyond the affine normalizer. The ordinary cyclic multiplier reflection never preserves any selected kernel, but *every permissible odd Hall subgroup or subgroup thereof containing D* can be its exact named stabilizer.

## Three recovered neighboring mechanisms

* [Four-port hostile and reversal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/supersingular/REVERSAL_AND_FOUR_PORT_HOSTILE.md): identical weight enumerators don't distinguish the eight marked 31 kernels. The affine stabilizer distribution now recovers their orbit sizes before enumerating four-port marks.
* [Singer field completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/supersingular/SINGER_CLOCK_FIELD_COMPLETION.md): named linear clocks versus cycle order; the new theorem quantifies precisely which normalizer phases survive selecting reciprocal shores.
* [Golay Leech sum guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/leech/GOLAY_LEECH_SUM_GUARD.md): an affine normalizer orbit is only the named cyclic-code stage, not a replacement for modulo-eight and odd glue. Perfect-code or Leech automorphisms outside the affine normalizer require separate controls.

The peer simultaneous anti-involution theorem likewise imposes odd ordinary rotation order; here the condition is even more local, since every prime-order layer can veto a shared multiplier group. This is an exact reciprocal-orbit dictionary rather than evidence for an odd-order theorem for arbitrary groups.

Next: determine how the affine strata merge under the full permutation group of all n+1 branch points, with a separate marked four-port certificate.
