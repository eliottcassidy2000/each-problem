# The product modulus works only with the same bounded word

[S200](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/height-bounded-source-lifting/PROOF.md) distinguishes Boolean source choices from arithmetic auxiliary variables. A single large prime can certify the target in its specified bounded system; unrelated small-prime existential witnesses need not lift.

Here is the precise multiple-prime alternative. Fix one candidate word w and a bound `|F(w)−N|≤B` on its actual integer count difference. Let Q be the product of distinct primes. If the same word passes at each prime and Q>B, then Q divides that integer difference, and the word is an exact witness. If words are not fixed, keep the sets W_p of feasible Boolean selectors, not merely their cardinalities. The synchronized test is nonempty intersection of all W_p with the height guard. CRT applied to independent local Boolean solutions does not force an integral Boolean: for example solutions x=0 modulo 3 and x=1 modulo 5 combine to 6 modulo 15, an idempotent there but neither literal bit. This is why prime-field feasibility and feasibility over a product ring differ.

**Next test:** use named selector prefixes to intersect feasible word sets without building the entire product ring. This is scoped verification, not an all-target theorem.
