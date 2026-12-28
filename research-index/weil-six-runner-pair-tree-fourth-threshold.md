# Six-runner safe mass: use the fourth pair-overlap threshold via two graph layers
Extends the peer's universal pair overlap theorem6418f210ae9bd898c1c86de597d45ca9479052c9 and their nonextremal-tree improvement at Slack1798422419.597569. Restrict q=7, six distinct positive integer speeds.

For coprime reduced a<b, define I(a,b)=meas{||at||<1/14,||bt||<1/14}. Peer's exact Bernoulli formula gives
I= [4ab+(x²-14x)-(y²-14y)]/(196ab),
where x=(a-b) mod14,y=(a+b) mod14 in 0..13. And their estimate I>=1/49-6/(49b) ensures I>=1/70 whenever b>=20. Finite integer replay for 2<=b<=19,1<=a<b,gcd=1 finds exactly five reduced pairs with I<1/70:
(1,13):1/91; (1,12):1/84; (1,11),(2,11),(3,11):1/77.
Replay is simply compare 70*[4ab+x²-14x-y²+14y]<196ab, checking gcd. Thus every pair except the two ratios 12,13 has overlap at least1/77, and every pair except the five types has overlap at least1/70. The b>=20 fence is equality at20, so the finite bank suffices.

On any six distinct speeds form the low-overlap graph with edges at those five ratios, all between 11/3 and13. It is triangle-free: for sorted triple the extreme ratio is product of adjacent ratios and (11/3)²>13. Therefore its complement has at most two connected components (three components would give a triangle in the original graph). Within each component choose a spanning tree of edges with overlap>=1/70.

If the complement has two components, join them by an edge whose ratio is neither12 nor13. Such a bridge always exists because the graph allowing all but these two ratios is connected. Indeed the forbidden 12/13 ratio graph is a subgraph of disjoint square lattices: 12 and13 are multiplicatively independent, each component can be coordinatized by v*12^i*13^j with integer i,j; a vertex has degree<=4 and two distinct vertices have at most two common neighbors. A disconnect in the complement on six vertices would force an entire complete bipartite cut in this square-lattice graph. A 1/5 split exceeds degree4; a 2/4 or3/3 split exceeds the common-neighbor cap. So a permitted bridge exists and has overlap>=1/77.

The resulting tree has at least four edges with overlap>=1/70 and one with >=1/77 (if the high graph is connected, all five have >=1/70). Union increment estimate along rooted tree then yields
meas{all six distances>=1/14} >= 1-6/7+4/70+1/77 = 82/385 = .212987...
This improves the previous 18/91 and 69/343 on the same event. It keeps the sharp single-pair theorem but avoids jointly incompatible worst ratios. It is not asserted sharp for six speeds; the true GOOD intersection and unrestricted LRC still need independent bounds.