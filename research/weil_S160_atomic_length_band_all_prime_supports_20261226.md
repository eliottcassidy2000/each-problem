# Exact length bands for the hypothetical Hamilton-spectrum monoid

Transfer 360/5415, index 5005, S160. Arithmetic theorem on the concrete abstract monoid M={positive odd integers} minus {7,21}; interpreting it globally as the actual tournament Hamilton spectrum is CONDITIONAL on the open exact-spectrum conjecture. Source [S160 axioms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/axioms/NOTE.md). The [later normal forms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ordered_response_ten_20261103/NORMAL_FORMS.md) already prove catenary degree five, delta set {1,2,3}, and exact lengths on powers of 3969. Here we give the whole length set and closed endpoints for every prime support.

Write n=7^a 3^b r, c=Omega(r), gcd(r,21)=1. Let B=floor(b/2). The atom list is ordinary odd primes except 7, the single-7 atoms 7p for primes p>=5,p!=7 and 63, and the two higher-power atoms 49,343. All lengths below count nonunit atoms only.

## Exact theorem
For each t from 0 to min(a,B+c), omitting t=a−1, put g=a−t. Then the whole set of lengths is the union of integer intervals
[ b+c+ceil(g/3)−min(B,t), b+c+floor(g/2)−max(0,t−c) ].
The omitted t is exactly the remainder g=1, not representable by 49 and 343. The formula includes the unit and every permitted odd integer.

For the maximum choose t0=1 if a=1, otherwise 0. For the minimum choose T=min(a,B+c), decreasing T by one only when a−T=1. Thus the two endpoints are obtained by plugging t0 into the upper endpoint and T into the lower. In particular **only three prime registers (a,b,c)** determine the whole factorization length set, regardless of the named individual primes in r or their multiplicities.

Proof: t is the number of single-7 atoms. Of these let z be copies of 63; the remaining t−z have the form 7p. Exactly max(0,t−c)<=z<=min(B,t) is possible because those atoms use two copies of 3 or one prime factor of r respectively. Choosing any t−z prime occurrences out of r is valid, including repeated primes, and the unused ordinary factors stay present. The remaining 7 power is g, requiring 2x+3y=g, with x copies of 49 and y copies of 343. Set k=x+y. Then y=g−2k and x=3k−g, so the possible k are precisely all integers ceil(g/3)<=k<=floor(g/2), except g=1 where the interval is empty. These choices of k and z are independent. Total length equals x+y+t+(b−2z)+(c−(t−z))=b+c+k−z. The difference of two integer intervals is an integer interval with the displayed endpoints. Both endpoints are nonincreasing as t increases, so the first and last feasible t give the extreme formulas.

This gives an O(a+1)-interval representation without enumerating all multisets of atoms or individual prime factorizations. The actual number and the ordering of distinct atomic presentations require the individual prime multiplicities; no assertion about factorization count follows from c alone. For instance a=2,b=2,c=1 gives {2,4}, while a=2,b=4,c=0 gives {2,5}; the interval property of the Keller grade monoid does not carry over.

On {3,5,7} support the formula applies unconditionally to the actual spectrum by the inherited explicit witnesses of all abstract atoms on that support. For general support it is a statement about M, not evidence that the full Hamilton-spectrum conjecture holds. An ordinal sum realizes arithmetic atom words whenever each atom has a strong witness; order and the actual component isomorphism types are additional data. No graph path or metagraph edit distance claim is made.

## Finite independent check

For 0<=a<=30,0<=b<=20,0<=c<=15, skip a=1,b<2,c=0. Enumerate x,y,z independently over nonnegative feasible integers, obtain w=a−2x−3y−z (the number of other single-7 atoms), and keep precisely 0<=w<=c and 2z<=b. Compute b+c+x+y−z. All 10,414 triples agree with the interval formula and both closed endpoints.

## Archive and peer connections
- [Keller grade monoid length interval](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3541-keller-grade-monoid-factorization-lengths-and-elasticity.md) supplies the analogy of two exceptional powers and prime partners. Here 63 consumes two ordinary factors, so length bands rather than a single interval are needed.
- [Aliquot divisor grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/README.md) distinguishes fixed divisor term count from arbitrary sums; analogously the remaining prime-factor bank and the exceptional consumption are separate registers.
- [Complete arithmetic rewriting normal forms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ordered_response_ten_20261103/NORMAL_FORMS.md) proves the earlier sharp gap bound; the present exact union locates every allowed length.
- [Peer associative SCC quotient](https://github.com/eliottcassidy2000/each-problem/commit/d4142e76b7751becf53329c38e73b1fdf34aeb1d) preserves the intrinsic SCC count of an individual tournament. Here equal Hamilton value alone can admit multiple component-count presentations, so the arithmetic and structural quotient must remain distinct.
