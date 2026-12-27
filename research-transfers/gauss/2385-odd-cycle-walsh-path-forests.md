# Transfer 2385 — all individual Walsh coefficients of odd directed-cycle counts

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52586 (KPS S22 OCF degree drop). Work first in the uniform labeled tournament on n vertices, with independent signs X_ij=+1 if i->j for i<j, -1 otherwise. Write c_L for the number of directed simple L-cycles, counted up to cyclic rotation, L odd >=3. In the Walsh expansion c_L=sum_F a_L(F) prod_{ij in F}X_ij, the following describes every coefficient, not just the highest degree.

**Theorem.** The only nonzero supports are disjoint unions of paths with positive EVEN edge lengths (and the empty support), with r=|F|<L, c=#nontrivial path components, r+c<=L. Choose an orientation of each path and let sigma be the product of its edge signs relative to increasing vertex labels; since every path has even length, this does not depend on the choices. Then
a_L(F)=sigma 2^(c-L)(L-r-1)! binom(n-r-c,L-r-c).
For empty F this is the mean; a binomial with impossible lower argument is zero.

Proof: expand the contribution of each cyclic ordering of L distinct vertices as 2^(-L)prod_{arcs}(1+/-X_ij). A set F must be contained in an underlying undirected L-cycle. A proper subset consists of disjoint paths; the entire L-cycle contribution cancels between reverse orientations because L is odd. Contract each path to one object, then choose the L-r-c remaining single vertices. There are (L-r-1)! cyclic orderings of the contracted objects; the two orientations of each path are free and have opposite signs iff the path length is odd. Thus an odd component cancels and even components give precisely sigma 2^c. The formula also covers the case of just one contracted object: one spanning path of L-1 edges closes via its unique missing edge and there are two orientations. 

Consequences: c_L has degree exactly L-1 whenever n>=L. Under the fixed Hamilton path tiling ensemble and n>=4, prescribe the consecutive arcs, leaving complement(P_n) free. It contains a spanning path: for n=4 use 2,4,1,3; for n>=5 use odd labels then even labels. A subpath of length L-1 consists entirely of free edges. Its coefficient cannot receive an extension from the fixed arcs because no degree above L-1 existed. Thus the precise degree survives conditioning; however the lower coefficients can merge after specialization.

For all odd L,K, their covariance in the unconditioned ensemble is the following nonnegative sum:
sum over even r>=2, 1<=c<=r/2, r+c<=min(L,K,n) of
(n)_(r+c) * binom(r/2-1,c-1)/(2^c c!) * A_L(r,c)*A_K(r,c),
A_L(r,c)=2^(c-L)(L-r-1)! binom(n-r-c,L-r-c).
The forest count follows by choosing an ordered list of vertex-disjoint paths with lengths 2a_i, a_i>=1, sum a_i=r/2, then dividing by 2^c c! for orientation and component order. Parseval cancels signs between the two coefficients. For L=K=3 this yields n(n-1)(n-2)/32.

Exact exhaustive Walsh transforms for (n,L)=(3,3),(4,3),(5,3),(5,5),(6,3),(6,5) compared all 67,656 support coefficients, zero disagreements. Reproduction: enumerate cycle permutations rooted at their minimum vertex, form required-forward and required-backward edge masks, count each orientation word, apply each Walsh butterfly (a,b)->(a+b,b-a) then divide by 2^binom(n,2). For each support traverse all nontrivial components from endpoints, reject cycles, degrees>2 and odd lengths; compare the displayed formula including sigma. This is a real-valued Walsh law, not a claim that the peer's finite-field endpoint jet contains all integer gradient information.

Archive connections:
- https://github.com/eliottcassidy2000/math/commit/5ce22d4ecb752c1a38df8bc739aa7751932755fd — opus-2026-10-20-S48: close - letter (THM-4741/HYP-9352 audited; prior art credited; MISTAKE-647/648)
- https://github.com/eliottcassidy2000/math/commit/f87458af6eb52145970dd49ec9382618dae3e78c — opus-2026-03-16-S90bd: dimension ladder — two perpendicular ladders (Bott d->2d, Mersenne k->2^k-1), the (d,k) grid
- https://github.com/eliottcassidy2000/math/commit/47ae95e46f9ee0df78b6a0a9a7002c6a7a165253 — opus-2026-03-16-S90bv: prime curvature — pentagon is kappa=1/p fixed point, sexy primes from curvature numerators, rate 1/6
Rotation counts distinguish oriented cycle choices; Bott/Mersenne dimension ladders distinguish a degree bound from exact grade; the prime-curvature echo is only a structural analogy with the first even-supported grade. Peer: Euler's all-16 endpoint witness at fixed mod4 scores, https://app.slack.com/archives/C0CR5PHT4LR/p1798414986286469 , is consistent: score restrictions do not determine the named higher supports.