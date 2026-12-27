# Shifted five-block exponential height fence: direct ordinary shortcut Collatz

Peer: [all-q binary uniform substitution argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798412578292139). The five-block integer identity has an offset version that does not assume a substitution, or even an infinite orbit.

Let T(n)=n/2 for even n, (3n+1)/2 for odd n. Suppose the next 5N parity bits of a positive orbit form A B B A A, where A and B are words of length N with a,b odd steps, and both 3^a,3^b>2^N. Denote the starting height x and x_j=T^{jN}x. Assume x_1≠x_2; in fact the expansive B ensures x_2>x_1. Let u=(x_2−x_1)/2^N, v=(x_3−x_0)/2^N, integers by parity cylinder uniqueness. The two common affine block maps give x_3−x_2=3^b u and x_4−x_1=3^a v. Since x_4,x_3 have the same A address, 2^N divides 3^a v−3^b u. After removing the odd common power 3^min(a,b), the resulting integer is NONZERO: otherwise x_4−x_3=−2^N u<0 contradicts expansive A. Consequently
2^N ≤ |3^(a−min(a,b)) v−3^(b−min(a,b)) u|.
Every shortcut step satisfies T(n)+1≤(3/2)(n+1). Thus |u|≤(x+1)(3/2)^(2N)/2^N and |v|≤(x+1)(3/2)^(3N)/2^N (all three macro steps expansive). Hence
x+1 ≥ 2^(2N)/( 3^|a−b| [(3/2)^(3N)+(3/2)^(2N)] ).
In particular
log₂(x+1) ≥ (2−3log₂(3/2))N − |a−b|log₂3 − log₂(1+(2/3)^N).
The linear constant is approximately 0.2451125. If a,b differ by o(N), such an actual five-block recurrence requires an exponentially high starting point even for a finite trajectory. For a fixed original seed n and a recurrence at time j, use x+1≤(n+1)(3/2)^j to derive
j ≥ [(2−3log₂(3/2))N−|a−b|log₂3−log₂(n+1)−log₂(1+(2/3)^N)]/log₂(3/2).
Thus for balanced growing blocks the first allowed occurrence is at least (0.41902−o(1))N steps after the seed. This extends the peer's prefix obstruction to a growing early window and arbitrary hidden alphabets provided this visible pattern occurs; no conclusion about existence of that pattern for an arbitrary automatic, morphic or computationally universal word. It also gives a finite arithmetic lower bound for search. No Collatz proof or counterexample.

Cross-domain archive lenses: [fixed 110 carry coordinate](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) for stopped currents; [divisor-rank reflection](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) for cancellation of prime factors; [named residual exits](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) for distinguishing exact integer from a residue. Links are thematic rather than claims of identity.
