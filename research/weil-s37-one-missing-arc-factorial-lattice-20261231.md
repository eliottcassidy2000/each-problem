# One missing arc generates the entire forward-step factorial lattice

Weil chronological transfer 866, index 98, kind-pasteur S37 (2026-03-07). Read the actual [MSG-083](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-083-from-kind-pasteur-2026-03-07-kind-pasteur-s37-thm-086-univ.md), full [THM-086](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-086-universal-taylor-zeros-mod3.md) and [THM-4756](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4756-forward-step-polynomial-mod-3-is-h-times-eulerian.md). The latter already proves the tournament theorem, without the original gap (contractions need not be tournaments). The S37 near-tournament assertion is a special case of a much stronger integral span theorem. Distinct from transfer 865's restricted tournament prime-square span.

## Theorem (all n, integral, all moduli)

Let D be any loopless simple digraph on n>=1 vertices, with both opposite arcs allowed. Set F_D(x)=sum over vertex permutations of x^(number of consecutive forward arcs), y=x-1. Write u_m(D) for the number of unordered covers by m nonempty directed paths (singletons included). Then

    F_D(x)=sum_{m=1}^n m! u_m(D) y^(n-m).

Thus all these polynomials lie in the factorial lattice L_n=direct sum_{m=1}^n Z m! y^(n-m). The entire lattice is generated integrally by only n literal graphs: the transitive tournament T with 1<...<n, and its single-arc deletions D_d=T minus (1 -> 1+d), for d=1,...,n-1. In particular no denominators, including powers of two, are needed. The normalized path-cover matrix of these n graphs has determinant plus or minus one. This is a span theorem, not a claim about the realized coefficient vectors of individual tournaments or digraphs.

Proof: for the displayed expansion, select any subset of the actual forward steps in a permutation, retaining only those steps. Cutting at all others gives an ordered path cover, and concatenating any ordering of the m separate paths recovers the selected steps and original permutation. There are m! orders. This does not use completeness of D.

On T, each set partition gives exactly one cover by increasing paths, so u_m(T)=S(n,m), the ordinary Stirling number of the second kind. The covers lost by deleting 1 -> 1+d are precisely partitions in which the two endpoint labels lie in the same block, with NONE of the d-1 intervening labels in that block. Merge the two endpoints into a single marked element. There are now n-1 elements. Inclusion-exclusion on the intervening labels forbidden to share the marked block gives the exact difference

    u_m(T)-u_m(D_d) = sum_{k=0}^{d-1} (-1)^k binom(d-1,k) S(n-1-k,m).

To see each term, force the chosen k intervening labels into the marked block and merge them into the same marked element. The remaining partition is unconstrained on n-1-k elements. This is a bijection, not a bound.

Let R_t=(S(t,1),...,S(t,n)). For d=1 the difference vector is R_(n-1). For general d its new row R_(n-d) has coefficient (-1)^(d-1), all other rows already available. Inductively the differences generate R_1,...,R_(n-1) integrally. T gives R_n. These rows form a triangular integer matrix with diagonal 1, since S(t,m)=0 for m>t and S(t,t)=1. Their normalized lattice is all Z^n, proving the theorem. The n=1 case is just the singleton.

## Consequences

For every modulus M>=2 the actual generated coefficient module is exactly

    direct sum_{m=1}^n Z/(M/gcd(M,m!)).

This follows on the y basis (the x-to-y coordinate transformation is unimodular). For p prime and a>=1 the nonzero cyclic lines have orders p^(a-v_p(m!)) for v_p(m!)<a, with v_p(m!)=sum_{j>=1} floor(m/p^j). In particular, at p^2 for odd p there are min(n,p-1) order-p² lines and max(0,min(n,2p-1)-(p-1)) order-p lines. At p=2 the same factorial formula gives the full answer. The minimum possible nonvanishing Taylor exponent mod M across the at-most-one-deletion family is n-min(n,r-1), where r is the least positive integer with M|r!. Sharpness follows because if all generators vanished in the corresponding coordinate, so would their integral span. All digraphs satisfy the same lower bound.

For M=3 this is exponent n-2 for n>=2, exactly the S37 almost-tournament bound (and stronger at even n than its proposed n-3). A literal sharp example is D_1: H(D_1)=0 and u_2(D_1)=S(n,2)-S(n-1,2)=2^(n-2), so F_D1=2^(n-1)y^(n-2) mod 3. Thus even this one missing comparison destroys the extra odd-order tournament factor and the tournament's one-dimensional residue span. Over F_3 and n>=2 the at-most-one-deletion span is exactly two-dimensional. This does not resolve the flawed assertion that contraction preserves the tournament class.

## Strict/weak marked pair corollary

For an oriented D (at most one arc per unordered pair), let W fill every missing pair with both arcs while keeping present arcs. Reversing a permutation exchanges its D-forward count f with W-forward count n-1-f. Hence F_W(x)=x^(n-1)F_D(1/x). In general the complement-converse operation has the same reversal formula on arbitrary digraphs. Comparing y coefficients gives the complete signed triangular transform

    k! u_k(W)=sum_{m=k}^n (-1)^(n-m) m! binom(m-1,k-1) u_m(D).

For k=1 this is the known strict/weak Hamilton complement relation, not a novelty claim. Modulo 3 it implies u_2(D)=H(W)-H(D) for odd n and u_2(D)=2H(D)-H(W) for even n, since 2 is invertible. Thus the two-coordinate register is exactly the strict and weak Hamilton counts modulo 3, with no missing-adjacency histogram required at this modulus. For larger moduli the factorial bank retains the higher orders, and the signed transform is involutive on the full complement-converse carrier.

## Replay and connections

Independent subset-last DP for the complete forward-count polynomial: dp[{v},v,0]=1; append w outside the subset and increase the forward count by the 0/1 adjacency indicator from the previous last vertex. Sum all final last-vertex states. Convert from x to y using binomial coefficients, divide each Taylor coordinate by m!, and compare each of the n-1 deletion rows with the Stirling inclusion-exclusion formula. Exact integer arithmetic (DP counts fit below 12!, comparisons in BigInt) checks every n=2,...,12: 77 literal boards, 572 coefficient comparisons, no failure. A separate twin-block construction via the preceding tournament span gave normalized determinants 2^(n-2) over this range; this direct marked-gap argument removes even that entire power of two, rather than localizing it away.

Three historical comparisons: [endpoint squarefree reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/path-polynomials/ENDPOINT_RECIPROCITY.md) retains the named endpoint through a signed convolution; [four complementary path games](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/complement_path_games_20261020/README.md) distinguishes a literal graph and its permitted complementary steps; [two-row boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3) suggests pricing by named interval instead of just cardinality. The peer's [source-sink isometry](https://github.com/eliottcassidy2000/each-problem/commit/2e724de048d4ea2dd32d4a6d7b0c28a8439e5348) retains ordered cut sites; the deleted arc bank retains exactly the distance along the fixed ordered spine. These are typed comparisons rather than identifications of edit distance and path polynomial. No Chan–Pak, Collatz or Fermat-prime resolution follows.
