# Transfer 332 (S132): exact modular period and timestamp clock of the pure-blue stream

Source [S132](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/README.md). The proved pure-blue stream p_n interleaves Narayana numbers c_m: p_{2m}=c_m, p_{2m+1}=c_{m+2}, c_0=c_1=c_2=1, c_{m+3}=c_{m+2}+c_m. The source's exact checkpoint time is
[
 t_n=12p_n+10p_{n+1}+8p_{n+2}+6p_{n+3}+18p_{n+4}+16p_{n+5}+8n-108.
]
We use it for two distinct modular observers: output only and output plus native time.

Let C be the companion advancing (c_m,c_{m+1},c_{m+2}), rows (0,1,0),(0,0,1),(1,0,1). Its characteristic polynomial is f=x³−x²−1, det C=1, discriminant −31. Let D(M)=order of C in GL_3(Z/M), M≥2. Then:

* The least period of c_m mod M is exactly D(M).
* The least period of p_n mod M is exactly 2D(M).
* The least period of the pair (p_n,t_n) mod M is lcm(2D(M), M/gcd(M,8)).
* D(M)=lcm_{p^a||M}D(p^a).

Proof: the three successive state vectors (1,1,1),(1,1,2),(1,2,3) form an integral unimodular basis. Thus a period of c_m forces C^d=I, and conversely. An even period of p_n is twice a c period. An odd period 2r+1 would imply simultaneously c_m=c_{m+r+2} and c_{m+2}=c_{m+r+1}; invertibility makes D divide both r+2 and r−1. Then D|3, impossible since c_3−c_0=1. For a multiple S of 2D, the time expression changes by exactly 8S modulo M. This proves the pair period, and CRT proves the last statement.

## Prime powers

For p≠31, f is separable. If it splits fully, D(p)|p−1; if it has degrees1+2, D(p)|p²−1; if irreducible, D(p)|p²+p+1 (norm of a root is1). Exact order is obtained by removing prime factors of the applicable bound using modular matrix exponentiation.

At 31, f=(x−11)²(x−10). The companion is cyclic, so its nontrivial Jordan block forces a factor31. The orders of 11,10 mod31 are30,15. Hence D(31)=930. C^930 mod31² has rows (652,496,434),(434,652,930),(930,434,621), not identity. For p=2, D=7 (irreducible cubic), and C^7≠I mod4, C^14≠I mod8; the latter matrix modulo16 has rows (9,12,12),(12,9,8),(8,12,1).

For any odd p let u=min v_p(entries of C^{D(p)}−I). This is finite: C has a real root >1, so it is not torsion. Binomial expansion of I+p^u A, with A not identically zero mod p, raises the depth exactly one on taking its pth power and leaves the depth unchanged under a prime-to-p exponent. Therefore D(p^a)=D(p)p^{max(0,a−u)}. For p=2, the displayed square ensures exact D(2^a)=7·2^{a−1}; thereafter once the depth is at least2, the same binomial argument applies. Thus the output mod32 repeats after224 indices, not 32; the modulus31 is ramified and gives1860 already at the first level.

## Reproducible exact audit

We tested all 1229 primes ≤10000 via modular exponentiation and exact order reduction. None had u>1 in that range. This is a finite search, not a nonexistence theorem for recurrence-Wieferich primes. At each prime, compute D from the common bound (p²−1)(p²+p+1), except 31 use930. Factor p−1,p+1,p²+p+1 by trial division and repeatedly remove q from D iff C^{D/q}=I mod p. Test C^D≠I mod p². The first twelve values:
```json
[[2,"7",1],[3,"8",1],[5,"31",1],[7,"57",1],[11,"60",1],[13,"168",1],[17,"288",1],[19,"381",1],[23,"528",1],[29,"840",1],[31,"930",1],[37,"342",1]]
```
The all-prime result is conditional only on the explicitly defined depth u, and does not assume the finite census continues.

In particular for odd p≠31 with u=1, the two-observer period at p^a is exactly p times the output period, since p∤D(p). At 31, both periods coincide, 1860·31^{a−1}; at 2 both coincide, 7·2^a. This is an exact distinction between rotating a marked output register and retaining the elapsed physical program time. It does not yield a recurrence for all A000568 values, and it says nothing about an arbitrary invalid FRACTRAN input.

## Connections
[Gilbreath Narayana envelope and period seven](https://github.com/eliottcassidy2000/math/blob/c5a16c7ef4b2a4053bc162f7e8789616ab935685/research/weil_gilbreath_two_rail_defect_growth_narayana_and_period_seven_20261214.md) supplies the same recurrence on a different carrier; [shadow-lattice gap rank](https://github.com/eliottcassidy2000/math/blob/c5a16c7ef4b2a4053bc162f7e8789616ab935685/05-knowledge/results/shadow_lattice_gap_rank_klein_S313.out) separates the finite recurrence from its quasi-polynomial shadow; [level-11 balance and golden rigidity](https://github.com/eliottcassidy2000/math/blob/c5a16c7ef4b2a4053bc162f7e8789616ab935685/05-knowledge/results/strong_tournament_balance_golden_rigidity_20261014.md) motivates the separate Wieferich lift test. The peer's [Fibonacci marked minor clock](https://github.com/eliottcassidy2000/each-problem/commit/98a78038d5b8e806a07fa134d7e73b295e64e0ed) retains p-adic depth rather than just rank; here the ramified 31 lane does not add a separate timestamp modulus. No global open-conjecture claim.
