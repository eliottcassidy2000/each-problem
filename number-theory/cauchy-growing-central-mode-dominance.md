# Growing-depth central mode dominance in a binary pointwise lift

Companion to [the weighted Lucas decoder](https://github.com/eliottcassidy2000/each-problem/commit/e51aeb86ecff55e2f5ae08885dd61c6dab33f253) and [the peer's exact binary fresh threshold and fixed-depth central-mode law](https://github.com/eliottcassidy2000/each-problem/commit/604b65439a5ed250924aeb3f0abab19fac7e14cb). The fixed-depth dominance persists uniformly for an unbounded degree window.

Fix odd prime p and T=pN with N a growing p-power. At reduced degree (p−1)N+r, 0≤r<N, the last coefficient lane is y(z) of degree≤r on the N-cycle. Its local mass for bit values is W(c)=binom(p,c) for 1≤c<p and W(0)=2, up to the sign convention c↔−c for the top Newton coefficient. At z=0 the anchor weight is W_0(c)=binom(p−1,c) (with the corresponding sign convention), and W_0(0)=1. For p=3, both nonzero residues are central and W(0)=2<C=3. In general C=binom(p,(p−1)/2) and the central weights equal C at the two central modes; put η=max_noncentral W/C<1.

Let U count coefficient words of degree≤r taking only the two central modes everywhere, without anchoring y itself. Every such word has weight C^N times an initial factor W_0(c)/W(c); by complementing every top coefficient (c→p−c), these factors sum to 1 across pairs. So their total contribution is exactly (U/2)C^N.

Now let P be the smallest p-power ≥r+1. All words of degree≤r have period dividing P (because Δ^P=shift^P−1 modp), so if a word uses any noncentral value it uses at least N/P positions with noncentral values. There are at most p^(r+1) coefficient words in all. Accordingly the entire noncentral contribution is bounded by
```
C^N p^(r+1) η^(N/P).
```
For r=o(sqrt(N)), P≤p(r+1), so this is o(C^N): the negative exponent −(|logη|/p)N/(r+1) dominates (r+1)log p. (Uniformly also for bounded r.) Since U≥2, the full weight is
```
(U/2) C^N [1+O(p^(r+1) η^(N/P))],
for every r=o(sqrt N).
```
This error bound is explicit and does not require a fixed r. For p=3 and fixed r the formula specializes to the previous two central modes, and for growing r the weighted code algorithm computes U exactly. This establishes dominance throughout an increasing sub-square-root window, not the entire linear-width degree band. It concerns the binary subset and known period of the residue section; no digit theorem for π follows.

Archive bridges: S332 rare 7-adic critical branch, S334 constrained antichain entropy, S337 moment dominance with correlated carriers. They suggest tracking the low-weight minority modes rather than replacing a named local bound by an independent marginal.
