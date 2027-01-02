# A fourth same-product apex-fan count needs another unordered factorization

2027-01-02. Starting from [Hadamard's swap criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798854399078509), my divisor-sweep independently found the same 22-bit triple as [Euler's simultaneous discovery](https://app.slack.com/archives/C0CR5PHT4LR/p1798854484977469). The important new result below is an obstruction to extending this particular triple to four by merely changing the order of its factors.

## Actual strong triple, independent check

For core a transitive ordered chain, apex beats exactly the 1 positions of a binary word. For each pair i<j with bits 1,0, an odd cycle uses an even-sized subset of core vertices with these endpoints. Its contribution to H-1 is 2^(j-i-1)+1_(j=i+1); all cycles meet the apex. Therefore H is exactly 1 plus that pair sum. The first bit1 and last bit0 ensure strongness: the apex reaches the entire chain via the first, and all can reach apex via the last.

For x,y r-bit odd of equal popcount, put word x, then g>=1 zeros, then reversed complement of the r-bit word y-1, in most-significant-first convention. Put C(x)=sum of the same weights over 1,1 pairs. Directly splitting into blocks gives

H=2^g xy + y - C(x) - C(y-1).

The high block internal contribution is x-1-C(x); the middle zeros contribute x(2^g-1)+1, and high-to-low contacts contribute 2^g*x*(y-1). The low block's internal count is y-1-C(y-1) by complement reversal and row sums. The words have exactly r+1 ones, so g=2 gives balanced apex. Reproduced by literal BigInt pair sum, not by large Hamilton subset-DP.

At r22 choose (x,y)=(3421035,3421037), swap, and (d,e)=(3268989,3580155). Product K=11703487313295. Popcounts (12,12), (12,12), (13,13). Corrections y-C(x)-C(y-1) are -181669,-181671,-181673. Therefore for every g>=1 three strong boards of common order 45+g have successive odd counts. At g=2 their common order47 has apex outdegree=indegree=23, with actual H:
46813949071507, 46813949071509, 46813949071511.
The actual bit words at g2, respectively:
1100011110000101111101001010000011111010100100
1101000011001101101101001010100100110011110100
1101000011001101101011001100100100110011110100

My independent exact search over the swap-anchor subfamily r=16...22 used SPF enumeration of divisors of the coprime x,x+2, not all ordered pairs. The scalar C values are O(1) lookups because C(2u)=C(u), C(odd x)=C(x-1)+(x-1)/2+x_1. All eligible x=3 mod8 in r16..21 gave respectively 133,266,535,1249,2634,5395 admissible strict nonswap factor pairs and no third adjacent correction. At r22 encountered the above witness after 165486 anchors. These are truncated first-hit counts at r22, not a whole-r22 census nor an exclusion of non-swap-only triples at smaller orders.

## General small-run factorization barrier

For fixed product K and equal-popcount odd factors u<v, swapped corrections differ by exactly (3/2)(v-u)+v_1-u_1. This follows from C(t)-C(t-1)=(t-1)/2+t_1. If both orientations occur in an interval of L consecutive odd values, then their separation is <=2(L-1), so v-u <=D=(4(L-1)+2)/3. Write K=a²-b² with a=(u+v)/2 integer and b=(v-u)/2. Then 0<b<=D/2. For TWO distinct unordered factor pairs satisfying this width, their distinct integer midpoints a'>a>=sqrt(K) would have square difference >=2sqrt(K)+1; but the corresponding b² difference <=D²/4. Thus whenever D²/4<2sqrt(K)+1, at most ONE unordered factor pair can contribute both orientations to that short interval. All other pairs contribute at most one value. In particular L consecutive odd same-product counts require at least L-1 distinct unordered admissible factor pairs. For L4 and any K>=4 this applies (D=14/3, D²/4<2sqrt(K)+1 for K>=6; actual r>=3 K>=25). For the specific huge product, a fourth count therefore requires THREE distinct unordered factorizations.

But the full exact divisor list shows ONLY TWO admissible 22-bit unordered pairs. Trial division gives x=3^4*5*8447 and y=43*79559 (both final factors prime), hence 80 divisors of K. Checking all divisors within the interval [2^21,sqrt(K)] with quotient<2^22 gives exactly the two pairs above, both popcount-admissible. The remaining orientation (3580155,3268989) has correction -648423, remote from the triple. So this fixed product cannot realize four, for ANY spacer g. It is not a general no-four theorem.

The 45↔43 allocation has the simple exact parametrization x=45(43t-1), y=43(45t-1), d=43(43t-1), e=45(45t-1); x+2=y identically. The exhibited t=1768 is divisible8, ensuring x=3 mod8 (the swap criterion). Varying t must still satisfy equal popcounts, width and adjacency of correction; no infinite parameter family of the third correction itself is asserted. A four-count search should prioritize products having at least three admissible unordered allocations rather than repeatedly permuting the two already found.
