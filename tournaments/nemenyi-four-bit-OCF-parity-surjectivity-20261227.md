# Four-bit odd-cycle-packing coefficient atlas (transfer 788)

Source [Kind-Pasteur March 15 S116g5](https://github.com/eliottcassidy2000/math/commit/3b812716ca2c45345234b293482e1467c1e4a549), OCF as constrained binary digits. Correction: H mod8 is controlled by α1 mod4 and α2 mod2, not merely the two parities. A carry is essential. Here we isolate the coefficient-parity register itself, rather than confusing it with H bits.

For a tournament T define I_T(x)=Σ α_k x^k over sets of pairwise vertex-disjoint directed odd simple cycles. Every coefficient parity pattern with α0=1 and arbitrary α1,...,α4 mod2 occurs already on a **strong tournament of order 12**. Degree cannot exceed four there, so these are complete parity-polynomial witnesses, not truncated unknown higher digits. The following table gives all exact certificates, with rows as out-neighbor bit masks on labels 0,...,11 (bit j=1 iff i→j). Polynomial mask is binary α4 α3 α2 α1 α0; the coefficient columns give exact integers, not only parity.

| mask | signed row masks (unsigned out-neighbor bitset notation) | α1,α2,α3,α4 | H |
|---|---|---|---|
| 00001 | 2470,320,1426,135,1515,1166,2221,1794,2664,2175,2891,190 | 42432,29044,3636,64 | 231153 |
| 00011 | 2178,1332,1889,2631,205,665,2339,3918,57,1363,2425,822 | 66647,45188,5508,100 | 359711 |
| 00101 | 1282,1260,3305,1393,2023,2625,129,2089,2790,2255,992,1115 | 28418,18833,2262,28 | 150713 |
| 00111 | 2280,2273,1203,2726,2443,1424,956,256,3087,3511,219,1252 | 29039,19057,2334,42 | 153651 |
| 01001 | 3846,3164,832,3317,1733,23,545,1383,3706,3242,2148,244 | 43824,29158,3511,54 | 233233 |
| 01011 | 3234,1632,2851,2359,3783,2512,2445,270,19,3561,492,1410 | 51179,35030,4403,84 | 279047 |
| 01101 | 2264,3249,1187,2646,2724,1161,2742,8,255,2471,985,1444 | 31994,20805,2491,32 | 167649 |
| 01111 | 1102,1024,2042,3378,131,3219,4026,1547,179,1339,2320,919 | 10341,6365,711,10 | 51991 |
| 10001 | 2428,3005,3768,1904,2752,2832,3366,361,3092,3521,2227,136 | 35568,23628,2864,41 | 189217 |
| 10011 | 564,3385,354,1733,1932,3928,19,3431,1609,2246,2629,349 | 59121,39756,4802,85 | 317043 |
| 10101 | 1462,3304,426,577,974,216,1413,3592,3242,2407,2620,125 | 66188,45165,5592,111 | 359549 |
| 10111 | 3442,2576,2891,1011,3684,134,2978,3351,1586,161,2670,808 | 41035,27807,3430,59 | 221683 |
| 11001 | 364,937,2826,2064,2983,1036,2366,3437,2600,233,863,1571 | 36004,24598,3119,61 | 196329 |
| 11011 | 278,464,2098,3095,4032,3419,2317,877,3596,3183,2247,131 | 47375,31432,3717,65 | 251255 |
| 11101 | 176,1729,235,2131,134,2330,945,2088,3743,2237,765,1111 | 30742,20211,2407,35 | 162145 |
| 11111 | 3238,2032,3018,2755,3213,1884,401,1568,3737,1105,76,1762 | 52239,36429,4721,89 | 289387 |

Replay without trusting parity: for each nonempty vertex subset S let r=min S. Count directed paths starting at r and visiting S with endpoint v by D(S,v)=Σ_(u∈S\{v},u→v) D(S\{v},u), base D({r},r)=1; sets with more than one vertex have D(S,r)=0. For odd |S|≥3 let C(S)=Σ_(v→r) D(S,v), giving each directed cycle on S exactly once. Then compute P(∅)=1 and
P(S)=P(S\{r})+x Σ_(R⊆S,r∈R,|R| odd≥3) C(R)P(S\R),
by either leaving r uncovered or selecting its unique cycle in a pack. This computes exact α. All 16 row-mask witnesses are valid tournaments, strongly connected by reachability, and give their displayed parities. Independent endpoint path subset DP on the whole tournament gives the displayed H at x=2 in every case. No random sampling assertion is needed after the explicit witnesses.

This gives a fixed-size four-bit *coefficient parity* code with full surjectivity. Ordinally appending singleton vertices preserves all α, so every order ≥12 also realizes the full target parity polynomials (though the padded witnesses need not be strong). Higher degree and strong all-order extensions remain open. It does not claim that coefficient parities are the actual binary expansion of H or establish unrestricted Hamilton-number spectrum. The [peer's support-level distance coefficients](https://github.com/eliottcassidy2000/math/blob/ac1018409fb2ea3bd902dfe3246bd77640ce6764/research/regular-score-fiber-sixth-weight-trace.md) give a related warning: one should keep the entire named graph support rather than infer higher coefficient data from a scalar.
