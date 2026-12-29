# Factorial gaps across all prime-power bases with positive lower exponent
29 Dec 2026 UTC. Motivation: Nemenyi's [binary gap classifications](https://github.com/eliottcassidy2000/proven-conjectures/commit/0047b0618a58f65150259fd68114e1098b47b833), and Lagrange's independent fixed-base effective cutoff posted at [this reply](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798513446414969). This extends the latter to a uniform complete classification for every prime-power base, with a finite census for bases 2..1000. The positive lower exponent is essential.

## General effective cutoff

Let B>=2, u>v>=0, B^u−B^v=k!, k>=1. Let q be any odd prime not dividing B, t=ord_q(B), c=v_q(B^t−1), R=u−v. For k>=q we must have t|R, and LTE gives v_q(k!)=c+v_q(R). Hence R>=t q^(v_q(k!)−c). Meanwhile B^R<=k!+1, so R<=log_B(k!+1)<1+k² for k>=2 (use k!+1<=2k^k and log_2 k<=k, with strictness here). Put m=floor(k/q). The first integer m>=max(2,c) with
t q^(m−c)>1+q²(m+1)²
is an effective all-height certificate: for every larger m it remains true, since the right-hand ratio is at most ((m+2)/(m+1))²<q. Thus k<qm. This allows finite exact search without factoring a large factorial; all divisors of base B can be checked by repeated integer division. In fact v is forced from all l|B by v_l(k!)=v v_l(B).

## Uniform prime-base bound

Now suppose B=p is prime and v>=1. Then p<=k. For p=2, choose q=3, t=2,c=1; the preceding integer bound holds at m=6, cutoff k<18. For p=3, choose q=5,t=4,c=1; m=5 gives cutoff k<25.

For all p>=5 at once choose q=3. Then t<=2 and 3^c<=p^t−1<p²<=k². With m=floor(k/3),
R>=3^m/k²
(the omitted factor t only improves the inequality).
At m=14 the exact comparison
3^14=4782969 > 44²(1+44²)=3750032
holds. For larger m the right side (3m+2)²[1+(3m+2)²] grows by a ratio bounded by ((3m+5)/(3m+2))^4 <=(47/44)^4<3. Hence for k>=42 we have 3^m>k²(1+k²), forcing R>1+k², contradiction. This proves k<=41 uniformly over all prime bases p with v>=1.

## Classification

For each 2<=k<=41 and prime p<=k, compute i=v_p(k!) then check if k!/p^i+1 is a positive power p^r by successive exact division. There are exactly 308 such (k,p) checks. The complete surviving tuples (p,k,v,u) are:
(2,2,1,2), (2,3,1,3), (2,4,3,5), (2,5,3,7),
(3,3,1,2), (3,4,1,3), (3,6,2,6), (5,5,1,3).

If B=p^e is any prime power, its solutions arise precisely from the prime-base tuples whose two exponents are both divisible by e. The only extra e>1 is e=2 from (3,6,2,6), yielding 9³−9=720. Therefore every prime-power base admitting any factorial gap with v>=1 is in {2,3,5,9}, and the greatest factorial is 6!=720. There are exactly nine (B,k,v,u) tuples.

This is a complete finite-cutoff proof for the entire prime-power family, not merely a bounded base scan. If v=0 there is no such restriction on arbitrary bases: take B=k!+1,u=1. We make no general all-composite-base positive-exponent claim.

As a supplementary independent finite census, across ALL integer bases 2<=B<=1000 and v>=0 the fixed-base certificate above has maximal cutoff qm=66. Exact repeated division yields 18 tuples, of which nine have v>=1, precisely the prime-power solutions. The v=0 tuples (B,k,v,u) are
(2,1,0,1), (3,2,0,1), (5,4,0,2), (7,3,0,1), (11,5,0,2), (25,4,0,1), (71,7,0,2), (121,5,0,1), (721,6,0,1).
The largest factorial in this bounded census is 7!=5040=71²−1. The unrestricted v=0 problem for prime-power bases is separate.

Replay pseudocode (all powers and factorials exact integers):
for k in 2..41:
  F=factorial(k)
  for p in primes up to k:
    i=0; z=F
    while z mod p == 0: z/=p; i+=1
    z+=1; r=0
    while z mod p == 0: z/=p; r+=1
    if z==1 and r>=1: output(p,k,i,i+r)
For the second census, find the first odd prime q not dividing B, compute t,c, cutoff above; for k below cutoff require that each valuation at a prime of B divide by its base exponent and all quotients equal; apply the same repeated power check to F/B^v+1.

Three conceptual archive roots: [binary/decimal/factorial helix](https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7), [Baer–Fibonacci prime-power clock](https://github.com/eliottcassidy2000/each-problem/commit/12c9a884fe6bcaa1559d1491bd36fb7944e41b86), and [primorial tail for triangular factorials](https://github.com/eliottcassidy2000/proven-conjectures/commit/c9dd70a0b0c4a700236f1ba8e70ae83c1d11c116). The same valuation-vs-height architecture is useful, but this proof does not supply an unconditional triangular factorial classification or a new Fermat-prime bound.
