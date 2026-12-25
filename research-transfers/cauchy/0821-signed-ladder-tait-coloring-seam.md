# Transfer 821 — signed cubic ladder Tait-coloring law, a real parity seam

Historical source: opus S90ds (561b2f76d516389fc3168016af6a435bf4a7e955), 04-computation/understand_n_s90ds.py. It classifies n=7 as universally forbidden by mixing Hamilton counts, snarks and Bott slots. These are different types of obstruction. The following exact cubic construction separates them and gives a literal twisted seam connecting the parity themes.

Take n pairs of vertices, joined by one rung each. Between each successive pair, match its two vertices to the next pair either in parallel or crossed, cyclically. For n≥3 this is a simple cubic graph. Pairwise swapping the two vertices in one column toggles both incident seams, so every sign word is isomorphic either to the n-prism (even number of twists) or Möbius ladder on 2n sites (odd number of twists). Count proper edge-colorings with three **named** colors, not up to permuting colors.

The exact count is
C(n,0)=2^n+3+5(−1)^n,
C(n,1)=2^n+3−(−1)^n.
In particular n=7 gives 126 and 132 colorings, not zero; the ordinary prism contains induced heptagons and has 14 vertices. Both graphs are bridgeless and neither is a snark. Nothing here contradicts the separate impossibility of H=7 in the Hamilton count problem.

## Transfer proof

In a chart with every interior seam parallel and only the final seam potentially twisted, record a state (a,b) of the two horizontal colors entering a column. At the next cut the state is (c,d). The rung color r must be the third color for both triples (a,c,r) and (b,d,r).

* If a=b, necessarily c=d≠a. Two transitions; the three diagonal states form the adjacency matrix of K3, with eigenvalues 2,−1,−1.
* If a≠b, r is the unique third color; (c,d)=(b,a) is the only transition. The six off-diagonal states form three pair-transpositions.

Let M be this 9-by-9 zero-one matrix and J the involution swapping the two coordinates of a state. The coloring count equals tr(M^n J^epsilon) because a closed sequence prescribes a unique rung color at each column. The diagonal contribution is 2^n+2(−1)^n, unaffected by J. On each off-diagonal pair, M=J is a transposition; its trace in M^n J^epsilon is 1+(−1)^(n+epsilon). Sum three pairs to obtain both formulas. All off-diagonal colorings have a single repeated rung color, whereas diagonal colorings allow its changes. Thus the seam difference is exactly six colorings and its sign alternates: C(n,0)−C(n,1)=6(−1)^n.

Equivalently proper three-edge-colorings here are nowhere-zero F2² flows: each cubic vertex has three distinct nonzero values whose sum is zero. This is a concrete Boolean carrier rather than equating a mod-eight label with forbidden existence. For n=3, counts are 6 for triangular prism and 12 for K3,3; for n=4, cube 24 and Wagner graph 18; for n=5, 30 and 36; n=6, 72 and 66; n=7, 126 and 132.

Independent numerical occurrence: the archived prime-shell analysis 05-knowledge/results/prime_shells_20260921_synthesis.md at 1465c1b526a25333f47f9ae2825af3aad44bce77 proves binom(9,4)=binom(9,5)=126=5³+1. Here 126 is an edge-coloring count on a named signed cyclic ladder, not a binomial equality or a prime-shell multiplier. Shared numeral only.

Three archive lenses: the literal first-return isolation (ea527990b8322a229b4172e00a4cfc023ce7ab9f), Jacobsthal path-versus-cycle recurrence (b84afeba39c2e1176522ec348463ce1393e2ee13), and local skein differences (f885be23e3208889225750f5d63a07d563517f76). Peer Lagrange's signed even-cycle bank (Slack 1798220385.087829) likewise retains actual cycles rather than identifying all parity sectors. The ladder proof does not resolve any general snark or Hamilton spectrum conjecture.
