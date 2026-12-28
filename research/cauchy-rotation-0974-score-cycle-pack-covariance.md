# Score-shadow residual: actual odd-cycle packs, signed covariance, and the nearly regular shore law

Chronological transfer 974: [opus S105](https://github.com/eliottcassidy2000/math/commit/9a119de1ec02ca9c3b9d7a406aa572ad8ccad357). The archived sum of odd-cycle counts is valid through five; thereafter the actual odd-cycle **packing** formula is essential. This resolves the requested exact decomposition at six and extends it through eight.

Let d33 and d35 count unordered disjoint pairs of directed odd cycles of the indicated lengths. Through n=8 the exact cycle-pack formula is

    H = 1+2(c3+c5+c7)+4(d33+d35).

There cannot be three disjoint nontrivial odd cycles until order nine. Set u=(c5,c7,2d33,2d35) and let D be the score multiset. Since c3 is determined by D, E Var(H|D)=4·1ᵀ E Cov(u|D) 1. The entrywise conditional covariance matters, not just the sum of diagonal entries.

For order six the nonzero 2×2 covariance on (c5,2d33) is exactly

    [ 32499/39424   -22401/78848 ]
    [-22401/78848    48921/39424 ].

Thus the three signed contributions to H's unexplained variance in a common denominator are

    59019/9856 = (32499 + 48921 - 22401)/9856.

The simple 5-cycle term alone contributes about 55.1% of the final value; the disjoint pair contributes 82.9%, and their covariance subtracts about 38.0%. A sum of positive component variances is not a decomposition. The same negative c5–d33 covariance persists at seven and eight. At eight the c5–d35 covariance is also negative, while c7's covariances with both pair terms are positive. These finite signs are not an all-order sign theorem.

## Exact shore-energy reduction

Write S=A−Aᵀ, s=S1, b=Ss, and a_v=(n²−1−s_v²)/8. For each vertex, the triangle incidence t_v is exactly

    t_v = a_v + b_v/4.

Indeed the sum of outdegrees over its out-neighbors counts the internal arcs binom(d_v,2), plus the arcs to its in-neighbors. Subtract the former. Substituting d=((n−1)1+s)/2 and A=(J-I+S)/2 gives the displayed formula.

From [the earlier all-tournament trace identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), c5+2o2=C_n+(||b||²-(n²−6)||s||²)/32, where o2 counts pairs sharing an edge. The exact overlap ledger is

    d33 = binom(c3,2) - Σ_v binom(t_v,2) + o2.

Expanding t gives the sharper fixed-score formula

    c5+2d33 = C(s) + [2 <s∘s,b> - ||b||²]/32,

where C(s) is a function of the scores alone. In the expansion Σ t_v=3c3 is fixed, and <1,b>=−||s||² is also fixed. The surviving linear term comes from a_v's s_v² term. This is the exact *physical cycle-packing interpretation* of the quartic score leakage.

In regular odd tournaments s=0, so c5+2d33 is constant (the archived regular identity), even while its summands vary. At n=7 the whole residual is then the 7-cycle count. For even nearly regular tournaments s_i=±1, both shores have n/2 vertices; <s∘s,b>=<1,b>=−n. The previous trace identity also gives ||b||²=n+4(||S_P1||²+||S_M1||²). Using the triangle-score identity on the shores, minus each squared centered score norm divided by eight differs from the respective triangle count only by a shore-size constant. Therefore

    c5+2d33 = constant(n) + C,

where C is the total number of directed triangles internal to the two named score shores. This is an exact all-even-order identity for the two-component packing statistic, not the whole Hamilton count at larger orders. At order six the full Hamilton count is H=41+2C; labeled multiplicities at C=0,1,2 are 720,1440,480 (2,640 total). The constant is fixed by the six-vertex interval tournament obtained by deleting one vertex from the regular seven-vertex carousel (H=41, both shores transitive). Exhaustive check of 33,864 labeled tournaments at n=3..6 verifies the fixed-score formula by comparing the invariant 32(c5+2d33)+||b||²−2<s²,b> within each named score vector. This links the earlier [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) to the actual Hamilton residual at the first even cutoff.

## Exact covariance certificates

Use the [order-eight orbit census method](https://github.com/eliottcassidy2000/each-problem/commit/dbec61b3d609f1961bfce6e4693f961b9c51b4df9), retaining physical cycle counts on each named support. For each score class with weighted frequency M and feature sums V_i and V_ij, accumulate (V_ij−V_iV_j/M)/2^binom(n,2). The following exact rational matrices use the feature order above; the summed entries times four agree with the independently computed Hamilton score residual at all four orders.

```json
[
  {
    "n": 5,
    "cov": [
      [
        "15/112",
        "0/1",
        "0/1",
        "0/1"
      ],
      [
        "0/1",
        "0/1",
        "0/1",
        "0/1"
      ],
      [
        "0/1",
        "0/1",
        "0/1",
        "0/1"
      ],
      [
        "0/1",
        "0/1",
        "0/1",
        "0/1"
      ]
    ],
    "Hvar": "15/28",
    "reps": 12
  },
  {
    "n": 6,
    "cov": [
      [
        "32499/39424",
        "0/1",
        "-22401/78848",
        "0/1"
      ],
      [
        "0/1",
        "0/1",
        "0/1",
        "0/1"
      ],
      [
        "-22401/78848",
        "0/1",
        "48921/39424",
        "0/1"
      ],
      [
        "0/1",
        "0/1",
        "0/1",
        "0/1"
      ]
    ],
    "Hvar": "59019/9856",
    "reps": 56
  },
  {
    "n": 7,
    "cov": [
      [
        "356838986300247048201/117353113448536604672",
        "17546411064388504191/29338278362134151168",
        "-2471611868202420327/1333558107369734144",
        "0/1"
      ],
      [
        "17546411064388504191/29338278362134151168",
        "17374823440451449179/7334569590533537792",
        "22201063217133998793/7334569590533537792",
        "0/1"
      ],
      [
        "-2471611868202420327/1333558107369734144",
        "22201063217133998793/7334569590533537792",
        "29078783701996564167/3667284795266768896",
        "0/1"
      ],
      [
        "0/1",
        "0/1",
        "0/1",
        "0/1"
      ]
    ],
    "Hvar": "1981158862471130305761/29338278362134151168",
    "reps": 456
  },
  {
    "n": 8,
    "cov": [
      [
        "48880320318260261864045676117893960799911042239424377/5732739896663097111246773035144149738520281039765504",
        "48387335851521939886755581663993584223216527089074849/8121381520272720907599595133120878796237064806334464",
        "-1356394423402078468412639838096018039114034713434653/198082476104212705063404759344411677957001580642304",
        "-389350614036004367591909531321406216235853388349/151496642649485227379160850123195291648030408704"
      ],
      [
        "48387335851521939886755581663993584223216527089074849/8121381520272720907599595133120878796237064806334464",
        "65051020938760322328657126502396655644776476288021815/2030345380068180226899898783280219699059266201583616",
        "37965890763559497914909979761489274041206763265676887/2030345380068180226899898783280219699059266201583616",
        "267157661766248246635156637494688348040412678927/12624720220790435614930070843599607637335867392"
      ],
      [
        "-1356394423402078468412639838096018039114034713434653/198082476104212705063404759344411677957001580642304",
        "37965890763559497914909979761489274041206763265676887/2030345380068180226899898783280219699059266201583616",
        "471355189395964968199453481803224254766663974359568627/16242763040545441815199190266241757592474129612668928",
        "322557975237148829894193297156628386205659085281/12624720220790435614930070843599607637335867392"
      ],
      [
        "-389350614036004367591909531321406216235853388349/151496642649485227379160850123195291648030408704",
        "267157661766248246635156637494688348040412678927/12624720220790435614930070843599607637335867392",
        "322557975237148829894193297156628386205659085281/12624720220790435614930070843599607637335867392",
        "1271366487131625228946852812819831026652565117519/37874160662371306844790212530798822912007602176"
      ]
    ],
    "Hvar": "7376002258642819184138195258461477350137164203459232769/8121381520272720907599595133120878796237064806334464",
    "reps": 6880
  }
]
```

The original replay code checks the cycle-pack identity on every class and counts cycle supports by DFS rooted at the unique minimum vertex.

```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function frac(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
function plus(x,y){return frac(x[0]*y[1]+x[1]*y[0],x[1]*y[1])}
function minus(x,y){return plus(x,[-y[0],y[1]])}
function ratio(x,y){return frac(x[0]*y[1],x[1]*y[0])}
function fmt(x){return x.map(String).join("/")}
function factorial(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
function canon(A,n){let by=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)by[pop(A[i])].push(i);let groups=by.filter(x=>x.length);let p=[],best=Infinity,aut=0;function recurse(g,k){if(g===groups.length){let w=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)w=2*w+((A[p[i]]>>p[j])&1);if(w<best){best=w;aut=1}else if(w===best)aut++;return}let h=groups[g];if(k===h.length){recurse(g+1,0);return}for(let j=k;j<h.length;j++){[h[k],h[j]]=[h[j],h[k]];p.push(h[k]);recurse(g,k+1);p.pop();[h[k],h[j]]=[h[j],h[k]]}}
recurse(0,0);return [best,aut]}
function decode(w,n){let A=Array(n).fill(0);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(w%2)A[i]|=1<<j;else A[j]|=1<<i;w=Math.floor(w/2)}return A}
function hamilton(A,n){let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let t=m;t;t&=t-1){let e=t&-t,i=31-Math.clz32(e),h=dp[m*n+i];if(h)for(let r=A[i]&~m;r;r&=r-1){let b=r&-r,j=31-Math.clz32(b);dp[(m|b)*n+j]+=h}}let H=0;for(let j=0;j<n;j++)H+=dp[((1<<n)-1)*n+j];return H}

function features(A,n){let c=new Int32Array(1<<n);for(let i=0;i<n;i++){let start=1<<i;function walk(mask,end,len){if(len>=3&&(len&1)&&(A[end]&start))c[mask]++;if(len===7)return;let avail=A[end]&~mask&~(start-1);for(let r=avail;r;r&=r-1){let b=r&-r;walk(mask|b,31-Math.clz32(b),len+1)}}walk(start,i,1)}let c3=0,c5=0,c7=0,d33=0,d35=0;let tri=[],pent=[];for(let m=0;m<c.length;m++)if(c[m]){let k=pop(m);if(k===3){tri.push(m);c3+=c[m]}if(k===5){pent.push(m);c5+=c[m]}if(k===7)c7+=c[m]}for(let i=0;i<tri.length;i++){for(let j=i+1;j<tri.length;j++)if(!(tri[i]&tri[j]))d33+=c[tri[i]]*c[tri[j]];for(let p of pent)if(!(tri[i]&p))d35+=c[tri[i]]*c[p]}return [c3,c5,c7,d33,d35]}
let reps=new Map([[0,1]]),out=[];for(let n=2;n<=8;n++){let next=new Map;for(let w of reps.keys()){let A=decode(w,n-1);for(let s=0;s<1<<(n-1);s++){let B=A.slice();B.push(s);for(let i=0;i<n-1;i++)if(!(s>>i&1))B[i]|=1<<(n-1);let [z,aut]=canon(B,n);next.set(z,aut)}}reps=next;if(n<5)continue;
let groups=new Map,N=1n<<BigInt(n*(n-1)/2);for(let [w,aut] of reps){let A=decode(w,n),f=features(A,n),m=BigInt(factorial(n)/aut),d=A.map(pop).sort((a,b)=>a-b).join(","),h=hamilton(A,n);if(h!==1+2*(f[0]+f[1]+f[2])+4*(f[3]+f[4]))throw Error("cycle pack mismatch");let a=[f[1],f[2],2*f[3],2*f[4]].map(BigInt);let t=groups.get(d)||{m:0n,s:Array(4).fill(0n),s2:Array.from({length:4},()=>Array(4).fill(0n))};t.m+=m;for(let i=0;i<4;i++){t.s[i]+=m*a[i];for(let j=0;j<4;j++)t.s2[i][j]+=m*a[i]*a[j]}groups.set(d,t)}let cov=Array.from({length:4},()=>Array.from({length:4},()=>[0n,1n]));for(let t of groups.values())for(let i=0;i<4;i++)for(let j=0;j<4;j++)cov[i][j]=plus(cov[i][j],frac(t.m*t.s2[i][j]-t.s[i]*t.s[j],t.m*N));let sum=[0n,1n];for(let r of cov)for(let v of r)sum=plus(sum,v);let row={n,cov:cov.map(r=>r.map(fmt)),Hvar:fmt(frac(4n*sum[0],sum[1])),reps:reps.size};out.push(row);console.log(row)}

```

## Archive connections
- [Disjoint support and first collision shell](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-2306-owner-normalized-disjoint-support-and-first-collision-shell.md): distinct names must be retained when supports are paired; the disjoint pair enters precisely at order six.
- [Random tournament finite covariance and fourth cumulant](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/random_tournament_finite_covariance_fourth_cumulant.md): repeated and distinct physical sites must be separated before taking moments; here it is essential to the signed conditional cross terms.
- [Clifford penultimate packing threshold](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/erdos-clifford-orientation-penultimate-packing-threshold-hyperoctahedron.md): a robustness cutoff is decided by the physical packing witness, not the lower-order count.
- Peer [Lagrange's quartic cancellation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/lagrange-fixed-score-hamilton-quartic-cancellation.md) has the same named b-register. Here the score-conditioned cycle-pack cancellation and nearly regular shore triangle formula make that register physically countable.

No full Chan-Pak or Hamilton extremal theorem claimed. Next: determine whether 7-cycle and 3+5 packing terms have a similar joint cancellation on the near-regular slice at order eight.
