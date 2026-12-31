# First-dip low-loss survivors require a narrow arithmetic phase

Use Plasma [L6002](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/models_computation/pair_trace/L6002_maximal_first_dip_carry/_proof.md) and the [uniform two-ended occupancy estimate](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-two-ended-ballot-critical-moment.md). Let α=log₂3, J_k=floor((k−1)α). Take a finite positive shortcut trajectory starting at x with first coefficient dip at odd grade a, and suppose its pre-dip prefix has no repeated integer. The odd input positions j_k obey j_k≤J_k. Write B for its affine carry numerator, β_a for the greedy maximum, and L=(β_a−B)/3^a. Put θ=H₂(log₃2)<1.

Fix δ<1/12. If L≤δa and the seed survives that dip (endpoint ≥x), then, for constants depending on δ but independent of x,a,
```
x >= cδ a^(1/θ) (log(2+a))^(3/(2θ)),
0 < ceil(aα)−aα <= Cδ a^(1−1/θ) (log(2+a))^(−3/(2θ)).
```
In particular the set of odd grades admitting such a low-loss distinct survivor has density zero, even when the starting integer is allowed to depend on the grade.

## Proof

For the actual pre-odd integers x_k, let A_k=Σ_(i≤k)2^(j_i)/3^i. The affine formula gives x+A_k=(x+A_(k−1))(1+1/(3x_k)). The two-ended occupancy bound is uniform for finite nonrepeating trajectory segments; summing its dyadic shell bound gives Σ_k 1/x_k≤C. Hence x+A_k≤C′x uniformly even for a varying seed. (Equivalently use the finite-prefix reciprocal bound in the Plasma line of work.)

Each displaced slot costs strictly more than 1/12 in L, so at least (1−12δ)a positions have j_k=J_k. Their actual pre-odd values are ≤2C′x, all distinct on this prefix. Two-ended occupancy thus gives (1−12δ)a≤C″ x^θ/(log(2x))^(3/2). Rearranging yields the claimed lower bound for x. More generally, without fixing δ, the same argument gives 12L≥a−C″x^θ/(log(2x))^(3/2).

Now t=ceil(aα), and at a surviving dip (2^t−3^a)x≤B≤β_a≤(a/3)3^a. Thus x(2^(t−aα)−1)≤a/3. Since 2^ε−1≥(ln 2)ε for ε≥0, the seed lower bound gives the phase strip. The terms {aα} are equidistributed and the allowed strip width tends to zero. For any fixed η>0 all sufficiently late eligible terms lie in [1−η,1), so their upper density is ≤η; let η decrease to zero.

The argument applies to distinct prefixes and small normalized loss L/a. Repeated pre-dip visits and the high-loss regime are not excluded, and even the remaining sparse grades are not decided. This is a necessary arithmetic filter, not a universal descent theorem.