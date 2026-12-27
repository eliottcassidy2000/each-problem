# S298 transfer 510: all-height neutral preparation for 12 two-width families
Source pinned math 7aa86d85a019c1b5744e217af7c38e608234b470, session298_exact_target_geometry_20261113/{README.md,TWO_WIDTH.md}; full read. Inherited arbitrary width formula for cyclic TT_m→singleton→TT_b→TT_m and physical return R^k N R, t=2^k d+q−δ, h'=3t+2δ, primitive iff gcd(t,2δ)=1. Balanced guard t≡0 mod3, h'≠0 mod3. New **for every m≥3 and b=1,...,12** the exact target H=(2^m−1)(2^b−1)+2 has neutral preparation and infinitely many primitive balanced returns. Mark inside TT_m at l=1 if m odd, l=2 if m even; r=m−1−l always odd≥1. Set z=2^r, L=2^l, U=2^b,V=3^b. F=A z+B, A=2*3^l*(V−U), B=L(-2V+5U−2). q=qa z+qb, qa=L(U−1), qb=3−U. h=2qa z+qb, s=z. d=da z+db=(A−qa)z+B−qb; δ=ga z+gb=(A−3qa+1)z+B−2qb. All d odd and δ even for r≥1. δ>0 by ga≥1 (V−U≥U−1), check z=2 δ=8V−12U+4 (l1),28V−38U+12 (l2), both positive b≥1. t positive for k≥1 since 2d+q−δ=F+(h−s)>0. Mod3, δ≡1 for even b and ≡1 (l1) or2 (l2) for odd b; t≡0 when k odd (even b), k even (odd b). Therefore only gcd(t,2δ) remains.

Exact all-m finite certificate, not finite prefix test: t mod δ=(2^k da+qa)z+2^k db+qb=aa z+ab. Common odd prime divisor of t and δ must divide resultant D=aa gb−ga ab. Factor |D| completely; for every odd prime p|D solve the two linear congruences for z modulo p; then solve z=2^r in subgroup via multiplicative order and BSGS. This gives exact failure classes r mod ord_p(2); if both linear polynomials vanish identically, whole class. For each k of required parity, intersect failure classes with previous failed k classes using gcd-compatible CRT, starting r odd. Empty intersection proves some k succeeds for EVERY positive odd r. All 24 b/l cells empty by k≤9. The fixed selected k lifts to infinitely many k by lcm(2,ord_(oddpartδ)(2)), keeping congruence and gcd. This preserves unrooted H under named root move; physical inherited return supplies actual strong entered boards. No arbitrary target coverage.

Especially clean b2: odd m, l1 δ=13z+2, d=24z+1, q=6z−1; k1 resultant95=5*19, k3 resultant305=5*61. Only odd-r failure of k1 is r=5 mod18 (p19); of k3 r=51 mod60 (p61); incompatible mod3. Even m l2 δ=55z+2,d=78z+1,q=12z−1, k1 resultant281; -2/55 is not a power of 2 mod281 (order70). Thus all 3*2^m−1 m≥3 proved. b1 all k2; b4 all k1. 1416 direct b1..12,m3..120 controls found primitive balanced k≤5, but all-m CRT uses k up to9 at b6,l1, and7 b12,l2. Exact complete resultant factorization, order and BSGS computation done with BigInt. Full table of failure classes and cumulative CRT survivors (r parity already enforced only in survivor count):
b=1, l=1: k2: none; remaining 0
b=1, l=2: k2: none; remaining 0
b=2, l=1: k1: 0 mod 4 (p=5), 5 mod 18 (p=19); remaining 1 | k3: 0 mod 4 (p=5), 51 mod 60 (p=61); remaining 0
b=2, l=2: k1: none; remaining 0
b=3, l=1: k2: 567 mod 858 (p=859); remaining 1 | k4: none; remaining 0
b=3, l=2: k2: 3745 mod 6916 (p=6917); remaining 1 | k4: none; remaining 0
b=4, l=1: k1: none; remaining 0
b=4, l=2: k1: 6732 mod 10746 (p=53731); remaining 0
b=5, l=1: k2: 1480 mod 7588 (p=7589); remaining 0
b=5, l=2: k2: 1 mod 3 (p=7), 2 mod 12 (p=13), 437 mod 704 (p=1409); remaining 2 | k4: none; remaining 0
b=6, l=1: k1: 0 mod 4 (p=5), 7 mod 10 (p=11), 11315 mod 12618 (p=12619); remaining 2 | k3: 0 mod 4 (p=5), 35 mod 36 (p=37); remaining 1 | k5: 0 mod 4 (p=5), 759002 mod 1033199 (p=2066399); remaining 1 | k7: 0 mod 4 (p=5), 824823 mod 4117343 (p=8234687); remaining 1 | k9: 0 mod 4 (p=5), 95307 mod 184875 (p=369751); remaining 0
b=6, l=2: k1: 5 mod 10 (p=11); remaining 1 | k3: 395422 mod 754108 (p=754109); remaining 0
b=7, l=1: k2: 1 mod 12 (p=13); remaining 1 | k4: 145036 mod 832188 (p=832189); remaining 0
b=7, l=2: k2: 137 mod 2268 (p=2269); remaining 1 | k4: 287 mod 796 (p=797), 164868 mod 214020 (p=214021); remaining 0
b=8, l=1: k1: 156 mod 178 (p=179), 74752 mod 88031 (p=176063); remaining 1 | k3: 23 mod 36 (p=37), 330 mod 4620 (p=4621); remaining 1 | k5: 1284 mod 15442 (p=15443); remaining 0
b=8, l=2: k1: 61 mod 1355 (p=2711), 33188 mod 57220 (p=57221); remaining 1 | k3: 21 mod 60 (p=61), 741 mod 18426 (p=18427); remaining 2 | k5: 1 mod 3 (p=7); remaining 0
b=9, l=1: k2: none; remaining 0
b=9, l=2: k2: 431842539 mod 1826547772 (p=1826547773); remaining 1 | k4: 1630531068 mod 3463589456 (p=6927178913); remaining 0
b=10, l=1: k1: 0 mod 4 (p=5), 26 mod 39 (p=79), 1468347 mod 1572971 (p=3145943); remaining 2 | k3: 0 mod 4 (p=5), 77994330 mod 185750682 (p=185750683); remaining 0
b=10, l=2: k1: 24 mod 178 (p=179), 518701 mod 636876 (p=636877); remaining 1 | k3: 0 mod 66 (p=67), 1013 mod 1492 (p=1493), 88213 mod 218002 (p=218003); remaining 2 | k5: 2 mod 3 (p=7), 118571224 mod 275542474 (p=1102169897); remaining 0
b=11, l=1: k2: 13 mod 18 (p=19), 57099 mod 1303188 (p=1303189); remaining 2 | k4: 139 mod 153 (p=919); remaining 1 | k6: none; remaining 0
b=11, l=2: k2: 1 mod 3 (p=7), 4749 mod 5010 (p=5011); remaining 2 | k4: 8 mod 12 (p=13), 4 mod 18 (p=19), 12 mod 28 (p=29), 1338042 mod 36579138 (p=36579139); remaining 0
b=12, l=1: k1: 7488956002 mod 46483584876 (p=46483584877); remaining 0
b=12, l=2: k1: 41 mod 172 (p=173), 2325 mod 5826 (p=5827), 174563 mod 223060 (p=223061); remaining 3 | k3: 19 mod 58 (p=59), 2 mod 708 (p=709), 9119 mod 11698 (p=11699); remaining 6 | k5: 1247 mod 3658 (p=3659), 3514 mod 3975 (p=7951), 1128 mod 9858 (p=9859); remaining 8 | k7: none; remaining 0
Proposed each-problem/chan-pak/two-width-neutral-preparation-all-height-12-widths-s298.md.  Need three fresh archive sources before Slack.
