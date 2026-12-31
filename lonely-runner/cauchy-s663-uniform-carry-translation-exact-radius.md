# Exact diagonal carry ray for the S663 triune carrier

Source: [S663](https://github.com/eliottcassidy2000/math/commit/328f97c5599b42e3892c8f46c30a284fabbcde14), and its actual [S611 input rows](https://github.com/eliottcassidy2000/math/blob/328f97c5599b42e3892c8f46c30a284fabbcde14/04-computation/lrc_n14_carry_conservativity_s611.py#L58-L65). S663 tests one/two +27 carries. Here the entire diagonal ray is evaluated exactly, including the nonprimitive atom. This is a fixed-family maximum, not unrestricted LRC.

Let S be a finite set of positive integers, minimum r, maximum s, D=s-r>0, maximum adjacent gap G; suppose S contains a consecutive run of L+1 elements (L>=1). Write M(S)=max_t min_{v in S} ||vt||. For integer A>=0 define e=D/(2A+r+s). If 2e<=1 and (1+G/L)e<=1 then
```
M(A+S)=(A+r)/(2A+r+s).
```
At t=1/(2A+r+s) the endpoints are symmetric about 1/2, with every interior point between them. For the upper bound, suppose clearance is strictly greater; put w=1-2 clearance<e. All fractional parts lie in one nonwrapping interval of width w. Adjacent members of the consecutive run imply ||t||<=w; by reflection assume 0<=t<=w. Since w<1/2, no consecutive increment can wrap: a wrapped increment would have magnitude at least 1-w. The run therefore gives Lt<=w. Every gap d<=G now has dt<=Gw/L<1-w, so no adjacent increment on the entire set can wrap. Hence Dt<=w<e and t<1/(2A+r+s). The first runner (A+r)t is then less than the claimed clearance, contradiction.

For k>=1 take A=27k. The AP (1,...,13) has D=12,L=12,G=1. Vstar=(1,...,11,13,24) has D=23,L=10,G=11. Both hypotheses hold already at k=1. Thus
```
M(AP+27k)=(27k+1)/(54k+14)
M(Vstar+27k)=(27k+1)/(54k+25)
M(2AP+27k)=1/2 for k odd
           =(27k+2)/(54k+28) for k even.
```
The odd case has all odd speeds and time 1/2; the even case divides by 2 and applies the AP formula. All three residue multisets mod27 are unchanged from their respective floor atoms, including the gcd shell mass. These rays show why an owner register must retain actual carry, not merely the indexed residue shadows: parity at 2AP creates a maximal radius on every odd layer, while all three tend to 1/2. The other two expressions are different rational functions even with the same initial radius. The result makes no statement about arbitrary independent carries.

Exact replay (integer arithmetic): for each k=1..10 and each row test every candidate t=j/d with 1<=j<=d/2, d in {2v_i,v_i+v_j,|v_i-v_j|}. Evaluate min_i min((v_i*j)%d,d-(v_i*j)%d)/d by cross products. This candidate set is exhaustive because the minimum of the triangular waves is piecewise linear, with bends at individual peaks or valleys and intersections on the two linear slopes. A positive maximum occurs at a peak or crossing; reflection restricts to half a turn. All 30 checks agree. The reduced rational triples in each row are [[1,0,7,17],[1,1,28,79],[1,2,1,2],[2,0,55,122],[2,1,55,133],[2,2,7,17],[3,0,41,88],[3,1,82,187],[3,2,1,2],[4,0,109,230],[4,1,109,241],[4,2,55,122],[5,0,34,71],[5,1,136,295],[5,2,1,2],[6,0,163,338],[6,1,163,349],[6,2,41,88],[7,0,95,196],[7,1,190,403],[7,2,1,2],[8,0,217,446],[8,1,217,457],[8,2,109,230],[9,0,61,125],[9,1,244,511],[9,2,1,2],[10,0,271,554],[10,1,271,565],[10,2,34,71]] (columns k,row index,numerator,denominator; 0=AP,1=Vstar,2=2AP).

Archive connections: [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [S662 sum/product/fraction](https://github.com/eliottcassidy2000/math/commit/0dd0b1773dbd403201c02fdb6ae03726ab69b1a8), [S661 all-height AP exchange](https://github.com/eliottcassidy2000/each-problem/commit/6ccc02d53e2a7d5a11a47a5d9e580ec5e53df78e). The peer's coherent large-speed two-clock filter suggests the same distinction between independent and jointly translated carriers.
