# Transfer 1161 — exact converse-edge merger losses and their quadratic exponential scale
Source: https://github.com/eliottcassidy2000/math/commit/b3fa1f17509aa9754683b58a1d26e91967008c3e (S20cb).
Write G_n for the simple tournament class flip graph, τ its converse involution, E its edges. Let S be its self-converse nodes and E_SS edges with both endpoints in S; C edges joining the two members of one nonselfconverse orbit, and D unordered pairs of distinct two-element orbits for which all four cross edges occur. (D measures two different free edge orbits with the same merged endpoints.) Then the merged simple graph has
    E_merge = (E+E_SS−C)/2−D.
Proof: the τ action fixes precisely E_SS+C original edges. So Burnside gives (E+E_SS+C)/2 edge orbits; remove the C collapsed loops. Between two distinct orbits there are at most two edge orbits, exactly two iff both are free and all four cross edges occur. Removing D gives the identity. In particular the source's black (SC to NS) count halves exactly; the color isn't changed by choosing the converse representative. A blue class-pair can contain two distinct lifts. This is not an orientation character on arbitrary cycles.

## A strong asymptotic statement
All three correction terms E_SS,C,D are ≤ m times the number of classes that are *anti-near at distance at most two*, up to an irrelevant constant. For E_SS,C this follows from an anti-map at distance 0,1. For D take any representative in one free orbit. It has both an adjacent board representing the other orbit and a neighbor representing that other's converse. Composing the isomorphisms shows T and a relabeled converse of T differ at at most two coordinates. Thus all the relevant endpoints are anti-near.

For a fixed permutation g, compare T to g(T^op) as an affine signed coordinate permutation. On each coordinate orbit the mismatch counts have prescribed parity; every admissible vector has probability 2^{−(m−O(g))}. Distance≤2 requires at most two bad orbits. In particular g fixes at most two vertices, since three fixed vertices would give three bad pair orbits. Fixed coordinates of g then number at most n/2+1 (2-cycles plus the at most one pair of fixed vertices); all other coordinate orbits have length≥2. Hence m−O≥m/2−O(n). Union over g and ≤1+m+binom(m,2) mismatch masks gives labeled probability ≤2^{−n²/4+O(n log n)}. Passing from uniform labeled to uniform classes costs at most a factor n!, retaining that exponent. Consequently
    E_merge = E/2 + O(m V_n 2^{−n²/4+O(n log n)}).
This is much smaller than the ordinary twin-loop correction 2^-n. It distinguishes the rare anti symmetry from ordinary near-labeling.

## Inverting physical edges by a converse-relabeling
For an edge midpoint to admit an inversion by g composed with converse, its free coordinate must be fixed as a pair. A g-transposition fixes that coordinate with negative ordinary sign, hence positive combined sign, so cannot invert it. Thus both endpoints must be individually fixed by g. They provide the one bad length-one orbit. No extra fixed vertex or odd cycle≥3 is possible (odd cycles supply bad internal coordinate orbits); even cycles must have length 2 mod 4 since an antipodal orbit on length divisible by4 supplies another bad orbit. Conversely exactly type 1² plus cycles of length 2 mod 4 gives compatible fixed assignments and an inverting action on the free coordinate. In particular there is no such physical inversion at odd order. This does *not* assert absence of collapsed NS edges at odd order: a different physical edge may be sent to an edge in the same simple quotient.

## Exact census
Full representative orbit enumeration and neighbor read n=3..7 yields (n,V,SC,E,E_merge,black merged,C):
[[3,2,2,1,1,0,0],[4,4,2,5,3,2,0],[5,12,8,30,21,8,0],[6,56,12,290,143,45,5],[7,456,88,4086,2123,550,0]]
At n=6 the five collapsed pairs include masks18→22 (lex pair order), at n=7 none. All numbers refer to unweighted simple edges except the explicitly marked physical inversion branch. No general absence result for odd collapsed class edges is inferred.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c30444dae4b49344fdff210470a4a9fefbe1541c — klein-2026-06-29-S7b: HYP-3566 -- creative reframe of remaining LRC targets: the floor is a transitivity problem; 2-adic descent exposes the transitive Z_7 (relocated octonion vehicle); rho_j>=c = the Z_7 cyclotomic reference-collapse (S75e SOS), set-independent by transitivity
- https://github.com/eliottcassidy2000/math/commit/1bd121ed00071c87c7ded9a7a9e0fdbf1eef7e5e — opus-2026-06-02-S560: n=10 vs n=14 — the difference is SCALE not structure (recursive account; per-tuple n=14 easier)
- https://github.com/eliottcassidy2000/math/commit/a8340cd042e8e6257502d16f8fa4e55c5a0bccb8 — boxeph-2026-07-16-S45: close-out -- K6 convention page (my half complete; negative search decisive; one-formula ask to codex; residue-6 bookkeeping closes on reply) + HYP-7102
