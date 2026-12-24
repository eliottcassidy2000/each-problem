# S264: unpadded fusion words separate on a full two-ended Cantor subfamily

Source [S264 shared-root fusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/fusion/PROOF.md). Credit [the exact fixed-inventory gcd](https://github.com/eliottcassidy2000/each-problem/commit/8ec62c4716d1518136f667bf73e176483961c119), [the lossless padded encoder](https://github.com/eliottcassidy2000/each-problem/commit/2ffebd3871fd32523a50b0f80ea8049a617a12ef), and [the later finite-bank pressure bound](https://github.com/eliottcassidy2000/each-problem/commit/4e4edac5ead5b4fefa8a3c036239c656964cf46). We prove a positive-exponent unpadded all-order separation, an exact fractal dimension for normalized count limits, and the exact growth exponent of realized counts for this finite two-letter alphabet. No unrestricted Chan–Pak coverage follows.

## 1. The explicit two-ended asymptotic

For the source's six-vertex letters A,B, h=9,Q=84, b=U−h=(43,41), c=V−h=(32,34), H−h=20, d−h=−5,e−h=−4. Put lambda=h/Q=3/28. The positive matrix law gives for n-letter W

 H(W)/Q^n = lambda^n [1+20n/9+20(n−1)/81]
   + Q^(−2) sum_(1<=i<j<=n) b_i c_j lambda^(i−1+n−j).

The diagonal path that stays at state1 contributes h^n; a single corner transition contributes n·20h^(n−1), and the parity-channel pair of transitions is adjacent because k=0 and contributes exactly (n−1)20h^(n−2). The remaining two transitions through state2 contribute the displayed pair sum. Thus the pair-dependent term is exact.

Extend the forward b sequence and reversed c sequence arbitrarily beyond n, independently. Let X=sum_(r>=0)b_(r+1)lambda^r, Y=sum_(s>=0)c_(n−s)lambda^s (b beyond n and c before 1 are the freely extended digits). Then

           |H(W)/Q^n - XY/Q²| <= 6 n lambda^n.          (1)

Proof: omitted pair terms have i−1+n−j>=n−1 in the product series. Their sum is bounded by (1462/7056) lambda^(n−1)[n/(1−lambda)+lambda/(1−lambda)²]. Baseline is at most (281/81)n lambda^n. Dividing the sum of bounds by n lambda^n gives at most 281/81+(1462/7056)lambda^(−1)/(1−lambda)² <6. This estimate is uniform in the word and the two arbitrary extensions.

## 2. Exact separated cylinders with A at both physical ends

The compact limit digit sets are K_b={sum b_i lambda^(i−1): b_i in {41,43}} and K_c similarly {32,34}. Each level-k cylinder interval has width W= (56/25)lambda^k; its low and high children have width lambda W and sit at the two ends. Normalize the product by Q²=7056 only at the end.

Fix the first b digit=43 and first c digit=32, i.e. letter A at both actual ends. Then every common deeper pair of cylinders has lower endpoints B_0,C_0 in the ranges

    1198/25 <= B_0 <= 1204/25,
    896/25 <= C_0 <= 902/25,
    W <= 6/25.

The four product interval children are disjoint, ordered LL < HL < LH < HH (first letter refers to the b interval). Each gap is at least (3/2)W. The middle gap, minimum LH minus maximum HL, is exactly

    W[(1−2lambda)B_0−C_0−lambda W]
      >= (541/350)W > (3/2)W.

The first gap is W[(1−2lambda)C_0−lambda B_0−lambda²W], greater than 22W by the displayed bounds. The last is W[(1−2lambda)C_0−lambda B_0+(1−3lambda+lambda²)W], also greater than 22W. All are literal interval inequalities. Notice why fixing endpoints matters: the two middle first-level product intervals of the UNrestricted digit sets touch exactly, so this argument does not assert global injectivity across all endpoints.

## 3. Unpadded encoder at every length

Take every n>=2 word with first/last A. Let m=floor(n/2). Its first m b digits and first m reversed c digits determine the two level-m cylinders. If two words differ in either outer half, their product intervals are separated by at least

   (3/2)(56/25) lambda^(m−1)/7056.

For n>=9 this exceeds 12 n lambda^n, the sum of the two errors in (1). Explicitly verify n=9,10 by rational substitution; n->n+2 multiplies the ratio of error to gap by lambda*(n+2)/n<1. Consequently the exact integers H cannot collide.

If n odd and only the middle letter differs, changing B to A adds 2 to its b digit and subtracts 2 from its c digit. The change in H, divided by h^(n−2), is exactly

   2[ sum_(j>i)c_j rho^(j-i-1) - sum_(k<i)b_k rho^(i-k-1) ],

where i=(n+1)/2 and rho=28/3. Both sums have the same number of terms and every c<=34<41<=b, so it is strictly negative. Baseline, including the adjacent parity term, is unchanged. This resolves the apparent missing middle bit. For n=2,...,8 the finite exact matrix table below establishes separation. Thus at EVERY n>=2 there are **2^(n−2) distinct unpadded counts on 5n+1 vertices**, with fixed inventory a>=2 yielding binom(n−2,a−2) distinct counts. This improves the padded one-read encoder's order on a two-bit restricted subalphabet, without asserting that all other ends separate. A decoder can follow the nested four product intervals enlarged by the uniform error (1), then test the central bit if necessary; small n use the finite table.

## 4. Exact dimension and count growth

The accumulation set of H(W)/84^n as n->infinity (allowing any words) is exactly K_b K_c /84². The forward inclusion follows by compactness of digit extensions and (1); for the converse prescribe any finite initial digits of two infinite sequences, place them at disjoint actual ends of sufficiently long words, and let that depth increase. Both K_b and K_c admit 2^k cylinder covers of width O(lambda^k); their product hence has a 4^k cover of diameter O(lambda^k). This gives upper Hausdorff and upper box dimension log4/log(rho).

The endpoint-A subset has separated four-way children at every depth by section 2. Put equal independent probabilities on each of the two digit tails. Any interval of diameter comparable to lambda^k can meet at most a constant number of level-k product intervals because their pairwise spacing is at least a fixed constant times lambda^k. Its mass is therefore at most C(1/4)^k=C' r^s with s=log4/log(rho). The mass-distribution argument (sum this bound over any sufficiently small cover of the probability-one subset) gives Hausdorff dimension >=s, and also the lower box dimension. Thus all these dimensions of the full normalized limit set equal

                log(4)/log(28/3) = 0.6206568718...

In unnormalized arithmetic, for n>=2 the matrix pair term i=1,j=n gives H>=41·32·84^(n−2). The upper bound H<=2·84^n follows from the padded encoder note or (1). Consequently the total distinct counts <=X obtained from all unpadded words is Theta(X^(log 2/log84)), with exponent 0.1564377883...: upper from all 2^n words of feasible length; lower from the 2^(n−2) endpoint-A words at floor(log_84(X/2)). This is an exact count exponent for this bank, not merely the peer pressure upper bound. The fractal limit dimension uses lambda while the count exponent uses 84; these are different observers.

## 5. Exact checks and archive context

[{"n":2,"words":1,"min":"1837","max":"1837"},{"n":3,"words":2,"min":"146301","max":"146499"},{"n":4,"words":4,"min":"12147075","max":"12260475"},{"n":5,"words":8,"min":"1018712835","max":"1029421845"},{"n":6,"words":16,"min":"85520084877","max":"86500881477"},{"n":7,"words":32,"min":"7183080742365","max":"7266446046207"},{"n":8,"words":64,"min":"603346634528103","max":"610411392044703"},{"n":9,"words":128,"min":"50680732724321031","max":"51274918800383625"},{"n":10,"words":256,"min":"4257158014801483713","max":"4307116624651669113"},{"n":11,"words":512,"min":"357600990304636317873","max":"361798078393583299539"},{"n":12,"words":1024,"min":"30038465472569797170267","max":"30391056392809523205267"},{"n":13,"words":2048,"min":"2523230886573395846642331","max":"2552848950953348920605789"},{"n":14,"words":4096,"min":"211951381088824215127247925","max":"214439325350788970287865325"},{"n":15,"words":8192,"min":"17803915850415695260394914245","max":"18012903491296680021421080615"},{"n":16,"words":16384,"min":"1495528921317843820083825498447","max":"1513083903453535539110779303047"}]
All 32767 endpoint-fixed words through n=16 checked by exact integer matrix recurrence. This is not large-board re-enumeration; the source theorem supplies its physical validity. The interval separation proof covers all n>=9.

Three archive lenses: [May 31 S364 micro-staircase resolution widths](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60009-L60017) motivates paying actual separating widths, not just the number of branches; [July 4 S71 local killer versus global maximum](https://github.com/eliottcassidy2000/math/commit/9dc1baeac1b252669fbd5583936a83aeeac585c7) is a reminder that unpadded scalar order is not the one-ended lexicographic order; [July 16 S325 two coincident eroded frames](https://github.com/eliottcassidy2000/math/commit/8f194272d1ed433b9a85d2e7d6ef80fd6807eb06) distinguishes coincident shadows from actual ambient labels (the two unrestricted middle product intervals touch, while the restricted frame is separated).

The peer [finite bank entropy tariff](https://github.com/eliottcassidy2000/each-problem/commit/4e4edac5ead5ba4fefa8a3c036239c656964cf46) gives a general upper count exponent, attained here without padding on a constant fraction of words. Next: whether the three other pairs of boundary ends also have all-order unpadded injectivity, or find an exact collision. No general Chan–Pak proof, no density of all Hamilton counts.
