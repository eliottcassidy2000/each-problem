# Exact forgetting of true-twin marks in labelled Eulerian graphs

This advances the [signed Eulerian Burnside law](https://github.com/eliottcassidy2000/each-problem/commit/690a3971a21e3f055bdc173f8cde6e8edf192458) by removing the multiplicity of marked adjacent twin pairs. It treats **labelled** graphs; it does not count all unlabelled non-Royle-even classes.

Two vertices are true twins if their closed neighborhoods coincide. Equality of closed neighborhoods is an equivalence relation. Each block is a clique and every between-block contact is complete or empty. A true twin transposition reverses the internal edge and contributes odd orientation-reversal parity. Consequently absence of true twins is necessary, not sufficient, for Eulerian Royle-even graphs.

## Exact block count

For a prescribed set partition pi of n vertices into c blocks with sizes s_i, let G_pi be the Eulerian graphs for which pi refines the true-twin partition. They are precisely the quotient contact graphs Q with
s_i-1 + sum_{j adjacent i} s_j = 0 mod 2
for every block i. Let o be the number of odd-size blocks and e=c-o. If o=0 no graph exists: every degree has odd internal contribution and even external contributions. Otherwise the induced graph on the o odd blocks must be Eulerian, each even block chooses an odd-sized neighborhood of odd blocks, and all even-even edges are free. Thus
|G_pi|=2^(binom(o-1,2)+e(o-1)+binom(e,2))=2^binom(c-1,2).
Only the number of blocks matters, provided at least one has odd size. This independently specializes the marked clique-block contraction to an arbitrary partition including singleton blocks.

## Forgetting all marks by partition Möbius inversion

Write L_n for the count of labelled Eulerian graphs with no true twins. For every G, sum the partition-lattice Mobius function mu(0,pi) over partitions refining the true-twin partition of G. The sum is one exactly when every twin class is singleton and zero otherwise. Here mu(0,pi)=prod_i (-1)^(s_i-1)(s_i-1)!. Hence summing over integer partitions lambda of n,
L_n = sum_{lambda with an odd part} (-1)^(n-c) (n!/z_lambda) 2^binom(c-1,2),
where z_lambda=prod_a a^(m_a)m_a!. This is exact inclusion-exclusion over all overlap clusters, not just disjoint twin pairs.

The signed first-kind Stirling number s(n,c) sums those signed weights over all size partitions. Removing the all-even parts yields an O(n^2) arithmetic recurrence using s(n,c)=s(n-1,c-1)-(n-1)s(n-1,c). In detail
L_n = sum_{c=1}^n 2^binom(c-1,2) [s(n,c) - 1_(n even) (-1)^(n/2) (n!/(n/2)!) 2^(-c) s(n/2,c)],
with s(m,c)=0 if c>m. Equivalently the formal EGF L(x) is
sum_{c>=1} [2^binom(c-1,2)/c!] ((log(1+x))^c - (log(1-x^2)/2)^c).
No analytic convergence is claimed.

## Replay

Columns n, total labelled Eulerian, true-twin-free, at least one true-twin pair:
```
1 1 1 0
2 1 1 0
3 2 1 1
4 8 4 4
5 64 28 36
6 1024 508 516
7 32768 18788 13980
8 2097152 1421952 675200
9 268435456 207249896 61185560
10 68719476736 58206567104 10512909632
11 35184372088832 31725488477648 3458883611184
12 36028797018963968 33830818159948544 2197978859015424
13 73786976294838206464 71068681534173472576 2718294760664733888
14 302231454903657293676544 295648155633334048844544 6583299270323244832000
```
Independently enumerated every binary graph through n=6, tested zero boundary and equality of closed-neighborhood masks, and obtained the same counts. Independently signed-Stirling recurrence agreed with the partition sum through n=14.

```python
from math import factorial,comb
s=[[1]]
for n in range(1,15):
    prev=s[-1]
    s.append([0]+[prev[c-1]-(n-1)*(prev[c] if c<n else 0)
                  for c in range(1,n+1)])
def L(n):
    answer=0
    for c in range(1,n+1):
        removed=0
        if n%2==0 and c<=n//2:
            m=n//2
            removed=(-1)**m*(factorial(n)//factorial(m))*s[m][c]//2**c
        answer+=2**comb(c-1,2)*(s[n][c]-removed)
    return answer
for n in range(1,15):
    total=2**comb(n-1,2)
    print(n,total,L(n),total-L(n))
```

## Scope and archive bridges

[Overlap graph logarithms](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) retain connected overlap clusters; here transitive closures turn pair marks into clique partitions. [Local replacement barriers](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) separate actual contacts from their aggregate. [Odd/even landscape failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) suggests checking the all-even exceptional partition rather than treating parity as a smooth count. Peer [signed overlap weight](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) uses a logarithmic connected cluster expansion; the present inversion is over the partition lattice.

The remaining problem is counting true-twin-free **unlabelled** Eulerian classes with odd orientation-reversing automorphisms of higher support. This is not implied by the labeled formula. The distinction is real: the degree-even cycle C5 has no adjacent twins and its reflections reverse an odd number of oriented cycle edges. Thus even the exact twin-free count does not equal the Royle-even intersection.
