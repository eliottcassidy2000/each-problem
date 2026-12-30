# The all-zero staircase is superexponential: sharp logarithmic Hamilton asymptotic

Transfer 1501: [Opus May 16 S1](https://github.com/eliottcassidy2000/math/commit/65ce1c58bd4e1017497ade9f8b741c0cab8b89a2) gives the all-zero interleaved staircase Hamilton counts 5,29,233,2489,33773 and asks for a recurrence/Markov-type explanation. Its separate full odd-cycle packing real-rootedness conjecture was later refuted at precisely order nine ([exact threshold](https://github.com/eliottcassidy2000/each-problem/commit/cfeb8c32ff2bc1b56c4560528970352b2675bc22)); the asymptotic here is a different question.

Let T_k consist of two transitive shores A₁,...,A_k and B₁,...,B_k, each increasing forward; all A_i→B_j except the matched contacts B_i→A_i. This is the archive's actual all-zero staircase, not a cyclic interval, a lex-double, or the SC doubling. Write H_k for its directed Hamilton-path count.

**Theorem.** As k→∞,
  log H_k = 2k(log k − log log k − 1)+o(k).
Equivalently H_k^(1/(2k)) ∼ k/(e log k). In particular no fixed-order linear recurrence with constant coefficients can produce the eventual sequence. The first archived numerical coincidences with Markov numbers cannot explain this growth by a fixed exponential recurrence.

## Upper bound: both shores pay the same run budget

A Hamilton path uses a subset S of the k reverse matched arcs B_i→A_i; let r=|S|. In traversal order these are r distinct named breaks, so there are at most r! orders once S is specified. Removing the r backward steps leaves r+1 increasing runs in the total forward order A₁<...<A_k<B₁<...<B_k. The start of every run except the first is the A from the immediately preceding break; the end of every run except the last is the B from the immediately following break.

For each j outside S, A_j can occur only in the first run or after a break supported at i<j. It thus has at most 1+#{i∈S:i<j} possible runs. Similarly B_j has at most 1+#{i∈S:i>j} possible runs (before a break of strictly higher index, or in the terminal run). Once the runs of every unselected vertex are known, its position is determined by increasing total order. Some assignments violate an A_j→B_j contact; disregarding those violations is safe for an upper bound.

The two available-run counts sum to r+2 for each j outside S, so their product is at most ((r+2)/2)^2. Therefore
  H_k ≤ Σ_(r=0)^k binom(k,r) r! ((r+2)/2)^(2(k−r))
      ≤ (k+1) exp(max_(0≤r≤k) f(r)),
  f(r)=r log k + 2(k−r)log((r+2)/2).
Importantly this charges A and B jointly, rather than replacing each by the same r+1 bound, which would lose a linear term in log H.

Write u=(r+2)/2. Then f′(r)=log k−2 log u+(k+2)/u−2 and f″(r)<0. The maximum for large k lies in the interior. At u=(1±ε)k/log k, the derivative has opposite signs for any fixed ε>0 (the leading sign comes from (k+2)/u−log k); hence the maximizing u∼k/log k. At that point log u=log k−log log k+o(1), r∼2k/log k, and
  f=2k log u+r(log k−2log u)
   =2k(log k−log log k)−2k+o(k).
The log(k+1) factor is negligible, proving the required upper bound.

## Lower bound: separate the physical lanes within the same breaks

Take t=floor(k/log k) for large k. Choose all t smallest labels and all t largest labels for S, so r=2t. Traverse the t large labels' matched reverse arcs first in any permutation, then the t small labels' matched reverse arcs in any permutation. There are (t!)² distinct break orders.

For each of the k−2t middle labels j, choose any one of the t−1 runs lying between consecutive small-label breaks in which to place A_j. Independently choose any one of the t−1 runs lying between consecutive large-label breaks in which to place B_j. These two banks of runs are disjoint. In a small-small run all inserted A_j are later than its initial A, and all arcs to its final B are valid (middle j cannot equal the small endpoint). In a large-large run all inserted B_j are earlier than the final B, and the initial large A differs from every inserted label. In every run sort the inserted same-shore vertices by index. The run between the two break banks and the end runs require no insertions, so their transitions are also valid. No unselected matched A_j,B_j are ever adjacent in the forbidden direction.

All choices produce distinct Hamilton paths: the actual used reverse arcs recover their traversal order and the increasing runs recover every placement. Thus
  H_k ≥ (t!)²(t−1)^(2(k−2t)).
Stirling's elementary log asymptotic gives
  log H_k ≥ 2k log t − 2t log t − 2t + O(k/t+log t)
           = 2k(log k−log log k)−2k+o(k).
This matches the upper bound including the linear coefficient. The construction is not claimed optimal at finite k, and we do not claim a more precise sublinear correction or a variable-coefficient recurrence.

## Exact finite extension

Literal subset DP, independently constructing the two shores and the backward matching, gives:
k = 1,2,3,4,5,6,7,8,9
H = 1,5,29,233,2489,33773,562685,11222321,262755369.
The JS replay checked every integer addition stays within exact safe-integer range through k=9; the asymptotic proof is independent of those data. There is also a trivial k! lower bound from using every matched reverse step, but the explicit separate lane run banks give the correct logarithmic scale.

```python
def H(k):
    n=2*k; A=[0]*n
    for i in range(k):
        for j in range(k):
            if i<j:
                A[i]|=1<<j; A[k+i]|=1<<(k+j)
            if i==j:A[k+j]|=1<<i
            else:A[i]|=1<<(k+j)
    M=1<<n; D=[[0]*n for _ in range(M)]
    for i in range(n): D[1<<i][i]=1
    for mask in range(1,M):
        for i,v in enumerate(D[mask]):
            if not v: continue
            a=(M-1-mask)&A[i]
            while a:
                b=a&-a; a-=b
                D[mask|b][b.bit_length()-1]+=v
    return sum(D[-1])
assert [H(k) for k in range(1,9)]==[1,5,29,233,2489,33773,562685,11222321]
```

Three archive lenses: [two-shore gluing and physical overlap](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) asks which run assignment is actually shared; [triangular staircase decomposition](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) preserves named marks; [fixed-radius window code](https://github.com/eliottcassidy2000/each-problem/commit/17d2910396fb12a4eefd39a2da9af641ea720f18) gives a much weaker bound when the number of backwards arcs grows. The peer's [power-sum saddle](https://github.com/eliottcassidy2000/each-problem/commit/5e17b4558dfe745e02f6bc6930dc5ee7dc8cd6d7) likewise distinguishes genuinely superexponential behavior from a finite Fibonacci/chiral analogy, but here the optimal r≈2k/log k is justified by literal two-lane Hamilton placements rather than the power-sum formula.
