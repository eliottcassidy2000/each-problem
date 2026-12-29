# Carry-XOR Smith ladder and the sharp two-anchor error bank

Euler's [named first-row recovery](https://app.slack.com/archives/C0CR5PHT4LR/p1798515099934729) treats the q=1 specialization. The [first-hit theorem](https://github.com/eliottcassidy2000/each-problem/commit/880caebf96d47608c0298e998bc72a99845d4e86) gives named time support. Here is the complete loss profile over the carry parameter, and the optimal anchored query cost.

## Smith theorem
Over R=F2[q] let A_a=R[x0,...,x_(a-1)]/(x_i²-q x_(i+1), x_(a-1)²), with x_a=0. U_a=multiplication by x0+x1, setting x1=0 at a=1. Its Smith factors are q^j with multiplicity 2^(a-j-1) for 0<=j<a, and one zero. In particular these are unit factors at q=1 except the single zero; at q=0 only half the rank survives.

Proof: A_a=B ⊕ x0 B, with B=A_(a-1) on x1,... . In these free coordinates the matrix is [[X,qX],[I,X]], where X multiplies by x1 in B. Swap the block rows, subtract X times the first row from the second, then clear the upper-right block with a column operation. The resulting diagonal blocks are I and qX-X²=q(X+Y) in characteristic two, Y multiplication by x2. Thus U_a is integrally equivalent over R to I_(2^(a-1))⊕q U_(a-1). Base U_1 has factors 1,0. Induction proves the claim.

Over F2[q]/q^h, the number of binary input degrees of freedom in the kernel is
```
sum_(j=1)^h 2^(a-j) for h<=a, i.e. 2^a-2^(a-h);
2^a-1+h-a for h>=a.
```
The zero factor contributes h, and each q^j factor contributes min(j,h). All later named rows factor through the first row, so they cannot reduce this kernel. Recovering the full input at finite nilpotent precision therefore needs exactly this many additional independent binary linear reads (a basis of the kernel, extended to the whole input), before imposing endpoint promises. This is a Smith-rank refinement of the discontinuity between q=0 and q=1.

## Optimal strong-spine query bank at q=1
Use Euler's strong-spine promise, with I=m-2>=1 interior bits and the two endpoint bits fixed. Contract the two known endpoint sites into one anchor, retaining parallel edges if both are queried. Interior pair answers are differences mod 3 of bits. For any two words, their difference has levels -1,0,+1; an edge is unchanged exactly when its endpoints lie at the same level. Hence the answer-code minimum distance is the minimum cut of a nonempty interior subset, including the full interior. Lower bound follows by taking any level away from zero; upper bound by choosing two words differing on exactly a cut S with a common sign. The entire named first row identifies the unknown word, by Euler's invertibility argument. This cut criterion therefore governs the full named register, not only H.

For target distance k=2t+e+1 (t substitutions,e known erasures), distinct pair queries:
* k=1: optimum I.
* 2<=k<=I: optimum ceil(k(I+1)/2).
* k=I+1: optimum binom(I,2)+2I.
* k>I+1 impossible.

For the middle line, every interior and the contracted anchor have degree at least k, proving the lower bound by handshaking. A standard k-connected Harary graph on I+1 vertices realizes the bound; assign each of its anchor edges to either actual endpoint. Its edge connectivity is at least k. The k=1 tree case is immediate. At k=I+1 every interior must meet every other interior and both endpoints, giving the last line. That full bank has cut |S|(I+2-|S|)>=I+1 for all interior S. End-end queries convey nothing. This improves the sufficient separate interior-plus-anchor construction: one can share the degree budget before deploying the queries. For example I=4,k=2 one 5-cycle with the contracted anchor uses only five queries.

These are observer/recovery theorems, not a proof of Gilbreath or an assertion about prime-selected signs.
