# S280: the chronological three-count chart has one exact carry

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/wildcard/PROOF.md).

For two successive active blocks write their Hamilton counts A₀,A₁,A₂, with standard coefficients (h_j,a_j,b_j,t_j). In native integer coordinates A=A₀,o,e put W=o+e,d=o−e. The count parity is constant: h_j and b_j are odd, a_j is odd, t_j is even, and both A and W−d retain their respective oddness and evenness under the physical update. Use the parity-normalized observations (A₀,(A₁−A₀)/2,(A₂−A₀)/2).

**Proved.** The normalized chart has Smith factors (1,1,b₂t₁/2). The first coordinate is the unit A₀. After discarding the A₀ column by integer row operations, the second row begins with the consecutive coefficients ((b₁−1)/2,(b₁+1)/2), so the remaining 2×2 matrix has entry gcd one. Its absolute determinant is b₂t₁/2: the archived raw determinant b₂t₁ is multiplied by 2 when passing to (o,e), and both differences divide by 2. This proves the Smith claim. Modulo a positive integer m, precisely gcd(m,b₂t₁/2) ambient packet differences alias per observation, with ambiguity in a single cyclic coordinate. The parallel chart in the source is unimodular after the same normalization; the chronological chart never is, since t₁≥4.

There is a one-carry exact integer test. Reconstruct
```
L=A₂−h₂A₁+(1−b₂a₁)A₀.
```
Then L is even for parity-compatible supplied observations. Require L/2 divisible by b₂t₁/2; this gives W₀, and d₀=h₁A₀+b₁W₀−A₁ has the same parity as W₀ automatically. Hence native o,e are integers. This is independent of the real contraction in S279. A formal integer solution still needs cone checks and physical seed ownership.
