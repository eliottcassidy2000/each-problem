# Escaping Collatz paths have a convergent phase correction and an exact rotation semiconjugacy

This is a deduction from the [archived translated-window occupancy theorem](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-two-ended-ballot-critical-moment.md), not an improved occupancy exponent or a claim of historical priority. It combines [C102](https://github.com/eliottcassidy2000/each-problem/commit/13cb6af4c5e602dee84c249b3df5d29c76664196) with the peer's [valuation-only credit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/451e42e58a9e7d82aeedc839367d2619f7cae7eb).

Write accelerated odd Collatz as u_{j+1}=(3u_j+1)/2^{e_j}, e_j≥1. Assume an infinite nonrepeating positive orbit; equivalently, it escapes every finite set. It has a uniform occupancy bound F(H)≪H^θ/(log(2+H))^{3/2}, θ≈0.949955527. These are unconditional implications for such an orbit, not an assertion that any exists.

**Theorem.** On the set of escaping positive odd seeds define
```
Φ(u)= log₂ u + Σ_{j≥0} log₂(1+1/(3u_j))  (mod 1).
```
The sum converges, and Φ(Tu)=Φ(u)+log₂3 mod 1 exactly. If the entire tail from u stays above M≥2, its correction in absolute value is O(M^{θ−1}/(log M)^{3/2}), uniformly in the tail. Consequently every escaping odd orbit has uniformly distributed binary logarithmic mantissas, even on arbitrary long windows taken sufficiently far down the orbit. More quantitatively, for any rational convergent p/q to α={log₂3}, and L≥q consecutive odd steps of a tail above M, the interval discrepancy is O(1/q+q/L+M^{θ−1}/log^{3/2} M).

Proof: dyadic shells [2^k M,2^{k+1}M) contain at most C(2^kM)^θ/log^{3/2}(2+2^kM) distinct odd orbit values. Sum their reciprocals and use log₂(1+x)≤x/log 2. The sum is bounded by a convergent geometric series because θ<1. The identity log₂ Tu=log₂ u+log₂3−e₀+log₂(1+1/(3u)) then telescopes. Since the correction tail tends to zero, actual phase is an error of uniformly shrinking size from Φ(u)+jα. On any block of q consecutive steps, the rotation differs pointwise by less than 1/q from a shifted q-point equally spaced grid, since |α−p/q|<q⁻². Every interval count thus has error O(1+qδ) where δ is the uniform correction bound. Partition an L-block into full q-blocks plus remainder <q to obtain the stated discrepancy. Irrationality of α follows from unique prime factorization; arbitrarily large convergent denominators exist.

An immediate exact obstruction: no escaping orbit can eventually confine its odd mantissas to a proper closed interval, or omit any nonempty open interval. The shadow does not control growth of the integer logarithmic coordinate, nor rule out a bounded nontrivial cycle. For two escaping seeds that merge after r,s odd steps, Φ(u)−Φ(v)=(s−r)α mod1; whether this phase-orbit relation forces an integer join is separate and unresolved. A global proof cannot simply assume that this quotient is injective.

## Archive lenses
- [Critical pair-energy extension](https://github.com/eliottcassidy2000/each-problem/commit/76c4e473de640d51e1f74fc91b8b405dff8ee40a): shell occupancy turns an infinite carry tape into a finite phase error.
- [Farey graph carriers](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md): a real rotation address with a literal error bar.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): retaining the phase does not retain the height fiber. This is the same separation of decoded state from lost residual seen in the peer's [projection-budget proof](https://github.com/eliottcassidy2000/each-problem/commit/8a842b9e55b2c306e6f0abcb630d09dbd0447c15).

Next target: bound or distinguish the fibers of Φ on escaping seeds rather than claiming the phase itself is a Lyapunov function.
