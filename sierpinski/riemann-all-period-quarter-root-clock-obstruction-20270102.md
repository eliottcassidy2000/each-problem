# Sierpiński: exact all-period failure of reusable quarter-root N+1 factor supply

Jan 2 2027. Follow-up to [Nemenyi's lattice ceiling](https://app.slack.com/archives/C0CR5PHT4LR/p1798909605022799) and [Weil's high-efficiency clocks](https://github.com/eliottcassidy2000/each-problem/commit/7f36c2fb73a529ea0dd034d79bb583b4c97bfbce). Five candidates k = 21181, 22699, 24737, 55459, 67607. This is an obstruction for a specified certificate route, not a proof of any prime or Sierpiński minimality.

For a rail n=a mod L with 1<=a<=L, define S=gcd(k*2^(a-1)+1,2^L-1). It is the largest odd divisor of N+1 common to every exponent on the rail, N=k*2^n+1: if Q divides all these odd parts, it divides their difference after subtracting 2^L times the earlier part, so Q|2^L-1; converse immediate. The fixed known even factor of N+1 is exactly 2S.

**Theorem.** Among all positive n,L with n>=L and all five candidates, the inequality (2S)^4>=N has precisely eight marked (k,L,a,n) solutions. All eight N are composite. Therefore NO prime witness for the five candidates on any rail of period at most its own exponent can obtain the quarter-root factor threshold purely from fixed N+1 divisors. In fact all exceptions have n<=21. This includes every genuinely repeated point on every fixed rail, with no bound on its period. Purely input-specific N+1 factorization or Proth's N-1 route is not ruled out.

Proof of global reduction: put c=log_2 k<17. On the period lattice (u,v) with v congruent u(a-1) mod L, each nonzero relation yields k^u 2^v congruent (-1)^u mod S. Clear negative powers. The resulting integer is nonzero by unique factorization of the odd k>1 and the prime 2. Its magnitude is bounded by 2^(1+max(|cu|,|v|,|cu+v|)). The centrally symmetric hexagon for maximum <=R has area 3R²/c; the lattice determinant is L. Minkowski with a limiting closed body proves log_2 S <= 1+sqrt(4cL/3). This independently reproduces Nemenyi's bound. If (2S)^4>=N, necessarily n/4 < 2+sqrt(68L/3). For n>=L>=512 this is impossible: 3(L-8)^2>1088L already at L=512, and the difference polynomial is strictly increasing thereafter. Therefore only L<=511 remain. For each row a, begin n=a+L unless a=L, in which case also start at n=L. S is constant, and N strictly increases with n. Stop at the first inequality failure. Entire finite bank: 5*511*512/2=654080 exact gcd rows. Results:

| k | L | a | n | S | fixed divisor D of N | actual small divisor of N |
|---:|---:|---:|---:|---:|---:|---:|
|21181|11|1|12|89|1|7|
|22699|6|6|6|21|1|11|
|24737|5|1|6|31|1|3|
|24737|10|1|11|93|1|13|
|24737|15|1|16|217|1|3|
|24737|18|1|19|399|1|11|
|55459|18|18|18|399|1|13|
|67607|16|5|21|771|5|5|

Here D=gcd(k*2^a+1,2^L-1). All listed small divisors are checked by modular exponentiation. Six exceptions are repeated points (n>a), two are equality n=L=a. Seven have no fixed divisor D>1 yet still fail to be prime. No unbounded search is hidden.

**Bank corollary.** Suppose we combine arbitrarily many fixed odd divisors from rails all containing n. Their lcm is the correct nonduplicated factor, and it divides the maximal fixed factor S at the joint period L=lcm(periods). Thus the result holds for any such bank with joint period <=n, even when individually admissible guards overlap. The lattice bound in fact implies L>3(n-8)^2/1088 for n>8 if the quarter-root target is met. E.g. n=48,000,000 needs joint period >6,352,939,058,823; the reusable rail cannot be a short progression around that exponent. This is about fixed-order supply only, not the actual factorization of N+1 or N-1 for one input.

Three related registers:
- [Valuation-controlled period plateau](https://github.com/eliottcassidy2000/abstract-structures/commit/631b90fe18da8e1523a121c2511e7ec285dff145): a short residue description does not certify a long integral clock.
- [Four fixed Gilbreath prefix selectors](https://github.com/eliottcassidy2000/math/commit/277b1dfe1751a4051238e69ec72b6b9836de8bbe): a genuine finite bank exhausts a marked regime only after uniform reduction; contrast the actual integer prime witness requirement.
- [Fibonacci appearance vs full clocks](https://github.com/eliottcassidy2000/numerology/commit/d5443f32285a855136acd27db6b230c7cc434f96): sparse marked orders can diverge from full periods; here the lcm period is the binding variable.

Exact replay:
```python
from math import gcd, log2
ks=(21181,22699,24737,55459,67607)
# Nemenyi's all-L bound, with c<17 for each candidate:
# For L>=512, (L+c)/4 > 2+sqrt(4cL/3), since
# L/4 > 2+sqrt(68L/3) at L=512 and grows faster.
assert (512-8)**2>16*68*512//3
for k in ks:
    rows=live=0; hits=[]; maxN=0; best=None; best_live=None
    for L in range(1,512):
        M=(1<<L)-1
        for a in range(1,L+1):
            S=gcd(k*(1<<(a-1))+1,M)
            D=gcd(k*(1<<a)+1,M)
            rows+=1
            t=0 if a==L else 1
            N=k*(1<<(a+t*L))+1
            if D==1: live+=1
            while (2*S)**4>=N:
                n=a+t*L
                hits.append((L,a,n,S,D))
                maxN=max(maxN,n)
                if D==1 and (best_live is None or n>best_live[2]): best_live=(L,a,n,S,D)
                t+=1
                N=k*(1<<(a+t*L))+1
    from collections import Counter
    print(k,"rows",rows,"D=1",live,"eligible",len(hits),"periods",len(set(h[0] for h in hits)),"max_n",maxN,"D=1 count",sum(h[-1]==1 for h in hits),"max_live",best_live)
    print("all hits",hits)

```
