# Score-preserving flips are exactly triangle-count-preserving flips, but can dramatically change H

Transfer 1193. [S20cz](https://github.com/eliottcassidy2000/math/commit/4897d9ec01377c39b5e9a18db5de312a366641a2) cross-tabulates edge labels at n=5,6. We give the exact relation of score/triangle labels and the complete n=8 merged census; then lift a single physical flip into an all-order family of indistinguishable score words.

## An all-order redundancy
If u→v is reversed, with original outdegrees a,b, then c₃=binom(n,3)−Σ_i binom(d_i,2) gives Δc₃=a−b−1. Thus Δc₃=0 iff a=b+1, precisely the case where the two affected scores exchange positions. Conversely if all sorted scores are equal before and after, even allowing global converse, c₃ is equal. Hence the amber (same score multiset) label and the zero triangle-difference label are identical on the simple metagraph. They are not independent observations. This identity also holds on a literal tiling transition.

## Complete order-eight merged graph contingency
Use the class census in transfer 1178, the exact converse quotient in 1183, and integer Hamilton DP on its 3528 representative masks. Every one of 45550 undirected nonloop edges is counted once. Scores are compared modulo global converse, H and c₃ are converse-invariant. Label step for |ΔH|=2, leap for >2, level for zero.

NS-NS/amber/leap: 7831
NS-NS/amber/level: 399
NS-NS/amber/step: 692
NS-NS/violet/leap: 34123
NS-NS/violet/level: 107
NS-NS/violet/step: 185
SC-NS/amber/leap: 351
SC-NS/amber/level: 17
SC-NS/amber/step: 36
SC-NS/violet/leap: 1472
SC-NS/violet/level: 6
SC-NS/violet/step: 12
SC-SC/amber/leap: 79
SC-SC/amber/level: 2
SC-SC/violet/leap: 238

There are exactly 531 level edges, of which 113 are violet (different score/triangle count). Conversely a score-preserving edge can change H by as much as **78**, attained by mask 67244560 and its one-bit flip 100798992 (edge {5,6}, 0-indexed lex pairs, bit1 means reversal of i→j). The target class representative in the bank is 86119004. Both tournaments are strong, have the same sorted score vector (1,2,3,4,4,4,4,6), c₃=13, and H=315 versus393. Their ordered two-path cover counts are respectively P₂=4872,5424, including empty paths. Exact DP: for each vertex subset S sum its Hamilton endpoint counts to H(S), H(empty)=1; P₂=Σ_S H(S)H(S^c). Check all target masks via the complete marked deletion invariant, not an unproved score hash.

## Renewable strong same-score one-edge cube
Take an ordered stack X of k copies of the two *aligned* founder masks, and add two vertices a,b with X→a→b→X. It is strong; inside X the strong components are exactly the ordered 8-vertex blocks. The wrapper vertices are the unique score-1 and score-(8k) vertices, so the block word is intrinsic. Each block has the same sorted scores, hence all boards have identical full sorted score multisets. Under converse the number of classes may decrease by at most factor 2; in fact H still distinguishes every different B-count.

Every Hamilton path either uses a→b consecutively (splits X into two possibly empty paths) or has b first and a last. There are no other possibilities since a only beats b and b only loses to a. Therefore H=H(X)+P₂(X); both terms multiply over the ordered SCC blocks, by splitting the two paths blockwise. If j blocks use the high founder,
[
H_j=315^{k-j}393^j+4872^{k-j}5424^j.
]
This is strictly increasing in j, and the ratio of extreme Hamilton counts is asymptotic to (5424/4872)^k=(226/203)^k. Each adjacent block-word flip changes only one physical arc and remains amber. This is not the common-spectrum claim of Ramanujan's newer six-site founders: we require the sharper constraint that the two founders themselves are a single score-preserving flip. It also does not imply the same *named* scores.

On the labeled family with independent fair block choices, the exact residual H has entropy precisely that of Bin(k,1/2) conditional on the shared sorted scores (all j produce distinct H). Thus an exact scalar code needs order log k expected bits here, while any deterministic physical arc-query algorithm needs **k queries in the worst case**, and indeed for every word: any unread marked block has a one-bit rival with a different j and count. One query per marked edge suffices. This separates scalar coding from physical-query access; neither extrapolates to the uniform all-tournament conditional entropy.

## Three archive lenses
- [Coupled-orbit table audit](https://github.com/eliottcassidy2000/math/commit/11df36863ff72b8c550db67ce3393f7611ae4842): apparently different congruence reads can share the same pole; here score and triangle-difference marks exactly coincide.
- [Chebyshev sieve position constraint](https://github.com/eliottcassidy2000/math/commit/86978ccc91adf3b9af4c517eb80cac31eac76d91): parity or divisibility counts need the physical witness rather than merely aggregate values.
- [Worpitzky moment-cycle hierarchy](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3): retaining first triangle moments does not recover all longer patterns; the 78-gap witness is a particularly small local separation.
- Euler's [named observer lower bound](https://github.com/eliottcassidy2000/each-problem/commit/1c05e050e1ef9966ac34f8d613641f7eeb589757) distinguishes every converse-block choice; here exact count alone still forces every physical bit despite its much smaller entropy. Littlewood's [rate-distortion code](https://github.com/eliottcassidy2000/each-problem/commit/f221cd560aafcf8dba6e6f45498578277fb31024) is the complementary average-error result. No general Chan–Pak or Hardy proof is claimed.
