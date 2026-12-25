# Transfer 527–529: ordinal block spines admit new eigenvalues but lose the unit baseline

## Archived distinctions retained

- [S90bd, dimension ladder](https://github.com/eliottcassidy2000/math/commit/f87458af6eb52145970dd49ec9382618dae3e78c): a numerical trace does not become a state dimension merely by feeding it back. The rational Cayley law with denominator 1+zw is conjugate to multiplication by (1+z)/(1−z); its complex group is the sphere minus ±1, not the full unit disk (z=w=i/2 gives 4i/3). Here the state dimension and the eigenvalue of a repeat are calculated separately.
- [S90be, doubling and cosets](https://github.com/eliottcassidy2000/math/commit/e20624e28e365bef134a5f943378b56b1ccecef6): for positive integers m,n, log₂(m/n) rational implies m/n is an integral power of 2 by prime valuations. This retains the odd core. Logs of positive integers are discrete, not dense; the quotient R/Q with its quotient topology is indiscrete because nonempty open saturated sets meet every translate of Q. Here endpoint reads matter despite identical coarse scales.
- [S90bf, run dimensions](https://github.com/eliottcassidy2000/math/commit/4d2b9742bd8c1814a6ba8786585a59b0d46d3280): distinguish two unlabelled order-three tournaments (eight labelled), four unlabelled order-four tournaments, and a count of transfer states. Transitive tournaments already have fully spread scores at order three. No topological dimension follows from the numerical matches. The operational dimension below counts live path runs, not vertices or arcs.

## Ordinal-block extension of the fixed-hub flag

Use the [transitive-spine theorem](https://github.com/eliottcassidy2000/each-problem/commit/8af5d80954e4504806f66b5d0291665562610cc4). Keep h fixed hubs and replace its spine letters by nonempty finite tournament blocks B_i, with all arcs pointing from each earlier block to each later one. Internal arcs and the contact bits of each vertex with the hubs are arbitrary. For a nonnegative integer j let Q_j(B) count ordered j-tuples of directed paths partitioning B, allowing empty runs. Equivalently sum the product of H(B[S_i]) over named ordered partitions; Q_0(B)=0 for nonempty B.

All block transfers are simultaneously triangular. For a fixed hub order, decompose a Hamilton path into h+1 ordinary runs; inside each run, whole blocks have to appear in ordinal order because there are no backward inter-block arcs. Processing one block assigns a subset and its Hamilton order to each run. If a run is being opened, check its first contact; if it already existed, every concatenation arc is automatic. Only the last contact (where applicable) must be retained for the final filter. Hence the occupied-run subset and binary endpoint tensor flag from the one-letter proof work unchanged.

In one fixed occupancy block with a chosen zero-sum flag set, assigning a nonempty path of B to a flagged run makes that reset diagonal zero. On the other occupied runs the diagonal is one, irrespective of endpoint bits. Empty assignments are identities. Thus the diagonal at this state counts exactly Q_j(B), with j the number of occupied runs not carrying a zero-sum flag. For a repeated word W=B₁⋯B_ℓ the diagonal entries are
```
λ_j = ∏_(i=1)^ℓ Q_j(B_i),     0≤j≤h+1.
```
With fixed exterior prefix and suffix, the Hamilton sequence is an entry of the powers of this word transfer. This applies also to blocks with mixed contacts; the dependence of the diagonal on the internal tournaments is real and the hub contacts only affect off-diagonal terms and the output read.

For j≥1, Q_j(B)≥H(B); a nontransitive B has H(B)≥3, because its directed triangle has three Hamilton paths and insertion of the other vertices can extend each while preserving its restricted order. Therefore, if any repeated block is nontransitive, none of the eigenvalues is 1. The literal repeat cannot have an exact sequence d+C b^m with d≠0, C≠0 and b>1, even eventually: any recurrence annihilator would have to vanish at both 1 and b. This closes the fixed ordinal-block loophole for the desired unit baseline, not all fixed-hub constructions with nonordinal ordinary arcs.

If a prime p occurs as a repeat eigenvalue with j≥2, Q_j(B) is divisible by j (freely cycle all j named slots on assignments of the vertices of the nonempty block) and Q_j(B)≥j^|B|. Hence W must consist of a single singleton block and j=p. At j=1 a prime eigenvalue is possible as the product of the internal Hamilton counts, necessarily with one prime-count block and the rest transitive. Such a word loses eigenvalue 1 by the preceding result. So the prime-slope plus unit-baseline architecture still needs at least p−1 hubs; supplying a nontransitive block alone does not bypass that bound.

## Physical demonstration of the tradeoff

Wrap an ordinal spine U=B^⊕m in two hubs x,y with U→x→y→U. The board is strong for m≥1. If the hubs occur x then y, the allowable Hamilton orders are exactly the two named U-runs around adjacent hubs, counted by Q₂(U). If they occur y then x, all ordinary sites must lie between them, counted by H(U). Thus
```
H = Q₂(B)^m + H(B)^m.
```
For a directed triangle B, Q₂(B)=12 and H(B)=3, giving literal strong boards with H=12^m+3^m. The nontransitive block genuinely introduces an eigenvalue unavailable to the two-hub single-letter repeat, but the baseline grows. It does not supply a dyadic Q₂ reservoir or an all-values inverse.
