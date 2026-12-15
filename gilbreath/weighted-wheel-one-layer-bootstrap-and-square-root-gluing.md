# Weighted wheel collars: one-step propagation and a square-root lower bound

This extends the [sharp weighted cutoff table through 13](https://github.com/eliottcassidy2000/each-problem/blob/986eaeafc2fa54fc5cdd091bce55b920234df6b8/gilbreath/wheel-weighted-endpoint-collars-sharp-all-lengths.md). The wheel state is (gap,label). At a step of phase h, choose a sign, update gap by ±h and label by the new gap, and charge one if the arrival label is zero.

## One joint layer suffices

Let W_n(c) be the full min-charge matrix starting at phase c. Let F_L(c) be the minimum over exits after L steps; let G_R(d) be the minimum over entrances for the last R steps **ending** at phase d. Suppose for every phase c the exact equality W_K(c)=F_L(c)+G_R(c+K) holds entrywise (the first term depends only on entrance, the second only on exit). If G_(R+1)(d)=G_R(d) for every d, then this exact factorization holds at every n≥K. Indeed the next min-plus transition acts only on the exit factor, propagating G_R(d) to G_(R+1)(d+1). Thus one joint layer and a short suffix fixed-point test replace checking a whole p-length band of joint matrices.

The replay gives (K,L,R,max charge for nonzero endpoints) = (17,3,5,2) at p=17, (19,3,5,2) at p=19, and (17,3,5,2) at p=23. In each case K−1 is not additively separable. The max charge is attained because all entrance/end phase pairs occur eventually.

## Gluing length cannot be uniform or logarithmic in the wheel

Choose the starting phase so that, as ordinary integers, the K phase increments are consecutive and centered as closely as possible around zero. The sum of their absolute values is S=floor(K²/4). When K≥p the desired square-root lower bound already holds; otherwise this choice is a valid lift of the phases. Starting at any fixed state, the possible gap increments are S−2x with x a subset sum of these absolute weights. Zero contributes a choice but no weight. There are at most S+1 distinct gap residues. Every endpoint collar cost is finite (each signed step acts bijectively on the states), so additive separability through finite collars forces all exit gaps and labels to be reachable. Consequently S≥p−1 and K≥ceil(2 sqrt(p−1)).

There is also a counting improvement. If p−1≤S≤2p−2, put u=S−p+1. The exit gap class corresponding to x=u has no other lift in [0,S]. Its p labels need at least p sign histories. At most two absolute weights of each positive size occur and at most one zero occurs. For any λ>0 the number of histories at x=u is bounded by
```
2 exp(λu) ∏_(j≥1)(1+exp(−λj))² ≤ 2 exp(λu+2/λ).
```
For u>0 optimize λ, getting u≥log²(p/2)/8. If u=0 at most two histories occur, so this cannot be the gluing layer for odd p. If S≥2p−1 the resulting lower bound already holds. This is an obstruction even with unlimited permitted zero labels, hence also for the weighted reset factorization. It does not bound actual consecutive-prime gaps.

## One-layer replay

```js

for (const p of [17,19,23]) console.log(scan(p));
```
