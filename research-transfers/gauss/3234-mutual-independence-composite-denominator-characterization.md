# Transfer 3234: pairwise independence is full independence for integer danger combs

Source [S27](https://github.com/eliottcassidy2000/math/commit/6d5125c495a08c36a64addbf8bebdbe039c0a077), full mutual independence as sufficient hypothesis. Let D_v={t in R/Z: ||vt||<1/(2q)}, q≥2 integer. Marginal 1/q. For a,b with coprime reductions u,v, covariance is
[B2({(u−v)/(2q)})−B2({(u+v)/(2q)})]/(uv), B2(x)=x²−x+1/6.
Fourier coefficient of the base centered indicator at n≠0 is sin(πn/q)/(πn). Matching frequencies gives n=vj,m=−uj; product-to-sum and absolutely convergent Bernoulli Fourier series give the formula. B2 is symmetric and strictly decreasing on [0,1/2]. Thus covariance zero iff u−v≡±(u+v) mod2q, equivalently q|u or q|v.

Theorem: a finite bank is mutually independent iff pairwise independent iff speeds admit one common order in which for every prime p|q every consecutive pair has p-valuation increase at least v_p(q). Necessity: independence of each pair requires q dividing one reduced speed; hence all prime valuations increase by the stated amount in the same direction. Sort by any p. Sufficiency: consider every nonempty subset's product of centered indicators, approximated by bounded Fejér polynomials. Each nonzero Fourier frequency index n_i is not divisible by q. If Σ n_i v_i=0 then choosing the earliest speed forces for every p|q that p^v_p(q)|n_i, since others have that extra p-valuation. Contradiction. Thus every mixed centered moment vanishes, by dominated convergence; expanding indicators/complements proves mutual independence. Prime q: distinct p-valuations exactly. Composite q=12: common order increasing v2 by≥2 and v3 by≥1. Huge spread alone is not independence.

Exact replay 3300 pairs:
    from math import gcd
    for q in range(2,13):
     for a in range(1,26):
      for b in range(a+1,26):
       g=gcd(a,b); u=a//g; v=b//g; L=2*q*u*v
       def ok(s,j):
        R=s*(2*j+1)%(2*L)
        return q*min(R,2*L-R)<L
       ct=sum(ok(u,j) and ok(v,j) for j in range(L))
       r=(u-v)%(2*q); s=(u+v)%(2*q)
       D=r*r-s*s-2*q*(r-s)
       assert ct*4*q*q*u*v==L*(4*u*v+D)

All pass in direct integer JS replay. This is exact arithmetic characterization of the independent sector, not general LRC.