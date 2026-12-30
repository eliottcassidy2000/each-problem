# All-zero staircase: the parabolic gap saddle fixes the next π² correction

Status: proved at scale k/log²k, on Cauchy's actual two-transitive-shore tournament with matched reversed arcs. This extends [Cauchy's sharp log law](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3), [Parmenides' first correction](https://github.com/eliottcassidy2000/each-problem/commit/4d59d78521e22d4fc10047a6d621baf07c1107fc) and the independently checked next coefficient +2r from Ramanujan and Shannon ([audit](https://github.com/eliottcassidy2000/each-problem/commit/8ff82b3d45c32f9ddaf0a3b6d6e515ad75d2106a)). The remaining parabolic occupancy cost is not swallowed by O(r): it has a definite next constant.

Let L=log k and w=W₀(k/2) the positive Lambert W. Then
  log H_k = 2k(log k−log w−1)+2k/w−π² k/L²+o(k/L²).
In particular the earlier k/log k term is recovered by expanding W; the **new correction is −π² k/log²k relative to that whole Lambert-W expression**, not merely relative to its first few expanded terms.

## Exact lane envelope

Let H_{k,r} count Hamilton paths with exactly r named backwards matches. N=k−r and a_i=(i+1)(r−i+1), 0≤i≤r. Set A=max_i a_i. For a selected break set and fixed permutation, an unselected label in gap i has i+1 and r−i+1 choices for its two shore runs. Prohibit both assignments lying in the same run: at most min(i+1,r−i+1) pairs are lost. Every remaining assignment is valid, since selected endpoints in a common run belong to different labels, and a forbidden same-label A→B contact would require both loose vertices in the same run. Within each run the order is fixed. Distinct assignments and selected permutation are recovered from the actual path.

Thus with h_N the complete homogeneous polynomial,
  r! h_N(a_i−min(i+1,r−i+1)) ≤ H_{k,r} ≤ r! h_N(a_i).
In particular for r≥1 the logarithmic loss from the upper is O(N/r) uniformly (bound each ratio below by 1−2/(r+2)). This is O(log k) at the saddle. The first nine actual H values lie within the summed integer brackets:
```
k   lower       H          upper
1   1           1          2
2   4           5          7
3   21          29         39
4   160         233        311
5   1647        2489       3305
6   21486       33773      44619
7   344389      562685     739789
8   6631684     11222321   14688919
9   150265515   262755369  342519969
```
Independent integer coefficient recurrence for any selected weights: start D[0]=1, D[1..N]=0; for each a and j=1..N update D[j]+=a D[j−1] in increasing order. Multiply D[N] by r!, sum. This is a bracket, not an exact H recurrence.

## Sharp second-order occupancy entropy

Uniformly for r~2k/L,
  log h_N(a) = N log A + 2r − π²r²/(4N) + o(r²/N).

Proof. Normalize b_i=a_i/A≤1 and put δ=(πr/(2N))², q=1−δ. The upper coefficient bound is
  h_N(b) ≤ Z(q) q^(−N),  log Z(q)=Σ_i −log(1−q b_i).
The exact weights satisfy a_i=u²−(i−r/2)² with u=(r+2)/2. Replacing A by u² costs O(N/r²) in the overall coefficient normalization, and changes log Z by O(1/(rδ)), negligible here; the same comparison for its first and second q-derivatives costs at most O(1/(rδ²)) and O(1/(rδ³)), respectively. For example A=u²−1/4 when r is odd, so the uniform weight perturbation is O(r^−2). All denominators are ≥δ/2 eventually. The functions of x=(i−r/2)/u are monotone on either side of 0; ordinary upper/lower rectangle sums differ by at most the maximum value per side. Hence, up to O(log(1/δ)) in log Z,
  log Z(q) = r integral_0^1 −log(δ+(1−δ)x²) dx + O(log(1/δ))
           = 2r − πr sqrt(δ) + O(rδ+log(1/δ)).
The integral follows by integration by parts and arctangent. Endpoint mesh normalization uses r+2 instead of r at a bounded additive cost. Also −N log q=Nδ+O(Nδ²). At the chosen δ, these give upper 2r−π²r²/(4N)+o(r²/N).

For a matching LOWER, omit any one maximizing b_i=1. Give every other gap independent geometric occupancy S_i with distribution Pr(S_i=j)=(1−q b_i)(q b_i)^j. Write S=Σ S_i. The same monotone rectangle estimates show
  E S = r[(δ(1−δ))^(−1/2) arctan sqrt((1−δ)/δ) − 1]+O(δ^−1)
      = πr/(2sqrtδ) − 2r + O(r sqrtδ+δ^−1)
      = N−2r+o(r).
Omitting the max changes the mean by only O(δ^−1). Likewise
  Var S = O(r δ^(−3/2)+δ^−2)=o(r²);
use the integral of (δ+(1−δ)x²)^−2 and monotone sums. All error claims are uniform at r~2k/L, where δ is Θ(L^−2).

By Chebyshev, S∈[N−3r,N−r] with probability 1−o(1). Fill the remaining N−S slots at the omitted maximizing gap. Each resulting coefficient configuration contributes ≥q^(−N+3r) times its tilted probability times Z_ex, where Z_ex is the generating product without the omitted variable. The logarithmic penalty compared to the upper is at most O(log(1/δ)+rδ)+o(1)=o(r²/N). Thus the lower exactly matches the upper at the new scale. This fixes the curvature penalty −π²r²/(4N); it was not visible from a gap partition factor to first order only.

## Optimize the actual break saddle

By the previously established sharp leading law, contributing maximizing break counts satisfy r~2k/L (also directly from the coarse concave upper using log r! and max A; away by any fixed multiplicative factor costs Θ(k)). At those r put t=r/2. Stirling and A=(t+1)² or (t+1)²−1/4 give, with all finite shifts costing O(log k)=o(k/L²),
  log H_{k,r} = G(t) − π² t²/(k−2t) + o(k/L²),
  G(t)=2k log t−2t log(t/2)+2t.
G''<0, and G'=0 at t*=k/W₀(k/2); there G=2k(log t*−1)+2t*. Uniformly on every maximizing sequence the second term equals −π² k/L²+o(k/L²). Evaluate the lower at the nearest integer r to 2t* (rounding loss O(L²/k)); upper uses the unrestricted maximum of G. Sum over at most k+1 terms, adding only O(log k). This proves the formula. No fixed coefficient at scale k/L³ is claimed.

Three archive lenses: [power-saving Lambert-W triangle rail](https://github.com/eliottcassidy2000/math/commit/606ba1d609fffddbadbbbbd556d0bfe51877eec6) contrasts a linear-edge gap with this parabolic central singularity; [Ferrers geometric weighted gaps](https://github.com/eliottcassidy2000/math/commit/854a30a3a596cf331ab06f1b54adf661ff4d7cc8) keeps the tilted occupancy law rather than its mean alone; [Collatz mismatch-run area tariff](https://github.com/eliottcassidy2000/math/commit/be42c1dcb1835d6d7572274f1f95eb85baf3778d) charges a named run before aggregate counting. The next unmatched layer would require solving the parabolic saddle more finely and pricing the small actual path-collision correction; neither is a general Chan–Pak implication.
