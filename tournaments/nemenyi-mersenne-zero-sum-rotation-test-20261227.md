# Kind-Pasteur S50: literal Mersenne zero-sum packets and the failure of rank-palindrome extrapolation

Source [March 10 S50](https://github.com/eliottcassidy2000/math/commit/5066a1047fd3b11230fbdc6195b231e61a0a1e42) studies Paley Ω palindrome and H8. The earlier [Mersenne doubling chart](https://github.com/eliottcassidy2000/each-problem/commit/2f2329a89eedd9c5c9cb27944282d9ecfb1c3885) gives a distinct-path basis by nonempty zero-sum exclusion. The following is an exact all-order structural test for that separate family, **not** a claim about Paley11.

Let N=2^k−1,k≥3, m=(m_0,...,m_(k−1)) nonnegative multiplicities of steps 1,2,...,2^(k−1). It contains NO nonempty zero-sum submultiset modulo N iff some circular rotation satisfies
Σ_{i=0}^{k−1}2^i m_(i+r) < N.
If such a rotation exists, every nonempty submultiset sum in that rotation is positive and less than N, and rotation multiplies residues by a unit (power of 2); hence none zero.

Conversely suppose all rotated sums are ≥N. Put a_i=m_i−1, S_r=Σ_i 2^i a_(i+r)≥0 and take r minimizing S_r. The exact carry recurrence 2S_(r+1)=S_r+N a_r iterates to
N Σ_{i<j}2^i a_(i+r)=2^j S_(r+j)−S_r≥0.
Thus EVERY initial prefix of the rotated coin bank contains mass at least 2^j−1. Greedily reserve one token of each binary denomination, pairing unused tokens at level i to carry to i+1 (discard unpaired unused token). Prefix inequalities ensure at least one available token at each level: after reserving lower bits, available pairs equal floor((prefix mass−(2^j−1))/2^j). All selected tokens are disjoint subsets of original coins; reserve all k bits to obtain sum N. This proves the converse.

## Distinct Ω consequences
Root-multiset basis counts zero-sum-free vectors of length p. In maximum degree p=N−1 every vector must rotate to all unit coins, so exactly k packets per root. At p=N−2 slack one permits one double coin or none, exactly 2k packets per root. At p=2 all k(k+1)/2 multisets allowed. Hence Ω_2=Ω_(N−2) iff k=3: at k≥4 palindrome fails already at the second pair (D_k not a tournament, so no Paley11 inference). More generally p=N−1−d with 3d<N−1: a valid rotation has m0≥p−d>d, and any other rotation moving this coefficient to a higher weight violates the slack bound. Thus unique valid rotation, and rank exactly
N k [z^d] ((1−z)^(-1)∏_{i=1}^{k−1}(1−z^(2^i−1))^(-1)).
This is an exact high-degree staircase partition formula. k=3 gives the special 7-site palindrome but the phenomenon cannot be inferred from self-converse symmetry alone.

Finite replay, per-root counts for k=3,4,5:
[{"k":3,"N":7,"counts":[1,3,6,9,9,6,3],"all":37,"one":37,"fails":[]},{"k":4,"N":15,"counts":[1,4,10,20,34,48,56,56,48,36,28,20,12,8,4],"all":385,"one":385,"fails":[]},{"k":5,"N":31,"counts":[1,5,15,35,70,125,200,285,365,425,455,460,450,425,390,350,305,260,220,185,155,125,100,80,60,45,35,25,15,10,5],"all":5681,"one":5681,"fails":[]}]
The bitset replay grew multiplicity vectors by adding one coin at a time and track reachable subset residues, rejecting additions that make a nonempty zero-sum. Every surviving vector satisfies the rotation test. The all-order proof is independent of that enumeration. This connects the old Mersenne doubling and Ferrers partition work to literal higher-chain restrictions. No signed-cycle moment can distinguish two chain conventions on the SAME tournament without the extra revisit information: every graph statistic is identical, yet packet admissibility differs.
