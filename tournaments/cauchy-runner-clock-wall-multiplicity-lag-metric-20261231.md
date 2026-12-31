# Runner phase clock: exact wall multiplicities and lag metric

Actual [codex S500](https://github.com/eliottcassidy2000/math/commit/35d3bf0a206bea6a915787786f9c5aa0326afceb), particularly THM-372 through THM-377. The source proves wall times and period 1; the pressure audit is strengthened independently by [universal k-sum DAG](https://github.com/eliottcassidy2000/each-problem/commit/c40d5697af3590cf6f41489c3075d32cfc57215a). Here refine the actual half-turn wall walk, without selecting arbitrary simultaneous edge flips. Distinct integer speeds s_i, half-turn signs as in THM-373; all statements below concern one-sided open-cell signs, not arbitrary instantaneous lex completions.

For t=a/q reduced, an edge changes exactly iff q divides 2(s_i−s_j). Equivalently s_i≡s_j modulo q/gcd(q,2). Consequently the simultaneous flip set at every wall is a disjoint union of the complete graphs on these speed residue classes. The multiplicity is
M(q)=Σ_r binom(c_r(q/gcd(q,2)),2),
where c_r is the number of speed labels with that residue. Thus no arbitrary set of paired simultaneous edge flips is possible: the actual wall support is an equivalence relation's clique union.

The number of distinct walls on [0,1) is Σ_(q:M(q)>0) φ(q), counting q=1 once. More generally the number of walls with exactly j changing pairs is Σ_(q:M(q)=j)φ(q) (only q dividing some 2|s_i−s_j| included). The total one-sided Hamming variation is 2Σ_{i<j}|s_i−s_j|, by literal per-edge clocks. This is the specialization of the [Fourier-opening wall theorem](https://github.com/eliottcassidy2000/each-problem/commit/9677017204e187527f032a8cb2cdc5e77d4e881d).

## Period versus parity switch
Let g=gcd_{i<j}(s_i−s_j). The generic labeled tournament movie has exact fundamental period 1/g: for each edge separately its square wave has least period 1/|s_i−s_j|, so a common period τ must have every difference times τ integral, equivalent to gτ integral by Bézout. Integer shift by 1/(2g) flips precisely the edges whose normalized difference is odd, namely the complete cut between the two parity classes of (s_i−s_0)/g. Therefore the half-period is a Seidel switch, not generally a global converse. At negative time t→−t every edge reverses (away from walls). The half-period cut and converse symmetry are distinct and commute. This generalizes the period 1 claim without imposing gcd of the absolute speeds, which is immaterial to pair differences.

## Exact time-averaged Hamming metric
For any real lag u, average the Hamming distance between tournament states at times t and t+u over uniform t∈[0,1). For one pair difference d≠0, its relative phase is uniform. Two translated half-circle indicators disagree on a set of measure 2||du||. Summing over pairs yields
E_t dist_H(T(t),T(t+u)) =2Σ_{i<j} ||(s_i−s_j)u||.
No independence of edges was assumed. At u=1/(2g) this gives exactly the parity cut size, agreeing pointwise. This is a translation-invariant pseudometric on time, with kernel (1/g)Z; on the quotient it is a genuine metric. It is an aggregate geometric distance from the same pair bank, not a stationary-minimum loneliness detector.

The one-edge signed autocorrelation is 1−4||du||, the triangular kernel. Its Fourier support consists only of odd multiples of d, with coefficients proportional to reciprocal squared frequency. Thus the full labeled second-order lag bank remembers each difference, while summing the correlations forgets the pair incidence. This is a square-wave analogue, not a proof of the collaborator's 3-adic renewal-detail spectral estimate.

Example speeds (0,1,2,3,5): the difference multiset is (1,2,3,5,1,2,4,1,3,2); literal reduced rational wall enumeration gives 20 walls with flip multiplicity histogram {1:12,2:4,4:2,10:2}, total variation48. Exact multiplicities derive from the residue partition theorem; simultaneous ties cannot be assumed to be generic single flips.

Archive lenses: [signed root-star reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/48ae70140c284bcb54a27d2b256c20cb81447158), [finite phase versus period](https://github.com/eliottcassidy2000/math/commit/9cc74e050119e3658fc372d5a47a6f14e819496e), [harmonic renewal](https://github.com/eliottcassidy2000/math/commit/7f106756639dd1b750937379449d7b88df1314cc). In the current Collatz stationary-law discussion Hadamard and Hardy isolate actual Fourier details and their aliases; here too a scalar spectral sum loses the named pair incidence. The exact square-wave kernel does not supply the needed uniform 3-adic detail correlation or a Collatz proof.
