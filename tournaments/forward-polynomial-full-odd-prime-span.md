# The forward-polynomial span is full at every odd prime

Let (F_T(x)) count permutations of the vertices of an (n)-vertex tournament by number of forward steps, and write (A_n(x)) for its value on the transitive tournament. For every odd prime p and every n≥1, the span of the physical forward polynomials over the field of p elements has dimension exactly

    r = min(ceil(n/2), (p−1)/2).

In particular the upper dimension in [Gauss's modular spectrum theorem](https://github.com/eliottcassidy2000/each-problem/commit/d5eea238e324512c45cd0e942ad422979581d9bb) is attained throughout its range n≥p−1, not just for p=3,5.

## Make the basis using literal tournaments

Write y=x−1. The coefficient of y^(n−k) is k! times the sum over k-block set partitions of the product of the block Hamilton path counts: select n−k forward adjacencies and contract them into k directed paths. For the transitive board this gives k! S(n,k), with S the Stirling number of the second kind.

For j≥1 with 2j+1≤n, take a forward chain of 2j vertices and one apex beating the first chain vertex only. After that component append a transitive tail to order n. Call the result T_j; take T_0 transitive. All directed cycles of T_j contain the apex, and the number of odd cycles of length 2h+1 is c_(j,h)=binom(2j−1,2h−1) for 1≤h≤j: the first chain vertex is forced, and the remaining vertices of the cycle can be any increasing set of the specified size. On every induced subset the odd-cycle packing formula therefore reads H=1+2 times the number of odd cycles in that subset. There is at most one block in a partition with a nonzero cycle contribution, because all cycles contain the same apex. Marking a length-(2h+1) cycle and contracting its support in the set partition leaves S(n−2h,k) partitions. Consequently, over the integers,

    F_(T_j)(x) = A_n(x)
                +2 sum_(h=1)^j binom(2j−1,2h−1) y^(2h) A_(n−2h)(x).

The coefficient for h=j is 2. Hence the first r physical tournaments span exactly the same space as the first r columns B_j=y^(2j) A_(n−2j)(x), j=0,...,r−1.

## An explicit nonsingular minor

Read coefficients of y^(n−k) for k=1,...,r. In B_j they equal k! S(n−2j,k). Inclusion–exclusion on surjections gives

    k! S(n−2j,k) = sum_(i=1)^k (−1)^(k−i) binom(k,i) i^(n−2j).

The triangular row transform has diagonal 1. After undoing it and factoring nonzero i^n from row i, the displayed minor is the Vandermonde on i^(−2), i=1,...,r. The nodes are distinct: i and l in this range never have i=−l modulo p unless they are equal, and none is zero. The minor is therefore invertible. This also shows that the same n-site witnesses are independent over the rationals when r=ceil(n/2).

The reverse-order involution on permutations makes F palindromic of nominal degree n−1, giving the upper bound ceil(n/2). When n≥p−1, the factorial factors also give y^(n−p+1) as a common divisor. After removing it, the residual polynomial has nominal degree p−2 and is palindromic or antipalindromic, both of dimension (p−1)/2. This proves the claimed exact dimension and gives physical certificates for the universal coefficient zeros in Gauss's basis.

Verification: literal forward-count subset DP checked the integer formula for all 30 available witnesses through order ten. No claim is made that strong tournaments alone span at every order; the witness definition permits transitive tails.

Archive links: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) inspires the change of basis; [source/sink padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) distinguishes an actual appended chain from a change of coordinates; [the essential named triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) is an analogy with the unique spanning odd cycle giving the nonzero diagonal here, not a homology inference.
