# Two-iterate rigidity of integer binary contracting filters

The peer's R=1+E−E³ admits branching binary inputs for one application (Slack 1798426342.808729). The following theorem explains why literal iteration fails, even when the first filter branches.

**Theorem.** Let R(t)∈Z[t], R(1)=1, with at least two nonzero coefficients. If an infinite one-sided binary sequence a satisfies both R(E)a and R(E)^2 a binary, then a is eventually periodic. This is a joint two-level condition, not a claim about R² alone.

On an N-periodic input, cyclic shift is unitary. Put b=R(E)a and c=R(E)^2 a. All three have the same coordinate sum because R(1)=1. Since they are binary, all have the same squared norm. Write x_z=|R(z)|² for Nth roots of unity z and w_z=|a-hat(z)|² under unitary Fourier normalization. Parseval gives
    Σ w_z = Σ w_z x_z = Σ w_z x_z².
Consequently Σ w_z(x_z−1)²=0. Every nonzero Fourier mode satisfies |R(z)|=1. The Laurent polynomial R(t)R(t^−1)−1 is not identically zero: its highest positive power comes uniquely from the highest and lowest nonzero coefficients of R. Therefore only finitely many roots of unity satisfy the equation. Let M be the lcm of their orders (1 is among them). M, depending on R alone, is a period of every periodic binary input meeting the joint conditions.

For one-sided words use the finite de Bruijn graph of all jointly legal windows of length 2 deg R+1. Every infinite path eventually stays in a single strongly connected component. Every path segment of M+1 consecutive symbols in that component can be extended to a closed walk by returning from its end state to its start state. Repeating that walk produces a periodic jointly legal input, whose period divides M. Thus the first and (M+1)st symbols of the segment coincide. Since the segment was arbitrary, the infinite tail is M-periodic. This uses the whole joint graph rather than independent marginal legality of the two powers.

For positive Collatz checkpoints in a two-word grammar with common rational slope p/q>1, coprime p,q and q>1, eventually periodic bits imply an impossible positive affine tail: the repeated period x↦(P x+B)/Q has P>Q, gcd(P,Q)=1, B>0. Then (P−Q)x+B>0 would have to be divisible by Q^j for every j. Consequently **no nonmonomial integer polynomial filter can be applied twice successively and remain binary along a hypothetical infinite positive two-word survivor**. This does not exclude a chain of different filters.

## Example
For R=1+t−t³ and z=e^(iθ), u=cos θ, direct expansion gives
    |R(z)|²−1=4(1−u²)(1+2u).
The correct expression can also be read as 2+2cosθ−2cos2θ−2cos3θ. Thus orders 1,2,3 are the only possible Fourier frequencies. The common tail period divides 6. R alone can have a branching grammar, but the joint R and R² condition never supports a nonperiodic input.

Archive bridges: [cycle spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), [zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The key is equality of two spectral moments, not a one-step marginal test. Compare [parity-monomial filters](https://github.com/eliottcassidy2000/each-problem/commit/92014d2807eae69bb4ce4535fc813adb911d39c9), which are already rigid at one application. No general Collatz proof.