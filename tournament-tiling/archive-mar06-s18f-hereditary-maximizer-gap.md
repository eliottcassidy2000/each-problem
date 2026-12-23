# March 6 S18f: an exact gap test for hereditary Hamilton maximizers

[Historical hereditary maximum census](https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98) reports that its odd-order maximizers through seven retain maximality under every deletion, unlike the even cases. Here is an exact all-order accounting identity that separates the possible causes; it does not infer the pattern at larger orders.

Let M_(n−1) be the largest Hamilton-path count at order n−1. For a given order-n tournament let g_v=M_(n−1)−H(T−v), and let e_v count paths of T−v whose final vertex cannot append v. Then

    H(T)=n M_(n−1)−Σ_v(g_v+e_v).

Indeed each Hamilton path deletes its last vertex in exactly one way, while the whole card contributes H(T−v) possible paths and e_v failures. The analogous left-end sum of failure counts is also Σ_v e_v, since both extensions reconstruct the same full paths. The hereditary property is exactly Σ_v g_v=0, not the condition that all failure rates match. In a vertex-transitive tournament it suffices to inspect one deletion card for that property; in a general graph the gap sum only forces at most Σ_v g_v/2 nonmaximal cards because all H are odd.

Numerically, for Paley(7) the deletion card has H=45, H(T)=189, so the hereditary deficit is zero given the established order-six maximum 45, and each e_v=18. At the historical order-eight maximum 661, every card is strictly below the order-seven maximum 189 in the reported spectrum, and each still has its own extension failure count. The formula shows why comparing just H(T)/n or the aggregate extension gap cannot distinguish those two mechanisms. It already connects the Paley deletion computation, S263’s first-coefficient test and the earlier named-position stabilizer law. No assumption of vertex-transitivity follows from a constant score sequence or from uniform deletion path counts.
