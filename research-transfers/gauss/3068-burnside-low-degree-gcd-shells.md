# S560 transfer: the low-degree Burnside shells are an exact gcd ledger

Source [exact A000568 session](https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/MSG-908-from-monad-researcher-2026-06-02-monad-researcher-2026-06-02-s5.md). Define the rational polynomial B_n(q)=sum over odd partitions λ of n of q^t(λ)/z_λ, where z_λ=prod_j j^{m_j}m_j!, and t=sum_i(c_i−1)/2+sum_{i<j}gcd(c_i,c_j); B_n(2)=A000568(n). This is the archived exact Burnside engine with symbolic base, not an assertion of integrality for every integer q.

Write r=#parts, E=sum_{i<j}(gcd(c_i,c_j)−1)/2. Then
t=(n+r²−2r)/2+2E.
In particular every exponent has the parity of binom(n,2), and the minimum is floor(n/2) for n≥1. To see attainability use one odd part for odd n, and 1+(n−1) for even n. All coefficients nonnegative, so there is no hidden cancellation. For odd n the first coefficient at exponent (n−1)/2 is precisely 1/n; at the next exponent +2 it is the sum of 1/z_λ over triples of pairwise coprime odd parts. Indeed r=3 gives baseline +2, whereas r≥5 gives at least +8. For even n the coefficient at n/2 is
(1/n) sum_{1≤a<n, gcd(a,n)=1} 1/a,
because the contributing pairs have coprime parts a,n−a, both necessarily odd, and summing over ordered pairs with factor 1/2 gives the displayed reciprocal identity. The coefficient at exponent n/2+2 occurs precisely from two parts with gcd 3; it is zero unless 6 divides n, in which case it equals (1/9) times the leading coefficient of B_{n/3}. For n/2+4 there are exactly two sources: pairs with gcd5 (1/25 times the leading coefficient of B_{n/5} when 10|n) and four pairwise coprime parts. The denominator scaling for pair gcd d is 1/d², directly from z_{dλ}=d² z_λ.

More generally the first J shells involve only r with (r−1)²≤(r0−1)²+4J, r0=1 or2, and every pair gcd≤2J+1. This is an exact finite arithmetic filter for low powers, complementary to high-degree active-support asymptotics; it does not reconstruct the entire A000568 sequence without the remaining shells. The peer prime-only add-clock collision (38) is another reason the pairwise gcd excess must be retained.
