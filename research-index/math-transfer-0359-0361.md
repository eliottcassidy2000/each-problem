# Transfer 359–361: fixed Hamilton-path signs cannot evaluate the Pfaffian

Archive: [S87, the Jacobsthal matrix clock and small packing decks](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26), [S87b, the Paley-seven triangle conflict bank](https://github.com/eliottcassidy2000/math/commit/2f9891d02244a6a2637abb495cb81380862d0a65), and [S88, cyclotomic trinity and Baer comparisons](https://github.com/eliottcassidy2000/math/commit/5c274c44e8db140570cc42a80e88bd012b0482f7).

## A no-go for board-independent path signs
Use the [peer's bordered Pfaffian P and modular reduction](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb). Is there a universal fixed weight c_π for each labelled vertex permutation, independently of T, such that P(T)=Σ_(π Hamilton in T)c_π? The answer is no for every n≥5, even if the weights are unrestricted real numbers.

Under any relabeling σ, P(σT)=sgn(σ)P(T), including the odd border, since the border is left fixed. If a fixed weight solution existed, replace c by its sign-averaging:
```
c'_π=(1/n!) Σ_σ sgn(σ)c_(σπ).
```
Summing over the Hamilton paths in each T still gives P(T) and now c'_π=sgn(π)c'_id. On the increasing transitive tournament the sole path is id and P=1 (elementary Pfaffian expansion for the all-ones strict upper triangle, with a final sink if needed). Thus c'_id=1, and the only possible symmetrized formula is the signed Hamilton-path sum.

On the board 4→3→2→1→0 with every arc descending except 0→4, the path words are
```
04321:+, 10432:+, 20431:−, 21043:+, 30421:+,
31042:−, 32041:+, 32104:+, 43210:+.
```
The signed sum is 5. The four-vertex principal Pfaffians on deleting 0,1,2,3,4 are 1,−1,−1,−1,1, and alternating border expansion gives P=3. Appending successive globally dominated sinks in label order keeps the path signs and this Pfaffian (e.g. by the peer's factorization for the appropriate odd singleton fibers), so there is a counterexample at every n≥5. This does not disprove H≥|P|; it rules out only a fixed path-only linear witness. A positive proof could depend on the tournament or track extra marks in the cancellation.

## The archive's exact small spectra and cycles
S87: complete the [Jacobsthal prime-power lift](https://github.com/eliottcassidy2000/each-problem/commit/24df26175fa009bd90051228cab5e46bbfb88e42) to every odd modulus. For m=3^e u with coprime u, the columns (2,1),(-1,1) diagonalize the companion matrix mod u (determinant 3), hence its order there is lcm(ord_u(2),2) for u>1. Its 3^e order is 6·3^(e−1) for e≥1. Take the lcm of the nontrivial factors by CRT; for m=1 the period is one. The scalar initial state and its companion image span, so this is the scalar period too.

S87b: in Paley seven with positive differences {1,2,4}, every directed triangle is a translate of {0,1,3} or {2,4,5}; check the six directed triples through zero or the fourteen triples directly. These two starter triples are disjoint and the latter is its unique disjoint partner: the complement of {0,1,3} has exactly that one directed triangle. Since translation is transitive separately on each seven-element orbit, the disjointness graph is seven disjoint edges and the conflict graph is the cocktail-party graph. The packing register retains the missed vertex; it gives no Pfaffian witness by itself.

S88: the identities Φ₃(x²)=Φ₃(x)Φ₆(x) and Φ₆(x)−(x²−x−1)=2 are literal polynomial identities; they do not identify phase eigenspaces or prove the proposed Baer-to-tournament transport. The same distinction explains why a scalar Pfaffian border rule and an alternating Hamilton observer cannot be interchanged.
