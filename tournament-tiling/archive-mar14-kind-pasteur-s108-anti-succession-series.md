# An exact recurrence for the anti-succession-free weighted permutation count

Source: [March 14 S108 pointer](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a) and its [start revision](https://github.com/eliottcassidy2000/math/commit/a04ec8f0aed3c23f3795ab9d6dd96fc60defecff). For a permutation π of [n], let A count adjacent successions (i,i+1) and B count adjacent anti-successions (i+1,i). Put D_n(x)=Σ_(π:B=0)x^A. The archive's disputed closed form at x=2 has an exact replacement derived by blocking marked runs.

Weight forward marks by x−1 and backwards marks by −1; expansion gives x^A·0^B, using 0⁰=1. A chosen run of l marked edges becomes one block with orientation weight (x−1)^l+(−1)^l. A singleton is weight one. Introduce y for the number of vertices. The ordinary series for a single block is

    W_x(y)=y(1+Σ_(l≥1)[(x−1)^l+(−1)^l]y^l)
          =y(1+(x−1)y²)/[(1−(x−1)y)(1+y)].

For t blocks, their sizes in the original natural order fix the cuts uniquely, after which there are t! orders of the blocks in π. Hence

    Σ_(n≥0) D_n(x)y^n = Σ_(t≥0) t! W_x(y)^t

as a purely formal series. No analytic convergence of the factorial series is claimed. At x=2 the block series is y(1+y²)/(1−y²), so W_2(y)^t has coefficient L(t,j) at index t+2j, exactly the S105d numerator. In particular D₈(2)=40320+8640+768+24=49,752; the historical power formula instead gives 49,760, since it replaces the final 12·2! contribution by 16·2!. This exact gap of eight is the first concrete disconfirmation, not a Monte Carlo discrepancy.

Roots S105d energy recurrence, S106 sharp power bound, S107f signed overlap. Sylvester S6024's support positivity turns on retaining actual permitted atoms; here positive block weights emerge exactly along x=2, when odd block edge lengths cancel and even ones survive.
