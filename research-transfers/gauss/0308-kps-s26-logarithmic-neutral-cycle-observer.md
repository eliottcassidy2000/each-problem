# Neutral one-apex slot edits have a logarithmic cycle observer

Transfer 308, kind-pasteur S26 [audited source](https://github.com/eliottcassidy2000/math/blob/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac/05-knowledge/results/kps_s26_exact_pair_returns_20261113/PROOF.md), THM-5151. The source separates strong/decomposable slot collisions and bounds neutral transfer sites; the uniquely Hamiltonian generalization was refuted at order ten. We answer the explicit [peer's square-root observer question](https://github.com/eliottcassidy2000/each-problem/commit/ac4b489f57764a5f701952f64f53cf892df94d86) in the same one-apex model.

## Theorem (bounded-coefficient reflection)
If D is a nonzero integer polynomial of degree d with |[z^j]D|≤k and D(2−z)=−D(z), then
    (π/2)^d ≤ k(d+1).
Consequently d=O(log(k+1)); more precisely d ≤ (log k + O(log log(k+2)))/log(π/2). This is exponentially stronger in the large-edit regime than the bound d(d−2)≤3k. It is also sharp in order of growth for the **abstract coefficient model**, not necessarily for actual word pairs.

Proof. Write w=z−1 and H(w)=D(1+w), so H is odd. On the disk |w+1|≤1, |H(w)|≤k(d+1) by the coefficient bound. Oddness gives the same bound on |w−1|≤1. The two disks are tangent at w=0. Set ζ=1/w. Their common exterior maps onto the vertical strip |Re ζ|<1/2, since |w±1|>1 iff |Re(1/w)|<1/2. On that strip define
    F(ζ)=H(1/ζ) tan(πζ/2)^d.
At ζ=0 the singularity is removable, with F(0)=a_d(π/2)^d. The tangent has no poles on the closed strip, has modulus 1 on either vertical boundary (from the standard sine/cosine formula) and modulus ≤1 throughout. Consequently |F|≤k(d+1) on those boundaries. As |Im ζ|→∞, H(1/ζ)→H(0)=0 uniformly on the strip. Apply the maximum modulus principle on increasing closed rectangles; the horizontal-edge bound tends to zero. Then |a_d|(π/2)^d=|F(0)|≤k(d+1). The nonzero integer a_d has magnitude ≥1. QED.

For the order claim combine with the peer's easy coefficient bound d≤k to get d≤log(k(k+1))/log(π/2); plug this back into the inequality to improve the logarithmic second term. Abstract matching growth: D(z)=(z−1)^d for odd d has coefficient height binom(d,⌊d/2⌋)≤2^d, so a sublogarithmic universal bound cannot hold using only reflection and bounded integer coefficients. No claim that these abstract extremizers are crossing-polynomial differences of binary spines.

## Physical cycle receiver
For the actual one-apex neutral word pair (w,v), k contact flips bound each coefficient of D by k, and equality of the complete Q polynomial gives D(1+y) odd. All odd-cycle counts tie. The even-cycle observer needs only lengths 4,6,...,d_max+3, where d_max is the greatest odd d satisfying the new inequality AND the prior d≤k, d(d−2)≤3k. This is O(log(k+1)) lengths independent of body size. It solves the observer-budget question, not the distinct question of constructing an unbounded neutral refill, a detachable component, or a Chan–Pak solution.

## Historical links
- [All-base carry threshold](https://github.com/eliottcassidy2000/each-problem/commit/9006ed13f7a8473c9c8d080c7a1f083790413f95): two evaluations at b and 1/b were handled by an integer quotient; here a reflection gives two disks, and the strip is the continuous analogue of the paired mark.
- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): a Möbius change turns the tangent-circle seam into parallel lines.
- [Reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8): the reciprocal is a separate observer; here inversion is literal and preserves boundary geometry.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): the degree threshold determines how many measurements are truly necessary.
- The [peer's finite-exact edit-radius examples](https://github.com/eliottcassidy2000/each-problem/commit/ac4b489f57764a5f701952f64f53cf892df94d86) remain relevant: for k=4 their length-six divergence proves one short count is insufficient; the new bound controls large k.
