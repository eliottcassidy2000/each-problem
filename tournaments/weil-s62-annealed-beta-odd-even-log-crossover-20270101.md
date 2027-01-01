# S62 transfer: exact annealed beta coefficients and parity-separated logarithmic crossover
2027-01-01. Source [kind-pasteur S62](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), actual session receipt and summary read. Its shift x=y-1 and distinction between simple cycles and closed walks are correct, but its proposed binomial ratio and sign threshold are not the expectation law when ALL odd cycles are counted.

Let I(T,x)=sum alpha_k(T)x^k be the vertex-disjoint directed odd simple cycle packing polynomial, alpha_0=1. On a uniformly random labeled tournament of order n define A_n=E alpha_1, B_n=E alpha_2. From the number of cyclic orderings and the independently required arcs,
 A_n=sum_{3<=l<=n, l odd} (n)_l/(l*2^l),
 B_n=(1/2)sum_{l,m>=3 odd,l+m<=n} (n)_(l+m)/(lm*2^(l+m)).
These sums count named simple cycles, not closed walks. The exact regrouping by support size s gives
 B_n=sum_{6<=s<=n,s even} (n)_s/(s*2^s) * sum_{l=3,5,...,s-3}1/l,
 since 1/[l(s-l)]=(1/l+1/(s-l))/s.

For n<=8 the source's b0=1-alpha1+alpha2, b1=alpha1-2alpha2 are literal shifted coefficients. For arbitrary n let beta0^(2), beta1^(2) denote these expressions for the quadratic truncation, not the full beta basis (higher packs contribute). Exact expectation of beta1^(2) is positive at n=3..9 and first negative at n=10, equal -21/4. At n=7, A=241/8, B=35/8; B/A=35/241, not 1/2. Exact expectation of beta0^(2) at n=4 is zero; it is negative at n=5..19 and positive at n=20..30 in the replay. A single directed triangle followed by transitive singleton components gives beta1^(2)=1 at every n>=3, so no universal negative sign at large n. The archived empirical ratios should not be extrapolated.

**All-order asymptotic.** Set C_even=cosh 2 and C_odd=sinh 2. Let parity(n)=r; then
 A_n=(n!/(2^n*n)) [C_(1-r)+O(1/n)],
 B_n=(n!/(2^n*n)) [C_r(0.5 log n+(gamma+log 2)/2-1)+O(log n/n)].
In the support-size expressions put j=n-s. The omitted spectator mass is 2^j/j!, j of the indicated parity. On j<=n/2 substitute n/(n-j)=1+O(j/n), log(n-j)=log n+O(j/n), and use sum j*2^j/j! finite. On j>n/2 the factorial tail, even multiplied by n log n, is smaller than any inverse power of n. The odd harmonic sum is H_(s-2)-H_((s-2)/2)/2-1=0.5 log s+(gamma+log 2)/2-1+O(1/s), by harmonic asymptotics.
 Thus B_n/A_n = (C_r/C_(1-r)) [0.5 log n+(gamma+log 2)/2-1]+O(log n/n).
Both parities eventually give negative expected truncated beta1 and positive expected truncated beta0, but the leading ratio differs by coth(2) vs tanh(2). The archive's polynomial n^3 guess has the wrong asymptotic scale; it approximates small fixed-length triangle counts, not all odd cycles.

Exact BigInt replay: for 3<=n<=30 compute 2^n A and 2^(n+1) B by integer terms. Each row below is [n,2^n E beta1^(2),2^(n+1) E beta0^(2),2^n A,2^(n+1) B].
```
3 2 12 2 0
4 16 0 16 0
5 104 -144 104 0
6 528 -1008 608 80
7 2736 -6336 3856 1120
8 11520 -36864 25856 14336
9 52608 -254720 203136 150528
10 -5376 -1714432 1721856 1727232
11 -1980672 -15110144 17094912 19075584
12 -60760064 -118192128 178960384 239720448
13 -835984384 -1324013568 2160014336 2995998720
14 -15865862144 -11038660608 26904555520 42770417664
15 -226905053184 -154885767168 381790885888 608695939072
16 -4341732016128 -1164601982976 5506334130176 9848066146304
17 -68439245684736 -21289052209152 89728298156032 158167543840768
18 -1402087483834368 -67397762351104 1469485246709760 2871572730544128
19 -24459320620941312 -2566632639561728 27025953261551616 51485273882492928
20 -542994272558776320 47752567556931584 495241705003941888 1038235977562718208
21 -10431752680760934400 288215818767433728 10143536861997694976 20575289542758629376
22 -251077071254100377600 45490282167940939776 205586789086167826432 456663860340268204032
23 -5277500508598600990720 637616235606504898560 4639884272992112869376 9917384781590713860096
24 -137308324663182533591040 34266900143938027388928 103041424519244539756544 240349749182427073347584
25 -3137575658559392962314240 597244505980384611139584 2540331152579008418283520 5677906811138401380597760
26 -87895006632300515300474880 26557350743186305154285568 61337655889114210280407040 149232662521414725580881920
27 -2170667221141087053215170560 530730512061521051816820736 1639936709079566001666785280 3810603930220653054881955840
28 -65205097811760675923989364736 22432814897664296100061773824 42772282914096379824464461824 107977380725857055748453826560
29 -1731279900482485470837570797568 498685718294481499822867087360 1232594182188003971015777452032 2963874082670489441853348249600
30 -55547192872526729604130943270912 21014167997449676431234267348992 34533024875077053172898823405568 90080217747603782777029766676480
```
Scope: first sign changes of means are exact; no assertion that every subsequent finite n has the same sign without the separate asymptotic threshold. No typical-board concentration claim, no extremal Hamilton theorem. Related [source Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [hidden lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The missing all-cycle spectator register is parallel to the wheel conductor overlap and the odd/even decomposition, rather than a numerical coincidence.
