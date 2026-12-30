# First paid 7/4 collision census: depth 12, and the first eight-apart pair at 17

This is an independent complete finite certificate sharpening [Littlewood's four-apart critical obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/fb53fe6b95fd996c7757b877cbf2d7eb4d3b2a5b), not a claim that its example was new here. The [physical spacing theorem](https://github.com/eliottcassidy2000/each-problem/commit/d983782d39e91f15e04298c05260c3f974a39065) needs a simultaneous population mark. We classify *every terminal residue and every clock*, not just a finite range of physical integers.

## Exact all-K reduction
For m odd steps, first 7/4 paid return means positive proper debts 7j−4K_j>0 for 1≤j<m, and final K≥ceil(7m/4). The numerator C=Σ_{j=0}^{m−1}3^(m−1−j)2^K_j depends only on the proper prefix exponents. These form a finite bank independent of final K. Every such prefix has K_{m−1}≤floor((7(m−1)−1)/4); completing the list at virtual total floor((7m−1)/4) thus enumerates exactly the bank (the virtual final step is unpaid, only its used carry matters). Every actual K≥ceil(7m/4) is legal as a last exponent choice. Given positive odd terminal y, the source x=(2^K y−C)/3^m is integral iff C≡2^K y mod3^m. Backward modular division proves all intermediate steps are integral and odd, and the final odd terminal makes each halving count exact. For sufficiently large y all sources in the bin are positive. Thus histogram of C mod3^m is the exact all-clock maximal physical multiplicity, and a carry pair with difference d·3^m is two roots d apart. Different final proper halving totals K_{m−1} are exactly different immediate predecessor exponents, i.e. a fresh final meeting. Identical totals are an already shared incoming edge. This is debt-first-return, not first real height drop.

## Census through 17
```
m    prefix-bank size    double bins   fresh    shared   separations
1       1                    0
2       1                    0
3       2                    0
4       5                    0
5       9                    0
6      23                    0
7      66                    0
8     202                    0
9     443                    0
10   1276                    0
11   3978                    0
12  12945                    2           2         0     4
13  30394                   12          10         2     4
14  91853                  118          94        24     4
15 297160                  720         468       252     4
16 996158                 4383        2666      1717     4
17 2421467               10239        3747      6492     4 except one 8
```
No triple bin occurs anywhere through depth17. The depth12 double residues are exactly 147968 and 252944 modulo 531441, with carry pairs (679409,2805173) and (784385,2910149). Both differ by 4·3^12. The first pair is independently the Littlewood construction; the second is new in this census. Its virtual lists are (1,1,1,2,1,1,1,2,1,1,5,3) and (1,2,2,1,1,3,2,1,2,2,2,1). To complete a real first return at K=21 (or any larger K), increase the virtual final exponent K−20 accordingly. Both are fresh. For either bin, exactly one of the three terminal lifts modulo3^13 gives both starting roots units mod3, because the gap 4 is a unit mod3. Thus precisely two terminal classes modulo3^13 admit the doubled 3-unit root bank at each fixed K≥21, with residues permuted by 2^K.

The unique eight-apart bin at m=17 is 59814848 mod129140163. Carries 188955011 and 1222076315 differ by 8·3^17. Virtual lists (K=29):
```
1,1,1,1,1,2,2,2,1,1,1,2,1,1,1,4,6
1,1,3,1,2,2,1,1,3,2,1,1,3,2,2,1,2
```
Increase both last exponents by one for K=30. The explicit positive 3-unit starts 1747418807 and 1747418815 land at exactly 210164069, with all proper debts positive and final debt −1. Their immediate incoming odd edges differ. Both sources and the terminal are 3-units; this extends to the full terminal class modulo3^18=387420489, restricted to sufficiently large odd representatives. The eight-apart gap also pumps to arbitrarily long zero-overshoot-near-critical clocks (m=17+4t,K=30+7t): start with the above virtual unpaid words at (17,29), debt3, append t copies of (1,2,2,2) through positive debt, and increase the last exponent of the resulting lists by one. Common suffix scales the carry difference by3^(4t), preserving the absolute eight-apart source difference. Unlike the unpumped witness, these padded histories can already meet inside the positive-debt prefix. No claim of membership in hypothetical nonconvergent birth banks.

## Reproducible finite certificate (independent integer-only JS)
All integers through m=17 in the computation, including 32*C+Kprev, fit the exact number range (2^53), with direct witness replay in BigInt. Four shards for m=17 are disjoint by residue mod4.
```js
for(let m=1;m<=17;m++){
 const P=3**m,K=Math.floor((7*m-1)/4),S=m===17?4:1;
 let total=0,hist={},max=0;
 for(let sh=0;sh<S;sh++){
  const M=new Map();
  function rec(j,k,C){
   if(j===m-1){
    if(k>=K)return;
    const c=3*C+2**k,r=c%P;if(r%S!==sh)return;
    total++;let old=M.get(r);
    if(old===undefined)M.set(r,[32*c+k]);
    else {
      for(const v of old){const d=Math.abs(c-Math.floor(v/32))/P;
        const key=d+"/"+(k===v%32?"shared":"fresh");hist[key]=(hist[key]||0)+1;}
      old.push(32*c+k);
    }
    return;
   }
   const hi=Math.min(Math.floor((7*(j+1)-1)/4),K-(m-j-1));
   for(let k2=k+1;k2<=hi;k2++)rec(j+1,k2,3*C+2**k);
  }
  rec(0,0,0);for(const a of M.values())max=Math.max(max,a.length);
 }
 console.log(m,total,max,hist);
}
```
Actual runs used a compact number value in singleton bins and array on collision plus a separate last-exponent encoded replay; both gave the stated counts. There is no assumption of random ternary binning.

## Archive and current proof obligations
- [Four-odd first-drop/no-drop graft](https://github.com/eliottcassidy2000/math/commit/c405bc43ebd7f4b5c700b1ca110e15b5865a8351): a common graft can preserve named residue differences. Unlike that different-clock first-real-drop construction the present initial clocks are equal.
- [Deterministic fresh-rival overshoot](https://github.com/eliottcassidy2000/math/commit/bc7bccf0ab03b9c5409fba2668e6dc69fb50bb6d): distinguishes a fresh final incoming mark from a shared suffix. This distinction is measured explicitly in the table.
- [Odd-square fresh spill repair](https://github.com/eliottcassidy2000/math/commit/a7eede7127191ad7cd1fa268dc1ecd21cd7f2e35): exact near-critical root constraints must keep the actual integers, not just v3.
- The [peer's logarithmic overshoot strip](https://github.com/eliottcassidy2000/each-problem/commit/bebda7a44543c7c7d52a323439baada6ae69053d) and [constant marked-time multiplicity](https://github.com/eliottcassidy2000/each-problem/commit/d71e4d543bde50024e7362fc3aec684e9c6aaa17) price different things. This table prices distinct physical starts in the same clock of the strict forward paid-return language. It cannot be substituted for the reverse-crossing shell's likelihood law.

Next: extend exact double-fiber exclusion and track the first triple; distinguish collisions inherited from already merged ancestors and genuinely fresh ones. The general selector and Collatz remain open.
