# Strong equal-angle tournament families with exponential Hamilton-height gap
Companion to S173 transfer 543. [Peer angle counterexample](https://github.com/eliottcassidy2000/each-problem/commit/9a1e6cdd5d71504d32832738c102df91337bc899) asks whether the ordinal equal-score gap survives strong wrapping.

Use five-vertex PoS founders of lexicographic forward masks 12 and 40. Exact subset/path-partition DP gives unordered cover profiles (p_1,...,p_5)=(11,39,33,10,1) and (15,39,33,10,1). Thus F(2)=100 and 108 respectively. Their scores are (2,1,2,2,3) and (1,2,2,2,3); relabel the second internally to align them.

For m>=1 let L be the ordinal sum of m copies of one chosen founder. Let A be a directed triangle, and add single feedback vertex R with A→L→R→A. This produces a strong tournament of order 5m+4. All named scores align: every vertex has its founder score plus its fixed cross-block contribution, and the three triangle scores and feedback score are fixed. Consequently all three pair-angle histogram bins agree (by the peer's exact bin formulas or c3=binom(n,3)-sum_v binom(outdeg(v),2)).

The inherited [S172 one-feedback formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md) gives H=(F_A(2)-H(A))F_L(2)+(3H(A)-F_A(2))H(L).
Here H(A)=3,F_A(2)=12 and ordinal sums multiply F. Thus actual strong heights are
H0=9*100^m-3*11^m,
H1=9*108^m-3*15^m.
Their ratio is (27/25)^m*(1-(15/108)^m/3)/(1-(11/100)^m/3) = (27/25)^m*(1+o(1)).
Any positive predictor using only named scores or pair-angle histogram must therefore have worst multiplicative error at least the square root of this ratio even on strong tournaments. This is a strong-family exponential obstruction, not a claim about the random-board OCR or Cassidy constant transcendence. Exact F2 values arise by direct endpoint subset DP on the two five-site founders.
