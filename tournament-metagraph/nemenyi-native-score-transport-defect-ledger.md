# Exact backward-frame transport defect
Source: [math S74, eleven mechanisms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-paley/REPORT.md).

## Result
Let a tournament be ranked in ascending baseline score 0,...,n-1. In its actual backward graph write p_i,q_i for the number of edges from i toward higher and lower labels, respectively, m for edge count, and c for component count including isolated vertices. Its scores are s_i=i+p_i-q_i. Write L=half the sum of absolute differences between sorted scores and 0,...,n-1. For each cut k between consecutive integer scores let A_k count i<=k<s_i and B_k count s_i<=k<i.

Then the exact identity is
```
m-L = sum_i min(p_i,q_i) + sum_{k=0}^{n-2} min(A_k,B_k).
b(D) = L-n+c + sum_i min(p_i,q_i) + sum_k min(A_k,B_k).
```
The two summands are separately nonnegative integers. In particular a frame pays **one unit per local incident cancellation and one per opposite transport across a cut**, not merely one unit for connectivity. Equality L=m is equivalent to both kinds of cancellation vanishing. Equality L=m-1 is equivalent to exactly one such unit across the two banks. This is a necessary and sufficient marked certificate for a connected frame attaining the S74 lower bound (and two-component frames attaining that bound must have zero total cancellation). More generally an exact intrinsic variational formula is beta(T)=L-n+min_order(c+defect).

Proof: sum |s_i-i|=sum (p_i+q_i-2min(p_i,q_i))=2m-2 sum min(p_i,q_i). For each cut the signed transport difference is A_k-B_k; the sum of its absolute values is the minimum cost of matching the multiset of actual scores to baseline integer scores, by sorted matching on a line. Thus 2L=sum |A_k-B_k|, whereas sum(A_k+B_k)=sum |s_i-i|. Subtraction yields the identity. The cycle rank m-n+c gives the second equality. S74's connected strictness also follows immediately: if all local cancellations vanish, every nonisolated vertex is either a strict source or a strict sink for displacement. In a connected frame the first is a source, last a sink, so an adjacent source/sink pair incurs one opposite crossing.

## Native path endpoint clock
For a legal path with start a and end b, use their actual scores x=s_a,y=s_b. After taking the full converse of the off-path complement, only x decreases by one and y increases by one. Let D_k=# {i:s_i<=k}-(k+1). The score discrepancy is 2L=sum |D_k|. If x-1=y, the entire score multiset is unchanged. Otherwise the only changes are D_(x-1) +=1 and D_y -=1; hence L drops exactly one iff D_(x-1)<0 and D_y>0. It increases exactly one iff D_(x-1)>=0 and D_y<=0. In every other case it is unchanged. The signs must be read on the actual old profile (not after an independent endpoint update); the case of a common cut was separated first. A path of length k attaining the S74 score lower bound must pass this pair of strict sign tests at every charged step. This is an exact early rejection test for search; it does not imply a Hamilton path exists for every eligible pair.

## Finite independent check
Enumerate every fixed-rank tournament n=2,...,6 by bitmask over pairs i<j, adding p_i and q_j for each flipped edge. Compute L independently by sorting and both cancellation banks by their definitions. 33,866 exact frames satisfy the identity, 62 have zero deficit, 462 have unit deficit. The proof is all-size; the finite check is not used for necessity.

## Historical cross-index
The S74 odd-square integer bracket escape {2,3,11}, the Q25 square-sum marked port 11, and the golden period-five quotient 11 are distinct named-coordinate filters. The new transport banks make the S74 forest restriction more informative: the count alone is insufficient, and which local cancellations occur matters. The older divisor zero-board staircase and root first-hit boundary are related ordered cut mechanisms; here the two opposing transport counts have an explicit additive defect. No claim of a new Paley distance or Collatz proof.
