# Restricting a planted order need not change any unlabeled tournament statistic

Source: [S71p](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac).

For any fixed family B of permutations of [n], let H_B(T) count those which are directed Hamilton paths of T. Let Y(T) be any relabeling-invariant statistic (or any joint register of such statistics). Under the uniform labeled tournament measure,
`E[H_B | Y] = (|B|/n!) E[H | Y].`
Indeed for every fixed output Y the indicators of different named orders have the same conditional expectation: relabeling carries any order to any other, while leaving Y untouched. Summing over B and over all orders gives the equation. In particular E[H_B|H]=p H, Cov(H_B,H)=p Var(H) for p=|B|/n!, and E[H_B/H | Y]=p. The latter is valid since every tournament has a Hamilton path. For B the derangements this strengthens the original summed proportion to an exact conditional proportion at *every* invariant output.

Equivalently the tournament produced by planting an order drawn from any fixed distribution, then choosing remaining arcs uniformly, has the same unlabeled law as a uniformly planted order. Named observers can distinguish the two, and the conditional variance of H_B can depend strongly on B. Group averaging is the orthogonal projection of H_B onto invariant observables and gives pH exactly, hence Var(H_B)=p²Var(H)+E[(H_B−pH)²]. This cleanly separates the unlabeled Hamilton-count contribution from the labeled residual. It does not imply constant total variation between the planted and uniform tournament laws as n grows.
