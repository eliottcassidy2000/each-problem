# Exact adjacent polygonal run rigidity and the three-tower interval bridges

Historical [S712 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/two-triangular-towers-the-unique-shared-block-and-the-pell-bridge-s712.md). The known triangular identity is [OEIS A222716](https://oeis.org/A222716), specifically lengths n+1 and n-1. It does not have the same lengths as the integer and square towers. We prove an exact rigidity classification across ALL polygonal numbers for both length patterns.

Let P_h(k)=(h k²-(h-2)k)/2, for integer h>=1 and k>=0; this is the (h+2)-gonal number. h=1 gives triangular, h=2 squares.

## Theorem 1 (difference one)

For n>=1, x>=0 integers, equality of the sums on adjacent runs [x,x+n] and [x+n+1,x+2n] holds precisely for h=2 and x=n(2n+1).

Proof. Twice the difference, by the first and second power sums, is
D_h(x)=h(x²-2n²x-n²(2n+1))-(h-2)(x-n²).
Its constant term is -2hn³-2n²<0; since the leading coefficient is positive it has exactly one positive root and a negative root. At B=n(2n+1),
D_h(B)=-(h-2)n(n+1), D_h(B+1)=(h+2)n(n+1)+2>0.
For h>2 the positive root lies strictly between B and B+1. For h=2 it is B. For h=1, D_1(B)>0 and D_1(B-1)=-n(n+1)<0, so the root lies strictly between B-1 and B. No other integral root is admissible. This includes x=0 and n=1.

## Theorem 2 (difference two)

For n>=2, b>=n+1 integers, equality of adjacent sums on [b-n-1,b-1] and [b,b+n-2] holds precisely for h=1 and b=n².

Proof. Write each index b+j; the differences of the counts, offset sums and squared offset sums are respectively 2, -(n²+2), 3n²+2. Thus twice the difference is
E_h(b)=h(2b²-2(n²+2)b+3n²+2)-(h-2)(2b-(n²+2)).
Directly E_h(n²)=-2(h-1)(n²-2) and E_h(n²+1)=2n². For h>1 one root is strictly in (n²,n²+1); for h=1 that root equals n². The sum of both roots is n²+3-2/h, so the other root is strictly below 3 and hence strictly below n+1 (n>=2). Only the large root is admissible, and it is integral exactly when h=1. The known A222716 family is thus the unique polygonal family in this length pattern; the old square family cannot extend to it.

These are exact statements for integer polygonal index, not for arbitrary polynomials or arbitrary block-length differences; no claim about higher power sums or the separate raw-value crossover follows.

## Corollary: complete equal-index-interval bridges of the three towers

Define (n>=1 for A,B; n>=2 for C):
A_L(n)=[n²,n²+n], A_R(n)=[n²+n+1,n²+2n];
B_L(n)=[2n²+n,2n²+2n], B_R(n)=[2n²+2n+1,2n²+3n];
C_L(n)=[n²-n-1,n²-1], C_R(n)=[n²,n²+n-2].
The only identical raw intervals between different towers are
B_L(3)=A_R(4)=[21,24] (already S712),
B_L(4)=C_R(6)=[36,40] (the additional exact singleton crossover).
There are none between A and C. For clarity, equate lengths first. C_L(n) must compare with A_L(n), A_R(n+1), B_L(n), B_R(n+1); all their starts differ strictly from n²-n-1. C_R(n) must compare with A_L(n-2), A_R(n-1), B_L(n-2), B_R(n-1), omitting unavailable zero index. The respective starts are (n-2)², n²-n+1, 2n²-7n+6, 2n²-2n+1. Only the third can equal n², giving (n-1)(n-6)=0, and n=6 is admissible. Between A and B, B_L(n) compares with A_L(n), A_R(n+1); only the second admits a positive root n=3 of n²-2n-3=0. B_R(n) compares with A_L(n-1), A_R(n); both starts strictly smaller. Thus the listed bridges are exhaustive.

Moreover C_R(n) is always the prefix of A_L(n) with the final two entries removed; C_L(n) extends A_R(n-1) by two initial entries. This is a deterministic shell rule and not just numerical coincidence. The special [36,40] interval is a triple connection in the sense of exact B/C equality and containment in A_L(6), not equality of all three.

## Verification
Independent algebra review confirmed both root classifications, the endpoint cases and positivity restrictions. Full integer replay h=1..30, n=1..50, starts 0..B+2 in difference one and n+1..n²+2 in difference two, 3,870,690 checks. Analytical proof handles all remaining starts and indices. The raw-sum global uniqueness of 90 and higher-degree powers remain distinct questions.
