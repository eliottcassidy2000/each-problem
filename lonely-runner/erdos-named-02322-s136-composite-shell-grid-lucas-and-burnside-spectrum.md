# S136 — composite antipodal shell clocks: exact full-grid two-shell spectrum at every odd modulus

Source [codex S136](https://github.com/eliottcassidy2000/math/commit/a55d7e5ed2b5d31d177c653a572e8f3e6ec88f56) and [C27 shell-transfer scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_c27_shell_transfer_spectrum_codex_s136.py). The [archived prime two-shell doubling-cycle decoder](https://github.com/eliottcassidy2000/math/commit/497eac15ac1337fec66cb8ec7ec0af80bb61c365) already proves the prime unit-clock independence polynomial. The new result is its **full composite grid extension including every nonunit time**, plus typed residue multiplicities and recursive 3-power Burnside spectrum.

## Exact theorem for odd C≥5

For a nonempty set of positive speeds S and an odd modulus C, let G_C(S)=max_{0≤a<C} min_{v∈S} ||av/C||. Record the occupied signed residue shells {±r}, 1≤r≤(C−1)/2. Let U=(Z/C)^*/{±1}, u=φ(C)/2. H is the set of absent unit shells. Multiplication by 2 permutes U; let its cycles be the graph with adjacent x,2x (a length-two orbit is a single edge, a length-one has a loop).

If a speed is zero mod C then G_C=0. Otherwise:
- Some UNIT time has clearance ≥2/C iff H is nonempty; strict clearance >2/C iff H contains an adjacent doubling pair.
- Some NONUNIT time has clearance >2/C iff **some maximal proper divisor C/p (p prime dividing C, C/p>1) divides none of the speeds**.
- Consequently G_C<2/C iff all unit shells are occupied AND every such C/p has a divisible speed; in that case G_C=1/C. Exactly G_C=2/C iff H is a nonempty independent set on the doubling graph AND every such proper divisor is blocked. These statements concern nonzero residue banks; the zero case was separate.

Proof: at unit a, avoiding absolute residue 1 gives first test; avoiding both 1 and 2 gives second, equivalent to both a^(−1) and 2a^(−1) missing. At nonunit a reduced denominator d<C is odd, with C/d≥3, so every nonzero residue mod d gives clearance ≥1/d≥3/C. A time of denominator d works iff no speed is divisible by d (multiplication by its numerator is a unit). If d is a proper divisor it divides a maximal proper divisor C/p, so checking those suffices. Conversely a blocking speed divisible by C/p blocks every time whose denominator divides C/p. The two cases use different marks and cannot be inferred from unit holes alone.

For C=2n−1 the LRC threshold 1/n lies strictly between 1/C and 2/C. Therefore full C-grid failure is exactly the zero case or the all-unit-plus-proper-divisor-blocker case, and a nonempty independent hole set with those blockers gives the exact second-gap **grid** value, not necessarily actual M.

## Counts for all C

Let L=least positive l with 2^l≡±1 mod C, so all signed unit cycles have length L and number u/L. Define I_L(z)=cycle independent-set polynomial (I_1=1; I_2=1+2z). The hole polynomial is I_L(z)^(u/L). Let b=(C−1−φ(C))/2 count nonunit shells. For every prime p with C/p>1, the group of shells of exact additive order p has size r_p=(p−1)/2. These groups are pairwise disjoint. A proper-denominator blocker is precisely an occupied shell in that group. Thus the number of nonzero-support masks with G_C≤2/C is
```
I_L(1)^(u/L) · 2^(b−Σr_p) · Π_p(2^r_p−1).
```
Removing the unit-hole factor gives the count with G_C=1/C; the difference gives equality G_C=2/C. For prime C the groups are absent. For signed lower/upper multiplicities replace each occupied shell by A(z)=(1−z)^(-2)−1. The length-k generating series for the no-zero G≤2/C bank is
```
[Σ_h [x^h]I_L(x)^(u/L) A(z)^(u−h)]
 ·(1+A(z))^(b−Σr_p) ·Π_p((1+A(z))^r_p−1).
```
Take [z^k]. If zero-count is allowed, its independent all-blocked series is z(1−z)^(-C). Thus we have the exact typed residue profile count without enumerating all high-dimensional compositions.

To retain the number of strict unit witnesses rather than only existence, use the earlier prime decoder transfer trace Tr([[1,x],[1,xy]]^L) for each cycle; x counts absent unit shells, y counts adjacent-hole ordered positions. Multiply by the proper-divisor visibility bank above. This does not assert independence of actual integer speed configurations.

## 3-power clock and Burnside

For C=3^a (a≥2), 2 generates the signed unit group, of odd order L=3^(a−1), by v3(2^(2·3^j)−1)=j+1 (binomial induction). There is ONE physical odd cycle; avoiding strict unit witnesses is Lucas/Zeckendorf cyclic nonconsecutivity. Deepest shell C/3 is compulsory for blocking nonunit times. At a=3 (C27), unit cycle length9, the hole polynomial is 1+9x+27x²+30x³+9x⁴, total76. The three intermediate gcd3 shells may be chosen freely; hence 608 absent-zero support masks with G≤2/27, of which 8 at1/27 and 600 at2/27. Exactly the full exhaustive histogram over 8,191 nonempty masks is:
|27G|1|2|3|4|5|6|7|8|9|10|11|12|13|
|--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|count|8|600|2198|1614|1008|1464|324|171|690|54|27|24|9|

Among 13-speed signed lower/upper residue histograms, no-zero failure count≤2/27 is 568,329,426 (1,841,664 at1/27; 566,487,762 at2/27). Additional zero-present histograms 2,707,475,148 always give grid0. Total weak compositions length13 into27 residue labels are 8,122,425,444. These count profiles, not random integer populations.

Under unit multiplication, entire support mask orbits among the no-zero G≤2/C bank have exact Burnside count
```
(1/L) Σ_{j=0}^{L−1} Lucas(gcd(L,j)) ·2^(Σ_{r=1}^{a−2} gcd(3^r,j)).
```
Indeed period-gcd compression of the odd unit cycle preserves cyclic independence; nonunit strata of signed order 3^r contribute independent periodic binary words, deepest order1 fixed compulsory. At C27: (608+2·32+6·2)/9=76, of which4 orbits at1/27 and72 at2/27. At a=2 (C9) there are2 failure orbits. Activity-two evaluation at the same actual 3-power cycle is I_L(2)=2^L−1: the Mersenne factor ladder is different from the ordinary Lucas count and different from a realizable tournament conflict graph.

## Actual low-gap frontier at n14
Combining the prior [all-height one-replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/77d2499ce6c90660866b59f8bd9bcab3bb1a7242) and [all-height 2,3,4 replacement census](https://github.com/eliottcassidy2000/each-problem/commit/84a066fe5371a48aea625951f2b56e92d724ce6c): exactly seven rows with ≤4 AP swaps and actual M≤2/27. Their missing shells:
AP none, GW 12, 12→36 missing12, 10→20 missing10, 13→26 missing13, two swaps (10,12)→(20,24) and (20,36) both missing10,12. All have shell9. First three have grid1/27; last four grid2/27. Actual worst near-miss M=3/41 has same grid1/27 as the AP/GW. Thus even the improved all-composite grid ledger alone does not establish actual maximin. The 70-arc strict-counterexample condition in [S135](https://github.com/eliottcassidy2000/each-problem/commit/a6a8b4e2f8ef01418f7101fbbd49d24321c93c5d) uses mandatory rational sites and complements this exact denominator ledger.

## Historical joins/peer
[Prime two-shell clock](https://github.com/eliottcassidy2000/math/commit/497eac15ac1337fec66cb8ec7ec0af80bb61c365) credited for the original unit cycle; [seven-ternary 7,21,63 square/doubling clock](https://github.com/eliottcassidy2000/math/commit/ab8f42bdde576c5f4cdc89c724544b1d538e0a02) distinguishes the extra 3-adic rung where the clock actually stays flat; [Zeckendorf Lucas vs Mersenne cycle at fugacity1/2](https://github.com/eliottcassidy2000/math/commit/bf43e53e41a80db15bc8dc49950ab2098aaefad5) supplies exactly the two evaluations. Peer [S288 first-offset selector](https://github.com/eliottcassidy2000/each-problem/commit/641a69af52f24ade2411bc678b6ae64963cb1ec2) likewise separates unit labels from carrier/no-hit states. No unrestricted LRC proof.

## Exact replay (JS)
```javascript
let gcd=(a,b)=>b?gcd(b,a%b):a;
function bin(n,k){if(k<0||n<k||n<0)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function occ(k,m){let a=0n;for(let j=1;j<=m;j++)a+=BigInt((m-j)%2?-1:1)*bin(m,j)*bin(k+2*j-1,2*j-1);return a}
let hist={},fail=[],orbit=new Set()
for(let mask=1;mask<8192;mask++){
 let M=0;for(let a=1;a<27;a++){let x=27;for(let s=1;s<=13;s++)if(mask>>(s-1)&1){let r=a*s%27;x=Math.min(x,r,27-r)}M=Math.max(M,x)}
 hist[M]=(hist[M]??0)+1
 let H=[];for(let s=1;s<=13;s++)if(gcd(s,27)===1&&!(mask>>(s-1)&1))H.push(s)
 let adjacent=H.some(x=>{let r=2*x%27;return H.includes(Math.min(r,27-r))})
 let deep=!!(mask>>8&1)
 if((M<=2)!==(deep&&!adjacent)||(M===1)!==(deep&&H.length===0))throw Error("grid")
 if(M<=2){fail.push(mask);let images=[];for(let a=1;a<27;a++)if(gcd(a,27)===1){let w=0;for(let s=1;s<=13;s++)if(mask>>(s-1)&1){let r=a*s%27;w|=1<<(Math.min(r,27-r)-1)}images.push(w)}orbit.add(Math.min(...images))}
}
let co=[1n,9n,27n,30n,9n],total=0n,below=0n
for(let h=0;h<co.length;h++)for(let j=0;j<=3;j++){let x=co[h]*bin(3,j)*occ(13,10-h+j);total+=x;if(h===0)below+=x}
if(fail.length!==608||orbit.size!==76||total!==568329426n||below!==1841664n)throw Error("census")
console.log(hist,fail.length,orbit.size,String(total),String(below))
```
