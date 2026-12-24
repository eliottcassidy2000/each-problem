# Gauss transfer 342 — a reversible Tribonacci compiler on every deletion card

Source: [Opus March 5 S6](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551). This closes its direct-bijection question, extends it to all induced subsets, and corrects its unqualified claw-free and clique-cutset assertions.

## 1. Hamilton runs are constrained compositions

On vertices 1,...,n let i beat j exactly if j=i+1 or j<=i-2. A Hamilton path's maximal increasing runs are intervals. A jump from a lower run to a higher one would need to advance by exactly 1 and hence merge them, so the runs occur in descending order. Their lengths, in path order, form a composition of n with no two consecutive parts 1: the distance of a descending jump between successive runs of lengths a,b is a+b-1, and the jump is allowed iff a+b>=3. Conversely each such composition gives exactly one path.

A directed simple cycle is likewise an interval in its increasing order with a single closing backwards jump. Starting at the smallest vertex s of a cycle, induction forces the next vertex to be s+1, then s+2, etc., until returning to s: any other backwards jump would revisit an already used vertex or leave the selected support. The first backward jump must close the cycle. Thus odd cycles are exactly the consecutive odd intervals of length >=3.

## 2. Explicit reversible compiler (not merely counting)

Input: the descending-run composition, no adjacent 1s.

1. Parse into blocks (k) or (1,k), k>=2, plus optional final singleton 1. This parse is unique. Replace (k) by k-2 symbols '1' followed by a symbol '2'; replace (1,k) by k-2 symbols '1' followed by a symbol '3'. Retain the optional final 1. These symbols have their numerical lengths; the total is unchanged.
2. Reverse the resulting word. Its initial run of 1-symbols has length at most one. If it starts with a symbol 2, replace that initial 2 by the pair 11. Otherwise leave it alone. The resulting word has no initial symbol 2. This is invertible: if it starts with 11, replace by 2; otherwise leave it alone. Reverse back and decode the first step.
3. Cut this word into a non-2 symbol followed by its maximal run of 2s. A bare 1 is an uncovered unit. A 1 followed by r>=1 symbols 2 is an odd interval of length 1+2r colored blue. A 3 followed by r>=0 symbols 2 is an odd interval of length 3+2r colored red. Read the blocks left to right on the board. Conversely an uncovered unit is 1; blue interval of length 2r+1 is 1 followed by r copies of 2; red interval length 2r+3 is 3 followed by r copies of 2.

All three steps are bijections. This is a direct reversible, size-preserving map between Hamilton paths and disjoint odd-interval packings with two independent colors per interval. The source's two recurrences are now connected object by object, for every n (including empty, singleton, two-vertex boards). It takes linear time and does not compute either global count.

## 3. Hereditary extension and full fugacity

For an arbitrary induced subset S of integers, split S into its maximal consecutive intervals. Across a gap all arcs point from the higher interval to the lower one, so every Hamilton path concatenates the paths of these intervals in decreasing interval order; no cycle crosses a gap. Apply the compiler inside each interval, independently. Hence the same bijection holds for all deletion cards, without re-ranking surviving labels and accidentally introducing new +1 arcs.

With any formal fugacity x, the odd-interval packing polynomial F_n(x) has generating function
sum_{n>=0} F_n(x) z^n = (1-z^2)/(1-z-z^2+(1-x)z^3).
For k>=1, its exact coefficient is
[x^k]F_n(x) = sum_{j=0}^{floor((n-3k)/2)} binom(j+k-1,k-1) binom(n-2k-2j,k).
Proof: k odd selected intervals have lengths 3+2r_i, sum r_i=j; their k+1 intervening/edge gaps distribute the n-3k-2j leftover sites. For k=0 coefficient 1. Thus the fugacity polynomial, not merely H, is explicit on every card. At x=2 its recurrence is Tribonacci with initial 1,1,1.

## 4. Two source caveats

The full interval conflict graph is not claw-free: at n=9, the odd 9-cycle intersects each of the disjoint 3-cycles on 123,456,789. Indeed these four selected cycles induce K_{1,3}. No claw-free real-root theorem applies merely from this family; the real-rootedness of its *full* polynomial is a separate question. The positivity at positive x follows directly from nonnegative coefficients.

The source's claimed scalar clique-cutset factorization is not generally valid. For a clique K separating G into induced G1,G2 sharing exactly K, the exact identity is
I(G,x)=I(G1-K,x) I(G2-K,x)+x sum_{v in K} I(G1-N[v],x) I(G2-N[v],x).
An independent set chooses either no element of K or one named vertex v. Even the 3-vertex path with central K gives I=1+3x+x^2, not (1+2x)^2/(1+x). The boundary state, not its scalar total, is the thing that factors.

## Archive lenses

- [Lossy vs lossless compression](https://github.com/eliottcassidy2000/math/commit/1568de8c40d197199231e6e71b0ebf11c2e0651d): a compiler must genuinely decode, not just match its cardinality.
- [Fine-pinch local LP clearance](https://github.com/eliottcassidy2000/math/commit/ddb2b7415bd351facb3f7c9933efddd6c9df09d8): the active obstruction is just the adjacent-singleton contact, not an averaged gap count.
- [Rational witness generator gate](https://github.com/eliottcassidy2000/math/commit/87a9dfd236a82bf1bfe38d2474b7616aeb560b8f): finite checks can be replaced by an explicit generator, which here has an exact inverse.
- [Peer's named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61): the deletion-card compiler retains physical names, unlike a trace-only count. A natural further question is whether an analogous finite inverse compiler survives one exceptional forward skip.
