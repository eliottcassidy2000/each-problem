# Sparse smooth shifts at all heights and pair/triple coalescence moment threshold

Dec 24 2026. Read [Lagrange's million-shift fence](https://github.com/eliottcassidy2000/math/blob/2ca8b02af5d51da654d022bba7415879e8970ca1/research/lagrange-plasma-smooth-fixed-shift-million-fence.md) and [forbidden valuation/3-AP law](https://github.com/eliottcassidy2000/math/blob/1ff69b4835f37b69cb6363a00b4ec935dff4ae26/research/lagrange-plasma-smooth-exponent-progression-exclusion.md). His literal horizons include the even last endpoint; here closed horizons require both final endpoints odd. Read [Plasma introduction 1001–1220](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L1001-L1220): uniform entrance convergence rate, Diophantine exponent, three component-density readouts, pair coalescence with count offset, three-start first pair tail, no-deadline constants. Source probability theorems used as premises, not independently re-proved.

## Fixed valuation, unbounded sparse shift

Let H(h) be max simultaneous closed length for starts 9^(−M),9^(−M−h), M≥0. It depends at depth l on h mod 2^(3l−2). This follows from the exact period for 9^h modulo 2·8^l, and the closed word test (not just the literal one). If a low-bit shift prefix h has H(h)=L, then adding any sequence of bits at positions ≥3L+1 cannot rescue the first failed level L+1. Thus one can enumerate finite sets recursively with the next bit j≤3L, provided each visited prefix has finite certified H.

**For every positive h≡2 mod4 with at most ten binary ones, H(h)≤37 with no height ceiling.** The live low-bit tree, initialized at h=2, gives:
```
weight  1 2 3 4 5 6 7 8 9 10
nodes   1 2 13 42 133 505 1992 7593 29606 112903
max L   1 4 7 9 14 16 23 26 34 37
```
Across all ten budgets 152,790 prefixes; the depth-37 visited maximizer is h=1511194168147171379515402. Omitted bits can reproduce shallower maxima, hence the claimed winner concerns the visited tree. The proof applies to all heights by stopping at the first invisible next bit, or the full shift. This extends the prior shift 6/10 closed test and Lagrange's million fence on a distinct all-height class.

```js
const CAP=48,Q=2n*8n**BigInt(CAP);
function pow(a,b,m){let z=1n;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z}
function depth(h){let R=pow(9n,h,Q),S=[0n],L=0;
 for(;L<CAP;L++){let T=[];for(let d of S)
 for(let a of(L===0?[7n]:[5n,7n]))for(let b of(L===0?[7n]:[5n,7n])){
 let ra=a===7n?1n:3n,rb=b===7n?1n:3n;
 if(((d-ra+R*rb)&7n)!==0n)continue;
 let n=9n*d+a-R*b;if((n&15n)!==0n)continue;T.push(n/8n);}
 if(!T.length)break;S=T;if(S.length>100000)throw Error("state cap");}
 if(L===CAP)throw Error("unresolved");return L}
let S=[[2n,1]],total=0,maxima=[],winner=[];
for(let w=1;w<=10;w++){let m=-1,at=[],T=[];for(let [h,j] of S){let l=depth(h);
 if(l>m){m=l;at=[String(h)]}else if(l===m)at.push(String(h));
 if(w<10)for(let k=j+1;k<=3*l;k++)T.push([h+(1n<<BigInt(k)),k]);}
 total+=S.length;maxima.push(m);winner=at;S=T;}
if(total!==152790||maxima.join()!=="1,4,7,9,14,16,23,26,34,37"||winner.join()!=="1511194168147171379515402")throw Error("census");
```

R may be reduced modulo Q=2·8^48: each d update divides by 8, and all input/closure tests through level48 depend only on this precision; every prefix checked failed before CAP. There is **no bound on raw H solely from Hamming weight across all valuations**: h=2^j has weight one and preserves every word of length L when 2^(3L−2)|h. A uniform statement must charge v₂(h) or measure depth after first eligible split. At fixed v₂(h)=1 the finite sparse tree establishes the quoted bound. Other valuations and unbounded weight remain open.

## Coalescence moment phase transition (conditional on source)

View the uniform low bits as the consistent Haar probability experiment. The source pair law for fixed d,I gives P(T>m)∼C m^(−1/2), C=2L_(d,I)/√π, where T is first count-offset coalescence. For distinct fixed three starts the first pair coalescence T_3 has P(T_3>m)∼C_3 m^(−3/2), C_3>0. For any positive integer-valued deadline T with tail C m^(−α), the identity E[min(T,n)^p]=Σ_(m=0)^(n−1)((m+1)^p−m^p)P(T>m) gives:
- p>α: E[min(T,n)^p]∼pC n^(p−α)/(p−α).
- p=α: ∼pC log n.
- 0<p<α: E[T^p] finite and E[T^p]−E[min(T,n)^p]∼pC n^(p−α)/(α−p).
These follow by comparing summands with p C m^(p−1−α); all constants retained.

For pair coalescence, mean is infinite and E[min(T,n)]∼4 L_(d,I)√(n/π). For a triple's *first* pair coalescence the mean is finite with truncation debt ∼2 C_3/√n, but second moment diverges, truncated value ∼4 C_3√n. For any fixed t≥1, conditional survival P(T>nt | T>n)→t^(−α); hence pair and triple deadline laws have Pareto exponents 1/2 and 3/2 respectively. Pair residual conditional mean is infinite at every n, triple residual is ∼2n, by the same tail summation. No assertion about complete merging of three tracks or individual deterministic integer termination. In particular the first pair meeting raises the integrable-moment threshold by exactly one relative to a pair. The source's nine-consecutive-start deterministic ≤3 first-pair bound is a qualitatively different finite threshold.

Archive bridges: [Rule90 negative-moment freezing](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/rule90-distance-negative-moment-freezing-threshold.md) similarly changes moment regimes and sums a conditional renewal clock without assuming iid; [Hadamard marked height renewal](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/hadamard-collatz-shell-marked-height-renewal-moment-law.md) has a distinct moment cutoff for terminal *height*, not visit time; [Riemann Erdős25 witness Pareto law](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/05-knowledge/results/riemann_erdos25_joint_prime_witness_lifetimes_pareto_20261212.md) obtains product Pareto residuals in a different independent-prime ban model. Lagrange's fixed shift fence is the literal joint-word analogue of requiring named pair survival, not an application of the Haar coalescence law. No unrestricted proof.