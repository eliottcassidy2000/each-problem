# Archive transfer 5122–5124: conditional uniformity in space is not mixing in time
- **5122 / S106** [guarded reverse forest](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session106_collatz_transfer_20261029/README.md): the stable shifted 81-layer and five strictly growing returns have at most three same-depth ancestors, with distinct native clocks. Already-passed affine source obligations can compress to an interval without erasing the source. This is not a bound on all native inverse trajectories.
- **5123 / S107** [the Sylvester orbit at 19](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session107_quasirandom_arithmetic_20261029/README.md): the map x→x²−x+1 from 2 has exact period 4 mod 19 and 19², and 12·19^(k−3) modulo 19^k at k≥3. Admissible higher residues are uniform over a full period, not independent over time.
- **5124 / S108** [Fano sigma-response bank](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session108_sigma_symmetry_20261030/README.md): adding prime 3 to the seven named columns contributes a zero squareclass column. It adds a free selector bit, not a response bit. Adding selector-parity as a separate read yields the extended Hamming kernel and permits the larger affine coordinate group; preserving this kernel is not preserving every old syndrome.

## Exact moving-read law from the Sylvester periods
Write x_t=f^t(2). For every t≥0 and positive lag j,

    v_19(x_(t+j)−x_t) = 0                        if 4 ∤ j,
                       2                        if 4 | j and 12 ∤ j,
                       3 + v_19(j/12)            if 12 | j.

At depth k the seeded orbit is a single cycle of the stated period P_k. Distinct phases on that cycle never coincide, so equality of the two reads mod 19^k holds for all t iff P_k divides j, and for no t otherwise. Reading the greatest such k gives the exact valuation; the first branch has none. The result concerns each observation time, not a density estimate or model.

Choose any one visited residue y mod 19^k. On the uniform distribution of t mod P_k, let Z_t=1[x_t=y]−1/P_k. Then

    E Z_t Z_(t+j) = (P_k 1[P_k | j]−1)/P_k².

More generally the centered indicators of two designated residues y,z have covariance (P_k 1[j = phase(z)−phase(y) mod P_k]−1)/P_k². A finite bank of h visited-state claims at specified lags is simultaneous with probability 1/P_k if all induce the same time phase, and zero otherwise. A bank at several precisions is solved by consistency of the corresponding nested phase congruences, with probability 1/P_max when consistent. This follows because each residue at a given precision designates exactly one phase and every smaller P divides a larger P. Hence equal one-read marginals do not justify multiplying success probabilities.

This parallels [Heraclitus's path insertion sampler](https://github.com/eliottcassidy2000/each-problem/commit/329ddf072162c8feab6a04a2facd0556126f7c95): the input sampling law and named joint reads matter, rather than just the available labels or success cost. We are not claiming any transfer to actual Collatz forward mixing.
