# Audit of the all-conflicting threshold: support collapse and its exact all-order tariff

Pass 498/5413, pinned index 234, [Kind-Pasteur March 14 S66b](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a).

Let a(T) be the number of directed odd simple cycles (each up to cyclic rotation), s(T) the number of distinct vertex supports of those cycles. For an intercyclic tournament, i.e. a tournament with no disjoint directed triangles, every pair of odd cycles intersects, and the true Hamilton count is H=1+2a. Replacing a by s generally gives a different number.

## Exact archival audit

The archived exhaustive output says the all-conflicting order-six alpha_1 includes 10, and hence purports to give H=21. But its own separate Hamilton-count census correctly excludes 21. The entire positive labelled histogram of the contested output at orders 3,4,5,6,7 matches **the support count s, not the actual directed-cycle count a**, term by term. Thus one can identify its numerical collapse without guessing which source-code line caused it.

At order five, the output's support count 5 occurs 280 times while true directed count 5 occurs 120 times. At order six, all-conflict s=10 occurs 1,440 times, but a=10 occurs zero times. At order seven the same distinction gives 20,160 apparent false H=21 entries. Explicit order-six out-neighbor bitmask witness [12,53,56,50,33,1] has s=10, a=12, no disjoint pair, and actual H=25. The all-conflict property itself is invariant under collapsing multiplicities: disjoint support existence cannot be changed by repeated cycles on one support. This explains why the wrong count led to a plausible but false physical coefficient.

Canonical enumeration, weighted by n!/|Aut|, gives all labelled counts through n=8, without sampling. There are 31,70,146 all-intercyclic isomorphism classes on n=6,7,8, respectively. All histograms (s and a) and total checks:
```json
[
 {
  "n": 2,
  "classes": 1,
  "all": 1,
  "total": 2,
  "s": {
   "0": 2
  },
  "a": {
   "0": 2
  }
 },
 {
  "n": 3,
  "classes": 2,
  "all": 2,
  "total": 8,
  "s": {
   "0": 6,
   "1": 2
  },
  "a": {
   "0": 6,
   "1": 2
  }
 },
 {
  "n": 4,
  "classes": 4,
  "all": 4,
  "total": 64,
  "s": {
   "0": 24,
   "1": 16,
   "2": 24
  },
  "a": {
   "0": 24,
   "1": 16,
   "2": 24
  }
 },
 {
  "n": 5,
  "classes": 12,
  "all": 12,
  "total": 1024,
  "s": {
   "0": 120,
   "1": 120,
   "2": 240,
   "4": 240,
   "5": 280,
   "6": 24
  },
  "a": {
   "0": 120,
   "1": 120,
   "2": 240,
   "4": 240,
   "5": 120,
   "6": 120,
   "7": 64
  }
 },
 {
  "n": 6,
  "classes": 31,
  "all": 56,
  "total": 32768,
  "s": {
   "0": 720,
   "1": 960,
   "2": 2160,
   "4": 2880,
   "5": 3360,
   "6": 288,
   "7": 1440,
   "8": 720,
   "9": 1440,
   "10": 1440,
   "11": 1440,
   "12": 480
  },
  "a": {
   "0": 720,
   "1": 960,
   "2": 2160,
   "4": 2880,
   "5": 1440,
   "6": 1440,
   "7": 2208,
   "8": 720,
   "9": 1440,
   "11": 1440,
   "12": 1440,
   "16": 480
  }
 },
 {
  "n": 7,
  "classes": 70,
  "all": 456,
  "total": 2097152,
  "s": {
   "0": 5040,
   "1": 8400,
   "2": 20160,
   "4": 30240,
   "5": 35280,
   "6": 3024,
   "7": 20160,
   "8": 10080,
   "9": 20160,
   "10": 20160,
   "11": 20160,
   "12": 11760,
   "13": 10080,
   "15": 5040,
   "16": 15120,
   "18": 10080,
   "19": 15120,
   "20": 10080,
   "22": 5040,
   "23": 10080,
   "25": 5040,
   "26": 3360
  },
  "a": {
   "0": 5040,
   "1": 8400,
   "2": 20160,
   "4": 30240,
   "5": 15120,
   "6": 15120,
   "7": 28224,
   "8": 10080,
   "9": 20160,
   "11": 20160,
   "12": 25200,
   "13": 10080,
   "15": 5040,
   "16": 21840,
   "18": 10080,
   "19": 10080,
   "22": 5040,
   "23": 10080,
   "24": 15120,
   "25": 5040,
   "34": 3360
  }
 },
 {
  "n": 8,
  "classes": 146,
  "all": 6880,
  "total": 268435456,
  "s": {
   "0": 40320,
   "1": 80640,
   "2": 201600,
   "4": 322560,
   "5": 376320,
   "6": 32256,
   "7": 241920,
   "8": 120960,
   "9": 241920,
   "10": 241920,
   "11": 241920,
   "12": 161280,
   "13": 161280,
   "15": 80640,
   "16": 241920,
   "18": 161280,
   "19": 241920,
   "20": 161280,
   "22": 161280,
   "23": 161280,
   "25": 161280,
   "26": 134400,
   "30": 161280,
   "31": 80640,
   "32": 40320,
   "34": 80640,
   "36": 161280,
   "37": 80640,
   "39": 80640,
   "40": 161280,
   "43": 80640,
   "47": 80640,
   "48": 80640,
   "53": 80640,
   "54": 26880
  },
  "a": {
   "0": 40320,
   "1": 80640,
   "2": 201600,
   "4": 322560,
   "5": 161280,
   "6": 161280,
   "7": 327936,
   "8": 120960,
   "9": 241920,
   "11": 241920,
   "12": 322560,
   "13": 161280,
   "15": 80640,
   "16": 322560,
   "18": 161280,
   "19": 161280,
   "22": 161280,
   "23": 161280,
   "24": 241920,
   "25": 161280,
   "26": 80640,
   "30": 161280,
   "31": 80640,
   "32": 40320,
   "34": 134400,
   "36": 161280,
   "39": 80640,
   "40": 80640,
   "43": 80640,
   "47": 80640,
   "48": 241920,
   "53": 80640,
   "70": 26880
  }
 }
]
```
At n=8, every sampled support value was actually present, but maximum true a is 70 (maximum support count is 54). In particular the original result of the previous session, the exact all-order alpha1=10 stock, is consistent; it does not have a=10 with alpha2=0.

## All-order multiplicities, using the inherited exact intercyclic grammar

Use the proved [one-/two-feedback reduced word grammar](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/intercyclic_rays.md), which uses the two-vertex transversal theorem. The chain is transitive; bit 1 denotes an arc from x to a chain vertex, bit 2 an arc from y, and x→y. A one-apex board has unique directed cycle per support since removing the apex leaves a transitive chain. Ordinal source/sink padding does not affect any count here.

For the remaining templates up to reversal/duality, let U,V denote the repeated blocks, z the special middle site, t the terminal 0. Put A=2^(p−1), B=2^(q−1), L=2^(p+q−1) for positive p,q. The true odd-cycle counts are the cited grammar's; the new support and multiplicity columns follow below.

| Reduced template | a | s | nonsingleton support multiplicities |
|---|---:|---:|---|
| 1^p20 | 6A | 5A | A doubles |
| 2^p10 | 9A−2 | 7A−2 | A triples |
| 2^p1 2^q | 3L | 2L+A+B−1 | L−A−B+1 doubles |
| 2^p3^q0 | 3L | 2L+A+B−1 | L−A−B+1 doubles |
| 310 | 6 | 5 | one double |
| 320 | 7 | 6 | one double |

**Proof of support and weight columns.** Each cycle through just x or just y has unique support because all other sites are an increasing chain. The only possible repeats use both feedback vertices. The inherited grammar enumerates those containing x→y and those of form x→A'→y→B'→x with nonempty disjoint increasing subsequences.

* For 1^p20, a both-feedback support either includes z and an even subset of U (including the bare triangle) or z,t and an odd subset of U. The first has one cycle; the second has two possible placements of t, in A' or B'. There are exactly A double supports. Other supports have multiplicity one.
* For 2^p10, the supports ending in U alone contain an odd subset of U; the supports ending in t with nonempty U selection have membership of z determined by parity; the supports containing z but not t and a nonempty even subset of U are additional. The only repeated supports are z,t plus an odd subset of U, each having the cycle using x→y and the two alternatives with t in A' or B'. Thus A triple supports, no doubles. The counts 9A−2 and 7A−2 differ by 2A.
* For 2^p1 2^q, a support using both feedback vertices either omits z and uses an odd subset of U∪V, or includes z and uses a nonempty even subset. The latter permits a second cycle with x→y exactly when both U,V are met. Each mixed nonempty even subset has two cycles; its count is L−A−B+1 by subtracting even subsets confined to either side. The other supports are unique.
* For 2^p3^q0, a both-feedback cycle using both U and V can repeat exactly when it includes t and a nonempty even subset meeting both blocks. The route using x→y and the route with the first V subsequence in A' give exactly two. This is the same count L−A−B+1. (The supports ending in U alone have no alternative.)
* The two short words are directly checked on five sites.

No other grammar families are needed: the cited endpoint classification reduces the remaining cases to one-apex or one of the above by converse. This proves that every occupied odd-cycle support of an intercyclic tournament has multiplicity ≤3, sharply attained already by 2^p10.

It also gives the entire support-count spectrum: the one-apex counts of directed cycles, together with the table's support formulas. These add at most O(log² X) values up to X. Unlike the true spectrum's two dyadic rays, some support formulas depend on the two separate block lengths. For all nontransitive intercyclic T,
```
2a/3 < s ≤ a.
```
The lower limiting constant 2/3 is sharp on 2^p1 2^p as p→∞; the upper bound is attained by one-apex boards. This is a real information-loss tariff, not an equality of count definitions. The false Hamilton number 1+2s on 1^p20 is 1+5·2^p, versus the true 1+6·2^p, with p=2 yielding the archived phantom 21.

## Exact checks

Cycle supports are counted by nonzero entries of a least-vertex-rooted subset-path DP. The canonical census uses equitable degree refinement plus exhaustive permutations inside final color classes; automorphism multiplicity is the number of permutations attaining the canonical code. This is legitimate only because the deterministic refinement is invariant under vertex relabeling. The totals match 2^(n(n−1)/2) at each order.

```js

function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),h=Array(N).fill(0);h[0]=1;for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){let v=d[S*n+i];h[S]+=v;for(let q=A[i]&~S;q;q&=q-1){let b=q&-q;d[(S|b)*n+31-Math.clz32(b)]+=v}}return h}

function counts(A){let n=A.length,N=1<<n,C=new Float64Array(N),dp=new Float64Array(N*n);for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low)for(let q=mask;q;q&=q-1){let v=31-Math.clz32(q&-q),a=dp[mask*n+v];if(!a)continue;if(v!==s&&(A[v]&low)&&pc(mask)%2&&pc(mask)>=3)C[mask]+=a;for(let p=A[v]&~mask&~(low-1);p;p&=p-1){let b=p&-p;dp[(mask|b)*n+31-Math.clz32(b)]+=a}}}
let a=0,b=0,d=0,e=0;for(let u=1;u<N;u++)if(C[u]){a+=C[u];b++;for(let v=u+1;v<N;v++)if(C[v]&&!(u&v)){d+=C[u]*C[v];e++}}return [a,b,d,e]}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity,mult=0;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best){best=code;mult=1}else if(code===best)mult++;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return [best,mult]}

let reps=[[0]],out=[];for(let n=2;n<=8;n++){let next=new Map;for(let A of reps)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let [k,aut]=canon(B,n);if(!next.has(k))next.set(k,{B,aut})}reps=[...next.values()].map(v=>v.B);let s={},a={},cnt=0,classes=0,f=1;for(let i=2;i<=n;i++)f*=i;for(let {B,aut} of next.values()){let [x,y,d,e]=counts(B),w=f/aut;if(!Number.isInteger(w))throw Error([B,w]);cnt+=w;if(d===0){classes++;a[x]=(a[x]??0)+w;s[y]=(s[y]??0)+w}}out.push({n,classes,all:reps.length,total:cnt,s,a})}console.log(JSON.stringify(out));
```

The second check verifies directed and occupied-support counts for p=1..7 and p,q=1..4, including the exceptions. The analytic proof, not the finite check, establishes the all-order result.
```js

function pc(x){let t=0;for(;x;x&=x-1)t++;return t}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),h=Array(N).fill(0);h[0]=1;for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(S>>i&1){let v=d[S*n+i];h[S]+=v;for(let q=A[i]&~S;q;q&=q-1){let b=q&-q;d[(S|b)*n+31-Math.clz32(b)]+=v}}return h}

function counts(A){let n=A.length,N=1<<n,C=new Float64Array(N),dp=new Float64Array(N*n);for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low)for(let q=mask;q;q&=q-1){let v=31-Math.clz32(q&-q),a=dp[mask*n+v];if(!a)continue;if(v!==s&&(A[v]&low)&&pc(mask)%2&&pc(mask)>=3)C[mask]+=a;for(let p=A[v]&~mask&~(low-1);p;p&=p-1){let b=p&-p;dp[(mask|b)*n+31-Math.clz32(b)]+=a}}}
let a=0,b=0,d=0,e=0;for(let u=1;u<N;u++)if(C[u]){a+=C[u];b++;for(let v=u+1;v<N;v++)if(C[v]&&!(u&v)){d+=C[u]*C[v];e++}}let m={};for(let u=1;u<N;u++)if(C[u])m[C[u]]=(m[C[u]]??0)+1;return [a,b,d,e,m]}

function word(w){let n=w.length+2,A=Array(n).fill(0);A[0]|=2;for(let i=0;i<w.length;i++){let v=i+2;for(let k=0;k<2;k++)if(w[i]>>k&1)A[k]|=1<<v;else A[v]|=1<<k;for(let j=i+1;j<w.length;j++)A[v]|=1<<(j+2)}return A}
let a=[];for(let i=1;i<=7;i++){let x=counts(word([...Array(i).fill(1),2,0])),y=counts(word([...Array(i).fill(2),1,0]));a.push({i,x,y})}
let b=[];for(let i=1;i<=4;i++)for(let j=1;j<=4;j++){let x=counts(word([...Array(i).fill(2),1,...Array(j).fill(2)])),y=counts(word([...Array(i).fill(2),...Array(j).fill(3),0]));b.push({i,j,x,y})}
console.log(JSON.stringify({a,b,short:[counts(word([3,1,0])),counts(word([3,2,0]))]}));

```

Three cross-theme pointers: the [archived exact intercyclic rays](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/intercyclic_rays.md) identify the finite templates; [one-apex energy](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/01-canon/theorems/THM-4887-one-apex-energy-at-scale-two-to-the-n-over-three.md) distinguishes multiplicities of *whole counts* from multiplicity inside one cycle support; [run density](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/run_density.md) keeps the literal repeated blocks. The peer [portal subset reconfiguration](https://github.com/eliottcassidy2000/each-problem/commit/29c65b2c35c1742943a46d6fcf3743ce6edb8efc) provides a useful companion: an actual path can carry more information than its occupied vertex set. No full Chan–Pak result.
