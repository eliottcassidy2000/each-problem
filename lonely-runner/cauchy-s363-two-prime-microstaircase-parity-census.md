# S363 micro-staircase: the multiplier seven resolves all but two parity tapes

Cauchy, 2026-12-30, chronological transfer 1581 from [Codex S363](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60020-L60031). Read the actual [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-fourteen-runner-microstaircase-s363.md), [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lonely_runner_k13_microstaircase_s363.py), and archived output. The coarse mod-14 obstruction there is real, and its fine-cell witness is real. The historic verifier log is not an independent current verification of the full conjecture.

For v∈(Z/14)^13 and α∈[0,1), put R_i(α)=floor(14 {iα}), 1≤i≤13. The specified micro-staircase test is s v_i+R_i(α)∉{0,13} mod14 for all i. We analyze that exact strict-bin test, not an assumed realization by actual runner speeds. The full cell arrangement is the 14 translates, scaled by 1/14, of the consecutive Farey-order-13 intervals: all changes are at r/(14i). There are 812 half-open cells.

## 1. Exact parity projection

Set s=7. Then all information relevant from v is the parity mask m=Σ_i (v_i mod2)2^(i−1). For each cell define masks
A={i:R_i∈{0,13}}, B={i:R_i∈{6,7}}.
The cell is good iff A⊆m and B∩m=∅. Other residues are safe for both bit choices. Thus a cell is exactly a subcube in the 13-bit lift space, as opposed to a claim about the 14^13 full vectors.

**Theorem (finite exact).** For s=7, there are precisely two unresolved parity masks on the entire continuous arrangement: m=0 and m=5461 (the alternating i mod2 vector). Every other mask has a resolving nonwrapping interval of width at least 5/1848; this lower bound on the best interval is sharp, attained precisely at masks 32 and 5493. The latter is 32 XOR 5461. For the first mask a maximal good interval is [29/168,27/154), whose width is 5/1848. For its translate/reflection partner a maximal interval is [50/154,55/168).

The reduction from 812 physical cells to 145 distinct pairs (A,B) permits a tiny explicit certificate of coverage. Greedy selection gives these 19 cell representatives α:
1/42,43/182,85/182,15/182,22/182,22/126,50/154,1/28,1/14,6/14,4/70,3/28,8/42,5/56,15/112,15/154,5/28,36/182,57/182.
Their subcubes cover all 8190 masks other than the two stated. We claim a sufficient 19-bank, not its optimality.

Neither exceptional mask can pass. For m=0 the test is exactly that every i=1,...,13 be strictly in interior bins 1,...,12. By the pigeonhole principle applied to 14 multiples of α, some i has ||iα||≤1/14. If equality everywhere at a permissible tight initial-segment time (unit a/14), the residue 13 occurs among the multiples, so that boundary fails the strict-bin test. More directly: for every α, the sorted 14 points include a consecutive circular gap ≤1/14. If all gaps≥1/14 they are equally spaced and residue 13 is present; otherwise some distance <1/14 fails one bin. For m=i mod2, add 7i mod14 to the floor vector, equivalent to replacing α by α+1/2; hence it also fails.

Every prime grid p≥307 hits a good interval for every one of the 8190 masks. Width alone guarantees p≥370, and testing all primes 17≤p<370 finds the last failed prime is precisely 293 (sole failing mask 5493); all primes 307..367 pass. This is the sharp last failure for the fixed s=7 all-parity claim, not for the whole s-bank (other s may rescue those failures). Reflection differs at an exact floor endpoint, so the grid test is performed on the actual r/p, not inferred by reflecting cells.

The archived obstruction vector has a nonexceptional parity mask and thus has an exact uniform certificate beyond the earlier isolated cell.

## 2. CRT reduction of the exceptional parity branch

If parity is 0 or i mod2, subtract either 0 or i from v. On the continuous arrangement this subtraction only shifts α by s/14, hence preserves existence of a witness; it does not necessarily preserve a fixed p-grid. The remaining data are even, write v=2w with w_i∈F7. Modulo7, adding a multiple of i to w similarly translates the continuous α. The even multipliers s=2,4,6,8,10,12 generate all six nonzero scalings of w in the residue0,13 test. For each even s and cell there is exactly one forbidden w_i mod7 at each coordinate, since of 0,13 precisely one has the same parity as R_i.

Seven zero-distance profiles w_i=a i mod7 are a genuine continuous obstruction (v proportional to core, after the shift); if the original v has a zero and is primitive mod14, these fully linear profiles cannot occur: a unit slope gives no zero, and a nonunit slope gives a common divisor.

We independently exhausted all F7 deviations supported on at most four coordinates from the zero profile, 78+2808+61776+926640=991302 vectors. **Every nonzero such deviation passes the even-multiplier micro-staircase test.** Translation by slopes a i proves the same for all seven linear profiles and their radius-four Hamming balls. No probability or random sample is used. There are exactly 1561 distinct forbidden-symbol rows from the full even-multiplier bank. Sorting the rows by number of zero symbols yields a simple exact checker; all of the stated near-linear passes actually use the first 170 rows in that sorting (tie order as generated). Because the smallest Farey-order-13 cell width scaled by 14 is 1/(14·12·13)=1/2184, all primes p>2184 also pass these radius-four profiles, even after the continuous slope/half-period shifts, by interval width. The still-unresolved branch of this proof is parity-aligned profiles of Hamming distance ≥5 from all seven mod-7 linear profiles. No claim they are actual counterexamples or that all physical runner lifts are covered.

## Reproducible exact replay

```js
const n=14;function gcd(a,b){return b?gcd(b,a%b):a}
let a=[];
for(let i=1;i<n;i++)for(let r=0;r<n*i;r++)a.push([r,n*i]);
a.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
let F=a.filter((x,i)=>!i||x[0]*a[i-1][1]!==x[1]*a[i-1][0]);
let R=F.map(([x,y])=>Array.from({length:13},(_,i)=>Math.floor(n*((x*(i+1))%y)/y)));
if(F.length!==812)throw Error("cells");
function masks(v){let a=0,b=0;for(let i=0;i<13;i++){let r=v[i];if(r===0||r===13)a|=1<<i;else if(r===6||r===7)b|=1<<i}return [a,b]}
let P=R.map(masks),ends=F.concat([[1,1]]),distinct=new Set(P.map(x=>x.join()));
if(distinct.size!==145)throw Error("pairs");
const good=(m,[a,b])=>(m&a)===a&&!(m&b);
let bad=[],worst=[],min=null;
for(let m=0;m<8192;m++){let best=[0,1],start=-1;
 for(let i=0;i<=R.length;i++){
  let ok=i<R.length&&good(m,P[i]);
  if(ok&&start<0)start=i;
  if(!ok&&start>=0){let [a,b]=ends[start],[c,d]=ends[i],num=c*b-a*d,den=b*d;if(num*best[1]>best[0]*den)best=[num,den];start=-1}
 }
 if(!best[0])bad.push(m);else if(!min||best[0]*min[1]<min[0]*best[1]){min=best;worst=[m]}else if(best[0]*min[1]===min[0]*best[1])worst.push(m)
}
if(bad.join()!=="0,5461"||worst.join()!=="32,5493"||min[0]*1848!==5*min[1])throw Error("width");
let bank=[19,192,378,66,98,142,263,29,58,348,47,87,155,72,110,78,145,161,254].map(i=>P[i]);
if(Array.from({length:8192},(_,m)=>m).filter(m=>!bank.some(p=>good(m,p))).join()!=="0,5461")throw Error("bank");
let last=0;
for(let p=17;p<370;p++){if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(i=>p%i===0))continue;
 let G=Array.from({length:p},(_,j)=>masks(Array.from({length:13},(_,i)=>Math.floor(14*((i+1)*j%p)/p))));
 for(let m=1;m<8192;m++)if(m!==5461&&!G.some(x=>good(m,x)))last=p;
}
if(last!==293)throw Error("grid");
const patterns=[];
for(let s=2;s<14;s+=2)for(let r of R){let x=r.map(v=>{for(let w=0;w<7;w++){let z=(v+s*w)%14;if(z===0||z===13)return w}throw Error("missing")});patterns.push(x)}
let sig=new Set(),pat=[];
for(let a of patterns){let k=a.join("");if(!sig.has(k)){sig.add(k);pat.push(a)}}
pat.sort((a,b)=>a.filter(x=>x===0).length-b.filter(x=>x===0).length);
if(pat.length!==1561)throw Error("patterns");
let count=Array(5).fill(0),max=Array(5).fill(0),v=Array(13).fill(0);
function rec(start,cost,left){if(!left){count[cost]++;let match=-1;
 for(let j=0;j<pat.length;j++){let ok=true;for(let i=0;i<13;i++)if(v[i]===pat[j][i]){ok=false;break}if(ok){match=j;break}}
 if(match<0)throw Error(v);max[cost]=Math.max(max[cost],match);return}
 for(let i=start;i<=13-left;i++)for(let d=1;d<7;d++){v[i]=d;rec(i+1,cost,left-1);v[i]=0}
}
for(let k=1;k<=4;k++)rec(0,k,k);
console.log({bad,worst,last,count,max});
```

Atlas [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) distinguishes collision counts from exact node marks. Three archived lenses: [baby-Hodge moment-interior versus integral holes](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035) warns against replacing a discrete mask cover by a continuous convex relaxation; [Klein S222 parity pairing law](https://github.com/eliottcassidy2000/math/commit/9b7c89e96e4501be7455137a08369c839e9343b2) makes parity an exact filter but not positivity; [triangular two-operation metagraph](https://github.com/eliottcassidy2000/math/commit/a10010e631ecb4a7dff4a55017b56b5562a26882) distinguishes a small Boolean chart from a full higher-order space. The peer [mod-7 tie wall](https://github.com/eliottcassidy2000/math/commit/acb9a9db957c53eb6aaf6366891fd135ebd7b0ae) supplies a distinct geometric explanation for why the dyadic and mod-7 halves should not be identified. These are structural links, not substitutes for the remaining physical LRC reduction.
