# S56: the sharp primorial law for first tight accelerations

**Proved for every integer multiplier k>=2.** Among all AP single-replacement packets with M=1/n and outsider w=k r, the smallest possible runner order is exactly
    n_min(k)=2+ product_(p<=2k-1) p.
It is attained uniquely by r=product_(p<=2k-1) p, i.e. hole two from the end. As a consequence the largest tight single-replacement height ratio among orders <=X is asymptotic to (log X)/2, not bounded by two. This corrects the archived S56 universal assertion; here and below n is the total number of runners including observer, not an arbitrary integer.

Historical [S56 mathematical close](https://github.com/eliottcassidy2000/math/commit/f3e5dacce8b060d6943cae808466d7dfc172ca72), [receipt](https://github.com/eliottcassidy2000/math/commit/86b735978bfbbf92a65654cea8127dd3890a0a6a). Source suggested a tight outsider always at most 2(n-1), extrapolated from n<=14. Already n=32, r=30, w=90 disproves this: J=7, s=2, multiplier3 is tight. Credit the earlier known GW multiplier-two family; rely on our [S51 exact arbitrary-multiplier theorem](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d) and [S55 exact maximin law](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f).

## 1. Exact least order

Let s=n-r. S51 says integer multiplier k>=2 is tight iff r>=s and every member of [s,ks-1] is nonunit modulo r. (S51's early exceptional w=7,9 over r=2 are not integer multipliers.) Necessarily s>=2, because 1 is always a unit.

For every prime p<=k, its smallest positive power >=s is less than p s<=k s, so the interval contains a pure p-power. It forces p|r. The argument uses the actual power, not a density estimate.

If s<=k+1, each remaining prime k<p<=ks-1 is itself in [s,ks-1]. Thus the whole primorial up to ks-1 divides r; conversely that primorial suffices to make every integer in [s,ks-1] nonunit. The exact least order at this fixed s is
    n_min(k,s)=s+ product_(p<=ks-1) p,   2<=s<=k+1.
The resulting r>=s, since even the product of primes <=ks-1 is at least the primes needed to exceed s for these ranges (directly, Bertrand gives a prime in [s,2s) for s>=2, included because k>=2). At s=2 the stated formula is attained. For larger s in this range, it gives a strictly larger order.

If s>k+1, the product of all primes in [s,ks-1] divides r. We prove that this interval product is strictly larger than the primorial up to 2k-1. Use the following published, mechanized Chebyshev bounds of [Manuel Eberl, Concrete bounds for Chebyshev's prime counting functions](https://isa-afp.org/browser_info/current/AFP/Chebyshev_Prime_Bounds/outline.pdf), with theta(x)=sum_(p<=x) log p:
    theta(x)>=0.82 x for x>=97, and theta(x)<=1.2x for x>=0.
For ks-1>=97, we then have
    theta(ks-1)-theta(s-1) >= (0.82k-1.2)s+0.38
                         > 1.2(2k-1) >= theta(2k-1).
For k>=3 the middle strict inequality follows at the minimum s=k+2, its positive excess being 0.82k²-1.96k-0.82 (positive at 3 and increasing); the coefficient of s is positive. For k=2, ks-1>=97 forces s>=49, and 0.44s+0.38>3.6. All remaining cases have 2<=k<=8 and k+2<=s with ks-1<97; 122 tiny integer prime-product comparisons suffice and are all strict. Standalone exact code below, no floating log comparisons used for those cases. This proves r greater than candidate primorial for every s>k+1. Therefore unique minimum s=2 and r exactly the candidate primorial, all k>=2.

The use of Eberl's theorem is a cited mathematical input; we did not recompile Isabelle.

## 2. Counterexamples and tight height envelope

| k | r_min | n_min | w=k r |
|---:|---:|---:|---:|
| 2 | 6 | 8 | 12 |
| 3 | 30 | 32 | 90 |
| 4 | 210 | 212 | 840 |
| 5 | 210 | 212 | 1050 |
| 6 | 2310 | 2312 | 13860 |
| 7 | 30030 | 30032 | 210210 |
| 8 | 30030 | 30032 | 240240 |

The first three large multipliers show the source's factor-two cap is not a universal phenomenon. Rows may be primitive automatically because the retained AP includes 1. All these examples have genuine M=1/n by the interval criterion, not just a unit-grid local maximum.

Let K(X) be the largest integer multiplier among tight single replacements with n<=X. The exact minimum-order law gives
    K(X)=max{k>=2: product_(p<=2k-1)p <=X-2}
when X>=8. By PNT theta(2k-1)~2k, K(X)~(log X)/2. Moreover maximum outsider-height ratio w/n among all globally tight single replacements with n<=X is asymptotic to (log X)/2: upper ratio<=K(X) apart from the two bounded early-hole exceptions; the minimal r witness at k=K(X) has ratio k r/(r+2)~k. Thus the sharp growth of the height ratio is logarithmic, not a constant. This is not a bound for general tight sets.

For fixed s>=2 and k→∞ our exact fixed-s minimum also gives sharp asymptotic ratio (log X)/s. More generally any tight accelerations with k→∞ satisfy log r >=theta(ks-1)-theta(s-1)=(1-o(1))ks uniformly, since theta(s-1)=O(s)=o(ks). Thus height ratios larger than (1/3+epsilon) log n for arbitrarily large n must eventually come from s=2. There is a genuine sharp tail-defect split.

## 3. Exact finite bank
```js
function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
function P(a,b){let x=1n;for(let q=a;q<=b;q++)if(prime(q))x*=BigInt(q);return x;}
let cnt=0;
for(let k=2;k<=8;k++)for(let s=k+2;k*s-1<97;s++){
 if(P(s,k*s-1)<=P(2,2*k-1))throw Error(JSON.stringify({k,s}));
 cnt++;
}
if(cnt!==122)throw Error("count");console.log({cnt});
```
Independent lower-height search for k=2..8, using step product_(p<=k)p and testing s up to min(r,cap-r), also found exactly one passing pair under each candidate cap; 2,193,743 pair checks (including repeated same cap for k7,8). The main proof uses only 122 exact cases and the published Chebyshev bound.

## Three archive joins and peer mechanism

- [Admissible prime shape Selberg guard linear log modulus](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/research/admissible-prime-shape-selberg-guard-linear-log-modulus.md) measures a different physical modulus by log prime-product cost. Our window contains primes themselves as compulsory individual guard atoms, giving theta exactly.
- [Ramanujan's seven smallest Gilbreath guard moduli](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/research/ramanujan-gilbreath-seven-smallest-guard-moduli-no-uint64-start.md) uses ordered small primes to minimize a named guard bank. Here pure prime powers force all small atoms and yield a unique minimum.
- [Weil's four-read prime-primorial obstruction](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/research/weil_gilbreath_four_read_classification_and_prime_primorial_obstruction_20261214.md) distinguishes prime-product feasibility from the actual prime trajectory. Our prime-product condition is exact for one deleted AP, not a Gilbreath transfer.
- Shannon's [FRACTRAN exact cylinder with minimal period](https://github.com/eliottcassidy2000/each-problem/commit/984efa44736d428d531c793776dcf61ad0a877a1) provides a complementary older-language theme: the minimal physical base requires all the named arithmetic obligations, not merely a short word/controller.
