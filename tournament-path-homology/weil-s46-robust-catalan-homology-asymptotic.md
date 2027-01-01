# Weighted Catalan law for the rare deletion-robust homology phase

Source [S46](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-104-from-kind-pasteur-2026-03-09-kind-pasteur-s46-beta3--1.md) proposes induction by a zero-H3 deletion. The [previous exact robust bottom-degree theorem](https://github.com/eliottcassidy2000/each-problem/commit/2d24844874692caf5ec6c22cca2c93a88874cf18) already shows the unconditional good-vertex claim fails: ordinal join of two five-site carousels is the unique minimal nonstrong H3-positive example with no such deletion. This note measures the entire rare robust family, using standard regular GLMY and the actual inclusion of the primitive bottom class.

## Definitions
Fix k>=1 and d>=0. A tournament is in the (k,d) phase if it has exactly k SCCs, H_(2k−1)=Z, and every deletion of at most d vertices preserves the generator under inclusion. By the bottom-degree theorem each SCC is a carousel blow-up of size N and this robustness is equivalent to D=N−max_{i}(sum of m+1 consecutive fiber sizes)>=d+1, where the coarse carousel has 2m+1 fibers. It is equivalent to imposing that condition on each SCC separately, since any killing deletion in a single component kills the tensor product and every nonzero factor inclusion is an isomorphism. The minimum size of a robust SCC is h=2d+3, with unique orbit the singleton-fiber carousel at that order (proved in the cited theorem). For d=1,k=2 this is precisely the no-good-vertex subclass of nonstrong H3-positive tournaments: deleting a singleton from a three-fiber quotient breaks it into at least two SCCs, so the absolute child H3 disappears; all other deletions preserve the class.

## Giant-child guard
Let there be a unique giant child with n−s>n/2 in a fixed SCC. Read its other 2m children clockwise as x_1,...,x_(2m), with x_i positive sizes. Once the giant exceeds d, every killing window's complement containing the giant costs too much. A complementary m-window avoiding it is any length-m consecutive subword of this list. Thus the guard is *each* of the m+1 length-m windows has sum >=d+1. It implies total fringe size >=2d+2 by the disjoint first and last windows.

At the first equality fringe size 2d+2, write x=(a_1,...,a_m,b_1,...,b_m). Both halves sum d+1. The sliding window condition becomes prefix_b(j)>=prefix_a(j) for j=1,...,m−1. Hence the literal weighted fringe shapes are parametrized by Dyck paths of semilength N=d+1 with m peaks: use up-run lengths b_i and down-run lengths a_i. Unweighted, there are Narayana(N,m)=(1/N) C(N,m)C(N,m−1) shapes, summing to Catalan(N). Thus it is not an arbitrary occurrence of Catalan numbers: the two opposing deletion margins ARE the ballot height constraint.

Put t_j=2^C(j,2)/j! in the labeled model, u_j=number of unlabeled j-site tournaments in the orbit model. Define weighted Catalan coefficients b_d^L,b_d^U as the sum over those Dyck paths of the product of respectively t_j,u_j over ALL maximal up and down runs. Exact checks d=0..7 (labeled weights rational, unlabeled integral):
- d=0: Narayana row 1; b^L=1/1; b^U=1
- d=1: Narayana row 1,1; b^L=2/1; b^U=2
- d=2: Narayana row 1,3,1; b^L=52/9; b^U=8
- d=3: Narayana row 1,6,6,1; b^L=208/9; b^U=40
- d=4: Narayana row 1,10,20,10,1; b^L=3801/25; b^U=293
- d=5: Narayana row 1,15,50,50,15,1; b^L=5413157/2025; b^U=4389
- d=6: Narayana row 1,21,105,175,105,21,1; b^L=45031306/245; b^U=226914
- d=7: Narayana row 1,28,196,490,490,196,28,1; b^L=212551188413/4725; b^U=48198057
The run bank is finite; these were computed by enumerating composition pairs and literal prefix comparison. The unweighted count matches each Narayana row.

## All fixed-shell expansions
Let C_d(x)=sum c_(d,j) x^j/j! be the EGF of positive H1 SCCs with deletion robustness d. It starts x^h/h because the unique minimum carousel has h!/h labeled realizations. Let B_d(x) be the OGF with real rational weights of all ordered lists (x_1,...,x_(2m)), m>=1, satisfying the above sliding guard, with product of t_(x_i) as coefficient weight and exponent sum x_i. Then B_d starts b_d^L x^(h−1). For fixed k,d and fixed total residual s, with n>2s and n−s>d, the exact giant-child shell is

    C(n,s) s![x^s] k C_d(x)^(k−1) B_d(x) * 2^C(n−s,2).

The mark chooses the SCC containing the giant. The unique giant roots its own carousel, and the other SCCs have canonical ordinal order. All other modules contain arbitrary tournaments; no internal giant restrictions occur. Same proof for unlabeled counts, using U replacing A weights and V_d the ordinary series of robust positive SCCs, with u_(n−s) as the giant factor.

The omitted-shell estimates of [transfer923](https://github.com/eliottcassidy2000/each-problem/commit/6b8111ebf45b61638bb905360a79f47679b745a5) apply without change, because robust shells are subsets of the unrestricted positive bottom-degree shells and the same chart count upper bounds hold. For any fixed cutoff S>=kh−1 the labeled omitted count is O_(k,d,S)(n^(S+1)2^C(n−S−1,2)); unlabeled O_(k,d,S)(u_(n−S−1)). Thus all fixed-order coefficients are defined by literal guard enumeration.

## Leading probability and cost of robustness
Let s_0=kh−1. Uniform labeled probability of the (k,d) phase is asymptotic to

    [k b_d^L / h^(k−1)] (n)_(s_0) 2^(−s_0 n+C(s_0+1,2)).

Uniform unlabeled probability has coefficient k b_d^U instead. The ratio tends to h^(k−1)b_d^U/b_d^L. Relative to d=0, robustness costs exactly 2kd*n leading bits (plus lower logarithmic terms). For the archived S46 no-good-vertex branch (k=2,d=1), the exact leading labeled probability is (4/5)(n)_9 2^(−9n+45). Compare nonstrong H3 probability (2/3)(n)_5 2^(−5n+15): conditional probability of no good vertex is asymptotic to (6/5)(n−5)_4 2^(−4n+30). These rare counterexamples cannot be ruled out by high-success finite random deletion heuristics. This proves their whole asymptotic phase, not any assertion about strong H3-positive tournaments.

Three distinct archive connections:
- [Carousel gate Dyck fibers](https://github.com/eliottcassidy2000/math/commit/f6bae3e291a093d9012d6f3f39612b6f0604369a) uses metric gate heights, whereas here the Dyck height is the difference of two complementary deletion margins.
- [Weighted cyclic ballot basis](https://github.com/eliottcassidy2000/math/commit/a7b09ee91281a83856dde0fc03f4e80ddfe844e3) retains a coefficient weight instead of only its support, as in the up and down run weights here.
- [Robust subsequence arch clock](https://github.com/eliottcassidy2000/math/commit/cc6203eab96c780f7432dd474c26f10bcb78db73) tests all deletion patterns by a physical obstruction, analogous to the shortest complementary window.
- The peer [binary–ternary tree grammar](https://github.com/eliottcassidy2000/each-problem/commit/cb3762587e878d2b65e1836863261b66cff035b2) has a genuine deleted-digit support; our composition-pair ballot is a separate exact Catalan tree carrier with nontrivial fiber weights. No standard regular all-degree odd Boolean or H2 conjecture is settled here.
