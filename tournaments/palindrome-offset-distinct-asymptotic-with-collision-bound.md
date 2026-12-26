# Distinct palindromic-cluster offsets have the full square-root asymptotic

The [reflected single-cluster offset law](https://app.slack.com/archives/C0CR5PHT4LR/p1798296393847889) turns an infinite fixed-contact one-apex ray at height 2^k+c into a finite binary palindrome with budget B=1−c. The peer's [fixed-span monotonicity and multiplicity count](https://app.slack.com/archives/C0CR5PHT4LR/p1798297287688749) leave a potential loss from collisions between spans. In fact the number of **distinct** budgets up to X is
```
(1+sqrt(2)) sqrt(X) + O(X^(1/3) (log(2+X))^(1/3)).
```
This counts offsets supporting infinite rays in the specified grammar, not missing Hamilton counts.

## From budget equality to a near-square relation
A span-w cluster C is symmetric in {0,…,w} and includes both endpoints. Let P=Σ_(i∈C)2^i and set f(d)=2^(d−1)+[d=1], so B=Σ_(i<j in C) f(j−i). Its outer pair costs at least 2^(w−1), and the full interval costs 2^(w+1)−2 for w≥1. Thus distinct spans can collide only when adjacent. Width zero makes only a bounded adjustment.

Reflection gives the identity P²/2^(w+1)=Σ_(i,j∈C)2^(i−j−1). The lower-triangle part reads exactly the exponential terms of B, while the diagonal, other half and adjacent corrections differ by O(w+1). Consequently if span w and span w+1 have equal B, then
```
|P_(w+1)−sqrt(2) P_w| = O(w+1)
```
since both positive sizes are comparable to 2^w. The estimate is uniform across all cluster shapes.

For integer n with exactly t binary digits including a leading 1, write R_t(n)=rev_t(n)/2^t. When a palindrome's full length is 2t its integer P=2^t A+rev_t(A); when its length is 2t+1, P=2^(t+1) A+ε2^t+rev_t(A), ε in {0,1}. Apply these formulas at two adjacent lengths. On dividing the near-square relation by 2^(t+1), it takes either of the forms
```
Bhead + ε/2 + R_t(Bhead)/2 = (Ahead + R_t(Ahead))/sqrt(2) + O(t/2^t);
Bhead + R_(t+1)(Bhead) = sqrt(2)(Ahead+ε/2+R_t(Ahead)/2) + O(t/2^t).
```
Here Ahead,Bhead are integer half-words, not the contact budget B, and the center bit belongs to the odd-length palindrome. Both possibilities have Ahead of order 2^t. The first K bits of each R are exactly specified by the low K bits of its half-word. Thus for each pair of low-bit residues a,b and each center choice, equality requires
```
| Bhead − α Ahead − c_(a,b,ε) | ≤ O(2^(−K)+t·2^(−t)),
```
with α=sqrt(2) or 1/sqrt(2), and with c explicitly determined by those truncated reversed bits and the center.

## Count the simultaneous residue matches
Put Ahead=a+2^K j, Bhead=b+2^K l. For j in an interval of O(2^(t−K)) integers the displayed condition puts α j mod one in an interval of length O(2^(−2K)+t·2^(−t−K)), up to translation. Each such j allows at most one l once t is sufficiently large. Both irrational slopes have bounded continued-fraction entries. For a block of convergent denominator q, the progression lies within 1/q of the translated equipaced q-grid, so counts in any interval differ from length times q by O(1). Greedy decomposition into denominator blocks uses O(log(2+J)) blocks for a run of J integers (bounded partial quotients and exponential denominator growth). The discrepancy is uniform in the starting point and in the test interval.

There are O(2^(2K)) pairs of residue labels, so all adjacent-span collisions at this half-length number
```
O(2^(t−K)+t+2^(2K)t).
```
Take K=floor((t−log₂(t+1))/3), treating small t separately. This is O(2^(2t/3)(t+1)^(1/3)); summing geometrically over the spans w≤1+log₂X gives the claimed error.

## Why the multiplicity main term transfers
Within a span the budget strictly increases in binary-palindrome order. A center insertion increases the budget; any other carry replaces a full inner interval of L sites by its two neighboring endpoints, leaving all other sites fixed. The internal budget gain is 2 (including L=0). A fixed exterior site at distance d from the nearer new endpoint gains exactly 3·2^(d−1)+[d=1]. Thus no within-span duplication.

For span w the 2^floor(w/2) normalized palindromes P/2^w form a uniform grid in [1,2) with perturbation at most one mesh size, by their free leading bits. The normalized budget is (P/2^w)²/2+O(w/2^w). For a partially active span the count up to X is 2^floor(w/2) clamp(sqrt(2X/2^w)−1,0,1)+O(1). There are at most two partially active adjacent spans; all shorter active spans count in full. Summing their geometric series gives (1+sqrt(2))sqrt(X)+O(1) with multiplicity (write floor(log₂X) by parity). Removing the bounded collision loss above yields the distinct-budget asymptotic, including the main constant.
