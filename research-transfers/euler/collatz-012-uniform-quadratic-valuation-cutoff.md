# The physical third carry gives a uniform quadratic cutoff in K

In the [three-carry compiler for ternary 012](https://github.com/eliottcassidy2000/each-problem/commit/12ba0626ccb106a2c3d16ff51c03a1e490c96cb7), every fully closing tape with h odd steps per block has
```
K ≤ max(ceil(h log₂3)+1, h·[1+ceil(h log₂(9/2))]).
```
In fact the proof uses only emissions on the minimal-numerator block, not all three rows. This is a valuation bound for the remaining equal-clock three-block grammar, not an exclusion of that grammar at general h.

Let B=3^h, E=2^K, and use x0=j+2m, x1=j and the numerator N0 of the first block. If E<2B the first bound on K is immediate. Otherwise, from the genuine numerator width estimate and the compiler's bound 0<m<C_h=(3^(h−1)−2^(h−1))/2^h, we have
```
N0 ≤ 3^(h−1)+2 C_h E,
j = (N0+2Bm)/(E−B) ≤ 1/3 + 6 C_h.
```
This uses E/(E−B)≤2 and B/(E−B)≤1. The third carry starts at Z=(3^(h−1)+B(j+2m))/2 and evolves to (Z+U)/2 at each of the K−1 remaining binary positions, with U either zero or the next emitted power of three from the first block. Carry values must be integers; they stay strictly positive. The starting Z is below B(1/3+4 C_h)<2(9/2)^h, since C_h<(3/2)^h/3. Every emission is ≤3^(h−2), hence every carry remains below 2(9/2)^h by averaging.

An idle run in the first row of length L requires 2^L to divide the positive carry at its start. Because that carry is below 2(9/2)^h, necessarily L≤ceil(h log₂(9/2)). There are h−1 emissions and h idle intervals, so K≤h[1+ceil(h log₂(9/2))]. This bound persists whether or not the two-carry projection has productive zero-emission loops. The extra physical carry cannot have such a loop because it is strictly positive.
