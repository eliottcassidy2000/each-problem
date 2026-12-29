# Threefold interaction has a sharp dynamical rate cone on the eight-state cube

Source: math/convo.md lines 3851–4200, centered Walsh grades and the distinction between geometric opposition and dynamic strength. The corpus asks for coefficients derived from a transition process rather than assigned a priori. Use the literal eight-state group G=F₂³, with a continuous-time random walk whose bit-flip generator is symmetric under coordinate permutations. Put a≥0 as the rate of each single-coordinate flip, b≥0 per two-coordinate flip, and c≥0 for the triple flip. All jumps are actual translations of the group.

The Walsh character of grade j is an eigenfunction with decay rate
λ_j=2[aj+bj(3−j)+c·1_(j odd)], j=0,1,2,3.
Proof: for a character χ_S, translation by h multiplies it by (−1)^{|S∩h|}. Each generator term contributes zero when that intersection is even, −2 times its rate otherwise. The counts for single flips, pair flips and the triple flip are j, j(3−j), and parity(j). This proves the formula for the entire symmetric generator.

**Exact inverse and admissibility cone.** Writing L_j=λ_j/2, the unique rates are
a=(L₂−L₁+L₃)/4,
b=(L₂+L₁−L₃)/4,
c=(L₃−3L₂+3L₁)/4.
So a proposed triple of grade-decay rates is realizable iff these three quantities are nonnegative. In particular the highest grade is strictly the slowest nonconstant mode iff b>a and 2b>a+c. It is strictly the fastest iff b<a and 2b<a+c. Both regimes are physically possible; the static cube geometry alone selects neither.

The most dramatic contrast is a=c=0,b>0. The pair jumps mix the two parity tetrahedra independently (λ₁=λ₂=4b) but preserve the grade-three bit exactly (λ₃=0), so the walk has two closed communicating classes. Adding an arbitrarily small positive a or c makes it irreducible while leaving the third grade long-lived. Conversely independent coordinate flips (b=c=0,a>0) give λ₁:λ₂:λ₃=1:2:3, so the threefold interaction is the first to decay rather than the strongest memory.

For arbitrary real observer f, its gradient-energy dissipation is given exactly by Σ_S λ_|S| |fhat(S)|² in the normalized uniform inner product; the autocorrelation is Σ_S exp(−tλ_|S|)|fhat(S)|². Therefore the instantaneous energy weight and long-time retention measure may favor opposite grades. This answers the corpus's proposed dynamic strength question in one fully specified renewal-free translation model. It does not identify human experience with this walk, nor imply a universal third-order dominance or a Hardy bound. The mod-24 elementary-abelian cube admits these literal abstract flips but actual prime adjacency supplies a different nonhomogeneous walk.
