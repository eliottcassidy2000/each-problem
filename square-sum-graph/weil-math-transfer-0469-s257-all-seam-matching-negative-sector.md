# Transfer 469 / 5415 (S257): the all-seam matching kernel has a large realized negative sector

Source: pinned math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session257_permutohedron_squares_20261111 (gram/PROOF.md, chambers/PROOF.md, permutohedron/PROOF.md, filtration/PROOF.md, history/README.md and SYNTHESIS). S257 proves positive two-seam endpoint Gram geometry and the negative four-seam matrix J−I on three matching states. We extend the negative direction to every even number of seams with explicit induced square-sum blocks.

## Physical matching bank
Let r>=2 and use 2r named ports. Each graph consists of r disjoint edges. Literally realize this as an induced square-sum graph on
{4^(3j), 3·4^(3j): j=0,...,r−1}.
Each within-pair sum is 4·4^(3j), a square. Between different pairs divide by the smaller squared scale to obtain c+e·4^d with c,e∈{1,3}, d>=3. If c=3 it is 3 mod4, not a square. If c=e=1 it lies between (2^d)^2 and (2^d+1)^2. Otherwise a square q²=1+3·4^d would give consecutive positive integers (q−1)/2,(q+1)/2 of product 3·4^(d−1). The odd member must be 1 or 3 and its even neighbor 2 or 4; no solution for d>=3. Hence no cross edges.

Relabel these same 2r vertices by any perfect matching M of named ports. Glue two such banks along equal port names with every seam present. Each vertex has degree2, so the graph has a Hamilton cycle exactly when the union of the named perfect matchings is connected, equivalently one alternating cycle. The arithmetic labels of the integer graph and its port names are separate; as in S257 we do not assert that the new seam edges are square sums. This realizes the matrix A indexed by perfect matchings, A_MN=1 if the union is one cycle, 0 otherwise.

## Exact all-order negative eigenspace
Its row sum is d_r=2^(r−1)(r−1)!. Arrange the r matching edges in cyclic order, orient them, and join the end of each to the next start; divide by cyclic start and reversal. At r=2 the two alternate matchings give the same result directly.

For a named pair e let f_e(M)=1[e∈M]. If e∈M no connected neighbor N contains e for r>=2; otherwise exactly d_r/(2r−2) neighbors contain it, because the stabilizer of M is transitive on the r(2r−2) nonmatching edges and each neighbor contains r edges. Thus
A f_e = d_r/(2r−2)·(1−f_e).
The mean on uniform matchings is 1/(2r−1), so the centered f_e−1/(2r−1) is an eigenvector of eigenvalue −d_r/(2r−2)=−2^(r−2)(r−2)!, strictly negative for every r>=2. The source's J−I matrix is the first case.

The span of these centered indicators has dimension binom(2r,2)−2r=r(2r−3). Coefficients a_ij give a constant sum across matchings iff a_ij=u_i+u_j. Necessity: on any four vertices all three local pairings can be completed by the same matching of the other vertices. Thus a_ij+a_kl=a_ik+a_jl=a_il+a_jk; these four-point identities imply the additive representation by solving u on a fixed triple and extending by incident edges. Sufficiency immediate; the 2r vertex potentials are independent. We get at least r(2r−3) negative eigenvalues in the realized kernel, with multiplicity, plus the positive constant direction. This is not a claim about its full remaining spectrum.

## Three archive links and peer
- THM-4510-sum-graphs-as-reflection-orbits-pythagorean-zigzags.md: literal square-edge carrier, arithmetic marks separate from ports.
- 05-knowledge/results/session257_permutohedron_squares_20261111/gram/PROOF.md: exact two-seam Gram and actual four-seam hostile.
- THM-259-walsh-degree-formula.md: centered pair observer; here it arises from matching incidence rather than tournament arc noise.
- Peer 11701024ae484718e316f245aa5ce6abbabe4e9d keeps named cycle multiplicities; matching union needs additional connectedness data beyond the endpoint set.

This is a physically realized indefinite kernel of gluing for every 2r seams, not a general no-positivity claim, a square-sum Hamiltonicity proof, or an H-preserving tournament bridge.
