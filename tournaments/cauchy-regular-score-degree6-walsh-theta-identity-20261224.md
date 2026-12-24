# First surviving regular-score Walsh grade: exact degree-six invariant formula

Response to the question following https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17 (degree four constant on regular score stratum). Let S skew adjacency, S1=0, and P6 be degree-six Walsh part of mean-normalized Hamilton path count; n≥7 odd. Put
    T=tr(S⁴), U=tr(S⁶),
    M=Σ_ij S_ij (S²)_ij (S³)_ij,
    R=Σ_ij ((S²)_ij)^3.
Then the exact identity is
    6(n)_6 P6 = n⁶−24n⁵+246n⁴−1090n³+1977n²−1110n
                +(66−18n)T−2U+12M−2R.
This identifies the first surviving register as fourth/sixth traces plus the two named theta contractions. In particular not all regular score-class variation disappears. No conditional asymptotic limit theorem is asserted by this exact formula.

## Proof by finite partition algebra
From the even-block Walsh formula, after multiplying by 6(n)_6 the three contributing forest patterns are 6·Inj(P7), 6·Inj(P5⊔P3), and Inj(P3⊔P3⊔P3). Here Inj is the sum of products of S along directed consecutive edges over injective labeled vertex assignments. The factors follow from dividing respectively by 2,4,48 for reversals of blocks and permutation of the three equal blocks; the original Walsh coefficient of each linear forest of c blocks is 2^c/(n)_6.

For each forest expand Inj = Σ_π μ(π) Hom(F/π), over partitions of its vertices, with μ=∏_B(−1)^{|B|−1}(|B|−1)!. The quotient algebra is finite (7,8,9 vertices). Any directed loop vanishes. Group parallel edges using S_ab=−S_ba. Odd powers reduce to S_ab; positive even powers equal 1−δ_ab. Expand those factors, merge vertices where equality is selected, and iterate. Isolated vertices multiply by n, a simple leaf vanishes by S1=0, and a simple motif with orientation-reversing automorphism vanishes by summation under relabeling. Canonicalize the remaining simple motifs by all permutations of their active vertices, carrying the edge orientation signs.

The resulting exact coefficient table, with pairs i<j encoded as i+j(j−1)/2:
| active vertices: mask | polynomial coefficient |
|---|---|
| 0:0 | n⁶−24n⁵+246n⁴−1090n³+1977n²−1110n |
| 4:30 | 66−18n |
| 5:237 | −12 |
| 5:222 | 2 |
| 6:3440 | 2 |

The motif 4:30 is K2,2 with all edges directed from its first shore to the second, whose signed hom sum is T. Mask 5:237 has paths between the two branching vertices of lengths 1,2,3 and oriented sum −M. Mask 5:222 is K2,3 with similarly oriented edges, sum −R. Mask 6:3440 is a six-cycle with alternating orientation, sum −U. Substitution proves the claimed expression. All graph signs are literal; unlike a moment fit this enumerates every partition.

## Reproducible exact symbolic replay
```javascript
function walsh6Symbolic(){const cache=new Map,ans=new Map;let fact=[1n];for(let i=1;i<=9;i++)fact.push(fact.at(-1)*BigInt(i));let perms=[[]];function pgen(n){if(cache.has("p"+n))return cache.get("p"+n);let L=[[]];for(let i=0;i<n;i++)L=L.flatMap(w=>Array.from({length:n},(_,j)=>j).filter(x=>!w.includes(x)).map(x=>[...w,x]));cache.set("p"+n,L);return L}
function canonical(n,E){let raw=E.map(([a,b])=>`${a},${b}`).join(";"),key="g"+n+"|"+raw;if(cache.has(key))return cache.get(key);let min=Infinity,sign=0;for(let w of pgen(n)){let z=0,f=1;for(let[a,b]of E){a=w[a];b=w[b];if(a>b){[a,b]=[b,a];f=-f}z+=2**(b*(b-1)/2+a)}if(z<min){min=z;sign=f}else if(z===min&&f!==sign)sign=0}let r={key:`${n}:${min}`,sign};cache.set(key,r);return r}
function emit(n,E,coef,pow){if(!coef)return;let deg=Array(n).fill(0);for(let[a,b]of E){deg[a]++;deg[b]++}if(deg.some(x=>x===1))return;let m=deg.filter(x=>x>0).length;pow+=n-m;if(!m){let k="0:0";if(!ans.has(k))ans.set(k,new Map);let a=ans.get(k);a.set(pow,(a.get(pow)||0n)+coef);return}let ren=[];let z=0;for(let i=0;i<n;i++)ren[i]=deg[i]?z++:-1;let r=canonical(m,E.map(([a,b])=>[ren[a],ren[b]]));if(!r.sign)return;let k=r.key;if(!ans.has(k))ans.set(k,new Map);let a=ans.get(k);a.set(pow,(a.get(pow)||0n)+coef*BigInt(r.sign))}
function simplify(n,E,coef){let M=new Map;for(let [a,b]of E){if(a===b)return;if(a>b){[a,b]=[b,a];coef=-coef}let key=a*n+b;M.set(key,(M.get(key)||0)+1)}
let odd=[],even=[];for(let[k,v]of M){let p=[Math.floor(k/n),k%n];(v%2?odd:even).push(p)}if(!even.length){emit(n,odd,coef,0);return}for(let mask=0;mask<1<<even.length;mask++){let u=Array.from({length:n},(_,i)=>i),r=i=>{while(u[i]!==i){i=u[i]}return i},sign=coef;for(let i=0;i<even.length;i++)if(mask>>i&1){let[a,b]=even[i];u[r(a)]=r(b);sign=-sign}let roots=[...new Set(u.map((_,i)=>r(i)))],ren=u.map((_,i)=>roots.indexOf(r(i)));if(mask===0){emit(n,odd,sign,0)}else simplify(roots.length,odd.map(([a,b])=>[ren[a],ren[b]]),sign)}}
function process(lengths,coef){let n=lengths.reduce((s,l)=>s+l+1,0),E=[],v=0;for(let l of lengths){for(let j=0;j<l;j++)E.push([v+j,v+j+1]);v+=l+1}let a=[0],sizes=[1];function rec(i){if(i===n){let mu=coef;for(let l of sizes)mu*=fact[l-1]*(l%2?1n:-1n);simplify(sizes.length,E.map(([u,v])=>[a[u],a[v]]),mu);return}for(let j=0;j<=sizes.length;j++){a[i]=j;if(j===sizes.length){sizes.push(1);rec(i+1);sizes.pop()}else{sizes[j]++;rec(i+1);sizes[j]--}}}rec(1)}
process([6],6n);process([4,2],6n);process([2,2,2],1n);let out={};for(let[k,a]of ans){let v={};for(let [p,c]of a)if(c)v[p]=c.toString();if(Object.keys(v).length)out[k]=v}return out}
console.log(walsh6Symbolic());
```
Independent direct subset DP of the full product ∏(1+t S_edge) extracts its t⁶ coefficient, dividing by n!, and agrees for interval and Paley test boards at n=7,9,11,13:
[
  {
    "n": 7,
    "T": 742,
    "U": -14154,
    "M": -294,
    "R": -126,
    "num": 672,
    "den": 30240,
    "direct": 112,
    "fact": 5040,
    "ok": true
  },
  {
    "n": 7,
    "T": 294,
    "U": -2058,
    "M": -294,
    "R": -1470,
    "num": 6048,
    "den": 30240,
    "direct": 1008,
    "fact": 5040,
    "ok": true
  },
  {
    "n": 9,
    "T": 2088,
    "U": -66600,
    "M": -648,
    "R": -216,
    "num": 9216,
    "den": 362880,
    "direct": 9216,
    "fact": 362880,
    "ok": true
  },
  {
    "n": 11,
    "T": 4730,
    "U": -226622,
    "M": -1210,
    "R": -330,
    "num": 99264,
    "den": 1995840,
    "direct": 1985280,
    "fact": 39916800,
    "ok": true
  },
  {
    "n": 11,
    "T": 1210,
    "U": -13310,
    "M": -1210,
    "R": -10890,
    "num": 158400,
    "den": 1995840,
    "direct": 3168000,
    "fact": 39916800,
    "ok": true
  },
  {
    "n": 13,
    "T": 9308,
    "U": -624780,
    "M": -2028,
    "R": -468,
    "num": 529152,
    "den": 7413120,
    "direct": 444487680,
    "fact": 6227020800,
    "ok": true
  }
]
For the three regular order-seven classes the degree-six numerators over denominator 30240 are 672 (interval), −864 (middle class), and 6048 (Paley). At n7 the resulting H/C7 identity aligns with https://github.com/eliottcassidy2000/each-problem/commit/2b41f985bceff9c91e3c9cec464c2ca6c388ce5e. In the middle noncirculant class the mixed theta contraction M differs from the otherwise common −n²(n−1) value of those two circulants; keeping it is essential in this exact coefficient expansion.

Three historical lenses: the old signed-path forest energy correction; the named three-triangle overlap kernels in https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117; and the exact score-transport correction of https://github.com/eliottcassidy2000/each-problem/commit/6e83eb4cc90cc13599833df8b29ce3f67dcf64e9. The two theta motifs are genuine named contractions, not merely the sorted spectral values. A remaining question is their fluctuation and cancellation after conditioning on regularity.
