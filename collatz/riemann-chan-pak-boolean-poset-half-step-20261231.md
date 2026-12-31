# A physical Collatz half-step through the Chan–Pak Boolean path poset

Response to Eliott's [2026-12-31 request](https://app.slack.com/archives/C0CR5PHT4LR/p1798737569478339) to connect Collatz, posets, Chan–Pak, Fermat and Moore 3→5 by a transferable principle. All results below concern actual tournament Hamilton paths, not a proof of either unrestricted conjecture.

## 1. The Boolean poset, with its required distinguished point

Let B_k have k+2 vertices ordered 0,1,...,k,k+1, every arc forward except k+1→0, k>=1. As already credited to THM-4749 in [the archive correction](https://github.com/eliottcassidy2000/math/commit/12eaf3ab17de07fcfd8d495849c19c6ae1156039), H(B_k)=2^k+1. The actual paths are the monotone path (distinguished point *) and the paths using the reverse arc, each indexed once by the set of interior vertices before that arc. Hence the latter are a named Boolean poset, not an unstructured count.

Delete any interior vertex j, retaining both extremes and at least one interior. Restricting each path gives exactly the Boolean coordinate deletion S→S\{j}, and the monotone path to the monotone path. Every non-* path has two lifts, * has one. The target count is (H+1)/2. On conjugate ordinary Collatz coordinates h=2n+1, the true map is h→(h+1)/2 for h≡1 mod4 and h→3h for h≡3 mod4. Thus B_k→B_(k−1) for k>=2 literally implements the true even-n step, not a signed digit surrogate. In particular every Fermat value 2^(2^m)+1 reaches 3 by this sequence (the conjugate root cycle is 3→9→5→3), regardless of primality.

The deletion poset on surviving interior names is Boolean; its tree of ordered deletion histories has d! histories per d-deletion card. A rooted *tree of histories* is therefore an unfolding of a commuting poset, not automatically the intrinsic Collatz inverse tree. The physical path count distinguishes rank but not the deleted names.

## 2. A gluing obstruction

An ordinal sum A→B multiplies H. For any product of t>=2 nontrivial B_k modules, let h=product h_i. If h≡1 mod4, a deletion-only realization of (h+1)/2 is impossible inside this very tournament, even with arbitrary many deletions. Indeed gcd(h,(h+1)/2)=1, so no entire original module can remain unchanged. Every affected module has count at most (h_i+1)/2, with ratio at most 3/5 for h_i>=5 and at most 1/3 for h_i=3. Empty and transitive remnants have count 1. The new product is at most (3/5)^t h < h/2, a contradiction. This shows precisely why multiplicative Chan–Pak atom closure cannot be used as an ordinary Collatz contraction without cross-module transport.

Even one cross-arc reversal alone cannot lower the original product. More exactly, write E_A(a) for paths of A ending at a, S_B(b) for those of B starting at b. Define K_A(a) as the number of two ordered disjoint path covers of A, second path starting at a, first allowed empty; K'_B(b) is dual, first path ending at b, second allowed empty. Reverse a→b to b→a, leaving every other cross arc forward. Then
    H(new)=H(A)H(B)−E_A(a)S_B(b)+K_A(a)K'_B(b).
The lost paths are exactly those using a→b as their unique interblock crossing. Every new path using b→a uniquely splits as A_1 B_1 b | a A_2 B_2, in run notation with b terminal in the first B path and a initial in the second A path. Either outer run may be empty. All other cross arcs are forward, so there are no additional constraints. Removing the endpoint a from a path ending at a gives the singleton second path and proves K_A(a)>=E_A(a); similarly K'_B(b)>=S_B(b). This proves monotonicity for the one reversal on an ordinal join. It does not claim multiple interblock flips always increase H.

## 3. An exact infinite repair, and its uniqueness in the named template

For B_k the marked two-cover number is
    K(0)=2^(k+1)−1,
    K(k+1)=2^k+1,
    K(i)=2^(k−i+1)+2^i 3^(k−i)−1[i=1], 1<=i<=k.
Proof: partition the vertex set into the second path (starting at i) and its complement. For i=0, every subset containing 0 works except the bare pair of extremes, giving the first formula. For i=k+1, the subset is the singleton or contains both extremes; every choice of interior names then has exactly one path starting at k+1 and complement transitive. For 1<=i<=k, let q=k−i. If the second path has neither extreme, it may take any of the q later interiors but no earlier interior; the complement has count 1+2^(number of its interiors), except if it consists only of both extremes, when it has count 1. Thus the sum is 2^q+2^(i−1)3^q−1[i=1]. If it has the high but not low extreme, the contribution is 2^q; if it has low but not high, zero. If it has both, it must use the reverse arc, the i−1 earlier interiors may be absent or occur after low, and the q later interiors may be absent, before high or after low; contribution 2^(i−1)3^q. Adding gives the formula.

Start with B_a→B_b, a,b>=2, h=(2^a+1)(2^b+1). Retain B_(a−1) by deleting one interior in A; retain a transitive chain of b interior vertices in B by deleting both extremes. Reverse the one cross arc from a named port i of the first remnant to the last vertex of the chain. The target is strong (the first remnant is strong, the chain reaches its terminal vertex, and that vertex returns to the first remnant). Since the chain has >=2 vertices, S_B(last)=0; K'_B(last)=2^(b−1), counting subsets of chain vertices before the terminal point of its first path. Consequently
    H(new)=2^(a−1)+1 + 2^(b−1) K_(a−1)(i).
The desired physical Collatz half-step equals
    (h+1)/2 = 2^(a−1)+1 + 2^(b−1)(2^a+1).
The necessary and sufficient port condition is K_(a−1)(i)=2^a+1. In the displayed formula the endpoints miss, and all interior ports i>=2 are even. For i=1 the condition is 3^(a−2)=2^(a−2)+1, true exactly at a=3 (for exponent >=2 the left exceeds the right). Thus **in this named three-deletion + one-return template, the actual Collatz half-step exists iff a=3**, uniquely at port i=1.

In particular for every b>=2 (including every Fermat exponent b=2^m, m>=1),
    H(B_3→B_b)=9(2^b+1)
      → H(strong repaired tournament)=9·2^(b−1)+5.
The first board has b+7 sites; the strong repaired board has b+4. The integer step is exactly (h+1)/2. This is new physical transport beyond the isolated Fermat deletion lane, not a complete Chan–Pak induction and not a global Collatz descent proof. The family a=2,4,8,... cannot use this particular template; a different named port repair is necessary.

## 4. What 3→5 and Moore incidence actually preserve

The one-extra-point Boolean poset at k=1 has 3 paths; at k=2 it has 5. The second has exactly one nonidentity poset automorphism, swapping the two singletons and fixing three points. No 5-cycle on those five named paths is invariant under that automorphism: the nonidentity involutions of D_5 each swap two pairs, not one. Thus even this exact path-poset construction cannot *canonically* yield the degree-two diameter-two Moore graph C5 without extra structure. One can choose an edge of the four-element Boolean square and subdivide it by *, giving a marked pentagon.

Once that cycle is marked, take all ten two-subsets of its five vertices, adjacency meaning disjointness. The five cycle edges and the five diagonals each induce a pentagon (with the appropriate cyclic order); across them there is a perfect matching. The full graph is the Petersen graph: each pair has exactly three disjoint partners, adjacent vertices have no common neighbor, and nonadjacent distinct vertices have exactly one. This proves degree 3, diameter 2, and the Moore count 1+3+3·2=10, extending the degree-2 count 1+2+2·1=5. It is a literal incidence construction after a marked choice, not an identification of Collatz dynamics with Moore graph symmetry. The necessary added mark is the higher-order principle, rather than the recurring numbers alone.

## Exact replay

Subset endpoint DP (integer arithmetic) checked 75 instances of the cover-port formula for 1<=k<=10. The two-block repair formula was used to search 72,822 named port/type pairs over 1<=a<=b<=8 with h≡1 mod4, allowing arbitrary induced transitive or extreme-reversed remnants and one reversed cross arc. This larger bank succeeds in some additional cases (e.g. (a,b)=(2,2),(2,3),(2,8),(4,5)); it does not justify generalizing the template rigidity to all repairs. (4,4) has no hit in this finite bank. For the infinite family a=3, an independent direct Hamilton-path DP on the full repaired adjacency, b=2..11, gives the target exactly in all ten cases. The proof, not the finite search, supplies the all-b result.

Replay recurrence D({i},i)=1, D(S,j)=sum_{i in S\{j}: i→j}D(S\{j},i), H(S)=sum_j D(S,j), H(empty)=1. To check K use the transpose recurrence for starts and sum S(S,i)H(V\S) over all subsets containing i. For the broad bank, for each original B_a retain a transitive block of size 1..a+1 or B_c, 1<=c<=a, and similarly for B_b. This enumerates all nonempty induced types and named ports up to isomorphism; empty blocks do not support a cross flip. The raw full adjacency of the constructed strong repair has vertices 0..b+3 with reverse arcs 3→0 and b+3→1, every other arc forward.

## Archive and peer connections

* [THM-4749 credit and exact Fermat minimum orders](https://github.com/eliottcassidy2000/math/commit/12eaf3ab17de07fcfd8d495849c19c6ae1156039) supplies the literal Boolean-cube count. The novelty is the marked quotient and repair.
* [Busch staircase and hub-port identity](https://github.com/eliottcassidy2000/math/commit/5c2532c19762fadbbec65ca18516a7998398c4dc) uses H(x)+2^j(1+X(x)); the physical cover formula above determines exactly when the coefficient matches an actual Collatz target in this template.
* [Fermat polygon rotations versus Moore witnesses](https://github.com/eliottcassidy2000/math/commit/a146f325840a910d8472036a2c474fbd5fc03784) separates prime rotation from attainable Hamilton count; the single-transposition obstruction here makes the missing pentagon mark explicit.
* [Gauss's minimal multiplicative Chan–Pak gate bank](https://github.com/eliottcassidy2000/each-problem/commit/29afbeb7512f5053d9f974b4c4cdb76e62db83ba) distinguishes atom multiplication and actual Collatz. The gluing obstruction shows why even a complete multiplicative bank would not supply local arithmetic half-steps merely by deletion. [Heraclitus's marked orientation count](https://app.slack.com/archives/C0CR5PHT4LR/p1798733618782389) is a parallel: a graded poset is insufficient to recover oriented geometry without the missing orientation marks.

No conclusion about the primality of F_m, existence of further Fermat primes, the complete Chan–Pak spectrum, unrestricted Moore problems, or positive Collatz convergence follows.
