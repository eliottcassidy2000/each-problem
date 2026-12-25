# Transfer 819 — parity-resolved exact high grades and lazy thresholds

Historical source: opus S90dq (e47a79ce873ecd50b981641dbbbdceee87cfbd8b), agents/broadcast/MSG-295-from-opus-2026-03-16-opus-2026-03-16-s90dq-spectra.md. It asserts a single skip threshold and identifies the transpose pairing with the zero mode. Transfers 811, 812, 815–817 separate physical relaxation, total-variation mixing, denominator and converse parity. Here is a more precise high-grade result.

Let N=binom(n,2), f=floor(n/2), n≥4. In the physical flip spectrum the largest grade K=N−f is always even. The largest *odd* grade is exactly
K_odd=K−1 if n is even,
K_odd=K−3 if n is odd (n≥5).

In particular n=7 has the genuine missing grade 17 between grades 18 and 15/16, not a numerical error.

## Proof by complementary support

A graph G supports a nonzero signed Walsh orbit sum iff its automorphisms have positive orientation-product sign on the edges of G. If H is its complementary support, this is equivalent to sign(sigma) times the orientation-product sign on the edges of H being positive for each automorphism sigma of H: the sign on all unordered pairs equals the permutation sign. Call such H admissible. Two isolates make H inadmissible, because their transposition reverses no H-edge, hence gives negative product sign. An admissible H therefore has at most one isolate. It needs at least f edges to cover n−1 vertices; a matching of f edges plus, at odd n, one isolate is admissible (edge swaps within a pair contribute two negatives; permuting whole pairs is even). This proves K=N−f, which is even since N−f=2f(f−1) at even n and 2f² at odd n.

For even n, use H consisting of a triangle, one isolate, and (n−4)/2 edges. It has f+1 edges and is admissible: the edge sign on the triangle equals the permutation sign, and its components cannot swap with matching edges or the isolate. Thus K−1 exists.

For odd n, H with f+1 edges cannot be admissible. With no isolate, sum over its components of (2e−v) is 1; each nontrivial component has e≥v−1, hence 2e−v≥v−2≥0. The only possibility is one 3-vertex path and otherwise edges. The path's leaf transposition contributes permutation sign − and edge sign + (orient the two edges from its center), disqualifying it. If there is one isolate, the nontrivial components' sum is 2. The only possibilities are two 3-paths or one 4-vertex tree, with other components single edges. The 4-star fails by exchanging leaves, and the 4-path fails by reversal, which has permutation sign + and edge sign − (orient along the path). Thus grade K−1 is missing. Grade K−3 is realized at all odd n≥5 by taking a triangle with a length-two path attached at one triangle vertex, plus (n−5)/2 matching edges. It has f+3 edges. Its only nontrivial automorphism on the five-vertex component exchanges the two unattached triangle vertices, giving both signs negative. Matching components are admissible. Therefore K−3 is the largest odd grade.

## Exact least laziness for positivity in each parity

For P_alpha=alpha I+(1−alpha) P, grade k eigenvalue is 1−2(1−alpha)k/N. The least alpha giving no negative eigenvalues on the converse-even subspace (or the whole space) is
alpha_even=1−N/(2K).
On the converse-odd subspace it is strictly smaller:
alpha_odd=max(0, 1−N/(2K_odd)).
The thresholds differ by N(K−K_odd)/(2KK_odd) when both are positive. Thus the first asymptotic gap between the two thresholds is 1/(2N) at even order, 3/(2N) at odd order. This genuine factor-three parity distinction is not a claim that laziness changes which Hamilton counts exist. The positive semidefinite threshold is not the set of singular values of alpha: the latter consist of 1−N/(2k) for each actually present grade k≥N/2.

## Replay

Use transfer 815's exact signed cycle-index polynomials through n=8. Maximum grades at n=4..8: 4,8,12,18,24. Maximum odd grades: 3,5,11,15,23. Every row agrees. The complement-support construction proves all orders independently of the finite census.

Three archive lenses: complement-support overlap weight (87533b9f8edbe2255f31a001ef9856b1eb6af4b0), odd/even landscape split (e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), and signed endpoint-pair correction (SESSION-LOG.md lines 11322–11329 at 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f). The peer Lagrange high Walsh component inventory (Slack 1798220022.555519) provides the general generating-series lens; this derives the top odd grade without enumerating components. The result pertains to the physical flip chain, not a forbidden count theorem.
