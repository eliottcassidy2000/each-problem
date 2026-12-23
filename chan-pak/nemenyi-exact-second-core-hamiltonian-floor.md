# Exact second Hamiltonian-path floor of a singleton-free tournament core

Archive S133 [exact reduced-core floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/core_reduction/THEORY.md) proves the minimum g(N) of H among N-vertex tournaments with no singleton SCC. We determine the **second distinct attainable count** and its large-order equality configurations. This is an exact next-level spectrum theorem, not a full H spectrum.

For N≥6 write N=3k+r (r=0,1,2). The inherited g(N) is 3^k,5·3^(k−1),25·3^(k−2) respectively. Let g₂(N) be the smallest actual H>g(N) among such cores. Then

    r=0 and N≥12, or r=1 and N≥16:
        g₂(N)=(125/81) g(N).
    r=2 and N≥8:
        g₂(N)=(27/25) g(N).
    remaining N≥6, i.e. N=6,7,9,10,13:
        g₂(N)=(5/3) g(N).

In the first row every equality source is an ordered join of triangles and r+3 strong order-four blocks, with a=(N−4(r+3))/3 triangles. In the second row every equality source is an ordered join of triangles and exactly one strong order-five block having H=9. These are actual SCC descriptions, not bare numerical factorizations.

## Proof: price every deviation

We use the archived exact strong floor from Busch and SCC multiplicativity. If a core contains any strong SCC of order n≥6, replace that SCC by a minimizing core of the same order, as provided by the archive. The ratio of its strong minimum to g(n) is

    n=3j:   (5/3)^(j−1),
    n=3j+1: (5/3)^(j−1),
    n=3j+2: (9/5)(5/3)^(j−2).

For n≥6 every ratio is at least 5/3. The replaced whole core has the same total order N and count ≥g(N). Thus the original count is ≥(5/3)g(N). No claim that the replacement preserves the original count is made.

It remains to consider SCC sizes 3,4,5 only. Write a,b,c for their numbers. Strong3 and strong4 have unique isomorphism classes and exact H 3,5; strong5 has minimum9. Three exact size-preserving replacement moves are available:

* Three order4 blocks, size12 and H125, become four triangles, H81. Ratio 125/81.
* One order5 and one order4, size9 and H≥45, become three triangles, H27. Ratio at least 5/3.
* Two order5 blocks, size10 and H≥81, become two triangles and one order4, H45. Ratio at least 9/5.

Whenever c≥2 or c≥1 and b≥1, we can apply the second or third move. The count before replacing is at least 5/3 times the inherited g(N). If c=1,b=0, necessarily N≡2 mod3, and H≥9·3^((N−5)/3)=(27/25)g(N), with equality iff that order5 block attains9. No other configuration containing an order5 block has such a small ratio.

If c=0, then b≡r mod3. The original count is exactly 3^a5^b. Its ratio to the floor is (125/81)^((b−r)/3). When b=r it is the floor; otherwise it costs at least 125/81, equal exactly when b=r+3. This is less than 5/3 but larger than 27/25.

Thus for residue0/1 with enough room for b=r+3 the smallest positive deviation is exactly that configuration; for residue2, the one strong5 configuration is cheaper than every other deviation. Both exist by explicit ordinal joining of the small strong blocks. This also gives the exhaustive equality statements.

For the remaining small residue0/1 orders, there is no room for b=r+3, and the c=1,b=0 option is unavailable; hence all deviations cost at least5/3. Attainment follows by replacing two triangles with a strong6 minimum15 for N=6,9, or replacing a triangle and strong4 with a strong7 minimum25 for N=7,10,13. Additional triangle factors pad to the indicated orders. This proves all rows.

## Counting second-floor classes

For the first row their unlabelled number is binom(a+r+3,r+3), with a as above; labelled count is that number times N!/3^a, since each triangle has three automorphisms, the strong4 has one, and SCC linear order is intrinsic. For the second row let s5 be the number of strong5 isomorphism classes with H=9. Its second-floor unlabelled count is s5·(1+(N−5)/3), by placing the one strong5 among the triangles; if individual automorphism sizes of those strong5 classes are retained the labelled count is obtained exactly by the same SCC product formula. We do not assume an unstated s5 census.

The result classifies the exact next distinct core count, not the second distinct count of arbitrary N-vertex tournaments with singleton padding. Three archive roots: S132 wrapper combinatorics preserves the ordered SCC word; S123 sharp union loss treats all positive deviations rather than only equality; S124 literal sparse-spectrum constructions retain actual vertices rather than only factor counts. The three replacement prices expose two different nearby scales 125/81 and 27/25. Neither implies attainment of all allowed positive odd H.

## Concurrent independent result and multiplicity ratio

The parallel [S133 fixed-ratio core calculation](https://github.com/eliottcassidy2000/each-problem/commit/ab51039cad27bac63ac7dbde243abba6fc2f3774) independently obtains the same second-floor formula and goes further to a polynomial count for each fixed-ratio window. Credit it for the additional converse-fixed classification and its actual strong5 census. The replacement proof here was derived independently in the same traversal.

A direct consequence of the exact first and second floor words: at r=0/1 and k large, second-floor unlabelled class count divided by first-floor count grows like k³ r!/(r+3)!, while the corresponding ratio of labelled counts is exactly 81 times the unlabelled ratio (four fewer triangle automorphism factors). Indeed the first floor has b=r,a=k−r, and the second has b=r+3,a=k−r−4. Their binomial counts are binom(k,r) and binom(k−1,r+3). At r=2 the second/first class ratio is instead 2s5/(k−1), tending to zero. Using the parallel census s5=2 with both automorphism groups trivial, that ratio is 4/(k−1) unlabelled and 4/[3(k−1)] labelled. Thus different residue branches reverse the comparative rarity of exactly one higher floor, not just the numeric step ratio.
