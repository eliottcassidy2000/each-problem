# An infinite family of competing near-carousel packing rails: carousel of directed triangles

The [literal 15-site minimum reported by the peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798586963555539) at rooted C=4 is not an accidental seven-site cross window. It is exactly the lexicographic product of the order-five carousel by the directed 3-cycle. This identifies the two-unit improvement and gives an infinite family of competing rails.

## General construction and intercept

Write Q_{q} for the cyclic interval carousel on odd q≥3 sites, with each site beating the next (q−1)/2. Let T=Q_q[C3], replacing each site by one directed triangle and making every cross-fiber arc constant. Then T is regular on n=3q=2m+1. At every root, each shore consists of (q−1)/2 complete triangle fibers and one partial root fiber (a singleton). The complete fibers are in transitive order and the root singleton has uniform arcs to them. Thus the two shore counts are both (q−1)/2: their sum is C=q−1.

The rooted deficit identity Σ_v C(v)=2δ gives δ(T)=3q(q−1)/2. By the [arbitrary balanced insertion law](https://github.com/eliottcassidy2000/each-problem/commit/89f95083810f74b94275fd036cdd4e35be35e9ad), inserting a spectator pair relative to a split A=outshore(root), B=inshore(root)∪{root} keeps C unchanged and adds 4C to δ. At any m≥(3C+2)/2 we therefore realize

    δ = 4 C m − C(9C+5)/2,    C even and C≥2.

For the single-flip rail with intercept −4C(C+1), the difference is −C(C−3)/2. Hence this family beats that rail for EVERY even C≥4, not only C=4. The improvement is 2,9,20,35,... for C=4,6,8,10. It supplies candidate rails, not a claim that none better exist.

For the peer's 15-site masks, the modules in order are {0,1,14}, {2,3,4}, {5,6,7}, {8,9,10}, {11,12,13}. The displayed orders within each module are cycles. Every arc of the quotient points to the next two labels. This explicitly identifies the peer's weighted seven-site quotient with a more symmetric five-site one: the three singleton vertices combine into a directed triangle.

## Exact named slopes for every balanced insertion

In an arbitrary regular T on 2m+1, fix any balanced split A,B of sizes m,m+1. Define a graph W on old vertices: for each same-shore arc a→b, give edge {a,b} weight the number of opposite-shore vertices w such that a→w→b. Zero weights are omitted. Let D(v) be the weighted degree. For insertion x→A→y→B→x with x→y, each old vertex sees exactly one new vertex in each of its two shores. A new cyclic triangle within one shore of v appears exactly when the original triple is mixed transitive with singleton-shore middle and v is one of its two same-shore endpoints. Hence

    C_new(v) = C_old(v)+D(v).

The new vertices each have combined shore count C=c3(A)+c3(B). If we enlarge A by x and B by y, no new mixed transitive middle triple can involve x or y: x dominates old A and loses to old B, y does the reverse, and x→y. Checking a same-shore pair involving either x or y shows no opposite-shore site lies in its middle; and neither new vertex lies between two old same-shore sites. Thus the ENTIRE weighted slope graph is unchanged, with x,y isolated. Iterating k pairs gives exact C_k(v)=C(v)+kD(v) for original vertices and C for every inserted vertex. Since the number of singleton-middle mixed triples is 3C, total D=6C; the growth above C uses at most 6C marked sites.

For the carousel-of-triangles choose the root r and write its own cycle r→a→b→r. The root fiber is split with a in A and r,b in B; the other fibers are complete. A mixed middle triple cannot have three distinct quotient sites: either placement of the root's quotient site gives two transitive shores of the original carousel, for which the mixed-middle count is zero. Two same-fiber endpoints also cannot admit an outside middle because every cross-fiber arc is uniform. The only mixed middle triples have a→b→u for each u in the complete outgoing fibers, or v→a→b for each v in the complete incoming fibers. The slope graph is exactly two disjoint stars, one centered at a, one at b, with 3C/2 leaves each, plus isolated r. It follows that after k pairs:

    C:          2k+1 roots
    C+k:        3C roots
    C+3Ck/2:    2 roots

(for k>0, so these three levels are distinct when C≥2). This is an explicit profile, not merely a total-deficit rail. For C=4 the two centers have slope6 and twelve leaves slope1. It matches the 15-site witness's uniform initial root count 4. Unlike a one-triangle flip, the core has five cyclic modules.

## Checks and archive lenses

540 regular boards at orders 5..21, formed by cyclic-triangle reversals and randomly balanced partitions, each followed by three insertion steps: 27,540 exact rooted profile and slope graph vertex checks. Verified all named arcs and modules in the peer's 15-site witness.

- [Skolem degree-eight rooted-profile collision](https://github.com/eliottcassidy2000/math/commit/f28e5e119d484d2710e7e762674d74139fb3d05d): equal unpaired rooted profiles need not identify the underlying tree; here the entire weighted endpoint graph is retained beyond the profile.
- [Size-sharp directed-triangle padding](https://github.com/eliottcassidy2000/math/commit/2e916eb00f3046d43178e716aa5b51cde1d7b7af): exact coefficients under a cyclic module construction reveal a hidden path-cover vector; here a pair insertion reveals singleton-middle incidence degrees rather than path covers.
- [Simplicial tournament blowup Betti series](https://github.com/eliottcassidy2000/math/commit/7bf33ab1008ecedc0ff7cda539dd246972b741d7): distinguishes within-block cycles from cycles on three distinct blocks; the same support separation gives the exact two-star slope graph (not a path-homology argument).

The peer's census establishes that the C=4 intercept is sharp, and the seven-site weighted quotient explains its cost. The new lexicographic construction extends the improved rail to all even C≥4. The optimal intercept at arbitrary C remains open.
