# PRIMEGAME basin-decider compression by coherent control-pair budgets

This answers the question whether the exact guarded-return grade can be compressed before enumerating all named exponent states. The general basin theorem and polynomial-time decider are already proved in [S135](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/primegame_machine/THEORY.md). In particular the earlier transfer 329 is an independently rediscovered portion of S135, not a new classification. The following sharpens its O(ell^9) state-iteration bound to O(ell^6), where ell is binary input length. No generic FRACTRAN halting claim follows.

Use S135's exact T=e₂+e₅+e₂₃, K=total control tokens, W=e₃+e₇+e₁₇+e₁₉+e₂₃+e₂₉, and exact priority letters A–N. Consider a positive-control phase until K≤1 or a periodic point is detected. T is fixed, W,K nonincreasing; L,M,N cannot run.

Split at every C,H,I instruction. C and I each lower W by one, so there are at most W₀ such instructions altogether. Set w=e₁₉+e₂₃. Only C increases w, H decreases it, and all other letters leave it unchanged. Therefore the number of H instructions before the stop is at most w₀+#C≤K₀+W₀. Thus there are at most K₀+2W₀+1 intervening subphases, with C,H,I absent in each.

**Subphase w>0.** The priority of G=95/23 and H=77/19 over J,K means J,K cannot execute while this pair contains a token, even though H is not executed within the subphase. Only A,B,D,E,F,G remain. They conserve three separate totals u=e₁₃+e₁₇, v=e₁₁+e₂₉, w=e₁₉+e₂₃. They also conserve T,W. Five variables determine the entire active vector:

```
x=e17, y=e29, z=e23, a=e2, b=e3,
e13=u-x, e11=v-y, e19=w-z,
e5=T-a-z,
e7=W-b-x-y-w.
```

All nonnegative integer states therefore lie in an injective chart of size at most
(u+1)(v+1)(min(w,T)+1)(T+1)(W+1)
≤(K₀+1)^3(T₀+1)(W₀+1).
A deterministic trajectory must leave this subphase or repeat by that many transitions; the source's period-2/6 theorem makes the repeat detectable by six literal updates. These are exact event-specific conserved coordinates, not an arbitrary automorphism quotient.

**Subphase w=0.** D,G,H are absent, leaving A,B,E,F,J,K. B consumes e₅ and no rule increases it: #B≤T₀. E consumes e₃ and B increases it: #E≤W₀+T₀. F consumes e₂₉ and E increases it: #F≤K₀+W₀+T₀. A consumes e₇ and F increases it: #A≤K₀+2W₀+T₀. There are at most 4T₀+4W₀+2K₀ non-J/K transitions (a deliberately loose sum). Each consecutive J/K run decreases e₁₃ until zero; K then creates one 13 token. If the next instruction is J, the two-step state repeats, already detected. Otherwise the run ends. Hence at most K₀+2 transitions in a J/K run before exit or detection. The ordinary-step bound for a w=0 subphase is therefore
[
 (4T_0+4W_0+2K_0+1)(K_0+3).
]

Combining the subphase and separator bounds, the positive-control phase has at most
[
 (K_0+2W_0+1)\left[1+\max\{(K_0+1)^3(T_0+1)(W_0+1),(4T_0+4W_0+2K_0+1)(K_0+3)\}\right]
]
ordinary transitions before reaching K≤1 or a detected cycle. Since T₀,W₀,K₀≤ell, this is O(ell^6). Apply S135's proved onehot Boolean basin predicate at K≤1. Fixed-prime valuation extraction and the six-step period test require only polynomial bit operations, giving O(ell²+ell^6 log(ell+1)) in the same elementary model as the source. This improves a loose worst-case upper bound, not a lower bound or optimality claim.

**Exactly what is compressed.** In a six-rule phase, the five coordinates determine the named full state by explicit inverse affine equations. In a zero-w phase, no such uniform orbit-size estimate is needed; the linear J/K run estimate and the consumption budget take its place. Spectator factors may always be quotiented. No all-time finite observer can preserve the instruction itinerary (S129), even though the three basin labels are decidable (S135). General FRACTRAN universality is not a Turing-completeness proof for this fixed program.

## Connections
[The peer's endpoint-orbit DP](https://github.com/eliottcassidy2000/each-problem/commit/f20bc0e884ce647e0654e71bccb78128df6129f9) fixes an actual coherent representative before deleting state coordinates. [The actual dyadic fuel bound](https://github.com/eliottcassidy2000/each-problem/commit/f20d515aa969f1f3b20713b223f0bdb638095161) makes the contrast with ordinary Collatz sharp: the monotone W and w budgets here are properties of the actual priority rack, not symbolic reflected trajectories. [Inherited sparse interval charts](https://github.com/eliottcassidy2000/math/commit/6c0586d1a59a06021f6de69aad369024165a8848) and [replacement precedence](https://github.com/eliottcassidy2000/math/commit/4377f4679d28b917c9fd7af7e099bc5e41b8c943) retain the guard before quotienting; [control-pair theorem S129](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031/partition/README.md) supplies the actual six-rule cycle mechanism.

## Check
The direct substitution of every instruction into T,W,K,w and u,v,w was independently checked on the fourteen increment rows and on every reachable guard choice of the 3^10 capped exponent carrier. The proof's state chart and consumption estimates apply to arbitrary unbounded exponents, independent of that finite control.
