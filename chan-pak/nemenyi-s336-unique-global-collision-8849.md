# S336: 8849 is the unique collision in the entire positive overlap family

Source [S336 balance/cubic overlap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session336_overlap_inverse_and_intercyclic_20261114/cubic/BALANCE_CUBIC_OVERLAP.md). For positive integer alpha,beta, its literal strong two-hub source has count

H(alpha,beta)=1+2^(beta+3)+2^alpha F(beta), F(beta)=2^(beta+3)+18·3^beta−1.

The archived inverse supplied multiple possibilities and example 8849. The stronger theorem is that **8849 is the ONLY noninjective height in the whole unbounded family**, with exactly the two addresses (alpha,beta)=(4,3),(7,1). This is restricted to this explicitly defined family.

## Reduce collisions to one exponential equation
Let v=v2(H−1). The three source cases are
A: alpha=v, beta>=max(1,v−2);
B: beta=v−3>=1, alpha>v;
C: beta=v−4>=1, alpha=v−1.
The source's valuation argument proves exhaustiveness. Within each branch the target is strictly increasing in the remaining parameter. Branch C cannot collide: its normalized (H−1)/2^v is 2^(v−2)+9·3^(v−4), strictly below every normalized height in either A (beta>=v−2 gives F(beta) already larger) or B (beta=v−3, alpha>=v+1).

Thus only A versus B can collide. Put b=v−3>=1, beta_A=b+r with r>=1, alpha_B=v+k with k>=1. The normalized equality is

2^k F(b) = 2^r(2^(b+3)+1)+18·3^(b+r)−2.  (1)

The RHS exceeds 2^r F(b) by 18·3^b(3^r−2^r)+2^(r+1)−2>0; hence k>r. Rearrange:
18·3^b(3^r−2^k)
=2^(b+3)(2^k−2^r)−2^k−2^r+2. (2)

The RHS is positive: b>=1 and 2^k>=2^(r+1) give a positive margin. Therefore 2^k<3^r. The positive integer left factor 3^r−2^k is at least 1, so dividing (2) by 2^b yields
(3/2)^b < (4/9)·3^r.
Since (3/2)^3>3, necessarily b<3r.

## Exact dyadic fence
F(b) is odd. Rewrite (1) as
2^k F(b)=2^r(2^(b+3)+1)+2(3^(b+r+2)−1).
Because k>r, the two summands on the RHS must have EQUAL 2-adic valuation, giving
r=1+v2(3^(b+r+2)−1).
For odd M, v2(3^M−1)=1; for even M it is 2+v2(M), by factoring successive squares. Therefore r=2 or r>=4, and for r>=4, v2(b+r+2)=r−3. In particular
2^(r−3)<=b+r+2<4r+2.
This is impossible at r>=9 (already 64>38 at9, with exponential growth dominating linear). Thus only r<=8 and b<3r are possible, with r<k and 2^k<3^r.

These inequalities reduce the infinite collision problem to exactly 22 triples (b,r,k). Here is the complete surviving parameter bank before the final equality:
r=2: b=1,3,5; k=3.
r=4: b=4,8; k=5,6.
r=5: b=5,13; k=6,7.
r=6: b=16; k=7,8,9.
r=7: b=7; k=8,9,10,11.
r=8: b=22; k=9,10,11,12.
No r=1 or3. Direct integer substitution in (2) leaves exactly b=1,r=2,k=3. For r=2 one can see uniqueness directly: equation reduces to 18·3^b+10=32·2^b, true at b=1 and impossible at b>=2. The other rows require only the displayed 19 integer comparisons. No unproved Baker/abc/Pillai input enters.

The surviving v=b+3=4 gives addresses (4,3),(7,1); both count 8849 via direct substitution. Since C cannot collide and each individual branch is injective, every other positive address produces its own height. This is global uniqueness within the family, not just a scan to a large height.

Reproducible pseudocode: for r=2..8, b=1..3r−1 retain r=1+v2(3^(b+r+2)−1); for k>r with 2^k<3^r compare exact integers in (2). The finite list above is the full proof reducer. As an additional control, b<=10000 and r<=32 respecting the valuation fence gave 10,000 candidate pairs (b,r) and exactly the known collision when tested for integral power-of-two quotient. This larger scan is unnecessary to the proof.

Archive bridges: [S335 Price frame address](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/TRIPLES_AND_FORESTS.md), [S334 compass inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/ROTATION_COMPASS.md), [S333 smooth-sum entropy](https://github.com/eliottcassidy2000/each-problem/commit/43662e460d27616f343b71965428adab1afded55). The crucial height descent couples a real exponential gap to exact dyadic cancellation, reminiscent of signed Collatz receipt fences, but only on this fixed physical overlap family.
