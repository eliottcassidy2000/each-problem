# S151: exact endpoint score transport forces quadratic metagraph relaxation

**Proved for the Hamiltonian-path chord-complement walk, including the converse-merged multigraph.** No connectivity assumption, no general spectrum result, no novelty-priority claim. This is not the single-arc-flip walk (which has a different stationary distribution and established gap). The [S151 metagraph and path walk](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103) supplies the precise line convention and the reversible stationary measure.

Let n>=3. For labelled T choose a directed Hamilton path P uniformly, reverse every chord but retain all consecutive P edges. Write T' for the result, and let L be the Markov operator. The stationary law π weights each labelled board by H(T), or equivalently chooses a labelled path uniformly and fills all its chord bits independently and fairly. The quotient class mass is proportional to H/|Aut|, doubled for a non-self-converse pair when folding. All identities below for class-invariant observables survive both quotients, including loops counted with multiplicity.

## Exact two-end transport

Orient K_n's reference edges arbitrarily. Let D be the signed incidence matrix, with entry +1 at the tail and -1 at the head, s the orientation sign vector, and d=Ds the outdegree-minus-indegree vector. For P with first and last vertices a,b, put h=e_a−e_b. The signed contribution of the entire path is exactly h; its interior vertices cancel. Put g=d−h (the chord contribution). Since only chords reverse,

```
d'=h−g=2h−d.
||d'||²−||d||²=−4 h·g.
```

In particular all interior absolute scores stay exactly fixed, and the unordered absolute-score multiset changes only at the two endpoints. This is a physical transfer, not a statement about average independent arcs.

Let Z=C3(T), number of directed 3-cycles. Counting transitive triples at their unique source gives

```
Z = binom(n,3) − Σ_v binom((n−1+d_v)/2,2).
Z'−Z = (h·g)/2.
```

Conditioned on P, h·g is a sum of 2(n−3) independent Rademachers and twice another independent Rademacher: the latter is the chord ab, the remaining terms the distinct endpoint-to-interior chords. Thus with a0=n−3,
`Z'−Z = (Bin(2a0,1/2)−a0)+ε` in distribution, ε fair ±1 independent. Exact characteristic function cos(t/2)^(2n−6) cos(t). The binomial formula gives the entire integer law, including P(gap=0)=2^(−2a0) binom(2a0,a0+1), and Var(gap)=(n−1)/2. Its maximum possible absolute gap is n−2, attained by aligned endpoint chords. These are gap counts on lines with multiplicity, not a uniform class-pair distribution.

## Stationary moments and Rayleigh certificate

Write Q=||d||²=2+2h·g+||g||². Under π its mean given P is 2+(n−1)(n−2), independent of P. The linear and quadratic fair-chord monomials are orthogonal. The linear part has variance 4[2(n−3)+4]=8(n−1). In ||g||² every adjacent chord pair contributes an orthogonal degree-two term with coefficient ±2. Their number is
`W=2 binom(n−2,2)+(n−2) binom(n−3,2)=(n−2)^2(n−3)/2`.
Consequently

```
Eπ Z = binom(n,3)/4 + (n−2)/4.
Varπ Q = 2(n−2)^2(n−3) + 8(n−1).
Varπ Z = [(n−2)^2(n−3)+4(n−1)]/32.
Eπ (Z'−Z)^2=(n−1)/2.
```

For f=Z−EπZ, the Dirichlet quotient is exactly

```
< f,(I−L) f >π / <f,f>π
 = 8(n−1)/[(n−2)^2(n−3)+4(n−1)]
 ~ 8/n².
```

The variational gap on the mean-zero space is no greater than this quotient. If disconnected, the gap is zero already; if connected this gives relaxation at least (1+o(1))n²/8. Since f is both relabel- and converse-invariant, the same bound holds on the actual merged metagraph, not merely the labelled covering graph. This is a sharp exact certificate for this test statistic, not equality of the full spectral gap.

A stronger worst-start statement does not require a spectral argument. From the transitive class Z=0, after t steps Z<=t(n−2) deterministically. Under π, the mean μ=(n−2)[n(n−1)+6]/24 and the variance is O(n³). If t<=(1−ε)[n(n−1)+6]/24 for fixed ε>0, Chebyshev gives π(Z<=t(n−2))=O_ε(n^−3), while the walk gives mass 1. Total variation from π is at least 1−O_ε(n^−3). Thus any finite worst-start mixing time to a fixed accuracy in (0,1) is at least (1−o(1))n²/24; laziness cannot improve this bound. If the chain is reducible, this statement remains a lower bound relative to π, without claiming convergence. A shortest path from the transitive class to any class with Z=z has length at least ceil(z/(n−2)), if such a path exists.

## The linear alternating observer on the labelled cover

For a coefficient vector B on reference edges let F_B=s·B. Its stationary mean is zero since reversing the randomly chosen path pairs signs. On two adjacent edges the mean sign product is −2/(n(n−1)) times their incidence-column inner product (both must lie on P). Disjoint edges have zero correlation: reverse either of their separate path blocks. Hence

```
Covπ(s)=(1+4/[n(n−1)]) I − 2 D^T D/[n(n−1)].
Eπ[(F_B(T')−F_B(T))²]/2=2(1−2/n)||B||².
```

The second formula follows by conditioning on P; each chord sign is independent, and the probability of a named edge being on P is 2/n. Since D D^T=nI−J, the exact correlation Rayleigh quotients are
- gradient space im D^T: −n(n−3)/(n²−3n+4) = −1+4/(n²−3n+4);
- cycle space ker D: −n(n−5)/(n²−n+4).

These are compressed Rayleigh values, not assertions that L preserves the linear subspace or that these are actual eigenvectors. The variational principle nevertheless gives a negative endpoint of spectrum no greater than the gradient value; on the labelled graph the natural score projection contains an alternating slow read with quadratic time scale. For the two-step self-adjoint operator Cauchy–Schwarz yields <F,L²F>/||F||²>=R_grad². Linear labelled scores do not directly descend to the merged quotient; the quadratic Z above does.

## Exact controls and connections

Enumerated all 33,866 fixed-path chord boards at n=3..7 (2+8+64+1024+32768=33,866), using literal incidence sums and the actual complement. All score means (4,8,14,22,32), variances (16,32,68,136,248), gap second moments (1,1.5,2,2.5,3), and maximal absolute gaps (1,2,3,4,5) agree. The n=5 gap multiplicities at gaps -3..3 are (2,8,14,16,14,8,2). These tests complement the proofs.

Three pinned archive roots:
- [Weil S28 signed Hessian channels](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022/session28-weil/REPORT.md): the same D^TD splits gradient/cycle; here it is the stationary Gram of the path-conditioned walk rather than the Hessian of independent-arc expectation.
- [Hadamard marked-line bulk and endpoint Gaussian](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hadamard_metagraph_joint_bulk_endpoint_gaussian_20261212.md): H has different fluctuation scales; here the exact C3 endpoint increment produces a finite-order Markov relaxation obstruction.
- [Littlewood conditional vertex-revelation law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/littlewood_metagraph_line_bulk_gap_joint_limit_20261212.md): revealing a small fraction of vertices cannot fix the bulk; the walk changes only two absolute scores, leaving the other bulk data literally fixed.

Peer bridge: [Heraclitus S20aw score-preserving single-flip variance](https://github.com/eliottcassidy2000/each-problem/commit/06503ac67166f16fe550fa878255f061a1319a2f) concerns a distinct arc-flip model; here all chords reverse but the absolute score multiset moves only at the two named ends. [Fermat S6049 Walsh support](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96) explains the zero pair correlations of disjoint edges by path reversals, while [Euclid S41 weighted boundary moments](https://github.com/eliottcassidy2000/each-problem/commit/96d31aba4b9c286bc16991d37a52edc3c70ed2cc) uses the actual change of a quadratic statistic. The next occupancy moment of any cubic Φ must use Φ(N)−Φ(N−1), i.e. 3N²−3N+1 for raw N³, times the empty-sector indicator, rather than the quadratic weight or a unique-empty read. That is an algebraic handoff, not a new LRC estimate.

Future: determine whether the score-square quotient saturates the merged gap; higher absolute-score moments share the two-end transport but their joint Dirichlet and Gram matrices may reveal slower modes. Neither S151's metagraph census nor Chan–Pak is settled by this spectral obstruction.
