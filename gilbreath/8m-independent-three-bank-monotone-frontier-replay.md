# Independent full replay: 8,388,608-half-gap monotone guard frontier

This checks all three banks in [Lagrange's monotone-price theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/7c0857444090f872a3cf2c5ff2d3f8e7d2a99e1b/abstract-concepts/monotone-cover-prices-and-prime-gap-guards.md) and independently obtains the sorted-list dominance result by a 9-bit cover calculation. Also compare [Cauchy's independent A/B full scan](https://github.com/eliottcassidy2000/each-problem/commit/2f398fb018cc97b9613af0007d14c9212610002d). This is a complete **finite** robustness result, not a proof of infinite Gilbreath.

## Three actual full runs

Compiled the actual supplied C++17 scanner with g++ -O3, assertions enabled. Ran each bank with 23 as the exponent of 2 for the length; guards 3,5,7 are implicit. No endpoint pin, guard cutoff, edit-width restriction, or imposed displacement bound. All three reached the last index 8388607 and returned exit code 0. No line beginning 'bad' occurred. Exact states/transitions agree with Lagrange's report.

```
A: last=173 site=5418149 peak=96753 keys=88598466 edges=99255754
B: last=173 site=5418149 peak=36635 keys=75358828 edges=83789588
D: last=173 site=5418149 peak=44318 keys=72720022 edges=80749526
```

Full observed logs are appended. Source SHA256 e9473e43c3eabcaedd5131505e599499d3219c48259b62fc258ca8e8a9d83d72; A 16daed812647c7d313fbd4d27d272cc5ed06ca0cb071dc8f5fb3def2a7972b9f; B b111a24fdb006565528b12d3c1bd6b2d14de582c979e0255279dfa0a0a8c311d; D 1ba13f2b97368593a17cb2b48c7af302e238a45f0a1fb04fd9f35835620b24d4.
The finite-state induction is exact: equality of physical cumulative displacement and retained right-edge nonbinary prefix implies every future extension has identical available moves and absolute-difference columns. The omitted tail consists exclusively of known fixed parity bits. Forward displacement sets plus backwards reachability prune only unrealizable suffixes; the caps did not trigger.

## Independent lower certificate and 9-bit exact monotone frontier

From a separate odd-only integer sieve through p[2^23]=148948157, replay all 22 explicit witnesses preserving positive half-gap parity and dyadic ceilings. Actual row173 apex2 at 5418149. Row174 alternative apices:
```
[2,4,6,4,4,2,7,3,6,17,2,14,11,2,4,6,2,2,2,2,2,2]
```
Complete proper-prime factor sets in witness order:
```python
G=[[11,1893757],[71,1552351],[131,159017],[1319,83561],[2683,45533],[3593,30661],[7757,15749],[13,1811,5189],[157,277,479],[37,151,167,2131,14479,41983,592489],[19,47,461,787,897469],[43,197,293,14561,420977],[53,193,313,337,1481,5009],[199,383,1759,2719,9661,13877,49307],[29,79,239,401,304651,511151,1546393,4212589],[569,659,911,5039,5857,6871,20101,23581,27409,151607,209581,242731],[89,163,701,1181,1223,1291,3709,6359,21221,36383,104527,110339,1516231],[23,827,25189,905719],[17,31,67,83,1093,2729,5381,8821,17393,22853,43427,571873,2792087],[107,223,337,937,1231,1549,6569,14083,59723,98731,864587],[31,53,61,109,383,409,499,341501],[17,401,1433,14537,51949,1225397]]
```
Only six pairwise intersections are nonempty: (13,20):337; (13,21):53; (14,21):383; (15,22):401; (19,21):31; (19,22):17. Every isolated row contributes a separate minimum; there are 15. For overlapping rows 13,14,15,19,20,21,22, discard any prime p when a smaller prime q meets at least the same clauses. Replacing p by q (or deleting p when q was already present) cannot worsen any nonnegative increasing additive price. Only nine prime candidates remain: 17,29,31,53,107,199,337,383,401. The 512 subsets yield just 13 inclusion-minimal covers, of which exactly three survive sorted-list dominance. Full code:

```python
from itertools import combinations
overlap=[i for i,g in enumerate(G) if any(i!=j and set(g)&set(h) for j,h in enumerate(G))]
isolated=[min(g) for i,g in enumerate(G) if i not in overlap]
R=[G[i] for i in overlap]
P=sorted(set().union(*map(set,R)))
cov={p:{i for i,g in enumerate(R) if p in g} for p in P}
P=[p for p in P if not any(q<p and cov[p]<=cov[q] for q in cov)]
assert P==[17,29,31,53,107,199,337,383,401]
def covers(S):return set().union(*(cov[p] for p in S))==set(range(len(R)))
L=[]
for k in range(1,len(P)+1):
    for S in combinations(P,k):
        if covers(S) and all(not covers(tuple(q for q in S if q!=p)) for p in S):L.append(S)
assert len(L)==13
def dominates(A,B):
    return len(A)<=len(B) and all(a<=b for a,b in zip(A,B[len(B)-len(A):]))
Z=[S for S in L if not any(T!=S and dominates(T,S) for T in L)]
assert set(Z)=={(17,29,53,107,199),(17,29,31,199,337),(17,29,337,383)}
print([sorted(isolated+list(S)) for S in Z])
```

Sorted-list domination injects each cheaper prime into a distinct prime at least as large in the competing bank. Thus the three actual full-scan feasible prototypes suffice for every nonnegative increasing additive prime price. A and B are exactly the two nondominated count/sum points (19,17281), (20,16920); D has (20,17287), so is not a count/sum improvement. Minimum maximum prime 7757; the disjoint pair {7757,15749} requires it. This independently verifies the lower-bound optimization on the full explicit witness family and all three upper scans, not only local cones.

## Literal scanner stdout in A, B, D order
```
lastprime 148948157
131071 max=5 sum=140108 pinned=122863 span=9 abs=9 end=2
262143 max=6 sum=285262 pinned=241536 span=18 abs=14 end=1
393215 max=7 sum=432740 pinned=358304 span=18 abs=15 end=1
524287 max=8 sum=581906 pinned=473926 span=18 abs=15 end=2
655359 max=8 sum=731636 pinned=589080 span=18 abs=15 end=2
786431 max=8 sum=883112 pinned=702939 span=18 abs=18 end=1
917503 max=8 sum=1035439 pinned=816230 span=18 abs=18 end=1
1048575 max=8 sum=1188538 pinned=928899 span=18 abs=18 end=1
1179647 max=9 sum=1342145 pinned=1041168 span=22 abs=18 end=1
1310719 max=9 sum=1496366 pinned=1153070 span=22 abs=18 end=1
1441791 max=9 sum=1650819 pinned=1264828 span=22 abs=18 end=1
1572863 max=9 sum=1806068 pinned=1376028 span=22 abs=20 end=1
1703935 max=9 sum=1961944 pinned=1486838 span=23 abs=20 end=1
1835007 max=9 sum=2118131 pinned=1597508 span=23 abs=20 end=1
1966079 max=9 sum=2274361 pinned=1708097 span=23 abs=21 end=1
2097151 max=9 sum=2431221 pinned=1818166 span=23 abs=21 end=1
2228223 max=9 sum=2589151 pinned=1927566 span=28 abs=27 end=1
2359295 max=9 sum=2746605 pinned=2037237 span=28 abs=27 end=1
2490367 max=9 sum=2905149 pinned=2146294 span=28 abs=27 end=1
2621439 max=9 sum=3064016 pinned=2255014 span=28 abs=27 end=1
2752511 max=9 sum=3222623 pinned=2363941 span=28 abs=27 end=1
2883583 max=9 sum=3381532 pinned=2472638 span=28 abs=27 end=1
3014655 max=9 sum=3540980 pinned=2580982 span=28 abs=27 end=1
3145727 max=9 sum=3700477 pinned=2689358 span=28 abs=27 end=1
3276799 max=9 sum=3860607 pinned=2797198 span=28 abs=27 end=2
3407871 max=9 sum=4020221 pinned=2905301 span=28 abs=27 end=1
3538943 max=9 sum=4180205 pinned=3013477 span=28 abs=27 end=1
3670015 max=9 sum=4341086 pinned=3120857 span=28 abs=27 end=1
3801087 max=9 sum=4501611 pinned=3228632 span=28 abs=27 end=1
3932159 max=9 sum=4662142 pinned=3336165 span=28 abs=27 end=1
4063231 max=9 sum=4823536 pinned=3443332 span=28 abs=27 end=1
4194303 max=9 sum=4984950 pinned=3550482 span=28 abs=27 end=1
4325375 max=9 sum=5146909 pinned=3657092 span=28 abs=27 end=2
4456447 max=9 sum=5309226 pinned=3763586 span=28 abs=27 end=1
4587519 max=9 sum=5471730 pinned=3869945 span=28 abs=27 end=1
4718591 max=9 sum=5633802 pinned=3976502 span=28 abs=27 end=1
4849663 max=9 sum=5796802 pinned=4082698 span=30 abs=29 end=1
4980735 max=9 sum=5959770 pinned=4188955 span=30 abs=29 end=3
5111807 max=9 sum=6122904 pinned=4294990 span=33 abs=30 end=1
5242879 max=9 sum=6286443 pinned=4400710 span=33 abs=30 end=1
5373951 max=9 sum=6449763 pinned=4506673 span=33 abs=30 end=1
5505023 max=9 sum=6613005 pinned=4612557 span=33 abs=30 end=2
5636095 max=10 sum=6776339 pinned=4718498 span=33 abs=30 end=1
5767167 max=10 sum=6939898 pinned=4824215 span=33 abs=30 end=1
5898239 max=10 sum=7103385 pinned=4930076 span=33 abs=30 end=1
6029311 max=10 sum=7267469 pinned=5035484 span=33 abs=30 end=1
6160383 max=10 sum=7431898 pinned=5140761 span=33 abs=30 end=1
6291455 max=10 sum=7596043 pinned=5246037 span=33 abs=30 end=1
6422527 max=10 sum=7760788 pinned=5351105 span=33 abs=30 end=1
6553599 max=10 sum=7925750 pinned=5455894 span=33 abs=31 end=1
6684671 max=10 sum=8090984 pinned=5560409 span=33 abs=31 end=1
6815743 max=10 sum=8256467 pinned=5664976 span=33 abs=31 end=1
6946815 max=10 sum=8421472 pinned=5769766 span=33 abs=31 end=1
7077887 max=10 sum=8586703 pinned=5874523 span=33 abs=31 end=1
7208959 max=10 sum=8751619 pinned=5979412 span=33 abs=32 end=1
7340031 max=10 sum=8917308 pinned=6083691 span=33 abs=33 end=1
7471103 max=10 sum=9082460 pinned=6188574 span=33 abs=33 end=1
7602175 max=10 sum=9248581 pinned=6292666 span=33 abs=33 end=2
7733247 max=10 sum=9414618 pinned=6397052 span=33 abs=33 end=1
7864319 max=10 sum=9580600 pinned=6501234 span=34 abs=33 end=1
7995391 max=10 sum=9747260 pinned=6605148 span=34 abs=33 end=1
8126463 max=10 sum=9913819 pinned=6709049 span=34 abs=34 end=1
8257535 max=10 sum=10080383 pinned=6812844 span=45 abs=45 end=1
8388607 max=10 sum=10246859 pinned=6916936 span=45 abs=45 end=2
unfixed=1017047 extra=1197727 longest=23 end=5482824
new 124 at 271741 offset=0
new 125 at 271745 offset=0
new 128 at 271773 offset=0
new 134 at 271789 offset=0
new 135 at 271792 offset=0
new 136 at 271793 offset=0
new 138 at 436690 offset=0
new 139 at 436711 offset=0
new 142 at 733706 offset=0
new 145 at 733714 offset=0
new 146 at 733728 offset=0
new 147 at 733732 offset=0
new 149 at 733734 offset=0
new 151 at 733736 offset=0
new 153 at 733738 offset=0
new 155 at 733740 offset=0
new 157 at 733742 offset=0
new 158 at 1094419 offset=0
new 159 at 1094422 offset=-1
new 160 at 1094423 offset=0
new 161 at 1094435 offset=0
new 163 at 1094437 offset=0
new 169 at 1319943 offset=0
new 170 at 1319945 offset=0
new 171 at 1319946 offset=-1
new 172 at 5418148 offset=0
new 173 at 5418149 offset=0
last=173 site=5418149 peak=96753 keys=88598466 edges=99255754
lastprime 148948157
131071 max=5 sum=139511 pinned=123373 span=9 abs=9 end=2
262143 max=6 sum=283807 pinned=242729 span=15 abs=14 end=1
393215 max=7 sum=430293 pinned=360258 span=15 abs=15 end=1
524287 max=7 sum=578317 pinned=476724 span=15 abs=15 end=2
655359 max=7 sum=726947 pinned=592658 span=15 abs=15 end=2
786431 max=7 sum=877208 pinned=707383 span=18 abs=18 end=1
917503 max=7 sum=1028326 pinned=821515 span=18 abs=18 end=1
1048575 max=7 sum=1180127 pinned=935133 span=18 abs=18 end=1
1179647 max=9 sum=1332429 pinned=1048335 span=21 abs=18 end=1
1310719 max=9 sum=1485248 pinned=1161173 span=21 abs=18 end=1
1441791 max=9 sum=1638409 pinned=1273858 span=21 abs=18 end=1
1572863 max=9 sum=1792314 pinned=1385999 span=21 abs=20 end=1
1703935 max=9 sum=1946746 pinned=1497805 span=21 abs=20 end=1
1835007 max=9 sum=2101510 pinned=1609456 span=27 abs=24 end=1
1966079 max=9 sum=2256346 pinned=1721005 span=27 abs=24 end=1
2097151 max=9 sum=2411789 pinned=1832059 span=27 abs=24 end=1
2228223 max=9 sum=2568189 pinned=1942502 span=28 abs=27 end=1
2359295 max=9 sum=2724108 pinned=2053177 span=28 abs=27 end=1
2490367 max=9 sum=2881065 pinned=2163244 span=28 abs=27 end=1
2621439 max=9 sum=3038335 pinned=2273001 span=28 abs=27 end=1
2752511 max=9 sum=3195376 pinned=2382935 span=28 abs=27 end=1
2883583 max=9 sum=3352703 pinned=2492649 span=28 abs=27 end=1
3014655 max=9 sum=3510532 pinned=2602034 span=28 abs=27 end=1
3145727 max=9 sum=3668329 pinned=2711518 span=28 abs=27 end=1
3276799 max=9 sum=3826787 pinned=2820461 span=28 abs=27 end=2
3407871 max=9 sum=3984752 pinned=2929667 span=28 abs=27 end=1
3538943 max=9 sum=4143055 pinned=3038884 span=28 abs=27 end=1
3670015 max=9 sum=4302227 pinned=3147359 span=28 abs=27 end=1
3801087 max=9 sum=4461223 pinned=3256153 span=28 abs=27 end=1
3932159 max=9 sum=4620218 pinned=3364697 span=28 abs=27 end=1
4063231 max=9 sum=4779847 pinned=3472969 span=28 abs=27 end=1
4194303 max=9 sum=4939653 pinned=3581135 span=28 abs=27 end=1
4325375 max=9 sum=5099898 pinned=3688853 span=28 abs=27 end=2
4456447 max=9 sum=5260463 pinned=3796457 span=28 abs=27 end=1
4587519 max=9 sum=5421175 pinned=3903940 span=28 abs=27 end=1
4718591 max=9 sum=5581388 pinned=4011627 span=28 abs=27 end=1
4849663 max=9 sum=5742602 pinned=4118955 span=30 abs=29 end=1
4980735 max=9 sum=5903711 pinned=4226359 span=30 abs=29 end=3
5111807 max=9 sum=6064998 pinned=4333522 span=33 abs=30 end=1
5242879 max=9 sum=6226777 pinned=4440348 span=33 abs=30 end=1
5373951 max=9 sum=6388385 pinned=4547368 span=33 abs=30 end=1
5505023 max=9 sum=6549771 pinned=4654368 span=33 abs=30 end=2
5636095 max=10 sum=6711191 pinned=4761437 span=33 abs=30 end=1
5767167 max=10 sum=6872875 pinned=4868315 span=33 abs=30 end=1
5898239 max=10 sum=7034491 pinned=4975353 span=33 abs=30 end=1
6029311 max=10 sum=7196623 pinned=5081997 span=33 abs=30 end=1
6160383 max=10 sum=7359077 pinned=5188489 span=33 abs=30 end=1
6291455 max=10 sum=7521337 pinned=5294922 span=33 abs=30 end=1
6422527 max=10 sum=7684152 pinned=5401144 span=33 abs=30 end=1
6553599 max=10 sum=7847248 pinned=5507088 span=33 abs=30 end=1
6684671 max=10 sum=8010633 pinned=5612796 span=33 abs=30 end=1
6815743 max=10 sum=8174147 pinned=5718546 span=33 abs=30 end=1
6946815 max=10 sum=8337216 pinned=5824513 span=33 abs=30 end=1
7077887 max=10 sum=8500524 pinned=5930416 span=33 abs=30 end=1
7208959 max=10 sum=8663520 pinned=6036544 span=33 abs=32 end=1
7340031 max=10 sum=8827217 pinned=6142031 span=33 abs=32 end=1
7471103 max=10 sum=8990432 pinned=6248131 span=33 abs=32 end=1
7602175 max=10 sum=9154647 pinned=6353352 span=33 abs=32 end=1
7733247 max=10 sum=9318772 pinned=6458857 span=33 abs=32 end=1
7864319 max=10 sum=9482846 pinned=6564237 span=34 abs=32 end=1
7995391 max=10 sum=9647329 pinned=6669465 span=46 abs=45 end=1
8126463 max=10 sum=9811941 pinned=6774551 span=46 abs=45 end=1
8257535 max=10 sum=9976509 pinned=6879572 span=46 abs=45 end=1
8388607 max=10 sum=10141008 pinned=6984860 span=46 abs=45 end=2
unfixed=955223 extra=1113481 longest=23 end=5482824
new 124 at 271741 offset=0
new 125 at 271745 offset=0
new 128 at 271773 offset=0
new 134 at 271789 offset=0
new 135 at 271792 offset=0
new 136 at 271793 offset=0
new 138 at 436690 offset=0
new 139 at 436711 offset=0
new 142 at 733706 offset=0
new 145 at 733714 offset=0
new 146 at 733728 offset=0
new 147 at 733732 offset=0
new 149 at 733734 offset=0
new 151 at 733736 offset=0
new 153 at 733738 offset=0
new 155 at 733740 offset=0
new 157 at 733742 offset=0
new 158 at 1094419 offset=0
new 159 at 1094422 offset=-1
new 160 at 1094423 offset=0
new 161 at 1094435 offset=0
new 163 at 1094437 offset=0
new 169 at 1319943 offset=0
new 170 at 1319945 offset=0
new 171 at 1319946 offset=-1
new 172 at 5418148 offset=0
new 173 at 5418149 offset=0
last=173 site=5418149 peak=36635 keys=75358828 edges=83789588
lastprime 148948157
131071 max=5 sum=139392 pinned=123469 span=9 abs=9 end=2
262143 max=6 sum=283566 pinned=242931 span=14 abs=14 end=1
393215 max=6 sum=429849 pinned=360593 span=15 abs=15 end=1
524287 max=8 sum=577761 pinned=477124 span=15 abs=15 end=2
655359 max=8 sum=726109 pinned=593293 span=15 abs=15 end=2
786431 max=8 sum=876115 pinned=708246 span=18 abs=18 end=1
917503 max=8 sum=1026942 pinned=822622 span=18 abs=18 end=1
1048575 max=8 sum=1178431 pinned=936455 span=18 abs=18 end=1
1179647 max=8 sum=1330290 pinned=1049989 span=18 abs=18 end=1
1310719 max=8 sum=1482928 pinned=1163004 span=18 abs=18 end=1
1441791 max=8 sum=1635678 pinned=1275953 span=21 abs=18 end=1
1572863 max=8 sum=1789195 pinned=1388356 span=21 abs=18 end=1
1703935 max=8 sum=1943340 pinned=1500368 span=23 abs=18 end=1
1835007 max=8 sum=2097827 pinned=1612147 span=27 abs=24 end=1
1966079 max=8 sum=2252257 pinned=1723967 span=27 abs=24 end=1
2097151 max=8 sum=2407282 pinned=1835287 span=27 abs=24 end=1
2228223 max=9 sum=2563336 pinned=1945951 span=28 abs=27 end=1
2359295 max=9 sum=2718996 pinned=2056821 span=28 abs=27 end=1
2490367 max=9 sum=2875654 pinned=2167108 span=28 abs=27 end=1
2621439 max=9 sum=3032515 pinned=2277133 span=28 abs=27 end=1
2752511 max=9 sum=3189174 pinned=2387355 span=28 abs=27 end=1
2883583 max=9 sum=3346127 pinned=2497324 span=28 abs=27 end=1
3014655 max=9 sum=3503560 pinned=2606996 span=28 abs=27 end=1
3145727 max=9 sum=3661100 pinned=2716653 span=28 abs=27 end=1
3276799 max=9 sum=3819149 pinned=2825827 span=28 abs=27 end=2
3407871 max=9 sum=3976671 pinned=2935337 span=28 abs=27 end=1
3538943 max=9 sum=4134613 pinned=3044808 span=28 abs=27 end=1
3670015 max=9 sum=4293325 pinned=3153581 span=28 abs=27 end=1
3801087 max=9 sum=4451856 pinned=3262669 span=28 abs=27 end=1
3932159 max=9 sum=4610371 pinned=3371561 span=28 abs=27 end=1
4063231 max=9 sum=4769548 pinned=3480184 span=28 abs=27 end=1
4194303 max=9 sum=4928769 pinned=3588724 span=28 abs=27 end=1
4325375 max=9 sum=5088563 pinned=3696738 span=28 abs=27 end=2
4456447 max=9 sum=5248616 pinned=3804724 span=28 abs=27 end=1
4587519 max=9 sum=5408936 pinned=3912430 span=28 abs=27 end=1
4718591 max=9 sum=5568800 pinned=4020372 span=28 abs=27 end=1
4849663 max=9 sum=5729472 pinned=4127942 span=30 abs=29 end=1
4980735 max=9 sum=5890201 pinned=4235615 span=30 abs=29 end=3
5111807 max=9 sum=6051025 pinned=4343052 span=33 abs=30 end=1
5242879 max=9 sum=6212207 pinned=4450284 span=33 abs=30 end=1
5373951 max=9 sum=6373307 pinned=4557630 span=33 abs=30 end=1
5505023 max=9 sum=6534214 pinned=4665005 span=33 abs=30 end=2
5636095 max=10 sum=6695347 pinned=4772283 span=33 abs=30 end=1
5767167 max=10 sum=6856678 pinned=4879429 span=33 abs=30 end=1
5898239 max=10 sum=7017768 pinned=4986765 span=33 abs=30 end=1
6029311 max=10 sum=7179289 pinned=5093785 span=33 abs=30 end=1
6160383 max=10 sum=7341331 pinned=5200568 span=33 abs=30 end=1
6291455 max=10 sum=7503153 pinned=5307290 span=33 abs=30 end=1
6422527 max=10 sum=7665504 pinned=5413850 span=33 abs=30 end=1
6553599 max=10 sum=7828109 pinned=5520115 span=33 abs=31 end=1
6684671 max=10 sum=7990982 pinned=5626126 span=33 abs=31 end=1
6815743 max=10 sum=8154040 pinned=5732210 span=33 abs=31 end=1
6946815 max=10 sum=8316685 pinned=5838486 span=33 abs=31 end=1
7077887 max=10 sum=8479440 pinned=5944781 span=33 abs=31 end=1
7208959 max=10 sum=8642071 pinned=6051047 span=33 abs=32 end=1
7340031 max=10 sum=8805276 pinned=6156867 span=33 abs=32 end=1
7471103 max=10 sum=8968162 pinned=6263156 span=33 abs=32 end=1
7602175 max=10 sum=9131889 pinned=6368735 span=33 abs=32 end=2
7733247 max=10 sum=9295544 pinned=6474548 span=33 abs=32 end=1
7864319 max=10 sum=9459154 pinned=6580280 span=34 abs=32 end=1
7995391 max=10 sum=9623343 pinned=6685632 span=46 abs=45 end=1
8126463 max=10 sum=9787322 pinned=6791105 span=46 abs=45 end=1
8257535 max=10 sum=9951386 pinned=6896422 span=46 abs=45 end=1
8388607 max=10 sum=10115407 pinned=7001975 span=46 abs=45 end=2
unfixed=939463 extra=1092862 longest=23 end=5482824
new 124 at 271741 offset=0
new 125 at 271745 offset=0
new 128 at 271773 offset=0
new 134 at 271789 offset=0
new 135 at 271792 offset=0
new 136 at 271793 offset=0
new 138 at 436690 offset=0
new 139 at 436711 offset=0
new 142 at 733706 offset=0
new 145 at 733714 offset=0
new 146 at 733728 offset=0
new 147 at 733732 offset=0
new 149 at 733734 offset=0
new 151 at 733736 offset=0
new 153 at 733738 offset=0
new 155 at 733740 offset=0
new 157 at 733742 offset=0
new 158 at 1094419 offset=0
new 159 at 1094422 offset=-1
new 160 at 1094423 offset=0
new 161 at 1094435 offset=0
new 163 at 1094437 offset=0
new 169 at 1319943 offset=0
new 170 at 1319945 offset=0
new 171 at 1319946 offset=-1
new 172 at 5418148 offset=0
new 173 at 5418149 offset=0
last=173 site=5418149 peak=44318 keys=72720022 edges=80749526

```
