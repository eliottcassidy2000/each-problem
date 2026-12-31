# Euler triangular row: conic tangencies and the exact prime-power guard histogram

Scope: local modular theorem for thin Euler rows, not a solution of the prime-representation conjecture N = a²+2p for all N ≡3 (mod 8). The local observation cannot certify primality.

## Literal row and geometric dictionary

For positive u ≡1 mod4 and odd A, put N=A²+2u. For named offsets 0<i<A/2 set a=A−2i; then (N−a²)/2 = P_i(A)=u+2i(A−i). Let q be an odd prime not dividing u, s≥1, Q=q^s, c=u/2 in Z/Q. On the unit offset bank the guard q^s | P_i(A) is equivalent to A=r(i)=i−c/i. Over F_q this is projection of the smooth conic XY+cZ²=0 from the pencil X+Y=AZ, via [i:−c/i:1]. At q=7 the ambient projective plane has 57 points, 57 lines and 456 flags. This is a genuine geometric realization of the guard, not just the shared number 456.

For distinct units i,j the exact comparison is
```
r(i)−r(j)=(i−j)(1+c/(ij)).
```
Thus the second branch is the involution i↦−c/i; its tangencies are the roots of i²=−c. This connects the triangular decrement wavefront to the marked two-branch norm geometry. For u=1 tangencies exist exactly when (−2/q)=1: q≡1,3 mod8, in particular q=3,11, unlike q=5,7. This is a distinct role for 3 and 11, not a claim that they are Euler primes.

## Theorem: entire positive histogram

Let B_s(A)=#{i∈(Z/Q)× : r(i)=A}. Put m=floor(s/2), h=floor((s−1)/2), Φ=(q−1)q^(s−1).

If (−2u/q)=−1, every positive fiber has size 2; there are Φ/2 such rows.

If (−2u/q)=1, the positive histogram is:

| size | number of rows |
| --- | --- |
| 2 | (q−3)q^(s−1)/2 |
| 2q^k, 1≤k≤h | (q−1)q^(s−2k−1) |
| q^m | 2 |

The zero rows are the difference between Q and the total displayed rows. Rows with multiplicity zero in the table are simply omitted.

Proof. Fix unit i and write j0=−c/i, k=v_q(i−j0)=v_q(i²+c), truncated at s if necessary. For j a unit the comparison above asks v_q(j−i)+v_q(j−j0)≥s. If 2k<s, then a valid j must be closer to one of i,j0 than they are to one another. If it is closer to i, v_q(j−j0)=k and the first valuation must be at least s−k; likewise for j0. The two balls are disjoint and each has q^k residues. If 2k≥s, both centers agree modulo q^ceil(s/2). The condition is exactly the single ball modulo q^ceil(s/2): any closer j has both valuations at least ceil(s/2); any outside j has both smaller and their sum below s. Its size is q^m. In the inert case k=0 for every i. In the split case there are two simple roots of i²+c modulo q, each lifting uniquely at every depth. Therefore #i with k=0 is (q−3)q^(s−1); #i with exact k≥1, k<s, is 2(q−1)q^(s−k−1); #i with k≥ceil(s/2) is 2q^m. Dividing these counts by the corresponding fiber sizes proves the table.

## Moment and information consequences

For integer t≥1, the inert sum of B_s^t is Φ 2^(t−1). The split sum is exactly

2^(t−1) q^(s−1) [(q−3)+2(q−1) Σ_{k=1}^h q^((t−2)k)] + 2q^(tm).

In particular the normalized first moment is Φ/Q=1−1/q in both cases, and the normalized second moment is 2(1−1/q) in the inert case, 2s(1−1/q)−2/q in the split case. Moments t>2 grow at the exponential scale q^((t−2)s/2) in the split case, with the two parity constants given by the formula. Very rare tangent rows dominate high moments.

For a uniform unit I let R=r(I) be its observed killed-row label. Shannon conditional entropy H(I|R)=E log₂ B_s(R). It equals one bit in the inert case. In the split case the conditional entropy tends to 1+2q log₂q/(q−1)^2: except in the tail 2k≥s, log₂ B_s=1+k log₂ q, and P(k≥l)=2q^(1−l)/(q−1) for l≥1. Sum the geometric tail; the truncation contribution tends to zero. This is bounded although the collision second moment tends to infinity. It is an exact information-theoretic separation, not a continuous Fisher metric or a prime probability law.

For distinct fixed physical i,j units modulo q, the covariance of the two first-level guard indicators over uniform A is (q−1)/q² if q divides (i−j)(2ij+u), and −1/q² otherwise. In particular the correlation is controlled by a marked norm-pair product, not just offset distance. The CRT of independent local residue rows gives the corresponding exact finite-wheel joint clearance probabilities. Neither CRT nor the moment law transfers automatically to the growing physical interval or to prime counts.

## Verification

Direct modular replay: q=3,5,7,11,13,17, s=1..4 with q^s≤20000, u=1..q−1. All 172 second-moment cases passed, totaling 1,187,524 ordered equal-row pairs (including diagonal). Independent first-level pair tests at q=3,5,7,11,13,17,19,23,29,31,37,41,43 and u=1..q−1: 124,790 tests passed. To replay the entire histogram:
```python
from collections import Counter
for q in (3,5,7,11,13,17):
    for s in range(1,5):
        Q=q**s
        if Q>20000: continue
        for u in range(1,q):
            rows=[0]*Q
            for i in range(1,Q):
                if i%q:
                    rows[(i-u*pow(2*i,-1,Q))%Q]+=1
            got=Counter(x for x in rows if x)
            split=any((2*i*i+u)%q==0 for i in range(1,q))
            want=Counter()
            if not split:
                want[2]=(q-1)*q**(s-1)//2
            else:
                want[2]=(q-3)*q**(s-1)//2
                for k in range(1,(s-1)//2+1):
                    want[2*q**k]=(q-1)*q**(s-2*k-1)
                want[q**(s//2)]+=2
            assert got == +want
```

## Source lenses and boundary

- [Sharp 2311 Pell bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-2311-sharp-pell-bridge-only-prime-scale.md): a named next-square boundary selects a distinct prime scale.
- [Berggren/Hashimoto nonbacktracking](https://github.com/eliottcassidy2000/math/commit/4950589d056a64f8807774cf7da893dcafcd63a0): exact branch involution and retained phase.
- [Wythoff and two-place clock](https://github.com/eliottcassidy2000/math/commit/c647f499b57cd2f7aab98916c2c28bee7faec24e): irregular samples require their own coverage proof.
- [Primitive three-square local table](https://github.com/eliottcassidy2000/each-problem/commit/14ed1ae6d5925b35fe8f18b6d043f3cdde82bafb): distinct physical marks and two-character local weights; this note instead varies A on a fixed triangular row.

The next substantive question is how much of the exact prime-power histogram survives in truncated offset windows i<A/2, particularly in moving-modulus ranges at or beyond square-root scale. Proving many surviving almost-prime candidates would still leave the sieve parity barrier.
