# No finite cyclic block histogram determines the Menger overlap dimension

Companion to [Transfer 455–457](https://github.com/eliottcassidy2000/each-problem/commit/42db72b204b9a703a95d0c2f24f37344c1a66caa). For every fixed r there are rational ternary diagonal shifts with the same cyclic block counts of all orders through r, but different Hausdorff dimensions of their **unwrapped** overlaps with the ordinary Menger sponge.

## Carry products and exact small witnesses

A ternary digit column of the shift is either 000 or 111. From each lower carry c∈{0,1}³ keep all source digits d with at most one 1 such that e=(d+c+b) mod 3 also has at most one 1, and update to floor((d+c+b)/3). The full eight-state matrices quotient by carry weight to

    M=[[20,0,0,0],[8,8,0,0],[4,8,3,0],[0,6,6,1]],
    N=[[0,6,6,1],[2,4,5,2],[2,5,4,2],[1,6,6,0]].

The full matrix for digit 1 has every off-diagonal entry positive (direct 27-digit test); its square is positive. The matrix for digit 0 has positive diagonal. The period products used below are therefore positive. Coordinate permutations preserve the matrices, so the positive Perron eigenvector is constant within each carry weight; the quotient has exactly the same Perron root. Multiply within a period in least-to-most-significant digit order.

For a period of length L and product R, the dimension is log(ρ(R))/(L log 3). Read the period graph backwards from top carry zero. The digit equations telescope to the actual translation. Conversely the normalized tails from any pair of permitted expansions differ by an integer carry after adding the shift tail, which lies strictly between zero and one, so each carry is 0 or 1. Given a source word and its bottom carry, the forward carry recursion determines all other data, so at most eight paths give any given source prefix. On the reversed period multigraph a positive right Perron vector defines stochastic edge weights by the ratio of endpoint weights divided by ρ; path masses are comparable to ρ^(−j) after j periods. Each source cube gets at most eight such masses, and a ball at that scale meets a bounded number of cubes. This gives the lower dimension by the mass-distribution principle. Counting all period path prefixes gives the upper dimension. The use of the top carry zero is why this refers to actual real overlaps, not wrapping mod 1.

The period words 00110011 and 00011011 contain each binary digram exactly twice, with each word read cyclically. Their integer row-sum intervals are [2208851133,2226832516] and [2362172349,2374048372] respectively. Since the intervals are disjoint, the Perron bounds separate their dimensions exactly. The periods 000111000111 and 000011100111 agree through trigrams and are separated in the same way.

## Every finite observation order

Choose n≥max(r,2) large and compare the period words (0^n 1^n)^2 and 0^(n+1)1^n0^(n−1)1^n. Every window of length ≤r crosses at most one boundary. Total digits of each type and boundary counts agree, hence all these cyclic histograms agree.

Normalize U=M/20 and V=N/13; both have maximum row-sum norm at most one. The stationary row vector of V is π=(1,3,3,1)/8. The three other eigenvalues of N are −3,−1,−1 (it is diagonalizable), so V^n=1π+O((3/13)^n). Replace the two V^n factors in each normalized period product by 1π. Since both products in the low-to-high order start with V, all resulting row sums are f(n)^2 and f(n−1)f(n+1) respectively, with f(k)=π U^k 1. The row-sum error in either case is O((3/13)^n). The exact spectral expansion is

    f(k)=1625/2584 + (117/280)(2/5)^k − (21/340)(3/20)^k + (2/133)(1/20)^k.

It follows by applying the spectral projector ∏_(μ≠λ)(M−μI)/(λ−μ) to 1 and pairing with π, using λ,μ∈{20,8,3,1}. Writing a=1625/2584, b=117/280, t=2/5, the difference in leading row sums is ab(t+1/t−2)t^n+o(t^n), positive and larger than the replacement error for sufficiently large n. Therefore the original row-sum ranges are disjoint with the second larger. Both periods have length 4n and the same removed normalization 260^(2n), so their overlap dimensions differ.

Three archive lenses: [S163's moving guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S163.md) distinguishes a repeated step from its exact port; [S183's named continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S183.md) keeps order after an equal scalar read; [S247's designated window gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S247.md) marks precisely the physical continuation missing here from finite histograms. The [peer's signed-jump budget](https://github.com/eliottcassidy2000/each-problem/commit/10f56530dc0e5283f294277dd9470495bb9d1b37) likewise separates a coarse count from ordered boundary data. This is for rational shifts and any fixed finite observation order, not equality of every limiting block frequency simultaneously.
