# S199: commuting degree-one peels, exact golden boundary statistics, and palindrome sector

2026-12-24. **Proved all finite uniquely Hamiltonian strong tournaments (C=1).** This extends the actual balanced/unbalanced source normal form in [S198](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/balanced-source-normal-form/PROOF.md) and the already proved [S197 Fibonacci census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/lowcycle/FIBONACCI_CLASS.md), now unrestricted C=1 by [C1 completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/lowcycle/C1_COMPLETE.md). Our new result distinguishes ordinary class multiplicities, two actual endpoint shores and two commuting peel depths, rather than a scalar source-pair image. The old total Fibonacci count and one-shore-outdegree count are inherited; the joint recurrence, exact two-axis core normal form, distribution and boundary converse action are proved here. The complete odd H spectrum and balanced cofinite lemma remain open.

## 1. Literal two-way peel

Let C(T)=1, n>=4, strong. Such tournaments are rigid and have one or two outdegree-one vertices and one or two indegree-one vertices by S197 and its converse. If two outdegree-one vertices u,v have u->v, define the O-peel to delete u. The S197 two-vertex correction proves that T-u is again strong C=1 and v is still outdegree one. Conversely one may append a vertex beating only any old outdegree-one mark; the new directed low-out pair is newborn->chosen. This is an exact rooted physical inverse, not scalar growth. Define the I-peel dually: if the two indegree-one vertices have x->y, delete y. Its inverse appends a vertex losing only to a chosen old indegree-one mark.

For n>=5 the two low-degree sets are disjoint. The O-peel removes a vertex whose only outneighbor is v, so the indegree of v decreases from n-2 to n-3>=2; every other indegree is unchanged. It removes no indegree-one vertex. Thus the whole low-in set and its internal orientation are preserved. Dually I preserves the low-out set. In particular, if both peels are available they delete distinct vertices, and at n>=6 either order is legal and gives literally the same remaining induced graph. The forward births at opposite shores likewise commute, keeping the two chosen old marks named: the new in-side vertex beats the new out-side vertex in either ordering. At n=5 both orders still reach the same triangle, but we use n=4 as the canonical exceptional stopping boundary.

## 2. Exact core normal form and bivariate generating function

Call a class of order at least5 a **genuine core** if it has one indegree-one and one outdegree-one vertex. Stop peeling at a genuine core or at the unique strong order-four graph. In the genuine-core branch the two peel counts k,l and the remaining core are unique, independent of order: each available peel on one shore preserves the entire other low-degree pair, and the preceding local commuting-square argument plus termination permits any interleaving. If one shore has fallen to one low-degree vertex before the other, peels on the other shore never recreate its missing partner at orders>=5. Consequently reduction cannot switch between a genuine core and the order-four boundary.

The lifts of a fixed genuine core by k out-births and l in-births can be performed in either order. First birth on a shore has one choice, following births each have two choices. Set w(0)=1, w(k)=2^(k-1) for k>=1. Rigidity and the exact inverse of each peel imply each of the w(k)w(l) resulting graphs is distinct, and the canonical commuting reduction separates all distinct core/depth/choice triples.

In the boundary branch every intermediate graph of order>=5 has two low vertices on *both* shores: if one count fell to one, invariance of that count under opposite peels would prevent reaching the order-four graph, whose counts both equal two. Hence every boundary graph can be peeled exclusively on the out shore to order4. It has a **unique** binary word of length n-4, giving precisely 2^(n-4) classes. Here the two possible depth counts are not invariants; canonicalizing to the pure out word is necessary. The triangle is a separate class.

Write F_0=0,F_1=1. By S197, total a_n=F_(2n-6) and count b_n with two outdegree-one vertices equals F_(2n-7) for n>=4; by converse b_n also counts double-in classes. For d_n with both low-degree counts equal two, the O-peel bijection and preserved low-in status imply

    d_4=1,  d_n=b_(n-1)+d_(n-1) for n>=5:
             choose one or two out-marks on an indeg-two-mark parent.

(Here indeg-two-mark means two vertices of indegree one, not indegree two.) Thus d_n=1+F_(2n-8) for n>=4. The complete joint table for n>=5, putting j=2n-6, is

    both two:        1+F_(j-2)
    out-two only:    F_(j-3)-1
    in-two only:     F_(j-3)-1
    both one:        1+F_(j-4).

At order4 only both-two occurs. These counts are nonnegative, and sum to the inherited a_n. The genuine-core inventory is therefore

    P(z) = z^5/(1-z)+z^6/(1-3z+z²)
         = z^5(1-2z)/[(1-z)(1-3z+z²)].

Use L(t)=sum_k w(k)t^k=(1-t)/(1-2t). The complete marked-by-depth generating series in the genuine-core branch is

    P(z) L(z x) L(z y),                                    (1)

where x,y mark out/in peel depths. The boundary contribution without depths is z^4/(1-2z), plus the triangle z^3. Checking x=y=1 gives z^3+z^4/(1-3z+z²), exactly the old total strong C1 census. This identity is again about actual classes, not an algebraic factorization of H.

By the S198 balanced inverse, a balanced root is a graph of the form J(O(W)). If |W|>=2, its only low-out vertices are its new root and the preceding sink; only the new root is balanced (deleting the other leaves no universal sink). This identifies balanced graphs with double-out classes using the old two-vertex bijection. A nonbalanced graph has the old J Z^k O(W) normal form and only one low-out mark. Thus the joint table is also the complete count of balanced/dual-balanced **graphs by order**, not the size of their scalar H images. In particular the counts b_n themselves are inherited from S197, not claimed as a fresh enumeration.

## 3. Exact converse on the exceptional boundary

Encode a boundary class by its pure out word w, starting at a fixed strong order-four graph. At each birth label 0 means choose the tail of the low-out pair arrow, 1 its head. On the dual in shore use the same convention on the directed low-in pair arrow (tail=0). A one-step order-four chart, outgoing rows [8,1,3,6], has low-out pair 1->0 and low-in pair 3->2. Adding at low-out tail1, then deleting low-in head2, makes the retained in-mark the head of the new low-in pair (1); adding at low-out head0 makes it the tail (0). This is checked directly by the deleted charts [12,1,10,2] and [4,9,10,1], respectively. Hence changing the first out birth into an in birth complements its bit.

For a longer boundary word, the in-peel commutes through all later out births, preserving the orientation of their low-out pair. It erases the first out bit and recovers the complementary last in bit. Induct: the pure in word is reverse-complement of the pure out word. Actual converse reverses every pair's arrow, so converts an out word to an in word with every bit complemented, without reversing chronological order. Therefore, expressed back in pure out words, **converse is ordinary word reversal**.

The boundary strong classes of order n are self-converse exactly for palindromic words of length n-4. Their number is 2^ceil((n-4)/2); ordinary boundary count 2^(n-4). This yields a fully exact boundary SC series z^4(1+2z)/(1-2z²). Unlike boundary, the genuine-core branch has two unique depths. Converse interchanges depths and converts the bit instructions by complement on the opposite shore. Thus a genuine-core lift is SC iff its core is SC, k=l, and the two bit strings are the matching dual choices. By rigidity of the core and uniqueness of its possible anti-isomorphism, given k there are exactly w(k) such lifts over an SC core. For the (still unknown here) genuine-core SC series P_SC(z), full C1 SC series is

    z^3 + z^4(1+2z)/(1-2z²) + P_SC(z) L(z²).                (2)

No formula for P_SC is asserted. The boundary palindrome sector is exact, and (2) cleanly separates the remaining SC inventory from it.

## 4. Uniform ordinary classes: exact near-independence and limit law

For a uniform choice among ordinary strong C1 classes of order n>=4, the two indicator variables for being balanced forward and balanced backward have respective mean b_n/a_n. By Cassini, a_n F_(j-2)-F_(j-1)^2=-1 since j is even. Therefore their covariance is exactly

    (a_n-1)/a_n²,

positive but exponentially vanishing. Their common mean tends to 1/phi, phi=(1+sqrt5)/2, and both tend jointly to independent Bernoulli(1/phi). This is an ordinary **class** measure, not a uniform scalar/profile measure.

More strongly, condition on the genuine-core branch, whose complement has exponentially small fraction 2^(n-4)/a_n. The canonical peel depths (k,l) converge independently to a discrete law

    Pr(K=k) = alpha w(k) alpha^k,    alpha=phi^(-2)
            = alpha (k=0), or alpha² (2 alpha)^(k-1) (k>=1).

Since L(alpha)=phi², this is normalized. The positive tail is geometric with ratio2/phi², the mean peel depth on each shore is phi². For fixed k,l this follows from the coefficient P_(n-k-l) w(k)w(l)/a_n in (1) and the Fibonacci asymptotic. The joint total-variation error after assigning a separate boundary symbol is O(n(2/phi²)^n): P_m=phi^(2m-10)/sqrt5+O(1) uniformly for m>=5, sum the resulting O(w(k)w(l)/a_n) errors for k+l<=n-5, and bound the missing infinite geometric product tails by O(n(2/phi²)^n). The boundary fraction is smaller. Thus a typical large C1 class has a linearly large genuine core and only bounded typical two-way peel depth. Enormous word-depth on the special renewable boundary is atypical in the ordinary class measure.

## 5. Three distinct historical roots and peer links

* [March S90ad rapidity/composition versus generating space](https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd): here the two commuting physical moves and their exceptional boundary generate the correct two-dimensional domain before any growth ratio is read.
* [June S158 danger-count moment dual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47825): a count-only moment can forget which carrier supplied it; the two indicator means here are known, but the exact mixed moment needed the commuting peel and preservation of opposite marks.
* [July S59p-coda orbit-fiber doubling motif](https://github.com/eliottcassidy2000/math/commit/a48a6fae837ce1dda6d0e02b95da1d362126cc8f): distinguish a canonical reduction from ambiguous paths to one fiber. Here the order-four corner is exactly where two different peel-depth histories alias; the genuine cores do not. No unreviewed Jacobian or Weyl claims from that older note are used.
* Peer [Littlewood irreducible-Q profile recurrence](https://github.com/eliottcassidy2000/each-problem/commit/5dd7d9df32f9bdf9c6a0a13a47d381cf39a1ee0a), [Lagrange slot-profile Ehrhart density](https://github.com/eliottcassidy2000/math/blob/f009dcb329762ee12020bcc6a1cca607db56196b/research/lagrange-slot-profile-ehrhart-and-self-converse-support-density.md), and [Heraclitus class-multiplicity entropy](https://github.com/eliottcassidy2000/each-problem/commit/09558a5956ccf088bf9174054a8b439172520cd6) distinguish class and profile measures; this result supplies an exact ordinary-class law with a literal unique-cycle marked geometry rather than a Q-packet sampling claim.

## 6. Controls and scope

Generate rooted strong C1 boards using the canonical S197 root grammar through order12. For each input U append a root preceding the unique root-start word and m ordered tail vertices, all U beating the tail; the new root beats only the old mark in U, its incidences to the tail arbitrary except last tail beats root. For m=0 require U nontrivial. The resulting label order is the actual unique Hamilton cycle. Normalize cyclic rotations to obtain unrooted isomorphism representatives. On orders3..8 independently count all root-start paths on 232 rooted graphs by subset DP (all unique). 10,945 rooted canonical-cycle presentations through order12 yielded the exact joint degree table. On 4,180 ordinary graphs at n=4..12, test deleting the indicated low-out and low-in vertices, 5,734 literal commuting-square checks, including 511 order-four boundary graphs. All genuine-core size/depth word multiplicities agree with (1). Independently grow all 2,047 pure-out boundary words through length10, compare literal canonical converses to reversed words, and count their palindromes; agreement exact.

Next: classify the genuine-core SC inventory P_SC, and use the two independent peels to rebase C1 sources on a fixed H target (the present depth formula counts classes, not target H values). No claim of a complete scalar inverse beyond the archive source algorithms.
