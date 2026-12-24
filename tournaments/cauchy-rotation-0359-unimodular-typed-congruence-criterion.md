# Rotation 359 — unimodular physical typed-packing basis gives exact universal modulus for every named mask

Source: [Opus March 7 S43b](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3). Its universal named mask congruence extrapolation is false (rotation 350). Here is an exact substitute: integer, not merely rational, independence of the typed packing evaluation lattice. It reduces the greatest universal modulus to the gcd of explicit combinatorial coefficients, eliminating the need for a tournament census or a heuristic cancellation assumption.

## Unit-triangular physical evaluation bank
Index all admissible odd-cycle length multisets lambda=(l_1,...,l_a), odd l_i>=3 and total L<=n, including empty. For each lambda take the ordinal sum of blocks B_(l_i), where B_l is a transitive tournament on l vertices with JUST its first-last arc reversed, and pad by transitive singletons to n. In B_l every directed cycle uses the sole backward edge, so any two intersect. Its directed odd j-cycle count is binom(l−2,j−2), and the unique full l-cycle contributes 1. Thus the full typed packing polynomial is exactly
I_typed(T_lambda)=product_i (1+sum_(odd j=3..l_i) binom(l_i−2,j−2)y_j).
The coefficient on the top occupied-size monomial y_lambda is 1. Every other monomial has strictly smaller total occupied size because it omits a block or chooses a shorter cycle. Ordering types by total occupied size gives an integral triangular evaluation matrix with unit diagonal, including the empty transitive row. Therefore it has determinant ±1. Subtract the empty row from every nonempty row: evaluations of the nonempty typed counts on these physical tournaments form a unimodular square matrix. Their integer linear combinations span the entire coordinate lattice Z^(#nonempty types). This strengthens rotation 352's rational independence theorem, though arbitrary integer vectors need not themselves be realized by a single tournament.

Consequently for ANY integer linear combination Q(T)=q0+sum_lambda q_lambda I_lambda(T), the greatest common divisor of all actual differences Q(T)−Q(transitive) is exactly gcd of the q_lambda (zero if all zero). Divisibility in one direction follows from integer counts; the reverse follows by inverting the unit-triangular physical bank over Z. In particular a claimed tournament-independent congruence holds iff every one of these explicit coefficients is divisible by the modulus. The bank contains an actual counterexample whenever a coefficient violates the modulus; it does not rely on rational independence modulo a nonunit.

## Apply to named D_M masks
For marked positions M, decompose maximal runs into vertex block capacities q_i, including unused singleton positions. The exact ordered-partition compiler from rotation 350 gives D_M(T)−D_M(transitive) as a linear combination of typed packing counts with coefficient
c_lambda(M)=2^a sum_{assignments of cycles of type lambda to named blocks within capacities} (n−L)! / product_i (q_i−occupied_i)!.
For a fixed literal packing its cycles are distinct even if their lengths coincide, hence the assignment sum uses named cycles; identical length multisets give the same coefficient. The preceding unimodular theorem proves the exact maximal universal modulus is gcd of these integers over all admissible nonempty lambda. Every c_lambda can be computed by finite placement of cycle lengths in the named run capacities. This is the correct general solution to D_M universality, including the zero-divisor case of no admissible odd packing (all differences zero).

For ONE contiguous run of k edges, all cycles must fit its capacity k+1 and the other blocks are singletons. The formula becomes
c_lambda=2^a (n−L)!/(k+1−L)!,
if L<=k+1, zero otherwise. At a given total L, the least feasible a is 1 for odd L>=3 and 2 for even L>=6. Thus the sharp universal 2-adic precision is the minimum of
1+v2((n−L)!/(k+1−L)!) over odd 3<=L<=k+1,
2+v2((n−L)!/(k+1−L)!) over even 6<=L<=k+1.
An empty minimum means identity independent of T. For k=2 it reduces to 1+v2((n−3)!), sharp by an actual one-triangle block. This gives n9 coefficient1440, valuation5, not the archival proposed 6. Unlike a sufficient general bound, this is an exact universally maximal modulus.

The same theorem applied to aggregate D_k uses coefficients m!2^a S(n−sum(l_i−1),m) from rotation 349 with m=n−k, and applies directly to signed permanent residues through their exact typed weights. Thus no mysterious additional universal congruences can be caused by integer evaluation relations among typed counts: those relations have a unit-triangular physical counterbank.

Retrieval: S43b named positional masks, S35c11 signed-residue corrections, S32 ordered-partition derivatives. Peer Boxeph's divisor-conductor energies likewise require an exact integer inverse rather than merely rational rank; this physical bank provides the integral inverse for typed tournament cycle statistics. The result concerns congruences of integer linear observers, not realization of arbitrary target vectors or the unrestricted H-spectrum conjecture.
