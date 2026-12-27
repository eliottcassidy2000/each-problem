# Two consecutive dense images: one-zero obstruction at every length

Let T(x)=x/2 on even x and (3x+1)/2 on odd x, and a=log_2(3). Suppose a nonrepeating positive orbit has a parity tape that is a fixed point of a binary q-uniform morphism sigma (q>=2) with odd density p. Any repeated source factor of length ell at i<j forces ell <= (ap-1)j: applying sigma^k yields identical parity factors of length ell*q^k at i*q^k and j*q^k. The two distinct positive states agree modulo 2^(ell*q^k); both are bounded by 2^((ap-1)j*q^k+o(q^k)), from summation of the log-height increments (the error per step tends to zero because a nonrepeating positive orbit tends to infinity). If ap-1<0, the orbit is already impossible. The weaker universal gate ell <= (a-1)j uses the maximum possible growth.

Testing the universal gate on all binary prefixes of length five leaves 01100 and 10011 (test all i<j and 1<=ell<=5-j). The repeat of the opposite letter at i=1,j=2 implies ap-1>=1/2. Let b=#ones in sigma(0) and d=#zeros in sigma(1). For b,d>0 the substitution frequency is p=b/(b+d), so b/d>=1.5/(a-1.5)>300/17 (using a<317/200). In particular b>=18 for d=1 and b>=36 for d=2. The cases b=0 or d=0 are excluded because the corresponding self-constant image gives arbitrary constant factors of length q^k beginning at source index 0 or 1 times q^k (the first two letters differ). Repeating within such a factor violates the universal gate. A constant fixed tape also violates the gate.

## One-zero repeated image

Suppose the opposite-letter image, repeated at q and 2q, has just one zero at offset r (0<=r<q). Set lambda=ap-1. The initial r ones and the q-1 ones between the two zeros imply
r-1 <= lambda(q+1),   q-2 <= lambda(q+r+2).
Compare two factors shifted by one within each run (the first inequality is trivial when r<=1). Consequently for t=q-2,
t <= lambda[t+5+lambda(t+3)].

If p <= (q-3)/(q-2), then lambda < A-B/t, A=117/200, B=317/200, since 2^317>3^200. For t>=3 the difference of the left and right sides is bounded below by
t(1-A-A^2)+ B(1+2A)-5A-3A^2 +(5B+6AB-2B^2)/t.
(The discarded last term is -3B^2/t^2 >= -B^2/t.) The exact coefficients are 0.072775, -0.512225, 8.4639. AM-GM gives a lower bound >1, contradiction.

A tape starting 0 has initial 01100 and hence b<=q-3. If d=1 then p<= (q-3)/(q-2), so every such fixed morphism is excluded, at every q.

## All binary fixed substitutions through q=37

q<=17 is excluded by density. 18<=q<=35 forces d=1 and a starting 0 (starting 1 would require two zeros in sigma(1)). At q=36,37, starting 0 still forces d=1 since b<=q-3. Starting 1 requires d>=2, thus d=2 and b>=36. The repeated sigma(0) has at most one zero. If exactly one, p<=(q-1)/(q+1)<=(q-3)/(q-2), so the theorem applies. If none, the two consecutive all-one blocks yield a repeat of length 2q-1 at later start q+1, contradicting the universal gate.

This excludes all binary uniform fixed-point substitutions of lengths 2 through 37, not arbitrary automatic tapes or general Collatz divergence. Multiple-zero repeated blocks at larger q remain open.

Archive connections: [prior single-lane obstruction](https://github.com/eliottcassidy2000/each-problem/commit/01543cf70c1d69fa1eb8977251c72302c744deb1), [finite additive flux](https://github.com/eliottcassidy2000/each-problem/commit/5318dd11642aa26ac50373f62a1cdc5e40bf5ee4), [Gilbreath prefix states](https://github.com/eliottcassidy2000/math/commit/f90281715d0a023daaef6fc133b91df5eb0cb3ca), [projective Ferrers valuation trees](https://github.com/eliottcassidy2000/math/commit/9fcddae296c5c7725a8b83e6c184bdb90aa42cb8), and [near-log Zeckendorf carries](https://github.com/eliottcassidy2000/math/commit/bf0ae85d4da616168df8b6a637400967b8cca449). The transferable mechanism is the marked start and exact repeated-prefix length, not a universal prime or Collatz theorem.
