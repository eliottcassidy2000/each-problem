# Even nonsplit residue masks cannot beat the robust cyclic product

The [coprime quotient law](https://github.com/eliottcassidy2000/each-problem/commit/72d5aa8818db3b19f4f35a6751c2a145082389d3) left an apparent escape via periods sharing a prime with the lower modulus. In fact the exact optimum is

    F_A(Q) = Q · c₃(A;m)

for **every** period Q, when the lower modulus m is odd. Here A is a fixed linearly 3-AP-free set in [0,m), c₃(A;m) is its cyclic maximum, and robustness requires the residue-mask product to be 3-AP-free for every linearly AP-free upper carrier. The proof below rounds cardinalities to actual cyclically AP-free lower subsets. It does not require a coprime section or equidistribution.

## A complementary threshold rounding

It suffices by the coprime law to prove the result for odd Q: its power-of-two part is coprime to m and can be removed. For each t=1,…,Q, take the following subset A_t of A:

- an even label a is included if |S_a|≥t;
- an odd label a is included if |S_a|≥Q+1−t.

Each a is selected exactly |S_a| times. We claim every A_t is cyclically 3-AP-free.

Any wrap triple a₁+a₃−2a₂=σm, σ=±1, has endpoints of opposite parity because m is odd. Thus it uses both thresholds, one appearing twice. If all its labels are selected, the three masks are nonempty. Robustness means that S_(a₁)+S_(a₃) is disjoint from the appropriate translate of 2S_(a₂). Let H be the stabilizer of the sumset in Z/Q and h=|H|. Because the sumset is H-invariant, it is also disjoint from the translate of 2S_(a₂)+H. By [Kneser's sumset bound](https://arxiv.org/abs/1303.3539),

    |S_(a₁)+H| + |S_(a₃)+H| + |S_(a₂)+H| ≤ Q+h.

Here |2S_(a₂)+H|=|S_(a₂)+H|, since Q is odd. Each H-saturated mask cardinality is a multiple of h. Hence a label with threshold t contributes at least h ceil(t/h); one with threshold Q+1−t contributes at least h ceil((Q+1−t)/h). The ceilings sum **exactly** to Q/h+1, since h divides Q. Both are positive, so the repetition of either threshold makes the total strictly exceed Q+h. Contradiction.

Averaging gives Σ|S_a|=Σ|A_t|≤Q c₃(A;m). Conversely, full masks on a fixed cyclic maximum and empty masks elsewhere attain equality. For the odd-Q rounding, equality also forces every one of the Q displayed threshold subsets to be a cyclic maximum. In particular if that maximum is unique, the only optimal odd-Q mask takes full fibers there and empty fibers elsewhere.

## Inexact masks and the actual upper carrier

If any assignment of masks has M named modular wrap witnesses, delete one permitted entry from each witness. At most M deletions remove them all, because deletions cannot create new witnesses. Thus for **all Q**,

    M ≥ (Σ|S_a| − Q c₃(A;m))_+.

This extends the earlier coprime-only witness lower bound. It concerns modular witnesses; each one can be realized by some linearly AP-free upper triple, but those witnesses need not all occur in the same actual extremizer.

For an upper B whose residues are ε-close in total variation to uniform modulo Q, any robust mask has at most |B|(c₃(A;m)+ε|A|) surviving sites. Thus neither nonsplit residue layers nor additional residue precision break the cyclic-product ceiling in this robust model. A genuinely B-dependent mask can exploit that some modular witnesses have no literal upper representatives; the theorem does not exclude that, or yield either signed mean for #142.

## Three archive comparisons

- [The realizable-good discrepancy ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20053-L20059): a residue obstruction should not be confused with a forbidden configuration in one chosen physical carrier.
- [The signless cycle Laplacian parity test](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35363-L35371): parity is structural, not merely an aggregate statistic. The opposite-parity endpoints here force the complementary two-threshold allocation.
- [Runner-tiling realizability versus independent arcs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58736-L58740): a formal capacity vector is weaker than compatible named configurations. The rounding turns compatible masks into actual cyclic lower sets.
