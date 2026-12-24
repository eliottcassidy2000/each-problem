# S338 — a growing skeleton-size barrier for all transitive-module inflations

Source [S338 coverage board](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session338_coverage_20261114/BOARD.md), lane 3: changing modules. The source board records a research obligation, not a claimed theorem. We give an obstruction that holds for a menu containing **every** skeleton up to a growing order, with arbitrary independent transitive-module sizes. It addresses absolute target coverage, not just residues.

Let I_d(X) be the distinct positive Hamilton path counts <=X of tournaments made by taking any tournament on at most d skeleton vertices and replacing each vertex by an arbitrary nonempty transitive tournament, with uniform cross directions according to the skeleton. The skeleton need not be strong, and module sizes need not match.

**Theorem.** Write L=log_2 X, X>=3. Then
 |I_d(X)| <= sum_(j=0)^d 2^binom(j,2) binom(floor(2L),j),
where binomial terms beyond floor(2L) are zero. In particular every fixed d gives O_d((log X)^d) possible targets even though unbounded module sizes are allowed. More sharply, for every fixed eta>0, at sufficiently large X the entire menu with
 d=floor(sqrt(L)-(1/2+eta) log_2 L)
misses Omega(sqrt X) of the positive odd counts <=X **already attained** by one-hub tournaments. No conjectured coverage is assumed.

Proof: the SCCs of the skeleton are ordinally ordered. Inflating a nontrivial strong SCC by nonempty transitive blocks produces a strong SCC (a cycle through any skeleton vertex permits a return from any vertex in its own module). Inflating a singleton SCC gives a transitive sequence of singleton SCCs. Delete all these neutral pieces; the count is unchanged by ordinal multiplicativity, and the remaining skeleton has some j<=d vertices. If no active pieces remain, H=1.

Let the active strong components have actual orders N_1,...,N_c, each >=3. The inherited Busch bound H_i>=5^((N_i-1)/3) (used in [S333's functional trijection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/FUNCTIONAL_TRIJECTION_AND_ROOT_RETURNS.md)) gives
 log_2 H >= (log_2 5)/3 * sum_i (N_i-1)
             >= (2 log_2 5)/9 * sum_i N_i.
The coefficient is greater than 1/2 (equivalently 5^4>2^9). Hence the sum of all active module sizes is <= floor(2L). For any fixed j the number of positive ordered size vectors with that total bound is binom(floor(2L),j) (stars and bars summed over total size). There are at most 2^binom(j,2) labeled skeletons. Counting possible descriptions can only overcount distinct H, so the displayed bound holds.

For d<=L, the sum is at most (d+1) 2^binom(d,2) (2eL/d)^d when d>=1. Here use monotonicity of the binomial coefficients up to the middle, then binom(M,d)<=(eM/d)^d. In particular for d~sqrt(L),
 log_2 |I_d(X)| <= d²/2 + d log_2(2eL/d) + O(log d)
                 <= L/2 - eta sqrt(L) log_2 L + O(sqrt L + (log L)^2)
when d is as in the theorem. This is o(sqrt X). Independently, [S337 fixed-depth obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/exact/FIXED_DEPTH_OBSTRUCTION.md) supplies the inherited one-hub words u0^(k+1), with arbitrary k-bit prefix u starting at 1: they have 2^(k-1) distinct counts below 2^(2k+1). Taking k=floor((L-1)/2) realizes Omega(sqrt X) counts <=X. Subtract the smaller upper bound for the entire menu. This proves the stated exclusion.

Thus growing base order appreciably below sqrt(log_2 X), even with unrestricted inflation, is not enough in this language. Repeated substitution with new nontransitive child modules, or allowing the skeleton itself to grow faster than this threshold, is outside the theorem.

**Separate exact prime-phase consequence for fixed skeleton and one changing transitive module.** If an active vertex has maximum attainable number of visits r (the matching capacity in [S331](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/MATCHING_SECTIONS.md)), its count under size b is sum_k c_k k! S(b,k)=sum_(i=1)^r A_i i^b for integer coefficients A_i, b>=1. Every prime p dividing H(1) divides H(b) whenever b=1 mod(p-1), because each power i^b agrees with i modulo p, including nonunits. Since H(b)>=1+2^b by the induced triangle with one inflated vertex, these indices eventually give composite outputs. More generally for p>r, H(b)≡H(1) mod p^a whenever b≡1 mod phi(p^a), by Euler's theorem. This is an unavoidable set of composite exponent cylinders, not a proof of prime sparsity beyond the counting theorem or an assertion about all possible changing modules.

## Archive lenses
[S69](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S69.md): marked prime ports and physical type counts, here the base order is the actual combinatorial resource.
[S217](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S217.md): exact fixed-core inverse and impossibility of universal gate arithmetic, here the entire growing menu is counted together.
[S263](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S263.md): valuation-coded positive-offset banks and length filters, relevant to the unavoidable exponent residue cylinder.
The peer's [all-prime fixed repair relation](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b) shows that finite collisions propagate under a specific strong padding. That useful unbounded existence is still compatible with a severe count-menu resource bound. Chan–Pak remains open.
