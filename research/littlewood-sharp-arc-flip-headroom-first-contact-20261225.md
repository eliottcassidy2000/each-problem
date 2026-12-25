# Sharp arc-flip headroom and the first contact defect

Pass 500/5413, pinned index 236, [Kind-Pasteur March 14 S68](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). This archive asks why the absolute Hamilton flip gaps 10 at order five and 28,30 at order six are missing, and how its triangle/five-cycle coupling generalizes.

## 1. Fixed-core theorem for every order

Keep an arbitrary m≥1 vertex tournament U and add named endpoints a,b. Fix all contacts to U, and vary just a→b vs b→a. Let L⊆U collect vertices w with w→b and R⊆U those with a→w. For any two masks L,R define C(L,R) as the number of complementary ordered paths (prefix, suffix) covering U disjointly such that the prefix is empty or ends in L and the suffix is empty or starts in R. Empty paths have count one.

Paths not using the marked arc agree on both boards. Therefore the signed difference (after b→a minus before a→b) is exactly

```
Δ = C(L,R) − C(R^c,L^c).
```

In particular Δ is monotone nondecreasing in every bit of L and R (the forward count increases and the opposite count decreases). The ideal corner L=R=U has

```
Q=Σ_{S⊆U} H(U[S]) H(U[U\S]).
```

At this corner the negative count is zero, since m≥1, and every split is allowed in the positive count. The opposite ideal corner gives −Q. Define for each w:

* D_w = total number of all-U Hamilton paths starting at w;
* E_w = total number of all-U Hamilton paths ending at w;
* R_w = number of complementary ordered paths with nonempty prefix ending at w;
* S_w = number of complementary ordered paths with nonempty suffix starting at w.

Removing just w from L loses R_w from the positive count. With R still full, the opposite count has empty prefix and suffix starting at w, contributing D_w. Thus the loss is R_w+D_w. Removing w from R analogously costs S_w+E_w. Both losses are positive: at least the split having {w} as the relevant singleton path is counted, because every induced tournament has a Hamilton path.

**Sharp theorem:** the largest signed difference strictly smaller than Q is exactly

```
Q − min_w { R_w+D_w, S_w+E_w }.
```

Indeed any nonideal contact point is below one of the single-defect masks, by monotonicity, and each single-defect cost is computed above; the best one is attained. The maximum Q is unique at the ideal corner, and absolute magnitude Q occurs exactly at the two opposite ideal corners (reverse all contacts). By swapping the names of a,b the maximum strictly smaller absolute value is the same as the largest nonmaximum signed difference. No enumeration of the 4^m contact bank is needed for this bound. The endpoint-count formula is the exact boundary tariff for one misoriented contact.

## 2. Generalize the triangle/five-cycle coupling

The maximal triangle increment m occurs exactly when a→w→b for every interior w before flipping a→b to b→a. Reversing the marked arc then creates every new mixed cycle and destroys none. For every k≥1,
```
Δc_(2k+1) = Σ_{S⊆U, |S|=2k−1} H(U[S]).
```
This is the literal marked-support refinement of the five-cycle coupling, since a new cycle b→a→(path on S)→b is unique for each path. In particular Δc_(2k+1) ≡ binom(m,2k−1) mod 2 by Rédei oddness. For m=3, Δc3=3 and Δc5=H(U)=1 or 3, reproducing the archived extremal subcase. To exclude the missing delta in *all* contact regimes, the fixed-core tariff above is needed. Evaluating the length-graded wrap formula of [pass 496](https://github.com/eliottcassidy2000/each-problem/commit/f7efe059438ce1c0c5cbd61afb5084b51b50bf2a) at x=2 gives the same Q.

## 3. Exact top two flip magnitudes

Across all order n=m+2 tournaments the maximum absolute flip equals max_U Q(U); the second-largest distinct magnitude is the larger of (a) the largest smaller Q among cores, and (b) the best single-contact defect among maximizing Q cores. These follow directly from fixed-core theorem and ideal attainability. Count cores up to isomorphism (not modulo converse):

| Parent order n | core classes | max Δ | next Δ | min defect on top cores | best lower Q |
|---:|---:|---:|---:|---:|---:|
|3|1|2|0|2|none|
|4|1|4|2|2|none|
|5|2|12|8|4|8|
|6|4|32|26|6|24|
|7|12|120|108|24|108|
|8|56|432|424|66|424|
|9|456|2016|1988|288|1988|
|10|6880|8848|8840|974|8840|

At n=5, the core is either transitive Q=8 or cyclic Q=12; the latter's best defect costs four. Hence Δ=10 is impossible. At n=6, Q=16+8c3 for four-site cores (the exact one-cycle complementary expansion). The triangle maximum is two, and its unique maximizing 4-site core has out-neighbor masks [6,12,8,1]. Its eight single-contact costs are [6,8,10,8,8,10,8,6]. Thus a nonideal contact loses ≥6, and other cores have Q≤24: global max32, next26; both 28,30 are impossible, rigorously. As the full direct census through n=7 confirms, every even magnitude from zero through 26 occurs at n=6. The missing upper magnitudes at n=7 are 110,112,114,116,118; at n=8 they are 426,428,430; at n=9 all even 1990 through 2014; at n=10 8842,8844,8846. There can be additional interior gaps.

For n=7..10 the second maximum comes from an ideal corner on a smaller Q core, not a defect of a maximizing core. This is a tight distinction between changes of interior stock and changes of endpoint orientation.

## 4. Verification and witnesses

All calculations exact integers in the finite sizes. Canonical generation through core order eight uses equitable outgoing-degree refinement followed by every permutation inside final color classes. The following complete replay supplies a core witness for max and next, and the minimum loss at each maximizing core.

```js

function idx(b){return 31-Math.clz32(b)}
function data(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),e=new Float64Array(N*n),h=new Float64Array(N);h[0]=1;for(let v=0;v<n;v++){d[(1<<v)*n+v]=1;e[(1<<v)*n+v]=1}for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){let a=d[m*n+i],b=e[m*n+i];h[m]+=a;for(let q=A[i]&~m;q;q&=q-1){let z=q&-q;d[(m|z)*n+idx(z)]+=a}for(let q=((N-1)^A[i])&~m;q;q&=q-1){let z=q&-q;e[(m|z)*n+idx(z)]+=b}}let Q=0,R=[],S=[],D=[],E=[];for(let w=0;w<n;w++){let r=0,s=0;for(let m=1;m<N;m++)if(m>>w&1){r+=d[m*n+w]*h[(N-1)^m];s+=e[m*n+w]*h[(N-1)^m]}R.push(r);S.push(s);D.push(e[(N-1)*n+w]);E.push(d[(N-1)*n+w])}for(let m=0;m<N;m++)Q+=h[m]*h[(N-1)^m];let costs=R.map((r,i)=>r+D[i]).concat(S.map((r,i)=>r+E[i]));return {Q,R,S,D,E,cost:Math.min(...costs),costs,h:Array.from(h),d:Array.from(d),e:Array.from(e)}}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}

let rep=[[0]],out=[];for(let n=1;n<=8;n++){if(n>1){let next=new Map;for(let A of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let k=canon(B,n);if(!next.has(k))next.set(k,B)}rep=[...next.values()]}let rows=rep.map(A=>{let {Q,cost,costs}=data(A);return {A,Q,cost,costs}}).sort((a,b)=>b.Q-a.Q),M=rows[0].Q,top=rows.filter(x=>x.Q===M),near=rows.filter(x=>x.Q<M);let nonmax=Math.max(...top.map(x=>x.Q-x.cost),...near.map(x=>x.Q));out.push({n,classes:rep.length,max:M,second:nonmax,top:top.length,topCost:Math.min(...top.map(x=>x.cost)),nextQ:near[0]?.Q,topEx:top.find(x=>x.Q-x.cost===nonmax)??top[0],nextEx:near[0]})}console.log(JSON.stringify(out));
```

An independent direct Hamilton subset DP enumerates every contact pair of masks on every core isomorphism class through order five: 13460 exact whole-parent flip checks, confirming both the fixed-core tariff and uniqueness. The following records complete magnitude sets for parents n≤7.
```json
[{"n":3,"all":[0,2]},{"n":4,"all":[0,2,4]},{"n":5,"all":[0,2,4,6,8,12]},{"n":6,"all":[0,2,4,6,8,10,12,14,16,18,20,22,24,26,32]},{"n":7,"all":[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,84,86,90,96,100,104,108,120]}]
```
```js

function idx(b){return 31-Math.clz32(b)}
function data(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),e=new Float64Array(N*n),h=new Float64Array(N);h[0]=1;for(let v=0;v<n;v++){d[(1<<v)*n+v]=1;e[(1<<v)*n+v]=1}for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){let a=d[m*n+i],b=e[m*n+i];h[m]+=a;for(let q=A[i]&~m;q;q&=q-1){let z=q&-q;d[(m|z)*n+idx(z)]+=a}for(let q=((N-1)^A[i])&~m;q;q&=q-1){let z=q&-q;e[(m|z)*n+idx(z)]+=b}}let Q=0,R=[],S=[],D=[],E=[];for(let w=0;w<n;w++){let r=0,s=0;for(let m=1;m<N;m++)if(m>>w&1){r+=d[m*n+w]*h[(N-1)^m];s+=e[m*n+w]*h[(N-1)^m]}R.push(r);S.push(s);D.push(e[(N-1)*n+w]);E.push(d[(N-1)*n+w])}for(let m=0;m<N;m++)Q+=h[m]*h[(N-1)^m];let costs=R.map((r,i)=>r+D[i]).concat(S.map((r,i)=>r+E[i]));return {Q,R,S,D,E,cost:Math.min(...costs),costs,h:Array.from(h),d:Array.from(d),e:Array.from(e)}}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}

function make(A,L,R,rev){let m=A.length,N=m+2,B=A.slice();B.push(0,0);for(let i=0;i<m;i++){if(L>>i&1)B[i]|=1<<(m+1);else B[m+1]|=1<<i;if(R>>i&1)B[m]|=1<<i;else B[i]|=1<<m}if(rev)B[m+1]|=1<<m;else B[m]|=1<<(m+1);return B}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let q=A[i]&~m;q;q&=q-1){let b=q&-q;d[(m|b)*n+idx(b)]+=d[m*n+i]}let h=0;for(let i=0;i<n;i++)h+=d[(N-1)*n+i];return h}
let rep=[[0]],checks=0,out=[];for(let n=1;n<=5;n++){if(n>1){let next=new Map;for(let A of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let k=canon(B,n);if(!next.has(k))next.set(k,B)}rep=[...next.values()]}let all=new Set;for(let A of rep){let {Q,cost}=data(A),N=1<<n,M=-1,second=-1;for(let L=0;L<N;L++)for(let R=0;R<N;R++){let d=H(make(A,L,R,true))-H(make(A,L,R,false));checks++;all.add(Math.abs(d));if(d>Q)throw Error("overshoot");if(d===Q&&L+R!==2*(N-1))throw Error("nonunique");if(d<Q)second=Math.max(second,d);M=Math.max(d,M)}if(M!==Q||second!==Q-cost)throw Error([A,Q,cost,M,second])}out.push({n:n+2,all:[...all].sort((a,b)=>a-b)})}return {checks,out}
```

## 5. Archive connections

[Marked endpoint response](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-4221-cycle-left-source-padding-no-sink-low-capacity-response-sector.md) keeps the actual contact; [unit-distance product deficit](https://github.com/eliottcassidy2000/math/commit/1be4556f53b827b02633e5dfa84501581b3fcf1f) similarly separates cost of a single defect from aggregate mass; [portal subset code](https://github.com/eliottcassidy2000/math/commit/432196fef94b195e6fd296f9d24aa8a08acbd4e4) keeps orientation sectors distinct. Peer [bounded positive Hamilton birth](https://github.com/eliottcassidy2000/each-problem/commit/017c5429d786410fac496dadca5b703e13147594) concerns the opposite, small-gain end of the same resource problem, on induced vertex extensions. The [two-return arbitrary-stock transfer](https://github.com/eliottcassidy2000/each-problem/commit/8ab5593a003e198060a053017c5bd7f71ecc7a1a) motivates using ordered path stocks but does not give the present one-contact extremal tariff. No full Chan–Pak or Walsh-tail conclusion.
