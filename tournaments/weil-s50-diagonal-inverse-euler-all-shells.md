# All fixed-order expansion of diagonal inverse Euler versus true connectivity

Source [Opus S50](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80) has valid diagonal inverse-Euler integers, but calls them connected k-ary matrices. Its file b001242_v2 is also not the actual [OEIS A001242](https://oeis.org/A001242), which begins 1,274,48076 and is an unrelated integer sequence. The exact [A002724](https://oeis.org/A002724) square-matrix definition and previous [bivariate connectivity theorem](https://github.com/eliottcassidy2000/each-problem/commit/c517364c0c6d13b8f4954e99b5cd8493c61a02cc) make the distinction precise. We add a full all-fixed-order asymptotic expansion of the *incorrectly interpreted but arithmetically legitimate* diagonal transform.

## 1. Formal diagonal inversion
Fix q>=2. Let A(r,s) be the number of r×s matrices of q symbols modulo independent row/col permutations, one symbol designated zero. Put B_n=A(n,n), B(x)=sum B_n x^n, B_0=1. Define e_n by B(x)=prod_(n>=1)(1−x^n)^(-e_n), do not assume a connected-component meaning. Let c_s=[x^s]B(x)^(-1). For every fixed J>=0,

    e_n = sum_(s=0)^J c_s B_(n−s) + O_(q,J)(B_(n−J−1)).

In particular e_n=B_n−q B_(n−1)+(q²−B_2)B_(n−2)+O(B_(n−3)) and B_2=(q^4+3q²)/4.

Proof. The diagonal Burnside estimates give B_m~q^(m²)/(m!)² and bounded uniform ratio for m>=1 ([orbit orbit-defect proof](https://github.com/eliottcassidy2000/each-problem/commit/c3343776c1e51381dbdf8c4fb82454164118076d)). Expand log B=Σ_(l>=1)(−1)^(l−1)(B−1)^l/l. If a composition of n has unique part n−s>n/2, it has l possible placements, canceling the 1/l. The other parts are an ordered composition of s, each with product weights B_j and sign (−1)^(l−1). Their total is exactly [x^s]1/B. This handles every strictly giant part, not just a heuristic large term in log.

For u=J+1 and u<=s<n/2, the sum of absolute weights of ordered small compositions is <=2^s q^(s²) (since B_j<=q^(j²)). Relative to B_(n−u), the resulting absolute contribution is O_q(2^s n^(2(s−u)) q^(−2(s−u)(n−s−u)+u²)). For fixed u and n sufficiently large, sum geometrically using n−s−u>=n/2−u. With no giant, every part<=n/2, so sum of squares<=n²/2, and even 2^n ordered compositions are negligible compared to B_(n−u). Finally formal Euler inversion is e_n=Σ_(d|n) mu(d)/d [x^(n/d)]log B. The d>=2 logs only use total index <=n/2 and are negligible by the same crude composition bound. This proves the expansion in every fixed number of shells. In particular e_n is eventually positive, but positivity does not make it a count of connected components.

## 2. Quantitative size of the interpretation error
Let C_n be the TRUE connected balanced support count. The proved previous theorem gives
    B_n−C_n = 2A(n−1,n)+(q−2)B_(n−1)+o(B_(n−1)).
The new inverse-Euler expansion therefore gives
    e_n−C_n = 2A(n−1,n)−2 B_(n−1)+o(B_(n−1)).
The second exact rectangular-orbit coefficient is independent of q! In particular e_n−C_n~2n q^(−n) B_n, whereas B_n−e_n~q n² q^(−2n+1) B_n. Their ratio tends to infinity exponentially. The diagonal transform removes a vastly smaller shell than physical disconnection. No identification of diagonal Euler exponents with actual irreducible balanced atoms is claimed.

## 3. Independent integer reconstruction
Compute rectangular B_{ab} by the cycle-pair Burnside formula using integer numbers of permutations of each cycle type; do not use floating arithmetic. Take H(x,y)=(x partial_x+y partial_y)log Σ B_{ab}x^a y^b. Its coefficients via convolution:
    H_ab = (a+b)B_ab−Σ_(i+j>0) B_ij H_(a−i,b−j).
Indices are in the rectangle 0<=i<=a,0<=j<=b. H_00=0. The true connected count C_ab satisfies
    H_ab=Σ_(d|gcd(a,b)) ((a+b)/d) C_(a/d,b/d)
for a+b>0, with the usual gcd on the axes. Thus compute C_ab recursively by subtracting d>=2 terms and dividing by a+b. This is an integer implementation of the bivariate Euler identity. Separately the univariate Euler recursion recovers the archive's diagonal inverse coefficients.

Independently evaluated all rectangular entries through (10,10) for q=2,3,4. First ten inverse exponents match the historical three files exactly (30 entries), while C differs:
q=2: e = 2, 4, 24, 242, 4930, 239391, 33119296, 14617488036, 21437566561052, 105692245508828373
       C = 1, 2, 13, 150, 3529, 194203, 29350896, 13668966399, 20662731749804, 103588456044907944
q=3: e = 3, 21, 665, 88125, 64513728, 302556673691, 9609538636639620, 2130507748867920800610, 3379830094532408862497015430, 39197937533061426207917392092055779
       C = 2, 15, 538, 79514, 61811680, 297508475085, 9547544742428924, 2125291394395052220572, 3376733334888751808877238430, 39184649568593469701460730006051306
q=4: e = 4, 66, 7956, 7845726, 79814391828, 9178003636975066, 12508383224779338517004, 209493510551764169174641714040, 44407122015794780736820643015997967344, 122042291672488606201622081899786287679295944946
       C = 3, 54, 7248, 7597998, 79028022711, 9150998470257030, 12497675427312018285537, 209442329248867422457891180626, 44404072074327330696583250534279644254, 122039963709442648163074698608811868589744165151
Also independently recalculated all 22 archive values of [A049312](https://oeis.org/A049312) by summing the rectangular binary Burnside values over a+b=n. Values match exactly: 1, 2, 4, 8, 17, 38, 94, 258, 815, 3038, 13804, 78760, 580456, 5647602, 73645352, 1297920850, 31031370360, 1007551636038, 44432872400460, 2661065508648436, 216457998880015366, 23920728651724212120. Unlike equal-shore diagonal restriction, the total-size sum retains every connected component and therefore its ordinary inverse Euler transform really is the connected colored bipartite count. No claim of checking the remaining middle digits of larger archived diagonal entries.

## Connections
- [Two-dimensional balance monoid](https://github.com/eliottcassidy2000/math/commit/bd13848c6776b3909fe8fe1ba606c3e83ee78caf) uses the two shore totals before extracting equality, exactly the ordering needed here.
- [Shared balance compiler](https://github.com/eliottcassidy2000/math/commit/43f7769619e359e08fcfec1938c9376c1ff1c327) shows a single balance constraint can bind otherwise independent selections; equality of total row/col sizes similarly does not force component balance.
- [High-color matrix jet](https://github.com/eliottcassidy2000/each-problem/commit/39ce199b3376d07518f15b5e594bc3d1a2330ac2) retains named cell orbits. The new expansion instead controls fixed-color n→infinity and the giant composition of the logarithm.
- The peer's robust SCC/Catalan giant-shell extensions likewise isolate actual largest blocks before applying an asymptotic. Here the giant logarithm placement cancels the 1/l factor and leaves the precise reciprocal coefficient, rather than a connected-component count.

This is a complete mathematical correction and independent finite source audit, not a new submission to OEIS.
