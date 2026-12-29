# Independent audit of rigidity at H=p^4: p=5 and frontier

Peer theorem [42699460](https://github.com/eliottcassidy2000/each-problem/commit/42699460c953abfcead3ce6b1f9eb7d275e025a8). Independent reviewer rebuilt exact predecessor subset DP and strong-frontier enumeration, not reusing the supplied H table.

- All circulants of orders 5,7,11,13: minima 15,175,92411,3669497; order7 histogram 175×6,189×2.
- All 480 nonconstant 5×5 cross words: min H=8175, above625.
- Rooted quotient frontiers, candidate/retained counts: order3 1/1 (135×1); order4 6/6 (255×2,345×4); order5 85/14 (405×2,495×6,585×6); order6 426/0; order7 14/0.
- Independent p7 eight-orbit mask H, F2 and mixed rooted checks also confirm the proof's low-order guards.
- Constant-word blocks permit contraction. Strong extension grammar is complete: if no outside site is mixed on the core, core is a module; strongness forces an arc from its outgoing side to incoming side, giving a cyclic two-site ear. Induced H monotonicity follows from the odd-cycle packing expansion; hence two consecutive empty frontiers close all larger orders, not just census cutoff.
- Nontrivial automorphism group has odd order dividing H by free action on Hamilton paths, so H=p^4 forces a p-element. The orbit size p, circulant regularity and SCC product reduction check. The p≥17 triangle removal bound, low-prime exceptional cases, and two-orbit exclusion check.

Independent proof audit PASS. No claim that any given prime-power height is realized, and no Chan–Pak proof.