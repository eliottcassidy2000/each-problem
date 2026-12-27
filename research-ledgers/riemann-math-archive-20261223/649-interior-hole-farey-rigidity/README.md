# Transfer 649 — exact missing-one Farey geometry and every resonant one-coordinate replacement

Source [mac-mini S111](https://github.com/eliottcassidy2000/math/commit/d9463eed86c9e594a68267fca1f5e21be7ea08de) excludes a special resonant family. In view of [Transfer 648](https://github.com/eliottcassidy2000/each-problem/commit/42d8ab9ba3f28b03330e90ef949ffa48a231ed72), absence of a multiple of n+1 is equivalent on the tight locus to *existence* of a shallow reduced clock, not automatically to exclusion of all deep clocks. We prove the all-height one-coordinate result: replacing any j of [1..n] by K>n congruent to 0 or j modulo n+1 gives strict clearance above 1/(n+1), except for the single known {1,3,4,7}. For prime n+1 this classifies all one-hole replacements.

## 1. Exact deleted-runner roof

Set q=n+1, n>=3, h=1/q, P=[1..n] without j. On an ordinary Farey interval a/b<c/d of order n the AP clearance is min(x,y), x=bt-a,y=c-dt. If neither b nor d equals j, it is unchanged. If b=j and d remains, the new clearance is min(2x,y) if 2j<=n, and y if 2j>n. Reflect if d=j.

Proof: the usual unimodular basis ((a,b),(c,d)) represents any integer pair (z,v) for 1<=v<=n. No fraction of these denominators lies in the open cell. On the left, second coefficient zero gives a positive multiple of (a,b), with least available multiple 2 if 2j<=n, otherwise none. Every other left fraction has coefficients u>=1,v'<=-1, hence vt-z=u x-v' y>=y. On the right the retained endpoint realizes y and all right fractions give distance at least y by reflection. Thus only the doubled deleted slope or ordinary opposing slope binds.

Ordinary roofs peak at 1/(b+d)<=h. So all strict h-good components of P lie adjacent to reduced fractions a/j. For j>=2, a a unit mod j, put x0=a/j and let its left/right neighbors have denominators b,d in [q-j,n], with ab=1,ad=-1 mod j. If 2j<=n, there are two separated components
  (x0-(q-j)/(jq b), x0-1/(2jq)) and
  (x0+1/(2jq), x0+(q-j)/(jq d)).
The right width is (2q-2j-d)/(2jdq)>0.
If 2j>n, the two cells merge into (x0-(q-j)/(jq b), x0+(q-j)/(jq d)); the center itself is strictly safe at value 1/j. At j=1 the endpoint components are (1/(2q),1/q) and its reflection. These formulas describe the strict open set and every arbitrary-phase projection input. Its component count is 2phi(j) for 2j<=n and phi(j) otherwise. M(P)=2/(2j+d_min) in the first regime, d_min the least denominator in [q-j,n] coprime to j (including j=1); in the second it is 1/j.

## 2. Actual length and endpoint test

Write K=qk+r, r=0 or j, k>=1. Killing every strict old-good point requires each component to fit inside a single closed danger interval of width 2/(qK). Both endpoint phase distances must be <=h by continuity. Failure of either condition proves strict survival. For 2j<=n, if k>=2j, a right width multiplied by K is at least k(2q-2j-d)/(2jd)>=(2q-2j-d)/d>=2/n>2/q. Thus only k<2j can be hostile.

If 2j>n, the deleted center x0 is strictly safe in P. If j does not divide K, its new clearance is >=1/j>h. If j|K then j|qk in both residue classes. With g=gcd(j,q)<=q-j, we have k>=j/g. The available right width (q-j)/(jq d) multiplied by K is at least (q-j)/(g d)>=1/d>1/q. Starting at integer phase Kx0, a strict good phase occurs before the interval ends. Both residue classes are thus loose for every large j.

## 3. Divisible replacement always loose

For j>=2,2j<=n, at the inner endpoints x0 +/-1/(2jq), added phase K=qk equals k(2qa +/-1)/(2j) mod 1. Since q>2j, the smallest nonzero grid distance is 1/(2j)>h. Killing both forces 2j to divide both k(2qa+1), k(2qa-1). Subtract to deduce j|k; the factors are odd, so 2j|k, contradicting the length test. At j=1 the inner endpoint phase k/2 requires k even, after which length wins. This excludes every n,j,K with q|K, not just aligned AP extensions.

## 4. Congruent replacement: unique exception

For j>=2,2j<=n,K=j+qk, inner endpoint phases mod 1 are m_+/(2j)+1/(2q), m_-/(2j)-1/(2q), where m_±=k(2qa±1) mod2j. Since q>2j, killed endpoints require m_+ in {0,-1}, m_- in {0,1}; nonzero options possible only if q<=3j. Residues of magnitude >=2 have distance at least 1/j-1/(2q)>h, and wrong-sign unit also exceeds h. Difference m_+-m_-=2k mod2j is even, so mixed cases impossible. Both zero forces 2j|k, ruled out by length. Otherwise (-1,1) for every unit a, requiring k=-1 mod j and 2j|4kqa. Since gcd(k,j)=gcd(a,j)=1 this gives j|2q. With 2j<q<=3j, only q=3j or q=5j/2.

- q=3j: plus congruence forces k=2j-1 as k<2j. Choose right neighbor d=2j+1, admissible and coprime to j. Projected width is at least (2j-1)^2/[2j(2j+1)]>2/(3j) for j>=2.
- q=5j/2: j even, every unit a odd. Plus congruence k(j+1)=-1 mod2j gives k=j-1, since (j+1)^2=1 mod2j. Choose d=2j-1, admissible and coprime. Projected width at least (j-1)(j+1)/[2j(2j-1)]>4/(5j) for even j>=4. Remaining j=2 gives q=5,k=1,K=7. P={1,3,4} has strict components (2/5,9/20) and (11/20,3/5), both killed by 7; t=1/5 is safe. Thus M=1/5.
- j=1: endpoint phase k/2+1/(2q) is strictly safe for odd k; even k>=2 yields projected width K/(2q)>2/q.

For prime q, any K nonzero mod q with K != j mod q leaves the signed unit shell of j singly occupied. At t=a/q with aj=1 mod q only the negative phase owner remains, so a sufficiently small displacement to the left makes all clearances strictly above h. Combined with sections 3-4, for prime n+1 every one-coordinate replacement is strictly loose except {1,3,4,7}. Composite q noncongruent replacements need not be loose: {1,3,4,5,9} is known tight at n=5,q=6.

## 5. Replay and three archive links

Independent exact interval replay holes.py: 817 punctured bodies (n=3..40), all components predicted; 10,288 possible nonunit-hole divisible replacement slots under the longest-component cutoff through n=300, none kills; 1,099 congruent replacement slots under cutoff through n=100, only (n,j,K)=(4,2,7). The proof does not rely on finite bounds.

- [Mac-mini S48 alignment bands](https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c): retain both endpoints. Deleted-cell denominators reduce the bands to an exact congruence.
- [Opus S700 shell-partner and k-clock hierarchy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55438-L55439): prime q noncongruent case is the signed shell's one-sided opening; divisible case needs refined physical geometry.
- [KPS S2 residue-liar family](https://github.com/eliottcassidy2000/math/commit/2c1331cdd5339a3c1d5ef404b6ab60bf95465c32): its specialized {1..11,13,12k} formula k/(12k+5) for k>=3 predates transfers 646-647, and deserves credit. The new theorem concerns an arbitrary interior runner and either resonant residue class. Fibonacci denominator 89 is a specialized marked slope, not a universal cutoff.
- Peer [Gauss product-marked wedge](https://github.com/eliottcassidy2000/each-problem/commit/a105ed72eec73af423ce776deb01221624e2cdb3) distinguishes boundary indices with different product marks. The Farey determinant similarly retains the diagonal denominator and distinguishes doubling from disappearance. This answers the interior-hole question with literal intervals, not a claim that product marks alone close two-hole bodies.

Index 4213; source mac-mini:2026-07-18:S111; transfer 649/5047. Next: two deleted speeds may remove both bounding slopes, at which point unimodular cross term x+y can bind. No full tight-content or LRC claim.
