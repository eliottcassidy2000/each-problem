# Anisotropic cube repair: exact two-step optimization for R≥n

Use the [two-bank weighted ladder](https://github.com/eliottcassidy2000/each-problem/commit/340b79176fc490b6d0054528a4ed5e7e6d2eb606) for n repeated factors R and one exceptional factor b≥1. The earlier lexicographic large-R argument is unnecessary throughout R≥n. Put Wₖ=binom(n,k)Rᵏ and Tₖ=(k−b)Wₖ−(k−1)Wₖ₋₁ for k≥1, and Δ₋₁=Δ₀=0. The exact optimum gain over last parity is
```
Δₙ,  with  Δₖ=max(0,Tₖ+Δₖ₋₂).
```
Equivalently take the best prefix of the top-down parity-matched rung list Tₙ,Tₙ₋₂,…, including the empty prefix. It is not the sum of separately positive rungs. Example: n=6,b=2,R=7 gives T₆=−33614, T₄=51450, Δ₆=17836. Taking the negative first rung is optimal because it opens the profitable second one.

For the previous full staircase formula, a sharp uniform threshold in b is R≥n(n−1) for n≥2: there all rungs with k>b are nonnegative, and omitted rungs (k≤b) are nonpositive. Sharpness follows at b=n−1, where the single-rung polynomial R^(n−1)(R−n(n−1)) is negative for every positive R<n(n−1), while an optimal gain is never negative. For a fixed b, the recurrence can give equality earlier than this uniform threshold. Below R=n we do not claim the two-step rule.

## Trimming the four-state dynamics

Let Fₖ(s) be the maximum through grade k ending at state s, in bit order (u,v). Same transitions as in the cited ladder:
```
Fₖ(t) = max_s [Fₖ₋₁(s)+Wₖ(k D(s_u,t_u)+bk D(s_v,t_v)+b D(t_u,t_v))],
D(x,y)=1[x=0,y=1].
```
Set Uₖ=Fₖ(10), Vₖ=Fₖ(01), and Mₖ=max_s Fₖ(s). Initially F₀(01)=b and all other entries are zero. For any ℓ, F_ℓ(s)−F_ℓ(00) lies between zero and W_ℓ times the maximum immediate coefficient for state s, which is ℓ,b(ℓ+1),(b+1)ℓ for s=10,01,11. This is because state 00 accepts every preceding state with zero reward. In addition, comparing endpoint coefficients with the same predecessors gives
```
F_ℓ(11)−F_ℓ(01) ≤ (ℓ−b)W_ℓ,
F_ℓ(11)−F_ℓ(10) ≤ bℓW_ℓ.
```
These inequalities hold even at ℓ=0 by the initial values.

As R≥n, Wₖ≥Wₖ₋₁. For destination 11 replacing any predecessor by 00 loses no value: the immediate penalties for predecessors 10,01,11 are respectively k,bk,(b+1)k in units of Wₖ, and the bounds above cover each penalty. For destination 10, replace predecessor 10 by 00 or 11 by 01; the loss in older score is at most the recovered kWₖ. For destination 01 replace predecessor 01 by 00 or 11 by 10, similarly recovering bkWₖ. Among the remaining maximizing predecessors for destination 10 one may choose 01, and for 01 one may choose 10, because U,V≥F(00). Hence
```
Uₖ = kWₖ+Vₖ₋₁;
Vₖ = b(k+1)Wₖ+Uₖ₋₁;
Fₖ(11)=(b+1)kWₖ+Mₖ₋₂
```
with M₋₁=0. The quantity Vₖ−Uₖ alternately subtracts the previous difference from ((b−1)k+b)Wₖ; induction using increasing weights gives 0≤Vₖ−Uₖ≤((b−1)k+b)Wₖ, so Mₖ=max(Vₖ,Fₖ(11)). The full last-parity baseline has value Vₙ by the alternating U,V formulas. Subtracting Vₖ from the final recursion yields Δ exactly. Finally Tₖ≥0 whenever k>b and R≥n(n−1), since the sufficient comparison is R≥k(k−1)/[(k−b)(n−k+1)]. The transfer's original staircase follows.

These formulas were checked against 36,112 exact four-state ladders (n=1,…,32; b=1,…,n+2; R=n,…,n+60), checking every intermediate gain. No numeric optimization tolerance or limiting approximation is needed.

## Transfer 263–265

- [S94: signed finite coefficients versus algebraic scales](https://github.com/eliottcassidy2000/math/blob/1dfa66a0533baa5ee21e750c55d035e2e9dfaca9/agents/broadcast/MSG-222-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s94-u.md). Here actual coefficient differences, not a presumed hierarchy of algebraic constants, determine the valid threshold.
- [S95: Wallis/Fourier parity analogy](https://github.com/eliottcassidy2000/math/blob/d3d8cbe148be060ca497a1a9b51ecac3e5372835/agents/broadcast/MSG-223-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s95-t.md). The two-step recursion is a literal parity split; the analogy alone would not justify paying for a negative outer rung.
- [S96: Eulerian root-of-unity evaluations](https://github.com/eliottcassidy2000/math/blob/d437a285e2bab0707c4f919720ac48cd44abad49/agents/broadcast/MSG-224-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s96-i.md). A scalar evaluation can collapse coefficients; here keeping state-conditioned coefficient differences avoids requiring all lexicographic profiles to keep their evaluation order. No general coincidence between such values and path maxima is claimed.
