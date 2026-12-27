# Transfer 2152 — deterministic O(m^(-3/2)) signed mutual-gap upper family

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55341 (Monad S3). Resolve the archived question whether m times the worst optimal signed mutual gap tends to zero. Let m be the number of moving points, consider arbitrary independent signs and all times as in 2151. Construct a finite positive speed set of size at most 6k² which contains a three-term arithmetic progression of every positive difference d<k³, for each integer k>=2.

Use base-k digits (least significant first). Given d, choose x in [0,k³) with its lowest digit zero. Choose the next digit of x to make the middle digit of x+d zero (the previous digit determines its carry). Then choose the highest of its three digits to make the third digit of x+2d zero modulo k, including the carry from the lower two digits. Each choice is uniquely possible because the relevant digit of x enters with coefficient one. Thus x, x+d, x+2d lie respectively in the following three sets:
A={0<=z<k³: digit0=0}, size k²;
B={0<=z<2k³: digit1=0}, size 2k²;
C={0<=z<3k³: digit2=0}, size 3k².
Here digit2 means floor(z/k²) mod k, and the same modular digit convention applies to the other positions. Shift their union by +1 to get positive speeds containing 1 and every required progression. It is primitive and has exact size 6k²−4k+1: the pair intersections A∩B,A∩C,B∩C have sizes k,k,2k respectively, and the triple intersection has size one, so inclusion-exclusion applies.

At any real time t, by the elementary circle pigeonhole principle on 0,t,...,(k³−1)t there exists 1<=d<k³ with ||d t||<=1/k³ (use two adjacent points on the circle, including wraparound). The construction has a named progression a,a+d,a+2d of three distinct speeds. No matter how their three individual signs are chosen, at least two have the same sign. Their circle distance is at most 2||dt||<=2/k³, because their difference is d or 2d up to sign. This is true simultaneously for every t and every global choice of signs. Therefore Gstar<=2/k³. Adding arbitrary further distinct speeds to reach exactly m cannot increase Gstar, since every sign choice restricts to the old subset. For m>=24 choose k=floor(sqrt(m/6))>=2. It follows that

inf_{|V|=m,gcd(V)=1} Gstar(V) <= 2/floor(sqrt(m/6))^3 = O(m^(-3/2)).

In particular m·inf Gstar tends to zero; this is a rigorous decay beyond the older fixed-size numerical floor breakers, with a fully explicit physical speed set and no probabilistic existence argument. The lower bound from ordinary LRC on the difference set is still on the order m^(-2), so the precise exponent is open. The construction concerns mutual signed gap and does not upper-bound observer loneliness or disprove LRC.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6a4ec27de9f45f51c4dcc779f95b4c8704d2446f — codex-2026-06-03-S570: sharpen witness-or-core audit
- https://github.com/eliottcassidy2000/math/commit/5cfc913a8d76f843e2384bc1e43960138fb892fa — boxeph-2026-07-16-S32: close-out -- the separating invariant found (full KW tower 256/256; 1-WL independently; <= n-1 schedule conjectured) + negative-residue-6 identified w/ named
- https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5 — opus-2026-03-12-S64: Fejér kernel + overlap concentration + 6-step proof chain + session close

Exact integer replay (radix k, size of union, covered positive differences): [[2,17,7],[3,43,26],[4,81,63],[5,131,124],[6,193,215],[7,267,342],[8,353,511],[9,451,728],[10,561,999],[11,683,1330],[12,817,1727],[13,963,2196],[14,1121,2743],[15,1291,3374],[16,1473,4095]].
