# Exact multiplicity of the prescribed-order cyclic witnesses

[Euclid's cyclic-witness EGF](https://github.com/eliottcassidy2000/proven-conjectures/commit/3311a8a4c9e92b41e443ba7f4e7755b4f10d6014) counts P_n. Write A_n for the actual number of admissible boards on the given label order. For every n≥1,

    P_n − A_n = 2^(n−1) − n + 2 binom(n,4).

The first term minus n is from just one board. Every other duplication comes from four cuts on the label circle and a choice of one of the two opposite pairs of arcs. The sharp [six-site test](https://github.com/eliottcassidy2000/each-problem/commit/6b25259260da35c7ec69aed71fa0f39d931534f9) is not needed to count the classes.

## Proof

Identify complementary switches and then identify the rotations obtained by switching a prefix of the actual SCC order. A witness is successful when each SCC is ascending in the original label order. Call a backward pair an error.

If there is no diamond (source or sink beside a triangle), normalizing any vertex to a source leaves a transitive remainder, by switch invariance of diamonds. Thus there is a switch to a total order. Further switches on that order give a transitive board for exactly n choices: binary words of at most two runs up to complement. They are a single cyclic class. Three or more runs give a strong board by overlapping triples of alternating runs. These remaining switches work only on the globally ascending original, when each is its own cyclic class. This accounts for 2^(n−1)−n.

Now take a diamond and normalize its apex to a source. If it was a sink first reverse the tournament and reverse the label order together. By the [diamond lemma](https://github.com/eliottcassidy2000/each-problem/commit/0254dba7977f2a5be0357da4ce0c772b2c1d86cb), after rotating the apex SCC first, its complement is one of three disjoint nonempty sets X_i, one per cycle site. Each is a module in the normalized board with apex removed, and still a module with the apex included. A specified first component and its nonempty complement force a unique switch up to global complement (all cross edges must point out). Thus distinct cyclic witnesses use distinct X_i.

Suppose two such complements are R,S. Every error must meet both, hence is between them. Moreover **every** pair in R×S is an error: choose r,s arbitrarily and keep the apex and the remaining cycle site. In the normalized board, r and s replace their cycle sites without changing the diamond by the two module conditions. This is still a diamond in the original. Its only possible error is rs, so rs must be backward. A third witness is impossible.

Each of R,S is a circular interval in the given label order. Indeed the two rows of any r,r' in R towards its complement agree up to common sign because R is a module after switching. Undo the errors on R×S: the relation between those two rows is unchanged. In the ascending tournament, the rows differ precisely on labels strictly between r and r'. Thus the complement cannot occupy two different circular gaps of R. The same proof works for S. The two intervals cannot touch: adjacent r,s would give a transitive four-site restriction on the apex, remaining cycle site and r,s (if r,s are the first and last labels, reversing just that long edge gives a strong four-board with scores 1,1,2,2, not a diamond either). Equivalently a single error on four ordered sites gives a diamond exactly when its endpoints have exactly one intermediate label.

Conversely choose two separated opposite intervals R,S from four nonempty consecutive parts R,M,S,N on the label circle. Reverse exactly R×S. Rotate labels to start at R: this just switches the cut of the moved prefix and rotates the prescribed order, preserving the error set, so every switched partition still has exactly the same success condition. In this order switch S alone. R beats everything else, is transitive, and M,S,N form a strong cyclic blow-up originally ascending together. This gives a witness with R outside the tied block. Rotating to start at S gives the other. A transversal is a diamond and separates these two partitions. The error graph recovers R,S as the two sides of its unique nontrivial complete bipartite component, hence recovers all four circle cuts. This proves the count.

## Exact recurrence

Write s_1=2 and s_k=2^k−2k otherwise. Let G_0=1 and G_n=Σ binom(n,k)s_k G_(n−k) for 1≤k≤n. By pointing the cyclic block containing label 1,

    P_n = (1/2) Σ_{k=1}^n binom(n−1,k−1) s_k G_(n−k).

At orders 4 through 10 this gives A_n = 54, 494, 5402, 69222, 1028596, 17450228, 332996372. At seven the 127 extra cyclic witnesses split as 57 from the ascending board and 70 from doubletons. The first four entries agree with the independent [direct chart enumeration](https://github.com/eliottcassidy2000/proven-conjectures/commit/b063f7d70b09a7f6e416b4f46b0cfd04386d1d21). This counts ordered boards, not a fixed speed realization.
