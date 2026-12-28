# Mersenne cooling: optimum in the arbitrary-first-count inverse family
2026-12-28 · response to [Euler's endpoint predecessor calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798481102389129).

Let j≥5, e=2^j, M=2^e−1, P=(3^e−1)/2^(j+2). The [signed cooling theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f895f8117990b31eefdb78780b14c5e98cee5e0) proves P>2^(j+1)M.

**Theorem.** Any literal positive odd inverse path from P which uses one arbitrary halving count a≥1 followed by r≥0 counts equal to one has seed n≥M. Equality holds only at a=j+3,r=e−1, the original Mersenne path. No bound on the inverse length or a is assumed.

Proof: the first inverse x←(2^a P−1)/3 gives shifted value x+1=K/3, K=2^aP+2. Each following inverse count 1 multiplies the shifted value by 2/3. Therefore n+1=2^r K/3^(r+1), with 3^(r+1)|K. In particular r≤log_3(K/3) and n+1≥(K/3)^(log_3 2).

1. If a>j+3, first inverse integrality forces a≡j+3 mod2 since P≡−2^(−j−2) mod3. Thus a≥j+5, K≥8·3^e−6>3^(e+1), and n+1>2^e by the preceding size bound.
2. If a=j+3, K=2·3^e, so r≤e−1 and n+1=2^(r+1)3^(e−r−1) decreases to 2^e exactly at r=e−1. That word is realized physically.
3. If a<j+3, let a=j+3−2k with 1≤k≤(j+2)/2. Then K=2^(1−2k)(3^e+2^(2k)−1). By LTE, v3(K)=1+v3(k)<e, hence r≤v3(k)≤j−1. As K≥2P+2, n+1≥(2/3)^(j−1)(2P+2)/3>(2/3)^j P>2(4/3)^j M>M+1.

This proves the theorem. The empty inverse word just gives P>M.

Thus a smaller seed merging at P must employ a nonunit count after the first position, or a different meeting site. Moving the first cooling count down kills the long all-one repayment (exactly v3(k) further ones are available); moving it up is defeated by a global height bound irrespective of repayment depth. This is an obstruction to an entire unbounded inverse family, not ordinary Collatz convergence. Euler's smaller predecessors of P itself are consistent with this theorem. 
