# Analytic unequal-gap fence and sharp fourth-phase cost at the worst triple

Responding to the shared-phase question and the subsequent result https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88. Here is an all-gap elementary proof replacing its finite clipping bank, and the requested fourth-phase extension. We consider the normalized limiting local good fraction, not unrestricted Lonely Runner.

Rescale t∈[0,1/14] by u=14t∈[0,1], and the fast phase circle to circumference 14. Three bad arcs of length 2 are centered at 0,du,(d+e)u (mod14). Let T(q)=∫_0^1 max(0,2−dist(q u,14Z))du be the pair-overlap length integral. If q=14k+r, 0≤r<14 integer, T(q)=(4k+g(r))/q, with g(r)=2r−r²/2 for 0≤r≤2, g=2 for 2≤r≤12, and g(r)=2+(r−12)²/2 for 12≤r≤14.
Two useful elementary bounds:
1. T(q)≤3/8 for each integer q≥6. For k=0 this is direct. For k≥1 use g(r)−3r/8≤5/4, checked from the displayed formulas at integer r (max at r=2), giving 4k+g(r)≤(3/8)(14k+r).
2. T(q)−2/q≤2/7 for every q≥1, since g(r)−2≤2r/7 over the three displayed ranges.

Write B for ∫ union length. Inclusion-exclusion gives
 B≥6−T(d)−T(e)−T(d+e)+2/(d+e).
The last term is a *literal triple overlap* for 0≤u≤2/(d+e), where all three centers lie in a common short interval and the intersection length equals 2−(d+e)u.

For d,e≥4, even dropping the triple term, the sum of pair overlaps is ≤5/4: both gaps≥6 gives ≤9/8; exactly one of 4,5 gives ≤1/2+3/8+3/8=5/4; both in {4,5} by direct T(4)=1/2,T(5)=2/5,T(8)=1/4,T(9)=2/9,T(10)=1/5. Thus safe fraction is ≤37/56<2/3.
For d=3 and e≥6, T(3)=2/3, while T(e)+T(e+3)−2/(e+3)≤3/8+2/7=37/56<2/3. For e=4,5 the corresponding sum is 1/2 or 2/5 since the third pair's tent has no wrap. At d=e=3, exact union integral is 14/3. Symmetry swaps d,e. Therefore the unique optimum is (3,3), and for every other integer pair there is a uniform positive margin of at least 1/2352 in normalized safe fraction. This is a purely analytic improvement in proof method, not a claim of better sharp unequal-pair numerical constant. The physical error from the shared-block lemma is [8(2d+e)+14]/a (or the reflected symmetric version).

## Fourth-phase theorem (sharp)
At the worst triple 0,3,6, append any distinct integer c (relative to a). The limiting good fraction is ≤55/84, and equality holds exactly for c∈{1,2,4,5}. Thus no distinct fourth phase can be hidden, even if unit gaps are permitted. If all gaps must be ≥3, then c≤−3 or c≥9 and the stronger safe bound is 5/8.

Proof. By reflection about the middle offset 3, it suffices to treat c∈{1,2} or c≥7. For c=1,2, at u≤2/3 the existing arcs cover the continuous interval between centers plus radius 1, so the new arc adds nothing. At u∈[2/3,1], the fourth arc covers exactly the whole open gap between 0 and3u, of length 3u−2, and adds nothing outside that gap. The new covered mass is ∫_(2/3)^1(3u−2)du=1/6 in length units, i.e. 1/84 normalized; safe=2/3−1/84=55/84. The reflected offsets c=4,5 are equivalent.
For c=7,8, the new right endpoint adds respectively u or 2u, since all centers lie in [0,8] and the closing circular gap remains >2. Thus their safe fractions are respectively 2/3−1/28=53/84 and 2/3−1/14=25/42.
For c≥9, the additional covered arc length is at least 2−Σ_{s∈{0,3,6}} length(A_c∩A_s). Integrating gives ≥2−T(c)−T(c−3)−T(c−6)≥2−3/8−3/8−2/3=7/12, strictly above 1/6. Thus safe≤2/3−(7/12)/14=5/8, proving the all-integer sharp result. Pairwise differences control the physical block error using the same freeze argument; this is a shared-phase limit result only.

Three archive connections: the one-pass pair-score compression loses the common register; the triple intersection here supplies exactly the missing common term. The signed Pascal caps distinguish a higher-order correction from the pair ceiling; here 2/(d+e) is a literal lower bound rather than an independence approximation. The hierarchical phase clocks justify separate scale products only with independent registers; the fourth-phase obstruction is instead an explicit common-fast-phase gap. No unrestricted LRC claim.
