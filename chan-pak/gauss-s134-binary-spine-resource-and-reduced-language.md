# S134 — binary spine budget, sharper run-entropy threshold, and exact reduced two-apex language

**Proved uniformly in every marked apex count, with finite exact controls.** Extends [S134 fixed-apex run entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/run_entropy/THEORY.md) and [actual-word decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/two_apex/THEORY.md). The inherited spine bound is 5^m≤H³. A direct cycle-subset argument gives a sharper base for fixed apex count. This does not give global Chan–Pak realization.

## 1. A binary spine fence

Consider a tournament with a marked set of at most k apices whose deletion leaves a transitive spine. Discard every singleton SCC vertex on the spine, but retain all marked apices. This preserves H and does not increase the number of changes in the chronological neighborhood word (the source's monotonicity argument). Let M be the surviving spine length and A the number of apices in nonsingleton SCCs. Then for H>1,

    H−1 ≥ 2^(M−2A),      M ≤ 2k+floor(log_2(H−1)).

For each nonsingleton SCC C_i with m_i spine vertices and a_i apices there is a stronger explicit local witness. Choose a directed Hamiltonian cycle (the classical strong-tournament theorem already used by the source). Around its cyclic word there are at most a_i maximal contiguous spine runs. Fix every apex and the two endpoints of every nonempty spine run (one endpoint for a singleton). At least m_i−2a_i spine vertices remain optional.

All subsets of those optional vertices, independently in every run, yield directed cyclic words once the fixed vertices stay in order: shortcutting a run is legal since its vertex order is increasing in the transitive spine. The first and last vertices preserve every contact to the apices. If at least one vertex is optional, precisely half the subsets have odd total cycle length. All their cycles are distinct and have at least three vertices, since a run with optional interior retains two endpoints and at least one apex. If none is optional, H(C_i)≥3 by a directed triangle. Consequently the positive odd-cycle collection formula gives

    H(C_i) ≥ 1+2^(m_i−2a_i).

When m_i−2a_i≤0 the same inequality follows from H(C_i)≥3. This proof does not assume arbitrary nonconsecutive induced cycles remain directed; it retains precisely the named run endpoints that make deletion legal.

Multiplicativity across SCCs now gives H≥prod_i(1+2^(m_i−2a_i)); expanding product gives H−1≥2^(M−2A). In fact, if j is the number of nontrivial SCCs, convexity of x ↦ ln(1+2^x) gives

    H ≥ (1+2^((M−2A)/j))^j,
    M ≤ 2A+j log_2(H^(1/j)−1).

This strengthens the fence at a named split. If H=1 then M=0.

**Sharp asymptotic leading coefficient.** The reversed-extreme arc tournament R_n is one-apex, all n−1 chain vertices cyclic, and has H=2^(n−2)+1. Thus no bound M≤c log_2 H+O(k) with c<1 works for the at-most-k carrier. The new result has optimal leading coefficient for every fixed k≥1, though the additive 2k is not claimed optimal.

## 2. Exact search cost and improved entropy

For prescribed H=h, the original scalar two-apex decision can now use M≤2k+floor(log_2(h−1)). For fixed k it enumerates O_k(h^k) actual words (with a fixed finite number of apex tournaments), times a polynomial in log h for the fixed-dimensional transfer. In particular two-apex search now has O(h² polylog h) cost rather than h^(log_5 64) polylog h. This is still pseudopolynomial, not polynomial in the binary input length, and a negative answer excludes only the restricted carrier.

For q=2^k, k≥2, use the exact S134 word count with N=floor(log_2(X−1))+2k. Restricted to R changes, the dominating summand, up to constants and a bounded geometric tail near the critical ratio, is binom(N,R+1)(q−1)^R. Smaller apex alphabets are bounded by the same expression times the fixed number of apex schemes.

Define
    F_q(p)=−p ln p−(1−p)ln(1−p)+p ln(q−1).
Let rho∈(0,1−1/q) solve F_q(rho)=ln2, d=F_q'(rho)=ln((q−1)(1−rho)/rho)>0. For R=(rho/ln2)ln X+s ln ln X+O(1), Stirling's formula gives

    #admissible H ≤ O_k(X (ln X)^(s d−1/2)).

Indeed near the endpoint the previous binomial terms fall geometrically, and N F_q(rho)=ln X+O(1). Taylor-expand around rho; the remaining second-order term O((ln ln X)^2/ln X) vanishes. Thus a family covering a positive fraction of odd labels must have change budget at least

    (rho/ln2) ln X + (1/(2d)) ln ln X − O_k(1).

If it is lower by a quantity tending to infinity, the fraction tends to zero. At the leading critical rate alone it is O(1/sqrt ln X). For a positive fraction of primes, whose population is asymptotic to X/ln X, the corresponding necessary second-order term is −(1/(2d)) ln ln X−O_k(1). Neither necessary condition asserts actual coverage.

Two-apex numerical constants: rho≈0.189289624915, leading c≈0.273087203157, second coefficient≈0.195829236044. For k=3,4,5 the leading constants are approximately 0.208049,0.173509,0.150616. These are evaluations of the exact root definition, not extra fitted premises.

## 3. Exact two-apex scalar core language

Use the source's x→y with chain letter a equal to low x-outbit plus twice high y-outbit. A nonempty word is strong iff

    first letter !=0, last letter !=3,
    and (there is a 2 OR a 3 occurs before a 0).

Proof: a proper dominating cut can contain only an initial chain interval, and its apex set must be empty, {x}, or {x,y} since x→y. Empty apex set gives a leading 0; both give a trailing 3. The middle cut exists iff there is a split whose prefix uses only {0,1} and whose suffix uses only {1,3}. This is precisely no 2 and no 3 before 0. Empty prefix/suffix permitted. These tests prove both directions.

A word with no singleton SCC chain vertices is either strong as above or has the exact split form

    (empty or 1{0,1}*0) (empty or 3{1,3}*1).

Indeed if the two apices are not in the same SCC they must have dominance order x then y, and every nontrivial SCC contains an apex. Its chain vertices form a consecutive interval. A strong one-apex binary chain has first bit1 and last bit0. The cross-apex cut limits the left alphabet to {0,1}, the right to {1,3}; the stated endpoints are therefore necessary and sufficient. The nonempty left leg ends in0, the nonempty right begins3, so split is unique when both present. This is exactly the reduced *scalar* language after singleton chain stripping, not a unique source across all possible apex selections and not the source's full response-state equivalence.

The resulting reduced-word GF (z counts spine sites) is

    (1+z²/(1−2z))² + 2z + 9z²/(1−4z)
      − 2z/(1−2z) + z/(1−z) − z⁴/((1−2z)²(1−z)).

The first term is the split language; the next two count nonempty words obeying the first/last guards. The remaining terms subtract the middle-cut words: all1, only 0 or only3 in addition to1, and words containing both with last0 before first3. In the last case the first and last letters must be1, giving the z⁴ factor. The coefficients start 1,1,8,33,137,560,2268,9136,36688. This can be combined with the binary spine cutoff and changes budget for a more precise finite search; it does not change the leading entropy exponent merely by discarding the small bad language.

## 4. Exact controls

The first check counted H by standard endpoint subset DP and found SCCs by bitset closure, exhausting marked transitive-apex tournaments for k=1,2,3 and m≤8−k, 43,165 words. Every H>1 passed H−1≥2^(M−2A). The second independently tested the actual SCC structure against the literal regular language above through m=8, 87,381 words. Both all-order proofs are independent of these finite tests.

```js
function H(out,n){let dp=new Uint32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(s>>i&1){let v=dp[s*n+i];if(!v)continue;
let rem=out[i]&~s;while(rem){let b=rem&-rem,j=31-Math.clz32(b);dp[(s|b)*n+j]+=v;rem^=b}}
let h=0;for(let i=0;i<n;i++)h+=dp[((1<<n)-1)*n+i];return h}
function comp(out,n){let R=out.map((x,i)=>x|(1<<i));
for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(R[i]>>j&1)R[i]|=R[j];
let c=[],seen=0;for(let i=0;i<n;i++)if(!(seen>>i&1)){let S=[];
for(let j=0;j<n;j++)if((R[i]>>j&1)&&(R[j]>>i&1)){S.push(j);seen|=1<<j}c.push(S)}return c}
function board(k,m,w){let q=1<<k,n=k+m,out=Array(n).fill(0),word="";
for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)out[i]|=1<<j;
for(let i=k;i<n;i++)for(let j=i+1;j<n;j++)out[i]|=1<<j;
let z=w;for(let i=k;i<n;i++){let a=z%q;z=Math.floor(z/q);word+=a;
for(let j=0;j<k;j++)if(a>>j&1)out[j]|=1<<i;else out[i]|=1<<j}return {n,out,word}}
let checks=0;for(let k=1;k<=3;k++)for(let m=0;m<=8-k;m++)for(let w=0;w<(1<<k)**m;w++){
let {n,out}=board(k,m,w),h=H(out,n),cs=comp(out,n).filter(s=>s.length>=3),M=0,A=0;
for(let s of cs){M+=s.filter(i=>i>=k).length;A+=s.filter(i=>i<k).length}
if(h>1&&h-1<2**(M-2*A))throw Error("fence");checks++}
let counts=[],checks2=0;for(let m=0;m<=8;m++){let count=0;
for(let w=0;w<4**m;w++){let {n,out,word}=board(2,m,w),cs=comp(out,n);
let red=cs.every(s=>s.length>1||s[0]<2),strong=cs.length===1;
let ss=m>0&&word[0]!=="0"&&word.at(-1)!=="3"&&(word.includes("2")||/3.*0/.test(word));
let split=/^(?:1[01]*0)?(?:3[13]*1)?$/.test(word);
if(strong!==ss||red!==(ss||split))throw Error("language");count+=red?1:0;checks2++}counts.push(count)}
console.log({checks,checks2,counts})
```

## Archive and peer connections

* [S192 interval-cycle geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/interval_cycles/PROOF.md): exact arbitrary interior subsets on an interval chain. Our new universal proof uses a real Hamilton cycle to create protected interior slots in every fixed-apex carrier.
* [THM-4184 ordinal cocycle and optional segment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4184-path-cover-parity-ordinal-cocycle-and-lollipop-positivity.md): named optional paths and parity balance; here the parity of an arbitrary Boolean optional subset is literally half.
* [S133 pointed one-apex digital inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/path_counter/THEORY.md): one-apex strong first/last tests and exponential size witness. The two-apex reduced language generalizes the cut logic, not raw continuation equivalence.
* Hardy [S245 logarithmic run threshold](https://github.com/eliottcassidy2000/each-problem/commit/d72c39d621748573ebc3f0931e9e72df2e5b58ad) is a different fixed-letter grammar; Cauchy [S216 top matching amplitude](https://github.com/eliottcassidy2000/each-problem/commit/4fe61387a6dd37eda702c0e6f5ec72b6bacfff6c) likewise retains named unmatched vertices. Our cycle endpoints are the protected contacts and the remaining vertices are free choices; merely measuring arc density would not certify this fence.

Scope: exact fixed-apex resource and word classification, not a universal construction, prime-value coverage or a bound for arbitrary continuation histories.
