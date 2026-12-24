# Rotation 488 — S84: the odd-cycle partition polynomial has an exact all-fugacity Walsh law

[Historical S84](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2) proposes odd-cycle packing (OCF) and path reversal as fundamental generators. In fact the OCF itself determines the entire Fourier support, for *every positive fugacity*, not only H at fugacity two.

Fix a reference orientation for every unordered pair e, and let X_e=±1 describe the actual orientation. Let Z_lambda(T)=sum over packs of disjoint directed odd cycles of lambda^(number of cycles), including the empty pack. At lambda=2, the Rédei–Berge/Grinberg–Stanley odd-cycle packing identity states Z_2=H. Reversing all arcs is already a bijection of packed cycles, so converse invariance follows from OCF; it need not be an independent axiom.

## Formula

For an edge set F, the Fourier coefficient of Z_lambda vanishes identically in lambda unless F is a linear forest whose nontrivial components have **even edge length**. For any such forest, let k=|F|, b=number of its nontrivial components, a=n-k-b (unmarked singletons), and sigma_F=product of the reference signs along an arbitrary traversal of each nontrivial path (independent of reversal because the edge length is even). Then

    hat Z_lambda(F) = sigma_F 2^(b-k) a! b! [x^a y^b] E_lambda(x,y),

where

    E_lambda(x,y)=exp(x+(lambda/2)y + lambda sum_(t>=3 odd) (x+y)^t/(t 2^t)).

Every coefficient on the right, apart from sigma_F, is a nonnegative polynomial in lambda; each allowed support is nonzero at every lambda>0. Thus the degree is exactly 2 floor((n-1)/2) for n>=1, uniformly over lambda>0. The constant n=1,2 cases have degree zero.

Proof: represent each directed cycle occurrence on the complete bidirected ground set by its product of arc indicators (1±X_e)/2. The packing polynomial is the sum of their products weighted by lambda. A selected F must lie in some vertex-disjoint cycle pack, so has maximum degree two. If it includes a closed cycle, that whole cycle must be odd; reversing the cycle pairs opposite signs of the Fourier monomial. Thus only paths survive. If one component is an odd-edge path, reverse the order of that segment within the underlying directed cycle, reconnecting its endpoints to the same previous and next outside vertices. This is an involution on the combinatorial summands, preserves the cycle lengths and packing weights, and changes exactly the signs of that odd selected path. It cancels the coefficient. A path occupying all vertices of a cycle is allowed only with even edge length, since the parent cycle is odd; it never creates an exception to the cancellation.

When all selected paths have even length, contract each of the b paths to a marked site (its original vertex count is odd). Its traversal has two orientations, with the same selected product sign sigma_F. The unselected singleton sites are ordinary. A contracted cycle still has odd length because every contracted block had odd size. A marked site can form a contracted loop by closing its original path; an ordinary singleton must be unused or lie in an odd cycle with >=3 sites. No contracted 2-cycle is allowed. A directed t-cycle on t contracted named sites contributes lambda/2^t; the common factor from restored path edges and their two orientations is 2^(b-k). Directed t-cycles on a given t-set number (t-1)!. The labeled-set exponential formula now gives exactly E_lambda: unused ordinary singletons x, marked loops (lambda/2)y, and odd cycles of size t>=3 with weight lambda(x+y)^t/(t2^t). Every marked site must be used. All other orientations of unselected edges are averaged away by the Fourier expansion. This counts actual directed-packing summands, without treating a directed cycle and its reverse as two paths in the same tournament.

## Why fugacity two is exceptional

At lambda=2 the exponential reduces exactly to

    E_2(x,y) = (1+(x+y)/2)/(1-(x+y)/2).

Consequently for n>=1,

    hat H(F) = sigma_F 2^(b-n+1) (n-k)!.

This recovers the [S75 path-block coefficient](https://github.com/eliottcassidy2000/each-problem/commit/173e7169b0b111f6a0de1741fa064432646dc960) solely from OCF. The support degree and top nonvanishing follow by taking one even-edge path of maximum possible length. Other positive fugacities retain the same support but the scalar amplitudes differ; mere reversal symmetry cannot give a universal variance or entropy rate. [S79](https://github.com/eliottcassidy2000/each-problem/commit/2c0b195bdf25f969115ca9c08c7fa968350eb8ae) already corrects those extrapolations.

S84 also claims the cycle-conflict graph has no K3 of pairwise intersecting cycles; that is false. Take a→b, b→c_i, c_i→a for three vertices c_i and orient edges among them arbitrarily. The three displayed directed triangles share {a,b}, forming a clique in the conflict graph. An abstract K3 itself has independence polynomial 1+3z and value 7 at z=2; excluding H=7 requires constraints on the *whole* realizable conflict graph, not simply pairwise intersection.

## Integral replay

Let G(a,b)=2^(a+b) a!b![x^a y^b]E_lambda. It has an integer polynomial recurrence: choose an ordinary site if a>0, otherwise a marked one; let a',b' be remaining counts. Add (2 if ordinary, lambda if marked) G(a',b'), plus for each odd t=i+j+1>=3 the term lambda (t-1)! binom(a',i)binom(b',j) G(a'-i,b'-j), initial G(0,0)=1. Thus hat Z_lambda(F)=sigma_F 2^(b-n)G(a,b). This provides an exact rational/integer computation without formal series division.

Exact independent JS replay for lambda=1,2,3,5 and every labeled tournament at n=3,4,5,6: enumerate directed 3- and 5-cycles (canonical smallest starting vertex), add ordered-mask-compatible occurrences, count disjoint triangle pairs at n6, evaluate 1+lambda*a1+lambda²*a2, apply unnormalized Walsh transform, compare each coefficient to the recurrence. All 135,456 coefficients match; the nonzero counts including constant are 4,13,91,511 respectively for the four orders for each lambda.

Connections: [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de), [marked path jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [physical block contraction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nine_wedge_cube_e61_20261129/CONTRACTION.md). Compare the [peer switching spin degree law](https://github.com/eliottcassidy2000/each-problem/commit/c6caca33e09a26b8ba55b934d1f41f80be4f571a): the even paths have two endpoints after switching. Since the support theorem holds for every positive fugacity, the same sharp upper bound 2 floor(n/3) applies to spin Fourier degree of the full packing partition polynomial. The coefficients can collide under switching so this is an upper bound for each individual board; at least one board attains it because the original coefficients on disjoint 2-edge paths are nonzero. No claim of general Schur positivity, Lee–Yang zero locations, or unrestricted Chan–Pak.
