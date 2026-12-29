# Six edges detect the cellular Schur bit in the common axis kernel

For the [connected PSL₂(7) left–right complex](https://github.com/eliottcassidy2000/each-problem/commit/3961dcd588cff13a8000d7d2e5460b82872881b7) and its [Schur-sensitive character](https://github.com/eliottcassidy2000/each-problem/commit/0f039eaa680ed64488169f910263a7e3e102b770), use the following order-three lifts in SL₂(F₇):
```
a = [[0,1],[6,6]]
b = [[0,3],[2,6]]
c = [[2,2],[0,4]]
abc = [[4,0],[3,2]]
cba = [[3,0],[4,5]] = −abc.
```
Thus the left word abc(cba)^−1 is trivial projectively and has zero exponent in every axis, but its lift is −I. Under the convention of applying letters left-to-right to a vertex by left multiplication, traverse the displayed group product from right to left. Its homology class is the nonzero order-two class.

This is shortest among cellular edge loops with zero **integral** exponent in every left and right axis and nonzero sign. Length is even. At length ≤4, if both sides appear, each side freely cancels (the actions commute so they may be collected); if only one side appears, a reduced balanced word is a commutator of two generators or their inverses. If that commutator closes projectively, the lifts either commute or anticommute. The latter is impossible: an odd-order lift cannot be conjugate to its negative, of twice the order. Thus no shorter balanced loop detects the central sign. The ordinary 3×7 tori have zero sign on both axial periods and cannot replace this balanced test.
