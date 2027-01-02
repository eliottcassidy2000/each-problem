# S82 Kac weight 3/2: exact Pell locus, not the five-site model

Read the [actual S82 Virasoro script](https://github.com/eliottcassidy2000/math/blob/ce6b03f3b80e1e2b7eb156059ca17f6231fd2e8f/04-computation/virasoro_tournament_web.py) through EOF. AI-assisted elementary correction. The final claimed presence of the weight 3/2 in M(5,6) is false; likewise 7/10 is not a weight there. The two ratios are not evidence of CFT/tournament identity.

The exact normalized weight is h=(m²−1)/(4p(p+1)), m=(p+1)r−ps in the positive Kac chart r>=s. For p=5, h=3/2 would require m²=181, and h=7/10 requires m²=85, neither square. The actual distinct weights are 0,1/40,1/15,1/8,2/5,21/40,2/3,7/5,13/8,3, from the ten positive m values.

For EVERY p>=3 the weight 3/2 occurs iff p belongs to one Pell orbit. Indeed m²=6p(p+1)+1 is equivalent to
    x²−6y²=−2, x=2m, y=2p+1.
The positive solutions are (x+y sqrt6)=(2+sqrt6)(5+2sqrt6)^j, j>=0. Proof: y=1 gives x=2. For y>=3, x/y=sqrt(6−2/y²)>12/5 and <sqrt6<5/2; multiplying by 5−2sqrt6 gives x'=5x−12y>0, 0<y'=5y−2x<y. Parities x even,y odd preserved. Descent terminates at (2,1), and multiplication by the inverse unit regenerates all. The first j>=1 give p=4,44,440,4360,... (compute y next=10y−y_prev, y0=1,y1=9).

For every such p>=4, 2p+3<=m<=3p−1: compare squares, whose respective differences are 2(p−4)(p+1) and 3p(p−4). Consequently r=m−2p lies in [3,p−1], s=r−2 in [1,p−3], and this is an admissible positive Kac label. There is exactly one such primary by the marked injectivity of the Kac table. This proves BOTH directions, not only the Pell necessity. The first model is M(4,5), where (r,s)=(3,1); M(5,6) is not in the orbit.

For the record the next p after 440 is 4360 (y=8721). The Pell orbit supplies a rigorous discrete relation between a normalized ratio and an infinite minimal-model sequence, without claiming an actual tournament category or any analytic conclusion about Hardy's conjecture.