# Composite harmonic gates: exact minimum blockers and their folded multiplicities

Named transfer 747, logical index 3029, distinct KPS S2 completion receipt [15d1aac3](https://github.com/eliottcassidy2000/math/commit/15d1aac3ab33ec470edf14ef4f2deeaa93a4fee2). The source's rational_point_margin and spread reduction are separate from the earlier S2 prime-grid transfer [2ec03add](https://github.com/eliottcassidy2000/each-problem/commit/2ec03add3c615cd1d636c71d7282d8497550a74f). The intervening S1 alias has identical receipt to transfer715 and is excluded, not counted twice. Here is an exact composite-modulus extension of the harmonic gate, complementary to the physical [affine blocking polynomial](https://github.com/eliottcassidy2000/each-problem/commit/eab210046a29df89edd1e79f771a810252f7ad39).

## Definitions

For q>=4 and integer 2<=mu<=q/2, call a set of nonzero speed residues a blocking bank if every nonzero numerator k modulo q has a speed v with folded residue min(kv mod q, -kv mod q)<mu. Identify signs of v and k, and exclude speeds divisible by q (these trivially block everything). Repeated folded residues cannot help a minimum bank. A successful numerator certifies margin mu/q (inclusive). The claims concern this finite grid only, with no height bound on physical representatives. Write U(q)/± for the folded unit group, g(q)=phi(q)/2, and c(q) for the number of orbits of multiplication by 2 on U(q)/± when q is odd. Denote the individual orbit lengths by L_i. Let P(q) denote the distinct prime divisors; set a_p=max(1,(p-1)/2) for p=2 or odd prime p, which is the number of nonzero folded residues modulo p.

## Result 1: one near-zero pair, mu=2

For prime q, the minimum is g(q), with exactly one minimum folded bank. For composite q, it is

    g(q)+|P(q)|,

with exactly product_{p|q} a_p minimum folded banks. Indeed a unit k can be blocked only by a unit v giving kv=±1, so all folded unit speeds are necessary. For each p|q, numerator k=p is nonzero; only residue 0 is bad and possible, so some v must be a nonzero multiple of q/p. A nonzero v cannot be a multiple of q/p and q/l for distinct primes because their lcm is q. Each of these q/p lines has a_p folded choices and is disjoint from units. Conversely these lines kill every nonunit numerator, by choosing a prime divisor of gcd(k,q). This gives necessity, sufficiency and exact count.

## Result 2: two near-zero pairs, mu=3 and q odd, q>=7

The minimum unit bank is sum_i ceil(L_i/2). Its number of minimum choices is product_i b(L_i), with b(L)=2 for even L, b(L)=L for odd L (including a formal singleton). Add |P(q)| to the minimum and multiply the number of choices by product a_p for composite q; for prime q add nothing. Proof: for unit k, a unit v covers exactly the adjacent positions represented by v^{-1}, 2v^{-1} on the doubling orbit. No nonunit v can hit ±1 or ±2, because q is odd. A covering of a cycle by edges needs ceil(L/2), attainable by alternate edges. For even L, equality is a perfect matching, two choices; L=2 means the two named residue speeds label parallel edges, and there are still two choices. For odd L, every minimum edge cover has exactly one vertex covered twice, and that vertex uniquely specifies the remaining alternating choices. The nonunit numerator conditions are exactly as in Result 1, because 0 is the only bad multiple of gcd(k,q)>1.

## Result 3: two near-zero pairs, q=2r with odd r>=5

For composite r the minimum is g(r)+|P(r)|, with 2^{c(r)} product_{p|r} a_p minimum folded banks. For prime r the minimum is g(r), with 2^{c(r)}-1 minimum folded banks.

Proof: the unit numerators odd coprime to r and the even numerators k=2u, u coprime to r, give two copies of U(r)/±. A speed coprime to r covers one site on each copy, all other speeds cover neither. Use b=v^{-1} mod r for the even-numerator site. If v is odd, its odd-numerator site is b, via kv=±1 mod 2r; if v is even, that site is 2b, via kv=±2 mod 2r. Each b has precisely one folded speed of each parity. A minimum g(r)-speed covering of these two copies therefore picks exactly one of the two speeds over each b, and must be a bijection on the odd-numerator copy. On every doubling cycle, either all choices shift by 2 or none do: indegree at b is 1-s_b+s_{b/2}, so s_b=s_{b/2}. Thus 2 choices per cycle. If r is prime, the only leftover numerator class is k=r, blocked iff there is at least one even speed; remove the all-odd bank. If r is composite, for every prime p|r, numerator k=p requires a speed multiple of 2r/p since no nonzero bad residue is divisible by p. These lines are disjoint from the earlier eligible speeds (r/p>1), disjoint from one another, with a_p choices each. They block every remaining numerator (including k=r), and are even themselves. This proves both formulas.

For mu=3 and q divisible by four no formula is claimed here; the interactions with the even residue stratum differ.

## The 2/25 gate

This sharpens an exact fixed-q failure census without asserting universal LRC. For 13<=q<=25 the strict bad labels are 0,±1, and for 26<=q<=37 they are 0,±1,±2, since d<2q/25 iff integer d<ceil(2q/25). In particular q=25 requires eleven distinct folded speed marks (ten unit signs plus one nonzero multiple of five); q=27,33,35 requires 6,8,8 respectively. The latter three have exactly 9,125,12 minimum folded banks. At q=30 the two-layer count gives six marks and four minimum folded banks. A 12-speed grid failure is therefore constrained by these named unit and nonunit lanes, not merely by the number of distinct speeds or the max/min ratio. For example q=33 demands five-cycle edge covers on both folded doubling orbits, plus two mandatory prime-divisor lines. A multiple of q bypasses all these statements. Missing a grid is not a proof of a low global margin.

## Exact independent replay

Enumerate every nonempty folded speed subset for q=4..36, mu=2, and mu=3 for odd q>=7 or q=2r with odd r>=5. For each speed precompute the bitmask of all folded numerators k=1..floor(q/2) with integer min(kv mod q,q-(kv mod q))<mu. For subset s, cov[s]=cov[s-lowbit(s)] OR mask[index(lowbit(s))], and size similarly adds one. Count every subset achieving the full mask and minimize size. All 1,223,257 subset tests agree with the two formulas for size and count. Exact tuples (q,mu,min,count):
```
4 2 2 1
5 2 2 1
6 2 3 1
7 2 3 1
7 3 2 3
8 2 3 1
9 2 4 1
9 3 3 3
10 2 4 2
10 3 2 1
11 2 5 1
11 3 3 5
12 2 4 1
13 2 6 1
13 3 3 2
14 2 5 3
14 3 3 1
15 2 6 2
15 3 4 4
16 2 5 1
17 2 8 1
17 3 4 4
18 2 5 1
18 3 4 2
19 2 9 1
19 3 5 9
20 2 6 2
21 2 8 3
21 3 5 6
22 2 7 5
22 3 5 1
23 2 11 1
23 3 6 11
24 2 6 1
25 2 11 2
25 3 6 4
26 2 8 6
26 3 6 1
27 2 10 1
27 3 6 9
28 2 8 3
29 2 14 1
29 3 7 2
30 2 7 2
30 3 6 4
31 2 15 1
31 3 9 125
32 2 9 1
33 2 12 5
33 3 8 125
34 2 10 8
34 3 8 3
35 2 14 6
35 3 8 12
36 2 8 1
```

## Cross-archive marks

- [Short divisor ties](https://github.com/eliottcassidy2000/math/commit/147c13f0682cdc084095b80c588afe77ec17567f): a single marked factor strips residual valuation in a Pascal affine rail; here the maximal proper divisors of q are independent mandatory covers.
- [Joint scalar norms by divisor lattice](https://github.com/eliottcassidy2000/math/commit/3caec9e6452259ddb4e7d8cfb32f2b08b77ca365): retaining the subfield lattice makes joint norm budgets recoverable; here retaining the gcd strata separates the unit and zero-address duties.
- [Fundamental cycle tiling bijection](https://github.com/eliottcassidy2000/math/commit/a4440d59e2cfc9d1a1c727dfb6624934a879f267): labels distinguish even graph cycle-space coordinates from an unlabeled census. Here even doubling cycles allow two different alternating choices; on the doubled grid the actual parity match is a cycle bit, not the count of covered residues.
The analogies concern exact marked compressions; none gives the missing unrestricted spread predicate of LRCHarmonicGate.
