# S284: exact double-coset weights and sharp integral gcd of physical metagraph

Archive [S284 Burnside/orbital weights](https://github.com/eliottcassidy2000/math/commit/f3ae31cc21b572fce00f22620cf1b7b9a80d1454). Work with ordinary tournament isomorphism classes (no converse merge), distinguishing the full labeled physical arc flip from the fixed Hamilton-spine chart. Put G=S_n. For two classes represented by T,U, let H=Aut(T), K=Aut(U), and d the number of unordered pairs on which labeled orientations disagree.

## The two exact orbital formulas

For each distance-one double coset HgK with d(T,gU)=1, write I_g=H∩gKg^{-1}, let e_g be the unique discrepant pair, and let H_av(T,e_g) count directed Hamilton paths of T avoiding that pair. The total full physical weight W_phys(T,U) is the number of ordered labeled pairs in these classes differing by one arc (equivalently pairs of a source labeled tournament and a chosen arc with target class U). The chart weight W_chart is the number of such source-mask/free-tile flips in the prescribed Hamilton spine chart. Then
`W_phys(T,U)=Σ_{HgK:d=1} n!/|I_g|,`
`W_chart(T,U)=Σ_{HgK:d=1} H_av(T,e_g)/|I_g|.`
For the first identity, simultaneous relabeling partitions the pairs into orbits indexed by double cosets. The common stabilizer of the representative pair (T,gU) is I_g, so orbit size is n!/|I_g|. For the second, marked directed Hamilton spines common to both labeled tournaments are exactly the T paths avoiding e_g. Count the marked ordered pair orbits as above then divide by n!, since the simultaneous action on a named full Hamilton ordering is free. These formulas hold on diagonal class entries too, where they count ordered physical flips (not an unordered graph loop). Each summand of the chart formula is an integer by the free I_g action on full paths.

Normalizing by full labeled fiber sizes yields
`W_phys/(F_T F_U)=Σ |H||K|/(n! |I_g|), F_T=n!/|H|, F_U=n!/|K|.`
This is a conditional adjacency probability, not simply the number of adjacent double cosets, and it is distinct from the normalized chart weights.

## Sharp gcd theorem (n≥3)

For all nonzero ordinary off-diagonal physical weights the exact common gcd is
`D_n = n!/oddpart((n−2)!) = n(n−1)·2^{v₂((n−2)!)}.`
For all nonzero ordinary off-diagonal chart weights the gcd is exactly one.

First, I_g must fix the changed pair setwise, because it preserves both tournaments. It fixes the two endpoints individually: exchanging them would reverse their common oriented arc in T, impossible for its automorphism. Therefore it acts on at most n−2 remaining vertices. Its order is odd, since any nontrivial involution permuting tournament vertices contains a transposed pair and cannot be an automorphism; Cauchy's theorem excludes a group of even order. Thus |I_g| divides oddpart((n−2)!), and the summands n!/|I_g| are divisible by D_n.

Sharpness is witnessed by a simple two-vertex strong join. Take any tournament C on n−2 vertices, and define A to have two new vertices u,v with u→v→C→u. Define B as the ordered join v→C→u (reverse uv, all arcs otherwise unchanged). For n≥4 this is the *only* arc in A whose reversal has target class B. Indeed B has both a unique global source and a unique global sink. Reversing an internal core arc leaves the directed cross-module cycles, so A stays strongly connected. Reversing a v→c arc leaves every vertex with positive outdegree (the core has at least two vertices), so cannot yield B; reversing c→u leaves all indegrees positive and likewise cannot yield B. The uv reversal is thus unique. Any automorphism of A must preserve this distinctive edge and fix its endpoints; precisely the core automorphisms remain. Hence
`W_phys(A,B)=n!/|Aut(C)|.`
For each odd prime p≤n−2 choose C invariant under a Sylow p-subgroup of S_(n−2). Such a tournament exists because any odd-order vertex group acts freely of endpoint-reversal obstruction: no element exchanges endpoints of an unordered pair, since that would give an even-order element. Pick orientation consistently in every group orbit of pairs. Then the p-valuation of Aut(C) is precisely v_p((n−2)!), so the chosen physical weight has p-valuation exactly v_p(D_n). The construction already gives v₂(W_phys)=v₂(D_n), and primes dividing n! but not (n−2)! impose no further factor. Taking the gcd proves sharpness, without requiring one tournament to realize all odd Sylows at once.

In the same founder, paths avoiding uv must start at v and end at u (these are respectively the only source and sink of B), with any Hamilton path of C between. Thus
`W_chart(A,B)=H(C)/|Aut C|.`
Choose C transitive to obtain W_chart=1. At n=3, the only off-diagonal classes are directed triangle and transitive: two labeled triangles × three flips = 6 physical weight, and one chart flip = 1. Both formulas for the gcd hold.

## Finite replay and scope

Canonicalize the fixed-spine chart for n=3..7 via its directed Hamilton orders; for each founder count H, chart fiber and full-labeled fiber n!·(chart fiber)/H. Then flip each of its M=binom(n,2) physical unordered pairs, find a Hamilton order of the new tournament, canonicalize its chart class, and multiply its per-target arc count by the source full-labeled fiber. Independently tally all chart words and free flips. Computed table (n, ordinary classes, distinct physical off-diagonal class edges, W_phys gcd, W_chart gcd):
3,2,1,6,1;
4,4,5,24,1;
5,12,30,40,1;
6,56,290,240,1;
7,456,4086,336,1.
The orbit theorem proves gcd at every n≥3, not a finite-pattern interpolation. This is the full class weight including label multiplicity, not a per-representative count or a converse-merged weight (which may have extra factors).

Three archive lenses: [physical vs chart avoided-path edge flow](https://github.com/eliottcassidy2000/proven-conjectures/commit/60637ee2dbf3017e62ba213964643cad92a4d7f2), [signed permutation orbit neutrality](https://github.com/eliottcassidy2000/proven-conjectures/commit/54e44d7dfbad9bd295b64bbbaee0ffe04ed808eb), and [optimal chart-fiber/geodesic count](https://github.com/eliottcassidy2000/proven-conjectures/commit/a3a59b9b0685a56013d25b5712a11458a4c079d2). The group orbit denominator and the path-fiber numerator are distinct data; the former's sharp universal divisibility disappears completely upon fixing a spine. No Hamilton extremality or Chan–Pak proof.
