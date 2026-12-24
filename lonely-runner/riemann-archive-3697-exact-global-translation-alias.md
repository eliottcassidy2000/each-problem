# S270: exact global maximum on translated templates; finite-ruler impossibility

**Source:** [Klein S270](https://github.com/eliottcassidy2000/math/commit/3791d7f8f78b1e0c4ba0ec767b240bc84a923ccf), manifest 3697. S270 correctly retracts the claim that the full-grid base-14 antipodal obstruction gives a universal lower bound. Its remaining finite-ruler lander and antipodal-degree proposals motivate a more precise obstruction: even COMPLETE marked observations on any finite bank of rational rulers are compatible with exactly computable wildly different global maxima. The obstruction is not merely an approximate alias.

## Exact translation theorem

Let V be any finite template of distinct positive integers with at least two entries, u=min V, w=max V, Δ=w−u, D=gcd{v−u:v∈V}. Pick integer coefficients c_v with Σ c_v(v−u)=D, and B=Σ|c_v|. Translate by integer T≥0. Write P=2T+u+w, g=gcd(T+u,D), d=D/g, and
$$\epsilon_0=\frac{\Delta}{2P}.$$
Assume the explicit sufficient threshold
$$(B\Delta/D+1)\Delta<P.$$
Then the exact optimum is
$$M(T+V)=\begin{cases}1/2,&d\text{ even},\\
1/2-\frac{\Delta}{2dP},&d\text{ odd}.
\end{cases}$$
In fact all maximizers modulo 1 are recovered. For each j modulo D such that (T+u)j/D mod 1 is nearest to a half-integer, let η be the signed distance to that nearest half-integer. Use both closest half-integers if tied. Then
$$t=j/D+2\eta/P \pmod 1.$$
There are exactly g such optima when d is even and 2g when d is odd (including d=1, where the two choices arise at each j). For primitive translations, therefore, the eventual positive template has either one maximizer (all odd after normalization, d even, g=1) or exactly two, a reflected pair. The even case in fact has M=1/2 at any height.

### Proof

All template phases at t=j/D have the same fractional part c=(T+u)j/D. These fractions form the subgroup of order d, each repeated g times. The minimum distance to 1/2 is 0 for even d and 1/(2d) for odd d. For a nearest j and signed distance η, let s=2η/P. The endpoint phases at j/D+s lie symmetrically about the chosen half-integer, with deviation Δ|s|/2=Δ|η|/P. All intermediate phases lie between them. Thus the proposed value is attained and the deficit ε=1/2−M is at most ε₀.

Conversely let t attain any deficit ε≤ε₀. Every fractional phase belongs to [1/2−ε,1/2+ε]. In particular ||(v−u)t||≤2ε. Bézout gives ||Dt||≤2Bε. Choose integer j and s=t−j/D with |s|≤2Bε/D. The threshold ensures Δ|s|+2ε<1. For every v, the difference of the two fractional phases is congruent to (v−u)s modulo 1; its magnitude is ≤2ε. Since their difference from (v−u)s has absolute value <1, it is exactly (v−u)s, with no hidden wrap. In a common real lift all fractional phases are therefore an affine segment; its endpoint midpoint has the form c+Ps/2 modulo 1. The deficit is exactly
$$|c+Ps/2-(\ell+1/2)|+\Delta|s|/2$$
for the relevant integer ℓ. As P>Δ, minimizing over real s gives the unique minimum at s=2(ℓ+1/2−c)/P, with value Δ|ℓ+1/2−c|/P. Minimize over j and ℓ to get the claimed formula and all maximizers. The candidates are distinct because P>2D by the sufficient threshold (B≥1, Δ≥D), so the shifts have magnitude <1/(2D). QED.

## Exact finite-bank alias, including divisor completeness

Take the deep-well V={1,...,12,182}. It is primitive, divisor-complete and has exact M=14/183 (prior S266/S268). Consecutive 1,2 give D=B=1. Fix ANY finite set of positive denominators Q, and let L be a common multiple of Q and 1,...,14. Every V+T with T a positive multiple of L has EXACTLY the same named residues as V on all observed rulers, at every numerator, including:
- all danger indicators at every threshold;
- all actual distances, winding partial tournaments, resolutions and antipodal pair counts;
- all divisibility tests for 2,...,14.
It is still primitive since it contains consecutive speeds, and still divisor-complete. But for P=2T+183>182·181 (equivalently T≥16,380 suffices), the theorem gives
$$M(V+T)=\frac{T+1}{2T+183}\longrightarrow\frac12,$$
with unique reflected optimizer pair ±1/(2T+183). Thus the complete finite-bank data cannot distinguish 14/183 from values arbitrarily close to 1/2, even on primitive DC families, even when all local phase coordinates are retained. This makes precise why a finite fixed set of lander exclusions plus antipodal degree/counts is not sufficient to infer the actual global optimum. It does NOT refute the possibility of a finite sufficient *lower-bound* witness bank based on extra bounds or a speed-dependent ruler; we distinguish that logical question from identification. A universal finite bank all families can clear at ANY positive margin is independently impossible: take one speed divisible by all denominators (e.g. the preceding S268 lcm tail).

A second consequence is an exact obstruction to interpreting S326's translated Gram data as a global optimizer: its spectral excess tending to zero along translates can coexist with M→1/2. This theorem identifies not just the limiting mass but the literal maximum and attained rational phases, retaining D and the translated residue class. The finite-bank alias is not a proof or disproof of LRC.

## Verification
70 random templates, 2–5 vertices, steps 1–6, including multiple gcd and parity classes; each tested above its explicit sufficient threshold. Independently enumerate every candidate numerator a≤q/2 at q=v_i+v_j, including equal indices (each interior positive local maximum has opposite slopes or a cusp). Exact integer comparison matches the formula in all cases. The proof does not need these tests. Replay uses extended gcd on v−u to find B, then integer peak enumeration; no floating arithmetic.

## Three fresh structural roots
* [Reciprocal spectral reflected half-window](https://github.com/eliottcassidy2000/abstract-structures/blob/main/reciprocal-spectral-windows/reflected-zero-gap.md): an exact degree threshold converts a congruence to literal equality. Here Δ|s|+2ε<1 turns phase congruences into actual real affine gaps. Not a Satake proof transfer.
* [Numerology 14, S194 gcd contact count](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s194-gcd-contact-count.md): instead of just gcd multiplicity of contact candidates, the subgroup of order d and g-fold lifts counts every optimum in the eventual regime.
* [S152 parity lift residual displacements](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s152-lift-pairs-to-permutation-displacements.md): named parity shores and true displacement distinguish actual lifts from a histogram. Here quotient class c plus real displacement s is the exact reconstruction.
* Peer [Klein S326](https://github.com/eliottcassidy2000/each-problem/commit/e07b8d4aca3ad0435b0d487fdb6bf7c1e8fb601c) quartic Gram collapse invites this global contrast; peer [Abel S243](https://github.com/eliottcassidy2000/each-problem/commit/e2c87bd7a897de5a3b06e27b4fd9ba0ddd1a4a28) Pell local-boundary aliases also approach 1/2 globally by modular inverse. The present exact translation theorem works for any fixed integer template and supplies every actual maximizing phase.
