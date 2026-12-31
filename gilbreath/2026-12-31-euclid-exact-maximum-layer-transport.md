# Gilbreath exact maximum-layer transport and the million-panel plateau census

This is a sharper version of the endpoint-boundary idea: the *entire top layer* of the absolute difference triangle is literally a Pascal XOR chart on disjoint maximal runs of the two values {0,M}, rather than a heuristic damping estimate. It applies to every bounded integer row, and is independent of primality. Use Δ(a)_i=|a_i-a_(i+1)|.

## The exact layer theorem

Let a finite row a have values in [0,M], with M a positive integer. Then for any supported k,i,
```
(Δ^k a)_i=M
iff all entries a_i,...,a_(i+k) belong to {0,M}
    and Σ_{j=0}^k binom(k,j) [a_(i+j)=M] is odd.
```
This is exact for every depth and every row. Proof by induction. At k=0 trivial. If an absolute difference equals M, the two parents must be 0 and M, since all entries in every row remain in [0,M]. By induction the M-parent's entire cone base consists of 0/M entries. Its adjacent sibling's base differs only by replacing one endpoint with a new entry x. In an absolute difference triangle with all but one boundary entry divisible by M, the unique affected boundary diagonal is congruent to ±x modulo M: every operation on it subtracts a multiple of M, up to sign. Thus the sibling's value 0 forces the new boundary entry divisible by M, i.e. 0 or M. All entries of the union base are now 0/M. On such a row the divided values are binary, and absolute difference is XOR, giving the Pascal formula. Conversely if the entire base is binary after division by M, the same Pascal formula proves sufficiency.

Therefore to predict *every occurrence of the current maximum before it disappears*, one need only inspect maximal {0,M} runs containing at least one M. On each, form its binary pattern of M's and run ordinary XOR differences until no 1 survives. The last maximum-layer depth is the maximum of these independent last live depths. In particular a run of length L can survive at most L-1 rows, and a monotone or random magnitude estimate is unnecessary.

For a run containing one M with A sites on its left and B on its right, exact last depth is max{a+b:0<=a<=A,0<=b<=B,a&b=0}, by Lucas. It has the closed binary formula: if A&B=0 it is A+B; otherwise put h=floor(log2(A&B)), then it is (A|B)|(2^(h+1)-1). Above the highest shared bit both caps have disjoint bits; greedily taking those bits is forced to maximize. At the first shared bit assign it to one side, making the other side strictly below its cap, so all lower positions can be filled complementary to the still-tight cap. This gives both the upper bound and an attaining pair. A large run need not survive to its final apex if Pascal cancellation blocks it.

## Actual 2^20 prime half-gap panel

Independently sieved the first 1,048,576 half-gaps starting 3→5, final prime 16290089. Ordinary difference rows reach first fully binary row 146, agreeing with Cauchy's [nine-read closure](https://github.com/eliottcassidy2000/each-problem/commit/12796d9eb22e1721c34f2a4911c3bcfe20dbe1a1) and Ramanujan's full physical scan. There are 64 distinct nonbinary maximum stages, 41 of them persist more than one depth. Across all these stages, only 85 actual maximal 0/M runs contain the top value. Their binary subtriangles require just 438 cell checks to predict **every next maximum-drop time**, exactly matching the independent full difference scan. This does not make the intermediate lower values or the next stage maximum free: they still need the real difference row. It isolates the cost of maximum-layer transport once each actual row is supplied.

Exact stage data: d=current depth, M=current maximum, R=number of runs containing M, L=longest relevant run, k=last live depth from stage start, next=first row without this M.
```
d,M,R,L,k,next
0,77,3,1,0,1
1,74,3,1,0,2
2,73,2,1,0,3
3,72,2,2,1,5
5,71,1,1,0,6
6,70,1,4,3,10
10,67,1,1,0,11
11,66,1,1,0,12
12,65,1,1,0,13
13,64,1,2,1,15
15,63,2,1,0,16
16,62,1,1,0,17
17,61,1,3,2,20
20,60,1,1,0,21
21,59,1,2,1,23
23,58,1,2,1,25
25,57,1,4,3,29
29,56,1,6,5,35
35,55,1,1,0,36
36,54,1,2,1,38
38,53,1,1,0,39
39,52,1,2,1,41
41,51,1,1,0,42
42,50,1,3,2,45
45,49,1,1,0,46
46,48,1,1,0,47
47,47,1,2,0,48
48,46,1,2,1,50
50,44,1,2,1,52
52,43,1,3,2,55
55,42,1,3,2,58
58,40,1,1,0,59
59,39,1,2,0,60
60,38,1,5,3,64
64,37,1,3,1,66
66,36,1,3,1,68
68,35,2,2,1,70
70,34,2,4,3,74
74,33,1,4,3,78
78,32,2,3,2,81
81,31,1,4,2,84
84,30,1,3,1,86
86,29,1,3,1,88
88,27,1,4,3,92
92,26,1,2,1,94
94,25,1,1,0,95
95,24,2,3,2,98
98,23,1,1,0,99
99,22,1,2,0,100
100,20,2,3,1,102
102,19,2,4,1,104
104,18,2,1,0,105
105,17,2,5,2,108
108,15,2,5,4,113
113,14,1,8,6,120
120,13,1,2,1,122
122,12,2,2,1,124
124,11,1,4,3,128
128,8,1,5,3,132
132,6,2,1,0,133
133,5,2,6,4,138
138,4,3,4,1,140
140,3,1,7,3,144
144,2,1,2,1,146
```

At depth140, M=3 occupies one run of length7 but Pascal cancellation kills it after depth143 (rather than the longest conceivable depth146). At depth144, the only nonbinary site is index733576, containing 2. Its maximal {0,2} run consists of indices733575..733576, values 0,2. Surrounding values are both ones. Its exact descendants are a single 2 at index733575 on row145, then none. At row144 the longest all-even run anywhere has length17, but it contains no defect and is irrelevant. This sharpens the mechanism behind the actual first binary row.

Exhaustive local verification across M=1..5, lengths1..7: 458,954 input words and 12,168,520 output cells matched the exact theorem. All 40,401 pairs of singleton run radii A,B<=200 matched the closed binary formula by brute force.

## What still needs to be proved for the infinite prime tape

An infinite row with a finite upper bound M and a uniform bound on its 0/M runs containing M loses its top value uniformly. But the prime half-gap row is not uniformly bounded, and having bounded runs at a single palette does not control the lower layers, especially after an edit that changes the actual neighboring values. This is a real separation: the finite top-layer relay tells us exactly which mark to carry in a bounded palette, while the all-prime Gilbreath wall needs prime-specific control that applies at arbitrarily large endpoints. It is not a convergence proof from the finite panel.

Related historical motifs: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Lagrange's six global primes reach the actual floor on this same finite panel by tracking exact cumulative displacements; maximum-layer transport is a complementary exact stencil that retains a different literal source mark.
