# S6056 — exact repair of the sevenfold minus-three rail

Historical source: [two-rail Pell switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_two_rail_pell_switches_20261118/README.md). Its b=2 two-switch family gives p_a=3·2^a−1 and 7p_a−6, with a persistent missing +6. It requests a third rewiring or a different core. We supply the **different-core** repair for every a≥1, and an exact paired arbitrary-module extension. Not a universal Chan–Pak proof and not a same-order third arc switch.

## Physical upper core
Use the [signed wrapper from S6053's historical source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_six_signed_height_pairs_20261118/README.md). Take exterior D outgoing masks
 (90,64,227,102,238,131,32,75), I={0,3,5} (mask41).
Attach singleton b and incoming nonempty module X with b→X→D, I→b and b→D\I. Define h_D=H(D); G counts ordered D-splits P,S with P nonempty ending in I, S possibly empty; Q is the subcount with S empty or starting outside I.
Exact integer profile:
  (h_D,G,Q)=(135,672,530), β=h_D+Q−G=−7.
The wrapper has at most two X-runs, with one-run count h_D+G+Q and two-run coefficient G, so for h=H(X), B=P₂(X),
  H_upper=672 B−7h.
Here P₂ allows empty slots. In particular for X transitive of width w≥1, H_upper=672·2^w−7=7(3·2^(w+5)−1). D is strong by literal reachability; since I is nonempty and b→X→D, each host is strong. Independent full subset DP at w=1,2,3,4 returns 1337,2681,5369,10745. This proves the infinite positive a≥6 range by the wrapper law, not numeric interpolation. Inserting one new X twin at its end grows by the stated physical rule.

## Finite starts and paired arbitrary inputs
The five initial targets below have the following literal outgoing masks (0-based bits); exact subset DP recounted them:
| a | 7p_a | rows |
|---:|---:|---|
|1|35|2,4,65,71,15,31,51|
|2|77|88,113,59,50,64,17,44|
|3|161|14,12,8,16,519,543,575,639,255,271|
|4|329|1024,1,3,1031,15,31,1087,1151,1279,511,566|
|5|665|1024,1025,3,1031,15,1055,1087,1151,255,511,788|

Lower witnesses at all a already follow from the source H00 with b=2. More generally on arbitrary nonempty X the source H00 context has only one or two X-runs (all contacts identical). Exact transitive counts 3·2^a−1 imply the one-run coefficient 5, two-run coefficient3, hence H_lower=3P₂(X)−H(X). Pad the incoming X by **five ordinal singleton vertices** before using that lower context. This preserves h and multiplies B by32, as each labeled slot can independently receive each singleton. Reuse the *same original* X in the upper wrapper without padding. Thus both are physical:
  p=96B−h,     7p=672B−7h.
This adds the signed arbitrary-module coefficient (96,−1) to the distinct historical six-pair table. It does not use one output as an unchanged module inside the other. For X=C3, (h,B)=(3,12), full DP gives p=1149, 7p=8043. For X=(2,4,9,3), (h,B)=(5,32), full DP gives p=3067, 7p=21469.

## Why a smaller same-ray repair could not work in the inspected class
Independently enumerated every six-exterior tournament (56 unlabeled representatives), all 64 contact masks to a transitive clone block, and every seven-exterior tournament (456 representatives), all 128 contacts. Of 3,584 and 58,368 charts respectively, 18 and 40 hit H(1)=35; **none** also hit H(2)=77. Thus no transitive whole-twin-block context with ≤7 exterior vertices gives the unshifted upper rail starting at a=1, irrespective of number of arcs rewired. This is not exclusion of shifted rays, splitting the twin block, or general different contexts; small exterior contexts can cover one endpoint.

Even more locally, fixing the six-exterior H11 chart (reverse 0→B1,0→B2,0→4,4→6), a census of all 15 possible extra exterior flips has no pair (35,77); reversing only 0–B1 hits 35 at a=1 but leaves 71 at a=2. This is a first-width false repair.
For the found wrapper, tested all D of orders2..7 up to isomorphism with every nonempty I. Counts satisfying β=−7 were 0,0,10,33,87,261 respectively, with no G whose odd part is21. A reproducible xorshift32 search (seed12471894; one low random bit per lexicographic unordered pair) on order8 found the displayed D on trial1447 (zero-based), giving G=21·2^5. This proves minimum D order within this wrapper class, not minimum total witness order.

Reproduce the profile census: use path-ending and path-starting subset DPs E(S,i), B(S,j). G_i=∑_S E(S,i)H(D\S), W_ij=∑_S E(S,i)B(D\S,j). Then G=∑_{i∈I}G_i and G−Q=∑_{i,j∈I}W_ij. Scan masks and test β=−7 and oddpart(G)=21; the exact literal profile and induced-run formula, not the random discovery, are the proof.

## Connections
- [S6053 fixed-height gap](https://github.com/eliottcassidy2000/each-problem/blob/f0199c041bf68d63c256cf061ddfc597599aff00/research/fermat-s6053-signed-profile-exact-height-gap.md) now applies to the coefficient96; lower and upper share actual h,B, not merely target ratios.
- [S6048 one-gate pure-minus exclusion](https://github.com/eliottcassidy2000/each-problem/commit/6aad8d8790148b64f9109031270aabb4cf14d77e) explains why a different physical chart, rather than a bigger old count, matters.
- [S6051 exact first cooling in q17 family](https://github.com/eliottcassidy2000/each-problem/commit/08f589427e6d190989510aa3f711abc4c86e63cc) distinguishes entire rail realization from a global descent.
- Hardy [S293 uniform-context ideal tariff](https://github.com/eliottcassidy2000/each-problem/commit/a9e77d49ec0fda4708501df0486080c4a3539953) gives obstructions to uniform-module amplification. Our two different contexts sidestep that particular same-output demand, not the underlying global obstruction. Hadamard's [opposite two-slot interaction](https://github.com/eliottcassidy2000/each-problem/commit/4973abba3ffe6952b63964b3bd6b09e3ecf85232) is another case where changing named exterior contacts rather than repeating uniform insertion enables a count change.

Next falsifiable task: broaden signed α to cover arbitrary odd mantissas, while respecting the finite absolute input-order filter. No claim all primes occur on this rail, that prime quotients are infinite, or that all target values are attained.
