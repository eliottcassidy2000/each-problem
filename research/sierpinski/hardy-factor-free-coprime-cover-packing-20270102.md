# Factor-free coprime-packing obstruction for the five unresolved Sierpiński candidates
Date: 2027-01-02 UTC. Status: exact finite covering obstruction; **not** a proof of Sierpiński minimality.

The classical Selfridge cover proves 78557 is Sierpiński. PrimeGrid's [project description](https://www.primegrid.com/forum_thread.php?id=13913) lists the five unresolved smaller odd candidates, and [current status](https://primegrid.com/) shows continuing work. Each requires a prime of the form k·2^n+1 to establish minimality.

## Factor-free covering dual
Let N_n=k2^n+1 for 1<=n<=B, and P=product N_n. A private exponent means gcd(N_n,P/N_n)=1. Compute all such tests without individual division of the exponentially large product: construct a balanced product tree, start remainder P at root, and reduce each parent's remainder modulo the square of each child product. At the leaves obtain R_n=P mod N_n². Since N_n divides R_n, gcd(N_n,R_n/N_n)=gcd(N_n,P/N_n). Congruence follows because every child product divides its parent product.

If n is private, no prime divisor of N_n divides any other term in that window. Two terms sharing prime p must have ord_p(2) dividing their exponent difference (k is automatically a unit modulo p). If n is private, then d=ord_p(2)>max(n-1,B-n): otherwise n+d or n-d would lie in the window. Thus all private divisors for B=4096 have order strictly greater than 2048.

A family of pairwise coprime N_n is a dual certificate for covering cardinality: any set of primes dividing every N_n must contain a different prime for every family member. This does not exclude a growing cover, an infinite cover, or compositeness with no finite cover. It is not a primality test.

## Exact results
| k | private, B=2048 | private, B=4096 | pairwise-coprime packing, B=4096 |
| --- | ---: | ---: | ---: |
| 21181 | 25 | 47 | 85 |
| 22699 | 12 | 20 | 45 |
| 24737 | 28 | 50 | 85 |
| 55459 | 36 | 61 | 108 |
| 67607 | 8 | 17 | 40 |
| 78557 | 0 | 0 | 7 |

The last column is a verified lower bound, not a maximum claim. We combined the entire private set with a greedy admissible packing of other exponents. Five orderings were tried; no probabilistic assumption enters verification.

For 78557 the seven primes 3,5,7,13,19,37,73 cover exponent residues mod 36 (orders 2,4,3,12,18,36,9; hit residues 0,1,1,11,15,27,3). Each is smaller than N_n for n>=1. The seven pairwise coprime terms at exponents 953,343,158,2111,3099,351,3615 show that **the minimum covering cardinality for 78557 is exactly seven**. This equality does not require proving that any of the five unresolved candidates are Sierpiński.

The five lower bounds 85,45,85,108,40 exclude all finite covering schemes as small as Selfridge's, even if the divisor primes have arbitrary size.

## Compact exact replay (Python)
```python
from math import gcd
K=[21181,22699,24737,55459,67607,78557]
B=4096
private_expected={
  21181: [68,188,452,500,620,644,860,980,1004,1124,1148,1172,1244,1268,1292,1388,1508,1772,1820,1844,2060,2132,2300,2324,2372,2444,2612,2828,2852,2924,2972,3020,3140,3164,3260,3380,3404,3428,3548,3668,3764,3812,3908,3932,3980,4028,4052],
  22699: [190,478,550,910,1270,1414,1558,1774,1918,2062,2278,2350,2422,2638,2854,2998,3142,3358,3502,4078],
  24737: [103,127,151,223,487,511,607,703,751,967,991,1063,1111,1183,1231,1303,1327,1351,1471,1543,1567,1687,1711,1783,1807,1951,2047,2071,2191,2263,2383,2431,2551,2671,2743,2791,2863,3103,3223,3247,3271,3367,3463,3487,3703,3727,3751,3871,3991,4063],
  55459: [130,166,490,526,586,670,694,706,778,886,946,958,994,1018,1030,1054,1198,1210,1306,1390,1498,1558,1594,1606,1666,1678,1750,1786,1846,1894,1918,1954,1966,2038,2134,2278,2290,2314,2506,2614,2650,2674,2686,2794,2926,2938,3106,3154,3226,3286,3406,3478,3514,3646,3718,3730,3766,3874,3946,4018,4078],
  67607: [27,131,491,531,1107,1331,1611,1827,2051,2331,2411,2547,2651,2771,3731,3771,3851],
  78557: [],
}
extra={
  21181: [1,2,4,8,12,20,44,92,116,164,212,260,284,332,380,548,740,764,788,812,908,1052,1412,1532,1604,1868,2108,2180,2468,2492,2564,2660,2708,2732,3452,3500,3692,3788],
  22699: [4096,4095,4094,4090,4062,4030,3934,3862,3790,3718,3574,3430,3214,3070,2710,2494,2134,1702,1630,1342,838,694,622,334,262],
  24737: [4081,3279,896,3175,2087,727,3163,3943,2911,2767,3127,2527,3631,3967,943,463,1831,2623,31,1591,631,3007,2143,271,1903,2407,1423,2647,4087,3823,3151,1087,1663,1207,2311],
  55459: [1310,231,3996,3582,1378,2014,874,3586,850,3694,1534,1630,3118,634,118,2218,3466,838,1138,454,334,3550,1714,2818,1858,658,2026,298,2098,2854,1774,3010,2638,3034,2866,418,3658,406,3178,2434,94,3898,3394,4054,3298,1930,2470],
  67607: [4096,4095,4093,4091,4067,4059,4051,4011,3987,3971,3891,3627,3267,3011,2691,2187,1931,1571,1251,1211,971,251,171],
  78557: [953,343,158,2111,3099,351,3615],
}
def private_sites(k,B):
    ns=[k*(1<<n)+1 for n in range(1,B+1)]
    tree=[ns]
    while len(tree[-1])>1:
        row=tree[-1]
        tree.append([row[i]*row[i+1] if i+1<len(row) else row[i]
                     for i in range(0,len(row),2)])
    rem=[tree[-1][0]]
    for row in reversed(tree[:-1]):
        rem=[rem[i//2]%(x*x) for i,x in enumerate(row)]
    assert all(r%x==0 for r,x in zip(rem,ns))
    return [i+1 for i,(r,x) in enumerate(zip(rem,ns)) if gcd(x,r//x)==1]
for k in K:
    assert private_sites(k,B)==private_expected[k]
    P=1
    for n in private_expected[k]+extra[k]:
        N=k*(1<<n)+1
        assert gcd(N,P)==1
        P*=N
    print(k,len(private_expected[k]),len(private_expected[k])+len(extra[k]))
cover=[(3,2,0),(5,4,1),(7,3,1),(13,12,11),(19,18,15),(37,36,27),(73,9,3)]
assert all(pow(2,d,p)==1 and (78557*pow(2,r,p)+1)%p==0 for p,d,r in cover)
assert all(any(n%d==r for p,d,r in cover) for n in range(36))
```

Earlier complementary result: [smooth-order cover obstruction](https://github.com/eliottcassidy2000/each-problem/commit/414d7a7a099a1f74b879dc70f1d0a47efe8054c7) excludes an entire infinite family of allowed prime orders. The present certificate bounds cardinality instead. It can scale using batch GCD, or via integer-programmed conflict-graph packings. Proving unbounded packing size would exclude all finite covers but would still not establish prime attainment. The actual target remains five independently certified primality witnesses.
