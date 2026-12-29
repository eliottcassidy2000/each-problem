# S269: exact transitive-to-regular reversal distance and a normalized quantum speed limit

Transfer 1316, index 1052. [Pinned S269](https://github.com/eliottcassidy2000/math/commit/441a0af790c9ee7d9845e85dddac8bdc46f2654a) reports finite n quantum-walk examples, GOE ratios, and extrapolates O(1) travel to regular tournaments. Those finite examples do not establish universality or an asymptotic speedup. Here is an exact geometric distance and resulting upper bound on arrival probability at a fixed normalization.

Let n=2m+1 odd. On the single-arc reversal metagraph (with or without merging converses), the distance from the transitive class to the collection of regular classes is exactly
```
D=m(m+1)/2=(n²−1)/8.
```
Proof: the transitive score multiset is 0,1,...,2m, so its total absolute deviation from regular score m equals m(m+1). One arc reversal changes two scores by one each and reduces that deviation by at most two. Relabeling and converse cannot change it. This gives the lower bound. For the upper bound, name upper-shore vertices with scores m+i (i=1,...,m), lower-shore vertices with scores m−j (j=1,...,m), and the middle vertex. In the transitive tournament all upper vertices beat lower vertices. Reverse precisely the upper-to-lower contacts with i+j≥m+1. Row i contains i contacts and column j contains j, so all degrees become m, with exactly D reversals. This is the literal Ferrers staircase, not an approximate transport.

## Normalized quantum arrival bound

Let H be any self-adjoint generator on the quotient vertex Hilbert space, supported on adjacency edges or diagonal sites and with operator norm≤1. This includes the normalized symmetric simple random-walk adjacency D_deg^(-1/2) A D_deg^(-1/2), and the physical quotient adjacency divided by its physical degree M. Let |T⟩ be transitive, and Π_R project onto all regular classes. Then
```
||Π_R exp(−itH)|T⟩||² ≤ min(1, [e^{|t|}|t|^D/D!]^2).
```
Indeed Π_R H^k|T⟩=0 for k<D by distance, including any loops. The Taylor series and operator norm bound give Σ_{k≥D}|t|^k/k!≤e^{|t|}|t|^D/D!. At fixed bounded t the logarithm of the bound is −2D log D+O(D), and when |t|=o(D) the probability tends to zero. Even at t=cD with e^c e c<1 (e.g. c=1/4), the probability is exponentially small in D by Stirling. Thus no norm-one nearest-neighbor metagraph Hamiltonian reaches the regular sector with positive limiting probability in o(n²) time. A generator with norm growing like M may have different physical units, so this does not refute a finite-time observation using unnormalized A, nor rule out quantum advantages at comparable normalizations.

The one-step classical walk cannot arrive in fewer than D steps either; a continuous rate-one classical walk's probability by time t is at most Pr(Poisson(t)≥D). Note that we do not infer a spectral gap, GOE statistics, an actual fixed-time quantum lower bound, or a universal absence of quantum speedup. This is a propagation bound based on an exact named-score invariant.

Three lenses: [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) gives a related score/Ferrers seam; [tournament metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) keeps the actual physical flip; [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) distinguishes local moves from quotient structure. The [physical/simple coupling](https://github.com/eliottcassidy2000/proven-conjectures/commit/a5fc50f7757c4156acb30bd96ca7d78cf63fda57) only treats classical stationary paths; the present comparison holds from the extreme transitive starting point for any normalized self-adjoint nearest-neighbor generator.
