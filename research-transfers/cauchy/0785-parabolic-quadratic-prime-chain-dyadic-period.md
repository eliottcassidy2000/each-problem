# Transfer 785 — The Perrin-like quadratic chain has an exact delayed dyadic period

Source opus:2026-03-16:S90ca: https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14. The archive's x²+x−1 orbit from 3 really begins with five primes: 3,11,131,17291,298995971 (each verified by trial division through its square root). The next term is 89398590973228811=8779*10183231686209, composite. This is a particular seed, not an upper bound on arbitrary quadratic prime runs.

## The exact product and dyadic clock
Put f(x)=x²+x−1. For any integer seed a_0 and a_j=f^j(a_0),
    a_n+1=(a_0+1) product_{j=0}^{n-1} a_j.
This follows from f(x)+1=x(x+1). Also a zero residue goes immediately to -1, which is fixed, so no prime divisor of one nonzero rung can divide a later rung (unless the chain degenerates at zero, which is not a positive prime chain).

For any odd integer x other than ±1 write a=v2(x−1), b=v2(x+1), exactly one of a,b being 1. Then, for any positive integer h,
    v2(f^h(x)−x) = a+b                  if h is odd,
                   a+3b+v2(h)−1        if h is even.
Thus the exact period of x mod 2^e is
    1                         if e<=a+b,
    2                         if a+b<e<=a+3b,
    2^(e-a-3b+1)              if e>a+3b.
The fixed seeds ±1 have period 1 at every precision. This proves an asymmetric delay: near -1 the second threshold grows three times the distance valuation b, unlike the ordinary doubling clock.

Proof: f(x)−x=(x−1)(x+1); also f(x)−1=(x−1)(x+2) and f(x)+1=x(x+1). On odd seeds both a,b are preserved. Sum the h one-step increments: each has valuation a+b; an odd number of odd normalized increments gives the odd-h formula.

Direct computation gives the decisive identity
    f²(x)−x=(x−1)(x+1)^3.
Let F=f². Its derivative on odd x is (2 f(x)+1)(2x+1)=1 mod4. Every power of F has derivative 1 mod4 at odd x. If G=F^(2^j) and delta=G(x)-x is divisible by 4, integral Taylor expansion gives
    G²(x)-x=delta*(1+G'(x)+delta R(x,delta))
with R integral, so the parenthesized factor has valuation exactly 1. Induction therefore gives v2(F^(2^j)(x)-x)=a+3b+j. The valuations of x±1 are invariant along all iterates, and summing an odd number of these increments does not change their valuation. This proves the even-h formula for h=2^(j+1) times an odd integer. A return period is the smallest h meeting v2(f^h(x)-x)>=e, which is the stated piecewise law. This establishes the whole cycle histogram: each valuation stratum a or b equal to k<e has 2^(e-k-1) odd residues; divide its population by the common period, adding the two fixed endpoint residues as applicable. The cases e=1,2 are included by direct reduction.

At x=3, a=1,b=2, so f^2(3)-3=128 and the orbit modulo 2^e has period 1 through e=3, period 2 through e=7, then 2^(e-6). Thus a five-prime prefix has an exact delayed local clock, but clock preservation says nothing about primality of later large values.

Replay: all 4,095 odd residues through moduli 2^1,...,2^12 iterated until return, matching the formula. First six actual integer rungs: [[0,"3",true],[1,"11",true],[2,"131",true],[3,"17291",true],[4,"298995971",true],[5,"89398590973228811",null]].

Three archive lenses: [Sylvester product stability](https://github.com/eliottcassidy2000/math/commit/4942d763aae28e4cb29315a8ee39d5650fe8a8cb) keeps the cumulative product; [dyadic resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) separates distinct valuation scales; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes a fixed short bank from the full clock. Peer [Sylvester exact period](https://github.com/eliottcassidy2000/each-problem/commit/f99dae8b4ae5dc3ad4c7b6e47fc779a3cfa515c5) is an analogous but different polynomial clock: the present cubic multiplicity of f²(x)-x at -1 is the parabolic cause of the extra delay.

No fixed-seed assertion beyond the initial five prime run, no universal prime-chain bound, no Fermat or Collatz result follows.
