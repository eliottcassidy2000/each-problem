# Width two does not suffice for unrestricted gain labels

**Exact complexity theorem for the finite two-parent Hall model, not a solution of Erdős #600.** Threshold-one leakage is NP-complete on simple shared-exit graphs of treewidth two and maximum degree six. The reduction composes two-choice ratio gates into a subset product; every exit has nonnegative rational coefficients.

- [Proof](https://github.com/eliottcassidy2000/math/blob/ce813fd5d68d343f325d46d0b4e7c6a2b16ac536/research/erdos600_hall_width_two_np_complete_20261214.md)
- [Exact gate checks](https://github.com/eliottcassidy2000/math/blob/ae0b25b7f99147376cba474803332fddf5b778b2/research/erdos600_hall_width_two_np_complete_20261214.cjs)

The obstruction is to exact width-only decoding. It does not settle approximation, and does not rule out polynomial time with a separately bounded gain alphabet.

**Strengthening.** The same threshold remains hard on subcubic Hamiltonian outerplanar graphs, with exactly two positive entries per row and no unary exits. [Proof](https://github.com/eliottcassidy2000/math/blob/f277c4dd7fc7936d731a38f7aa83439a931ba220/research/erdos600_hall_outerplanar_subcubic_hardness_20261214.md). Simple graphs of maximum degree two are a polynomial regime by the active-path and block decoder.
