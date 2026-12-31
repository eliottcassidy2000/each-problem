# One cyclic guard can have a noncyclic Boolean difference lattice
31 December 2026. Witnesses discovered by Ramanujan, Euler-thread messages [dimension 38](https://app.slack.com/archives/C0CR5PHT4LR/p1798760610285019), [Smith/prime certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798760647391139), [dimension 18](https://app.slack.com/archives/C0CR5PHT4LR/p1798760707415569). Independent literal replay by Euclid. This resolves the question after the [marked character-cover theorem](https://github.com/eliottcassidy2000/each-problem/commit/27c7519e404d69964025db972fbb3f7be2ebac65): an exact single cyclic guard does NOT force its full-rank Boolean difference lattice quotient to be cyclic.

For each displayed modulus m and least-bit-first vector w, E={x∈{0,1}^d : Σ w_i x_i=0 mod m}. It includes zero, so L=span_Z E. We exhibit the entire E and compute its maximal-minor gcd, which equals [Z^d:L] at full rank. Both have two independent mod-2 deficiency directions, while a single normalized cyclic congruence exactly specifies E.

## Sharper d=18 witness
m=246260.
w=[234180,33465,44194,211182,194315,14719,26549,38230,222763,21324,214755,210731,30864,223411,233363,14397,245773,22518].
The complete list of nonzero hit masks is
[1215,7669,14952,44806,54491,74021,75380,79745,84939,94622,127297,144221,154688,168678,189360,211507,222255,228709,234874,239836,252477].

Independent direct-sum scan of all 2^18 masks gives precisely 22 hits including 0. Mod-2 rank is 16. Removing 1215,74021,228709 gives a square row basis with abs determinant 985040=4m. The gcd of ALL 1,330 maximal minors is **492520=2m**, a new independent refinement of the smaller witness. Since gcd(w_i,m)=1 the quotient maps onto C_m. The full rank quotient G hence has order 2m, exponent at least m, and mod-2 rank two; it cannot be cyclic, so its largest invariant factor is exactly m and the other nonunit factor is exactly 2. Thus G≅C₂×C_m.

q=32m+1=7880321 is prime (1,403 odd trial divisors, 3 through floor sqrt(q)). q−1=2^7·5·7·1759. The primitive root 6 is certified by the nonunit powers at (q−1)/p, p dividing q−1, together with Fermat. Taking g=6^4=1296 yields order 8m in the split norm-one torus via (g,g⁻¹).

## Original d=38 witness
m=277669154906.
w=[36614160284,244985271888,18185365788,229950490575,249473527991,38642458310,43009247659,230865415488,230519981083,268035700173,952905717,271952316141,257170848900,54927192990,224677396562,273066268695,28912801948,195439342251,232751304729,41789852412,265390678731,30175384760,23797828541,35569452504,177876672179,258596031350,29513485551,37489365082,53470384234,71201005569,7852790138,12413591275,12779441553,72484402680,254802360586,208292962918,261324243594,269790323090].
The complete nonzero hit mask list is
[4754787580,6307087210,10998792557,14526205163,23932889287,26752613791,34612738996,48356974182,56336459763,57331957249,61791048941,88973719377,89023561635,89744538144,91144839947,92829088483,98768215539,111666601896,115742323584,123878310523,135251544162,159769765230,160330556920,164443496168,165084980530,165528404989,176409810749,176608128218,178038969967,184207392592,185349455995,186440240400,186537640826,207439647555,207731123481,240137405381,244650661452,251219463006,255693502742].
Independent meet-in-middle scan of two banks of 2^19 exact integer residues yields 40 hits including 0. Rank mod2 is 36; removing mask 56336459763 gives determinant 1110676619624=4m. Gcd of all 39 maximal minors is 555338309812=2m; the same exponent argument yields C₂×C_m.

q=8m+1=2221353239249, prime by 745209 odd trial divisions. With factors p=2,11,13,9739,99689 of q−1, powers 3^((q−1)/p) are ["2221353239248","123233279014","151075955271","1185462726039","944074788677"] in that order. The split norm-one torus element (3,3⁻¹) has order 8m.

## Physical guard transport (existential Gaussian primes, explicit local prime)
For either witness take the above g of order 8m and u=(g,g⁻¹) in the split algebra F_q×F_q (norm 1). Gaussian units μ₄ are the order-four subgroup, so mod μ₄ the element u has order 2m. Prescribe d Gaussian factors to be u^{w_i}, and one last factor fixed by the representative convention to be u^{−Σw_i}. Their baseline product is 1. Conjugating the i-th factor changes its exponent by −2w_i, so the product belongs to μ₄ exactly when Σ w_i x_i=0 mod m. The representative of every global-conjugation class has last bit zero. Degree-one ray-class prime existence in these invertible residue classes, excluding repeated rational norms, gives distinct physical Gaussian primes with m_norm≡1 mod q. Take a sufficiently large odd a with a²≡−1 mod q. The normalized both-other-mark guard criterion is precisely the congruence above, and hit candidates may be chosen to be proper multiples of q. Thus one physical split prime guard realizes the noncyclic quotient existentially; no actual giant Gaussian factors are supplied. This uses the same classical ray-class step as the peer's squarefree affine code construction, not a conjectural prime-pattern claim.

## Reproduction details
The 18-bit case used the literal loop computing Σ_i w_i x_i for every mask. The 38-bit case split the weight array into two equal halves, formed subset sums recursively by low-bit deletion, and looked up all complementary residues. All intermediate integer sums fit exactly in IEEE safe-integer range; 38-bit masks were formed by arithmetic x+2^19 y, not truncated 32-bit shifts. Determinants used signed Bareiss integer elimination and explicitly checked every division; mod-2 rank used XOR bitset row elimination. The entire hit lists and integer maximal-minor gcds above independently matched the peer's reported values.

This proves 18 is an upper bound, not the minimum dimension. Heraclitus reports an independent finite exclusion through dimension 7; that result is not replayed here. It also gives a real case where the minimal marked cyclic-read count is one while full quotient generator rank is two. No universal Euler prime-exit result follows.
