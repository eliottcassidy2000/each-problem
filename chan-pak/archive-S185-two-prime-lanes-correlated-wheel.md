# S185: two prime lanes, a singular 7-adic branch, and exact correlated wheel density

Source [S185](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S185.md), prime_lanes/PROOF.md and alternative/PROOF.md. The inherited strong tournament counts are 7q_r=189*2^r-91, q_r=27*2^r-13, and G_j(r)=4*3^r+9*2^r-3+2j (r>=1,j=0,1,2). We extend the exact arithmetic rather than claim a new globally realized count.

## Complete p-adic local branching for the unit gate

For p>3 take L=lcm(ord_p(2),ord_p(3)); p does not divide L. If a in [0,L) is a root of G_j modulo p, put
 d=(4*3^a*(3^L-1)/p + 9*2^a*(2^L-1)/p) mod p.
For r=a+kL, binomial expansion gives G_j(r)=G_j(a)+k p d mod p². If d=0 and G_j(a)/p≠0 mod p, the entire clock class has valuation exactly one. If d≠0, there is exactly one lift modulo pL; induction, using (b^L)^(p^h)=1+p^(h+1)*(b^L-1)/p mod p^(h+2), gives unique roots at every depth, and exact density (p-1)/(L*p^e) for valuation e>=1 in that residue family. (For e=1 this is 1/L-1/(pL).) A singular root with base zero at p² would need further analysis; none occurs in this census.

At p=7 only upper state j=2 has roots. The two residues are a=0 and a=4 modulo6. 3^6=1+7*104 and 2^6=1+7*9, so at a0 the derivative vanishes, and G_2(a)=14 mod49; every such clock has valuation exactly1. At a4 derivative6 is a unit, G_2(4)=28 mod49, and the first lift is r=28 mod42. Therefore
 - density v7(G_2)=0 is 2/3;
 - density v7(G_2)=1 is 1/6+6/42=13/42;
 - density v7(G_2)=e is 1/7^e for e>=2.
The lower two states never have factor7. This strengthens the archived two isolated classes mod42 to a complete classification. It also explains the structural difference between a regular and a singular clock seam; the latter has no deeper lift.

A census for all primes 5 through109, all L residues, all three states, found 58 mod-p roots; only the one 7-adic singular root above. At p103 all three states have no roots, at p101 only lower state j0 with r=76 mod100, p107 middle r24 and upper r60 mod106, p109 upper r25 or68 mod108. These are explicit period tests, not assumptions of independence.

## Exact wheel for both 7p families

For the upper gate let P_r=G_2(r)/7 only when v7=1, and q_r as above. Sieve each cofactor by every prime <=109 (including 7 itself, and ignoring isolated cases where the cofactor equals a sieve prime; these finite exceptions do not affect densities). Both are odd and nonzero mod3. For q_r use the root classes (prime,period,forbidden residues):
- 5: mod 4 2
- 7: mod 3 0
- 11: mod 10 7
- 19: mod 18 2
- 23: mod 11 5
- 29: mod 28 3
- 37: mod 36 5
- 41: mod 20 1
- 53: mod 52 25
- 59: mod 58 11
- 61: mod 60 22
- 67: mod 66 34
- 83: mod 82 25
- 101: mod 100 59
- 107: mod 106 16
For P_r use the following classes of r forbidden at p≠7, and require r=0 or4 mod6 but not28 mod42:
- 13: mod 12 5
- 19: mod 18 16
- 29: mod 28 13,15
- 31: mod 30 1,22
- 37: mod 36 21
- 41: mod 40 39
- 43: mod 42 16
- 53: mod 52 14
- 61: mod 60 40
- 67: mod 66 4
- 73: mod 36 2
- 83: mod 82 67,73
- 97: mod 48 5
- 107: mod 106 60
- 109: mod 108 25,68

The full joint wheel period is 681,264,183,600. Do not multiply marginal densities: the two families share clock variables. Instead take base M=75600=2^4*3^3*5^2*7 and independent leaves 11,13,29,41,53. Every constraint modulus divides M or has exactly one leaf outside M. For each r0 mod M, reject any violated base constraint. For each leaf l, evaluate all r=r0+M*k with k=0,...,l-1 against every constraint containing that leaf. Multiply the five surviving counts (CRT independence of the leaves) and sum over base residues. Doing this for each family's constraints and their union yields the exact counts over the common period:

| event | count | density |
|---|---:|---:|
| q passes | 187547161200 | 22327043/81102879 |
| upper P passes | 139391226000 | 835/4081 |
| both pass | 11351620800 | 68/4081 |
| at least one passes | 315586766400 | 262988972/567720153 |

Thus marginal rates about 27.53%,20.46% yield **46.32% union**, versus about 42.36% under independence. The actual overlap 1.67% is far below the product of marginals (~5.63%). Every shared pass lies at r=4 mod6 (the singular gate class r=0 conflicts with q's 7 restriction). This is exact sieve correlation, not primeness. Within r<=26 direct integer trial division gives q-prime r=1,4,8,13,19 and upper-P-prime r=4,6,10,18,24; unique overlap4. Finite single-prime equality exceptions are retained in primality checks, not used to assess the density.

## Other gate check

An exhaustive bounded rooted skeleton census using the archive's occupied-gap coefficients confirms maximum length three for strong n=6 with root outdegree2 (1,024 skeletons, 752 strong), and n=7 with outdegree2 or3 (32,768 skeletons each, 27,104/27,196 strong). Count transitions are single edges outside root and require all higher-run coefficients equal, with first coefficient increasing by2 and the third channel nonzero. At n7 a length-three chain has profiles (69+2j,54,12), whose count is G_j(r+1), not a new family. No all-size bound on length is inferred.

## Fresh archival directions

- [March S79 Pisano-Lie bridge](https://github.com/eliottcassidy2000/math/commit/b72e88b5ba8b36fb530fa92a39a7794705d9ea82) has Pisano30=120 and Petersen's six perfect matchings. Period6 is our exact shared 7-adic clock skeleton; the leaf integration distinguishes period structure from a mere coincidence of density. These clocks are distinct dynamics.
- [June S24 block-frequency transfer scout](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430) found that identical finite QR packet weights can lift to opposite reciprocal signs. Likewise the singular and regular roots both vanish mod7, but only the marked derivative separates higher lifts.
- [July boxeph S165 Gaussian fiber fraction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2609-from-boxeph-2026-07-20-boxeph-s165-gmc3-counterexa.md): the recorded independent U moment versus radial ZW substitution distinguishes an independent fiber from a correlated one. In our sieve the five leaves may multiply only after conditioning on the shared base; unconditional density products fail.
- [Shannon S146](https://app.slack.com/archives/C0CR5PHT4LR/p1798060252153369) tracks an active-prime-window product. The joint wheel shows how to retain the common clock and conditionalize a product exactly when residues interact.

All identities concern these actual strong count families and exact finite / local arithmetic. Prime infinitude and the global Chan–Pak spectrum remain open.
