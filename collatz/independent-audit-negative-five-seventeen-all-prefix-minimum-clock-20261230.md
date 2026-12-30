# Independent audit: lifted negative cycles 5–7 and 17, full-prefix minimum clock

30 December 2026. Reviewed [all-prefix theorem](https://github.com/eliottcassidy2000/each-problem/commit/987311e33e0d30738d4639cf0ade86dee4156990), the [exact 5–7 tariff](https://github.com/eliottcassidy2000/each-problem/blob/987311e33e0d30738d4639cf0ade86dee4156990/collatz/negative-cycle-exact-reverse-tariff.md) and [general rational periodic reference](https://github.com/eliottcassidy2000/each-problem/blob/987311e33e0d30738d4639cf0ade86dee4156990/collatz/all-rising-symbolic-words-negative-rational-reference.md). **Pass.** Prior theorem priority remains with the original proof authors. This is a finite-prefix and symbolic-clock theorem, not an infinite positive orbit or a Collatz proof.

## 1. Exact reference transfer and finite-tail localization

For forward positive accelerated exponent word a_1,...,a_m, the receipt is 2^K u_m=3^m n+C with positive odd C. Its terminal residue mod3^m is therefore determined by the word independently of its start. Every word with the same terminal residue has a legitimate integral inverse path of the indicated length at any representative terminal value in the appropriate odd lattice: each inverse edge loses one power of3 in the congruence, and aggregate divisibility forces all intermediate congruences by reducing the receipt mod3^j. In particular the reference negative terminal lies in the lattice with common odd denominator d coprime3 and has exactly that terminal residue. Its inverse magnitudes (2^a n+1)/3 retain odd numerators over d when integral in this lattice; the forward exponent a is exact because the preimage numerator is odd. The lift is valid for every finite prefix, not just completed periods.

At the first inverse difference from the periodic reference, the inverse state leaves its cycle (different exponents give different states at a positive magnitude). It cannot return to the reference cycle or repeat an off-cycle state, since the forward map on odd rational numerators has a unique exact exponent and every such state forward-traces to the original cycle. Thus s distinct positive odd pre-edge numerators, sorted, are at least 1,3,...,2s−1. The inverse multiplier satisfies
```
λ'= n_final/[n_initial prod_j(1+1/(2^a_j n_j))].
```
The reciprocal correction product is bounded by 2^d(2s)^(d/4), from log(1+x)≤x and the harmonic integral (exp(d/2)<2^d). Since n_final/n_initial≥1/B_max over the common denominator, the stated polynomial lower bound follows. A periodic inverse tail of length pk+s has multiplier ≤A q^(-k) with A the largest partial inverse multiplier of length<p including the empty partial. The exponential eventually beats the polynomial lower bound; fourth-power integer comparison and the ratio q^4((k+1)/(k+2))^d give a valid effective initial threshold. Hence any cheaper or tied competitor differs only over a bounded initial *forward* prefix, after cancellation of its common later forward suffix. No fixed bound on individual exponents is assumed.

## 2. The negative 5–7 tariff and actual reciprocal spend

From magnitude 5 the inverse cycle begins exponent2 then1. Outside this cycle every inverse ancestor is odd and at least9, because 1 and3 forward-reach the other cycle. On such an edge
```
a−3/2 > log2(n'/n)
```
is equivalent to 1/(2^a n)<3/sqrt(8)−1. The worst off-cycle pre-edge bound 1/18 is smaller (squaring gives 9/8>(19/18)^2). Departure at5 requires exponent≥4, at7 exponent≥3, so the same strict bound holds. The common cyclic prefix has excess0 at even length, or1/2 at odd length, and the latter exceeds log2(7/5) since 49<50. Telescoping after departure gives excess>log2(9/5)>1/2. Integral/half-integral parity then implies total cost ≥ceil(3t/2)+1, one more than the cyclic word. From7 prepend the exponent2 cycle edge from5 and subtract2; the bound is floor(3t/2)+1, giving the same unique cyclic optimum.

For actual positive roots n=8^L b−5 with b positive even, the difference from −5 has 2-adic valuation at least 3L+1, therefore all exponents of (1,2)^L are valid. Positive affine offsets imply u_(2i)>=(9/8)^i n and u_(2i+1)>=(3/2)(9/8)^i n. Thus the geometric bound Σ 1/u_j <15/n is correct (factor (1+2/3)/(1−8/9)=15). Each physical log correction log₂(1+1/(3u_j)) is at most 1/(3u_j ln2), so the total spend is <5/(n ln2); it tends to zero as L grows. Every forward prefix is uniquely minimum-clock even against the full same-terminal-residue alternative bank, not merely immediate-fresh rivals.

## 3. The seven-cycle at 17 and the finite endpoint cutoff

The exact forward negative-magnitude cycle and exponent list is (17,25,37,55,41,61,91), exponents (1,1,1,2,1,1,4), full inverse multiplier ρ=2048/2187. Direct below-17 odd forward paths to the other cycles are:
```
1; 3→1; 5; 7; 9→13→19→7; 11→1; 13→19→7; 15→11→1.
```
Therefore any immediate off-cycle inverse ancestor has magnitude≥17. Distinct pre-edge states imply the sharper product bound
```
prod(1+1/(2^a_j n_j))
 ≤ prod_{j=0}^{t−1}(1+1/(4j+34))
 ≤ ((t+8)/8)^(1/4).
```
Indeed log(1+x)≤x and convex midpoint comparison gives sum_{j=0}^{t−1}(j+8.5)^(-1) ≤ integral_8^(t+8) dx/x. For t=7k+s and competitor K'≤K_cycle, its inverse multiplier is no greater than the cycle's. The periodic inverse affine correction is positive; hence n_initial times its partial multiplier is no greater than the corresponding periodic phase ≤91. Thus
```
n_final ≤ 91 ρ^k ((7k+14)/8)^(1/4)=F_k.
```
The successive fourth-power ratios ρ^4(7k+21)/(7k+14) are decreasing, greater than1 at k=0,1 and less than1 at k=2 and thereafter (exact integer cross-products). F2<110 and F40<17 compare exact fourth powers. Consequently every possible cheaper/tied immediate off-cycle reverse tail has odd endpoint ≤109 and t<280. This cutoff follows mathematically and is not a search-depth conjecture.

I independently replayed the finite forward endpoint census using direct phase indexing and the explicit period-cost formula, instead of reconstructing the source's reverse-edge dictionary. In the 48 noncycle odd endpoints up to109, 11 enter the 17-cycle and 37 instead exhibit another cycle before the cap (no unresolved cap). Only these four have negative clock difference, no tie:
```
endpoint  entry depth K' K_cycle replaced-source
21        17    3     5  6       41
23        17    1     2  4       91
31        17    2     4  5       61
45        25    2     4  5       91
```
The seven other 17-cycle entries all cost more: 33,49,67,73,83,99,109. An arbitrary full competitor can cancel its shared inverse prefix until its first difference; the source side of that remaining periodic tail is the original forward starting phase. Thus no equal/cheaper competitor for any prefix starting at 17,25,37,55 can exist; the four actual cheaper tails give savings beginning at depth3 from41, depth2 from61, and depth1 from91 (and can be extended by common forward suffix). This proves the source classification for all lengths.

The lifted actual 17-root n=2^(11L)b−17 with b positive even similarly has at least 11L+1 dyadic digits matching the reference, hence all finite exponents valid. The partial pure multipliers in one period are 3/2,9/4,27/8,81/32,243/64,729/128,2187/2048, all >1. Positive affine constants imply u_(7i+s)≥q^i n, q=2187/2048, with strict ascent from the original starting n for each nonempty prefix. Summing reciprocal geometric bounds gives spend <7q/[3 n ln2 (q−1)] (the source writes a weaker ≤), correct and tending to zero.

## 4. Independent finite replay and binary counterexample

The code below performs the independent finite forward census, then checks the two binary/other-exponent depth22 words as actual positive accelerated paths, recomputes their affine receipts, checks every pure prefix multiplier >1 by integer powers, and compares terminal residue. Results:
```
A: K=34, C=160921024637, start 29023002619
B: K=33, C=33388922905, start 14511501311
common terminal 53013941237, residue 21632881628 mod 3^22
```
This confirms a genuine cheaper competitor with the same depth and terminal residue for a purely ascending binary-exponent A word. The two cycle theorems do not extend to all binary ascents.

```js
console.log((()=>{const ring=[17n,25n,37n,55n,41n,61n,91n],rates=[1,1,1,2,1,1,4],start=new Map(ring.map((v,i)=>[v,i]));
function forward(x,sign=-1n){let v=3n*x+sign,k=0;while(v%2n===0n){v/=2n;k++}return [v,k]}
function revCost(phase,t){let idx=(phase-t%7+7)%7,K=11*Math.floor(t/7);for(let j=0;j<t%7;j++)K+=rates[(idx+j)%7];return [K,ring[idx]]}
const actual=[],other={},low=[];let steps=0;for(let n=1n;n<=109n;n+=2n){if(start.has(n))continue;let x=n,k=0,seen=new Set(),kind="";
for(let t=1;t<=279;t++){if(seen.has(x)){kind="other-cycle";break}seen.add(x);let [z,a]=forward(x);steps++;x=z;k+=a;
if(start.has(x)){let [c,src]=revCost(start.get(x),t);actual.push([Number(n),Number(x),t,k,c,Number(src),k-c]);kind="entry";break}}
if(!kind)kind="cap";other[kind]=(other[kind]||0)+1;
if(n<17n)low.push([Number(n),kind])}
function word(a,n){let C=0n,K=0,vals=[n.toString()],pure=true,x=n;for(let k of a){C=3n*C+2n**BigInt(K);K+=k;let [y,e]=forward(x,1n);if(e!==k)throw Error("actual word");x=y;vals.push(x.toString());if(3n**BigInt(vals.length-1)<=2n**BigInt(K))pure=false}return {K,C:C.toString(),terminal:x.toString(),residue:(x%3n**BigInt(a.length)).toString(),pure,peak:vals[vals.length-1]}}
let A=[1,2,1,2,1,2,1,2,2,1,2,2,1,2,1,2,1,2,1,2,2,1],B=[1,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,2,2,1,4,3,3];
let out={actual,cheaper:actual.filter(a=>a[6]<=0),other,low,steps,wordA:word(A,29023002619n),wordB:word(B,14511501311n)};return out;})());
```

**Scope:** full-prefix unique minimum-clock property for precisely the stated periodic starting phases on actual finite lifts, and general bounded differing-tail localization for any rising symbolic periodic word. It supplies a limitation on same-length, same-terminal-residue clock comparisons, not a positive infinite orbit, not a convergence claim, and not an exclusion of longer mixed joins.
