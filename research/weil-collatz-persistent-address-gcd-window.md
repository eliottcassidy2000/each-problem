# Signed Collatz table-address persistence across an entire window

Let epsilon=+1 or -1, u_i positive odd, u_(i+1)=(3u_i+epsilon)/2^(a_i) for a_i=v2(3u_i+epsilon). Set m_i=4u_i+epsilon, which is positive odd. Direct substitution gives 2^(a_i)m_(i+1)=3m_i+epsilon(2^(a_i)+1). For every finite consecutive window of r>=1 accelerated steps,
gcd(m_0,...,m_r)=gcd(m_0,2^(a_0)+1,...,2^(a_(r-1))+1).
This follows inductively since an odd divisor of m_0,...,m_i divides m_(i+1) iff it divides 2^(a_i)+1. Let g=gcd(a_0,...,a_(r-1)).
- If all a_i have the same 2-adic valuation, the window gcd is gcd(m_0,2^g+1).
- Otherwise the window gcd is 1.

Proof: for an odd prime power P dividing all the shifted powers, its order of 2 must be even and each a_i an odd multiple of half that order. Hence their valuations agree. In the common-valuation case all quotients a_i/g are odd, so 2^g+1 divides each shifted power. Conversely by the order criterion P divides 2^g+1. This proves exact prime-power equality, not merely equality of squarefree supports.

## Only 3 can be an eternal arithmetic passenger on an injective orbit
If a fixed odd d>1 divides every m_i, then 2^(a_i)=-1 mod d. If any a_i=1, d divides 3. Otherwise every a_i>=2 and, whenever u_i>1, u_(i+1)<u_i. Thus for an infinite injective positive orbit its entire-tail gcd divides 3. More generally, for d>3 with ord_d(2)=2h and 2^h=-1 mod d, every step retaining d has a_i>=h>=2. Set c=1/(2^h−3), rho=3/2^h. Then u_r−c <= rho^r(u_0−c) on a fully d-marked window, because u_(i+1)<= (3u_i+1)/2^h. If this window avoids the fixed state 1, all odd u_i>=3, giving
r <= log((u_0−c)/(3−c))/log(2^h/3).
For a divisor d of F_j, every nontrivial d has h=2^j by the exact dyadic order of 2 on each prime power dividing F_j. Thus for j>=1 the lifetime of that named divisor is at most logarithmic in the initial height, with strong rung-dependent discount.

This is a persistent-factor obstruction, not an eventual loss theorem for factors that can be reintroduced or a descent theorem for general Collatz trajectories. The exceptional passenger 3 may survive on the odd-valuation rail, where ascent is possible. The same formulas hold on the ghost negative sheet by reflection.
