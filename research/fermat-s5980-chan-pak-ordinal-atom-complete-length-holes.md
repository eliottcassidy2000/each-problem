# S5980: exact holes in every Chan–Pak ordinal atom length spectrum

Source: [atomic symmetry descent, ATOMS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/atomic_symmetry_descent_20261117/ATOMS.md). This refines its delta-set theorem {1,2,3}, not the unproved existence of all Hamilton path counts. Cauchy's prime-cube rigidity is a complementary restriction on possible strong cores; the present theorem concerns the arithmetic monoid and is independent of rigidity.

Write N=7^a 3^b product p^c_p with p>=5, p!=7. Let C=sum c_p, Z=floor(b/2), and B=b+C. For the admissible arithmetic monoid M (positive odd integers other than 7 and 21), let L(N) denote the set of lengths of factorizations in its atoms (ordinary primes except 7, 49,343,63, and 7p). Use s=z+sum t_p for the number of single-7 atoms, with z the number of 63 atoms. The source gives exact equations:
`2x+3y+s=a; 0<=z<=Z; 0<=s-z<=C; L=B+x+y-z.`

## Theorem (complete interval-minus-holes formula)

Let s0=1 if a=1 and 0 otherwise. Let s1=min(a,Z+C), except decrease s1 by one if a-s1=1. Define

- low = B+ceil((a-s1)/3)-min(Z,s1);
- high = B+floor((a-s0)/2)-max(0,s0-C).

Then L(N) consists of every integer in [low,high], with exactly the following exceptions (add B to the listed relative positions):

1. If C=0, a>=4 and Z>=a-3, remove 5-a.
2. If a>=2, Z+C>=a and C<=1, remove all integers strictly between -max(0,a-C) and 1-min(Z,a-2). For C=0 these are 1-a and 2-a; for C=1 this is 2-a.

These exceptions are disjoint. Consequently two non-3, non-7 prime factors, counted with multiplicity, fill *every* factorization-length hole; one such factor leaves at most one hole; with none, at most three missing integers occur. The exact number of lengths follows by subtracting the number of exceptions from high-low+1. For 63^a with a>=4 there are exactly three missing lengths (relative locations 1-a,2-a,5-a); for a=2,3 there are two. The identity has length set {0}.

## Proof

For fixed s, 0<=s<=min(a,Z+C), put m=a-s. The pair 2x+3y=m exists except at m=1, and x+y ranges over every integer from ceil(m/3) to floor(m/2), because y=m-2(x+y) and x=3(x+y)-m. Independently z ranges over every integer from max(0,s-C) to min(Z,s); any s-z<=C can be distributed among the bounded prime multiplicities c_p. Therefore the relative lengths form the complete interval
I_s=[ceil(m/3)-min(Z,s), floor(m/2)-max(0,s-C)].

Both endpoints are nonincreasing with s. The allowable s are consecutive except for a-1. An omitted integer must lie in a gap between consecutive allowable intervals.

For ordinary consecutive s,s+1 (m>=3), write
left(I_s)-right(I_{s+1}) = ceil(m/3)-floor((m-1)/2) + max(0,s+1-C)-min(Z,s).
The final difference is <=1, and it equals 1 **iff C=0** (feasibility gives s+1<=Z+C). The first difference is <=1 for all m>=3 with equality only m=4 (direct check m=3..8 and then subtract one under m->m+6). Hence an actual gap occurs exactly for C=0,m=4 with s+1 allowed, i.e. a>=4,Z>=a-3. Its unique missing point is 5-a.

The exceptional adjacent pair s=a-2,a occurs iff a>=2 and Z+C>=a. Its endpoints are left(I_{a-2})=1-min(Z,a-2) and right(I_a)=-max(0,a-C). Their difference is at most 1 for C>=2; it is 2 for C=1 and 3 for C=0. This yields precisely the stated second family. No other gaps are possible by monotonicity. The minimum and maximum come from the final and first allowable intervals. QED.

## Independent checks and use

Exhaustively compared the formula with direct enumeration of (x,y,z,t) for 5,732 admissible parameter triples 0<=a,Z<=20, 0<=C<=12, including identity, singleton prime, isolated 7^a, both extreme holes and mixed single-7 atoms. All exact.

This is an arithmetic decomposition theorem. When the needed prime and 7p atom witnesses are actually available, the same lengths are attainable by ordinal composition of strong cores. It does not give new atom attainment or prove Chan–Pak. The numerical gap is a missing SCC *count*, not an isomorphism-class gap. Three archive mechanisms: single-7 capacity (63 consumes two 3s), the forbidden one-rung carry m=1, and the two-to-three 49/343 block rewrite; all are visible in the source. The interval overlap construction is a discrete analogue of a gluing defect, not the local arithmetic shtuka distance theorem.
