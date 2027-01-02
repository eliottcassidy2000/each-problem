# Explicit square-root additive quarter fence for composite Proth terms

For odd noncube k>=3 let L=ceil(log2 k). For every n>=1000(L+1), if N=k*2^n+1 is composite, then every prime factor p of N has h=v2(p-1) satisfying

    h <= n/4 + [2L+4+sqrt(L(n+4)/2)]/4.

This makes the asymptotic quarter limit EFFECTIVE, using a growing integer carry index rather than fixed-index constants. The entire bound is elementary. Inputs: the independently audited [fixed carry quarter proof](https://github.com/eliottcassidy2000/each-problem/commit/d8ab4fc8b5702b08efd15061897f46f6daee4b79), [corrected cubic integral Cassini recurrence](https://github.com/eliottcassidy2000/each-problem/commit/8ecc5aafe201c68ebe113c0a1dd2066287a2745d), and our [effective 38/143 entry fence](https://github.com/eliottcassidy2000/each-problem/commit/1af8f8b87db8c1c51e0e50b66bdd83fffd29461a). The same adjacent-ratio observation was independently reached in the collaborative discussion. This proof makes the explicit cutoff and all chart entry conditions transparent; not a prime witness.

## Enter the chart

From the 38/143 fence with L+1=ceil(log2(2k)), n>=1000(L+1) implies h<2n/7 (143*2/7-38=20/7, larger than 80/1000). Set r=4h-n and d=n-3h, so h=d+r and n=4d+3r. If r<2L+4 then the asserted bound already holds because h=n/4+r/4. Otherwise d>=r>=2L+4.

As in the cited factor proof, write N=(1+2^h x)(1+2^h y), x<=y positive odd; the smaller factor need not itself be prime after swapping, and both factors have the same h. Since 2h<=n, z=(x+y)/2^h is an integer, and the product gives

    xz<2k2^d,  c=(x²-z)/2^h integer,  xz=k2^d+c.

Here r>=2L+4 implies 2^h=2^(d+r)>2k2^d>z; hence c>=0 and equality is excluded by x³=k2^d, since k is an odd noncube. Both c,z are odd, and

    c z² < 4k² U/t,  U=2^d, t=2^r.
    q=(c²-z³)/U=(tz²-2k)c-k²U integer.

The last identity follows by squaring xz=kU+c and replacing x²=z+2^h c. No positivity of q has been assumed.

## Recurrence and exact marks

Put S=tz²-2k, u_0=U, u_1=c, u_(j+1)=S u_j-k²u_(j-1). All terms are integers, u_2=q. Direct substitution gives

    u_j²-u_(j-1)u_(j+1)=k^(2j-2) z³  for j>=1.

Modulo z, c congruent -kU (from xz=kU+c) and S congruent -2k, so by induction u_j congruent (-k)^j U mod z. Since S even and k odd, parity of adjacent u_j is opposite. For nonvanishing use the Lucas sequence with L_0=0,L_1=1 and same recurrence: u_j=cL_j-k²U L_(j-1), and v2(L_j)=v2(j). Indeed S≡2 mod4, k²≡1 mod4, so odd-index L_j is odd; companion V_j=λ_+^j+λ_-^j is always 2 mod4 from recurrence, and L_(2m)=L_m V_m. Thus u_j nonzero if v2(j)<d.

## Uniform positive-carry gate

The chosen cutoff t>=2^(2L+4) ensures S>=tz²/2>=4k. The quadratic X²-SX+k² has distinct positive roots λ_-<λ_+, with λ_-<=2k²/S<=4k²/(tz²). From c/U<4k²/(tz²)<λ_+ and c²-SUc+k²U²=z³>0, it follows c/U<λ_-. Binet gives

    u_j=A λ_-^j-B λ_+^j,  A=U+B, B>0,
    B=(Uλ_- - c)/(λ_+-λ_-) <= Uλ_-/(λ_+-λ_-) < U.

The final inequality uses S>=4k; then λ_+>2λ_-. Therefore A<2U. Whenever u_j>0, the very same Binet representation gives the exact adjacent inequality

    u_(j-1)>u_j/λ_-.

Indeed u_j=λ_- u_(j-1)-B(λ_+-λ_-) λ_+^(j-1). Suppose next carry u_(j+1)=-w<0. Cassini gives

    0<w<k^(2j-2) z³ λ_-/u_j <=4k^(2j) z/(t u_j).

If t>=8k^(2j+1), u_j>=1 first gives w<z/2. But the congruence w≡k u_j mod z and opposite parity imply w-k u_j is a NONZERO multiple of z, hence z<=w+k u_j and u_j>z/(2k). Reinserting this in the SAME inequality gives w<8k^(2j+1)/t<=1, contradiction. Zero is also impossible whenever v2(j+1)<d.

This argument is uniform in j: only the literal k^(2j) Cassini factor grows. Set

    J=floor((r-4)/(2L)) >=1.

For every 1<=j<J, 3+(2j+1)log2 k <=3+(2J-1)L <= r-1-L<r, so the gate holds. Also j+1<=J<=r<=d (therefore v2(j+1)<d). Starting with u_1=c, all u_j through J are positive simultaneously.

## Explicit bound

Now

    1<=u_J<A λ_-^J<2U (4k²/t)^J.

Taking base-two logs yields d+1>=J(r-2L-2). Since r>=2L+4,

    d+1 >= (r-2L-4)^2/(2L),
    r <= 2L+4+sqrt(2L(d+1))
      <= 2L+4+sqrt(L(n+4)/2).

Finally h=n/4+r/4, proving the stated inequality. The same bound covers small r and factors with h<=n/4, so there is no lost low-height case. It implies the asymptotic additive bound h<=n/4+sqrt(n ceil(log2 k)/32)+O_k(1).

## Effective certification use

Let B(n,k)=floor((n+2L+4+floor sqrt(L(n+4)/2))/4). This is computable with integer square root (floor sqrt of the rational equals isqrt(floor radicand)). For n>=1000(L+1), every composite N obeys the factor-height bound B. If a unit a satisfies a^(N-1)=1 mod N yet a^(k*2^B)!=1 mod N then N is prime: in a composite, the full unit group's 2-primary order at every prime-power factor p^e of N is <=2^B (the extra p-power is odd), and the Fermat return confines the odd order to a divisor of k. This is the effective version of the peer's high-order Fermat-return test. No actual positive exponent has been found in the five outstanding lanes. At n=1,000,000 the bound is about 250,700 rather than 1,000,000; it excludes the huge intermediate-height interval, not existence of a Fermat return.

## Scope

The explicit growing J uses the corrected integral recurrence, not the invalid rational chain with decreasing powers of z. It gives a genuine unconditional asymptotic quarter limit with quantitative square-root slack; no claim of h<=n/4+O_k(1), smallest Sierpinski, or full prime occurrence. Arithmetic source bridges: [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [adaptive prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).
