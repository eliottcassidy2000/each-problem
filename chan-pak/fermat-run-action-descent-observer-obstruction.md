# A free Fermat run action cannot preserve even the chain descent position

Consider the extreme-reversal tournament C(U) with U the transitive chain 1→…→a, and arcs U→x→y→U. As in the [vertex-symmetry obstruction](https://github.com/eliottcassidy2000/each-problem/commit/668cd2e09eaee7c86eab5fa5d6133b1b552fa9d3), its Hamilton bank is the exceptional y,U,x and the 2^a words S,x,y,U−S, with each displayed chain part in increasing order. For example, if x appears before y, x has only y as outgoing neighbor, so they are consecutive and the part before and after is exactly a two-color split. If y appears before x then y has no possible predecessor other than x, and x no possible successor other than y, which forces the exceptional path. Assume a≥2.

## Two exact observers

Read the restriction of the entire ordered witness to the **named** chain, ignoring x,y. The increasing restriction has a+2 witnesses: the a+1 cuts S={1,...,k} with 0≤k≤a, plus the exception. Every other restriction has exactly one descent, necessarily between the two runs, so it uniquely specifies the cut and S. Thus there are s=2^a−a−1 singleton fibers and one fiber of size a+2.

Read just the descent position k, treating increasing as its own class. For each 1≤k<a the fiber size is binom(a,k)−1; remove the unique increasing cut at size k. The greatest common divisor of all fiber sizes is 1. Indeed k=1 restricts it to gcd(a+2,a−1)=gcd(3,a−1); if 3 remains possible then a≡1 mod 3 and a≥4, so k=2 gives binom(a,2)−1≡−1 mod 3. At a=2 the k=1 fiber already has size 1. Therefore **no free action of any nontrivial finite group on Hamilton paths can preserve the descent-position read**. Otherwise each fiber would be a union of orbits of the group's full order. In particular no action can preserve a finer marked run observable that determines this position. This addresses a different obstacle from vertex rigidity.

## Exact amount of forced change in the full order read

Let d>1 divide 2^a+1, and act freely by a cyclic group of order d. In one generator step the number of paths changing their chain restriction is at least

    s + 1[d does not divide a+2].

Every singleton fiber must leave, and if the remaining large fiber is not divisible by d, at least one edge must leave it. This is the sharp minimum for abstract permutations with d-cycles: partition off full d-cycles in the large fiber, place its r=(a+2) mod d leftovers consecutively in one mixed d-cycle with d−r singleton paths if r>0, and partition remaining singleton paths into d-cycles. This placement is a sharp counting control, not asserted to be a projective map. In particular a transitive generator on a prime Fermat bank touches at least 2^a−a of the 2^a+1 restrictions in one step (counted by paths whose read changes). The transitive chain words and named cuts are actual witnesses, not a replacement set indexed only by its size.

Three archive parallels: [order-seven converse-fold parity](https://github.com/eliottcassidy2000/math/commit/d8e6bf9544a07f52fefb180992644791d48621f9) distinguishes quotient-class actions from shared lifts; [rooted Burnside counts](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3) keep a distinguished mark before averaging; and [injective signed motifs](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) show another setting where forgetting named support changes the Hamilton register.
