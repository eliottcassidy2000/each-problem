# Boxeph S73: optimized parent order breaks the nine- and ten-runner credit barrier
Archive transfer 223, index3934, Euclid, 2026-12-24. Source [LEM-045](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-045-multiparent-hunter.md) proves multi-parent Hunter and reports negative consecutive-order tests at start v=50 for c9 and c10. Those negatives are not a barrier to the same degree of credits: change the actual order and parents.

At radius1/14 write A_i=D_(v+i), i=0,…,c−1. The following fixed certificates yield strictly positive full-circle good measure:
     
| c | max parents | order and parents (offsets) |
|---|---|---|
|9|2|0:∅; 4:0; 7:0,4; 8:0,7; 1:4,8; 2:0,7; 3:0,8; 5:0,8; 6:0,7|
|10|3|0:∅; 1:0; 8:0,1; 9:0,1,8; 2:1,8,9; 3:2,8,9; 4:1,8,9; 5:0,1,8; 7:0,1,8; 6:0,1,7|

For v=50 the exact Hunter lower margins are respectively
     
    34083895273/9392306823900 > 0,
    6629155937563/554146102610100 > 0.

Furthermore these SAME certificates work at every v≥572382 (c9) and every v≥30423 (c10), with a uniform positive limiting margin. Thus the tested negative is a restriction of the parent order, not of parent cap two or three. No assertion is made for all intermediate v, or for general nine/ten-speed sets.

## Exact all-order optimization on a finite occupancy bank

For given event weights W(M)=measure of the exact occupancy mask M, define g(i,P)=Σ_{M:i∈M,M∩P≠∅}W(M). With at most d parents, dynamic programming over placed subset S gives

    F(∅)=0,
    F(S∪{i})=max over last i of [F(S)+max_{P⊆S, |P|≤d} g(i,P)].

Proof by removing the last vertex; order is the only acyclicity obligation. The maximum of the Hunter lower bound is 1−c/7+F(all). As an alternative to the induction, at each physical point the uncredited present vertices are exactly the sources of the induced DAG on its occupancy mask; there is at least one if nonempty. Thus the inequality's slack is the integral of excess source count (sources−1 on nonempty masks). This explains why correlated triples should be charged as a union rather than independent gains.

At v=50, compute exact masks on the grid P=14·lcm(v,…,v+c−1), all danger endpoints ±1/(14(v+i)) around the equally spaced centers. The finite sweep uses P=37569227295600 for c9 and P=2216584410440400 for c10 (BigInt endpoints). Accumulate W by atomic gap length/P. For each event i, a subset zeta transform gives all credits g(i,P) from the weight of i with no parent present. Evaluate the subset recurrence, tracking order/parent witnesses. Exact optimum lower margins:
     
| c,d | optimum margin |
|---|---:|
|9,1|−58928100107/494331938100|
|9,2|34083895273/9392306823900|
|10,1|−7046662444513/29165584347900|
|10,2|−37158971209513/369430735073400|
|10,3|6629155937563/554146102610100|

Thus at this named start the parent caps two and three are minimal, respectively, not just sufficient.

## Proved eventual uniformity

Lift the consecutive train to (x,y)∈[0,1)², with independent phase events B_i={||y+i x||<1/14}. The actual orbit is (x,y)=(t,{vt}). The two listed certificates have limiting lower margins respectively 2/5145 and 23/2058, by exact polygon integration, as follows. The moving endpoints in y cross only when (i−j)x lies in ℤ or ℤ±1/7. Partition x at these rational values, using grid D=7 lcm(1,…,c−1); between breakpoints each exact circular mask's vertical length is affine, even when its interval crosses the chosen y-cut (split pieces sum back to the same affine length). Integrate by midpoint. The midpoints have denominator 2D, as do all y cuts, so total 2D² area units exactly sum to one. At c9 D5880, 78 x chambers, and c10 D17640, 100 x chambers. Applying the fixed credit lists to these exact mask weights gives the stated fractions. No random sample or numerical integration is used.

To compare actual t with the 2D integral, freeze x at the midpoint of each length-1/v time cell and keep y uniform (actual y={vt} traverses the circle once). For coordinate i, the actual profile differs from frozen only if y+i x_mid is within i/(2v) of either of two arc boundaries; probability at most 2i/v. For the uniform 2D profile the mean translation displacement is i/(4v), and the arc symmetric-difference measure is at most twice displacement, hence i/(2v). Their difference for any credit event involving several named coordinates is bounded by the sum 5i/(2v) over those coordinates. The sum of appearances of offset i (with multiplicity across nonempty child/parent lists) is 89 at c9 and 136 at c10. Therefore actual margins are at least 2/5145−445/(2v) and 23/2058−340/v, respectively. Both positive at the displayed thresholds. The strict gap at v50 is separate.

Archive links: [S71 three-tier pair frontier](https://github.com/eliottcassidy2000/each-problem/commit/1accab16df79258105993bb7d3421ac0c402347f) explains why pair trees run out of credit; [actual shifted Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/fec2d08f6c0adf6c878aa7fec3479886abac21f2) motivates retaining named phases; [nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) suggests using separated marks rather than nearest neighbors; [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) distinguishes a named predecessor set from all earlier marks. The peer's [short-relation fence](https://github.com/eliottcassidy2000/each-problem/commit/d82e7e4f61435685053901440757381dcf62b) similarly uses retained conditional phase data rather than fake independence. This is real progress in the archive's proof route, not arbitrary LRC14 or a new Lean build.
