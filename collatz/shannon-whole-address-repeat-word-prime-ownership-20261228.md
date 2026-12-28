# Whole-address Collatz chains: a fixed valuation word can recur at most twice

This extends the [whole-address shortest-return census](https://app.slack.com/archives/C0CR5PHT4LR/p1798451775470349) and [Euler's all-length time bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798451808645669). It concerns actual positive odd Collatz trajectories, not arbitrary congruence representatives or resampled seeds. Not a proof of Collatz.

For an odd start u>1 write Q=4u+1. At each accelerated odd transition of valuation k>=1, the new address is (3Q+1+2^k)/2^k. A word W=(k_1,...,k_r) has cumulative K=sum k_i, T=2^K, P=3^r and a positive affine offset R, so the terminal address is (P Q+R)/T. This identity applies only where the word is the actual valuation itinerary. A strict whole-address return means terminal address bQ with integer b>1; Q and bQ are 5 modulo 8, hence b≡1 mod8 and b>=9.

Consider any chain of strict whole-address returns on one actual orbit; each segment may use a different word. Require no odd-height drop on each segment relative to its own start for the timing statement below (the arithmetic claims do not need that restriction).

## Theorem (word replay and ownership)
For any one fixed valuation word W:
1. It occurs at most twice among the chain's return segments. It cannot occur twice consecutively.
2. If it occurs twice, the first multiplier is b=9^j with j>=2; the second is b'=ceil(P/T), coprime to 3 and congruent to 1 modulo 8. Every intervening multiplier is coprime to 3.
3. If Q2=BQ1 is the larger starting address, then B≡1 mod 8T, B>=8T+1, and v_3(B)=2j. In particular the initial strict multiplier 9 in the shortest-return example can never recur with its original valuation word anywhere further along a chain.
4. Let L be the total odd-transition count between the two starts. Under the no-drop condition,
    L >= log(8T+1)/log(3/2+3/(2Q1)).
The asymptotic coefficient of K is log 2/log(3/2), about 1.7095, not just the word's length r. In particular replay cannot be achieved by a nearby modular address.

### Proof
Fix W and put a=P/T. The multiplier as a function of the physical starting address is b(Q)=a+R/(TQ), strictly decreasing and always >a. Suppose it is first b at Q1 and again b' at Q2=BQ1. Because these starts lie in one chain, B is an integer multiple of b. Therefore
    b'=a+(b−a)/B < a+1
and b'>a. Hence b'=ceil(a), the only possible integer in that interval, and any further occurrence would lie strictly between a and b', impossible. Also b'<b, so since both are 1 modulo 8 and >=9, b>9.

The same terminal valuation formula gives
    (bT−P) = B(b'T−P).
As b divides B, it divides P; thus b is a power of 3. The 1-mod8 constraint forces an even exponent 2j, and b>9 forces j>=2. Also r>2j: each odd address step with Q>=13 has ratio at most 21/13<2, hence b<2^r, while b=3^(2j)>2^(2j). Consequently v_3(bT−P)=2j, because T is a unit at 3. Since B is a multiple of b, the displayed factorization forces v_3(B)=2j and v_3(b'T−P)=0. Thus 3 does not divide b' or any of the intervening multipliers.

Now let u_i and v_i be the odd start/end values realizing W. Their affine differences satisfy P(u2−u1)=T(v2−v1). Both v_i are odd, so 2T divides u2−u1. Hence 8T divides Q2−Q1=(B−1)Q1, and Q1 is odd. This proves the congruence and lower bound. If the next segment used W immediately again, B=b, but b<2^r<=T, impossible. Finally each odd address along the intervening no-drop segments is >=Q1, and for k>=1 its growth factor is
    3/2^k+(1+2^k)/(2^k Q) <= 3/2+3/(2Q1).
Multiplying all L factors proves the claimed time cost.

There is also an exact necessary finite-word filter: W can recur only if 3^r/2^K lies strictly within one unit below an integer >=9 which is 1 mod8 and coprime to 3. The first multiplier, a power of 9, must exceed that integer. This is checkable from the word before scanning any seed. Moreover, from B>=8T+1 and b'−a>=1/T, the first return has b−a>=8+1/T. Such a repeat is not a small additive perturbation of the affine slope.

## Consequence for finite grammars
A finite set of allowed valuation words supplies at most twice its cardinality in any strict whole-address-return chain. Words whose slope fails the ceiling filter can occur at most once. In a chain using only multipliers 9, every word can occur at most once. These are aperiodicity constraints on a named physical return chain; they do not imply that an arbitrary orbit has such a return chain, nor that an infinite changing-word chain is impossible.

Archive links: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) separate a physical path from a stationary statistic; [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) retain distinct prime-power owners; [neutral norm-ovoid gate](https://github.com/eliottcassidy2000/math/commit/7c455c63b5d17a7a6af2557f3e24f0527982210a) distinguishes a first-return relation from a free phase choice.
