# Exact all-radix Zeckendorf output state formula: modular core plus golden staircase

Extends the linked [merged 21-state base-four disproof](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2). The stronger task reads every legal binary Zeckendorf word (no adjacent 1s, leading zeros permitted), outputs floor(B phi V)-B floor(phi V) for integer radix B>=2, and rejects illegal words. We count ordinary states excluding a rejecting sink. This is NOT a lower bound for the original restricted powers-of-four task.

**Theorem.** N(B)=S(B)+3+floor(B/phi)+2 sum_{j>=0} floor(B/phi^(2j+3)), where S(B)=sum_{d|B} EulerPhi(d) tau(d), tau(d)=min{k>=1:d divides F_k}, tau(1)=1. The sum terminates. The exact all-word machine is minimal.

## Affine compiler and cut minimality
V denotes Fibonacci value with rightmost weight F2=1, U uses next Fibonacci index. r=B(U−phi V), phi=(1+sqrt5)/2. Appending bit d sends r to T_d(r)=−r/phi+B phi^-2 d. The two last-bit domains in normalized real x=r/B are X0=[−phi^-2,phi^-3] and X1=[phi^-3,phi^-1]; X=X0 union X1. T0 maps X onto X0 after rescaling; T1 maps X0 onto X1. The required digit is floor(−r) mod B by cancelling the integer U.

Seed cuts are the endpoints, separator, zero and all integers in B X. Backward-close under inverse branch f_d(r)=−phi(r−B phi^-2 d), whenever the preimage is in legal source X for 0 or X0 for 1 (with B scaling). Nonzero reachable errors cannot hit any cut: if a continuation hit an integer, V>0 would contradict irrationality; the endpoint/separator coordinates have positive phi coefficient, whereas r=B(U−phi V) has nonpositive phi coefficient. Zero is all-leading-zero start. Thus open cells plus isolated zero are the ordinary accepted states; the cut interval partition is stable by construction.

Every open cell in each sector contains reachable error: away from the countable set of boundary preimages, choose its unique inverse branches for n steps, obtaining a legal length-n word (no adjacent ones since T1 source is X0). Apply that word from zero: distance from the desired point is <=phi^-n diam(X), and the final sector is correct. Hence density. Two different sectors distinguish by appending 1. Two cells of the same sector separated by an internal cut are distinguished by the suffix generating the cut: if legality fails first, it fails on only one side because the cut has legal continuation and lies between them; otherwise they straddle an integer output threshold or the sector separator. In the separator case append 1; at an integer threshold, their floor outputs cannot wrap to equality because the widths of the sectors are B/phi and B/phi², both <=B−1 for B>=3 (for B=2 inspect X0⊂(-1,1), X1⊂(0,2)). Zero is distinguished from any other state with output zero in sector0, by appending 0 to negative r in (-1,0), yielding positive nonzero error and output B−1. Therefore all cells are distinguishable. Number of ordinary states equals number of cuts (one fewer open interval plus zero singleton).

## Count the modular core
All cuts belong to Z[phi]. Inverse step on (a,b) with r=a+b phi is (−b−Bd,−a−b+Bd), so modulo B the step is multiplication by −phi. Integer seeds cover every scalar class mod B (real interval B X has length B); boundary seeds are zero mod B. Thus possible residues are all scalar multiples of powers of phi mod B. Stratify a residue by gcd(a,b,B)=g and d=B/g. Reduced scalar is a unit mod d. Projective order tau(d) follows phi^k=F_k phi+F_(k−1). For each d exactly EulerPhi(d) tau(d) distinct primitive reduced residues: distinct projective lines disjoint on primitive vectors. Every orbit is actually visited by continuing the inverse branches of each scalar seed forever; away from residue zero no boundary ambiguity is possible.

There is exactly one core cut per nonzero residue. In normalized real/conjugate coordinates (x,z)=(r/B,r'/B), define core by x interior X0 and −phi²<z<=0, or x interior X1 and −phi<z<=0. The inverse conjugate map is z -> z/phi−phi d; the core is invariant. Indeed a 0 step gives z>−phi; a 1 step starts in X1 with z>−phi and returns to X0 with z>−1−phi=−phi². Negative integer seeds already are core. Positive ones enter core at the first 1-step. Every nonzero residue therefore has one core representative by infinite inverse continuation. For two such representatives of the same residue, their normalized difference is a+b phi, with real absolute <1, conjugate absolute <phi². Thus |b|<2. If b=0 there is no nonzero difference. If |b|=1 the only possibilities up to sign are phi−2 and phi−1. The first has conjugate magnitude phi², impossible. The second exceeds or equals either sector width, so the two points lie in different sectors; then z1−z0=−phi is impossible because z1>−phi and z0<=0. This proves uniqueness.

Residue zero has four cuts: lower endpoint, separator, upper endpoint, zero. Their allowed preimages stay in the four-point set. Integer zero stays zero. Thus this residue contributes three more than the S(B) count.

## Count the transient staircase
Only positive integer seeds j<=floor(B/phi) have positive conjugate coordinate. Before the first 1-inverse they repeatedly multiply by −phi, and enter X1 at the first positive iterate with phi^(2a) j>B/phi³. Define a_j as the least such a>=0. Exactly 2a_j+1 transient cuts occur, including the seed and this last positive iterate, before the 1-inverse enters core. Distinct seed transient chains cannot meet: phi^k times a nonzero rational is not rational for nonzero integer k. Summing 1+2a_j over j gives the displayed staircase term by counting j<=floor(B/phi^(2a+3)). This completes finiteness, equality and minimality.

## Arithmetic consequences
For B=2^k,k>=2, S(B)=2^(2k−1)+8. Indeed tau(2)=3,tau(4)=tau(8)=6; tau(2^k)=3*2^(k−2) for k>=3 by F_(2n)=F_n L_n, L_6=18, L_(2n)=L_n²−2(−1)^n, which lifts v2(F_n) by one at each doubling, and projective order lifting divides doubling. Sum EulerPhi(2^j) times tau(2^j). Hence N(B)=B²/2+(3−phi)B+O(log B), with the exact floor formula above.

The old six labels (4,2,5,3,7,13) multiply to 10920. Its projective Fibonacci order tau is lcm(6,4,5,8,7)=840, precisely the product of the first five labels. The exact divisor sum and staircase term give S=6040440,T=15080,N=6055523. At B=24, S=216,T=28,N=247; at B=20, S=336,T=22,N=361. Thus reducing radix 24 to20 actually *increases* this physical state register; there is no simple dimension-monotonic identification with cubic Jacobian compression. The old Monster support is an independent arithmetic register.

Independently replayed exact cut closure and formula in JS at all B=2..40 plus 60,64,80,120,144,240,360. Table (B,S,T,N):
2,4,1,8
3,9,1,13
4,16,2,21
5,21,5,29
6,36,5,44
7,49,6,58
8,40,6,49
9,81,9,93
10,84,10,97
11,101,10,114
12,96,13,112
13,85,16,104
14,196,16,215
15,189,17,209
16,136,17,156
17,145,20,168
18,180,21,204
19,325,21,349
20,336,22,361
21,153,22,178
22,404,25,432
23,529,28,560
24,216,28,247
25,521,29,553
26,340,32,375
27,729,32,764
28,496,33,532
29,393,33,429
30,756,38,797
31,901,39,943
32,520,39,562
33,509,40,552
34,292,45,340
35,1029,45,1077
36,384,46,433
37,685,46,734
38,652,47,702
39,765,50,818
40,840,50,893
60,2016,79,2098
64,2056,83,2142
80,2856,105,2964
120,4536,160,4699
144,1656,188,1847
240,10584,326,10913
360,16632,488,17123

The reproducible exact algorithm: sign of a+b phi uses A=2a+b and b, and when signs disagree compares A²−5b². Initialize [-2B,B],[-3B,2B],[-B,B],[0,0], all integer cuts. Apply inverse (−b−Bd,−a−b+Bd) for d=0,1 within the respective closed domains, deduplicate exact pairs. Count terminal cut set. Formula uses the ordinary Fibonacci recurrence mod each divisor; calculate floors in the quadratic ring by exact sign comparisons. The 10920 value used formula, not a multi-million-state full construction. All results here are elementary mathematics plus independently executed finite replay, not a new Lean proof.
