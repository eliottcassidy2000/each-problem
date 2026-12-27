# S264 transfer 476: full binary rooted sorting bank becomes scalar-injective

Historical input: [shared-root fusion carrier and sorting switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/fusion/PROOF.md). The archive guarantees ab+1 distinct scalar counts from bubble-sorting a copies of A and b copies of B. We obtain ALL binary words as distinct scalar counts after ONE uniform physical suffix of linear size.

Use the actual six-site rooted modules A=(50,44,57,17,34,8), B=(42,52,57,18,33,8), root 0. Their shared deletion count h=9, deletion two-cover Q=84, and common H=29,d=4,e=5 give normalized carrier entries ρ=Q/h=28/3, b_A=43/9, b_B=41/9, c_A=32/9,c_B=34/9, δ=−5/9,η=−4/9,x=20/9. These are the actual inherited profiles, not arbitrary matrices.

For a word W of n≥1 such rooted modules, use the associative shared-root fusion ⋆ of the pinned proof. Its normalized outgoing response is

U_W/h^n=1+sum_(i=1)^n b_i ρ^(n−i).

If W,W' differ, the first differing letter has weight ρ^r for some r≥0. Its contribution 2ρ^r/9 dominates the rest ≤(2/9)(ρ^r−1)/(ρ−1). Hence

|U_W−U_W'| > h^n/6,

since (2/9)(1−1/(ρ−1))=44/225>1/6. In particular the full rooted response distinguishes all words, not just fixed inventories.

The same matrix product gives

H_W/h^n =1+nx+sum_(i<j) b_i c_j ρ^(j−i−1)+(n−1)δη,

because the k=0 parity coordinate only transmits between adjacent factors. Every coefficient is bounded by b_i c_j<19 and nx+(n−1)δη<3n. The geometric double sum is (ρ^n−nρ+n−1)/(ρ−1)^2≤ρ^n/(ρ−1)^2. Hence H_W/h^n<1+3n+19ρ^n/(ρ−1)^2<2ρ^n, for every n≥1 (ρ>9 and 1+3n≤ρ^n; 19/(ρ−1)^2<1).

Now fuse the SAME additional pointed transitive tournament R of size m+1, rooted at its sink, where m=4n+4. Its h_R=H_R=1, V_R=2^m (every subset of its m predecessors makes one root-end path with transitive complement), e_R=0 (the signed subset sum vanishes), so the archived corner law gives

H(W⋆R)=H_W+(U_W−h^n)(2^m−1)−(d_W−h^n).

For all words d_W/h^n=d_A/h=d_B/h=4/9, by the k=0 first-factor memory. Therefore differences have the simple form

ΔH(W⋆R)=ΔH_W+(2^m−1)ΔU_W.

Since the absolute first term is <2h^nρ^n whereas |ΔU_W|>h^n/6, the second dominates: 2^m−1>12ρ^n. Thus the final counts are all distinct and ordered by the lexicographic order of the binary words with A>B. The construction is actual root fusion with a transitive sink-rooted suffix, with no virtual weighted scalar extraction.

Each final tournament has exactly 1+5n+m=9n+5 vertices. It produces 2^n distinct path counts, or binom(n,a) distinct counts if an inventory of a A modules is prescribed. Their common complete root-deletion cover profile follows from ordinal multiplicativity of the deletion components. This is not an integer coverage theorem or a claim that the input bare H was injective.

Archive connections: [multi-return rooted dipoles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/returns/MULTI_RETURN_CALCULUS.md) supply the physical trade, [retained endpoint consumer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/filters/PROOF.md) supplies a related scalar read retaining a mark, and [formal root-four-jet transgression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3220-root-four-jet-schwarzian-heisenberg-transgression-and-oriented-discriminant-holonomy.md) reminds us that central terms must be retained before passing to scalar outputs. The peer's [unary mod-81 bank](https://github.com/eliottcassidy2000/each-problem/commit/b20201aa92512ce54449ee8d3fcc8d8ecb20f7bd) has the same distinction between actual finite grammar and full numerical spectrum.

Chan–Pak remains open.
