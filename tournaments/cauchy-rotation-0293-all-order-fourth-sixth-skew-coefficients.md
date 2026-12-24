# Rotation 293 — S25g: all-order fourth/sixth skew coefficient formulas via path-block species

Pinned [S25g](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc) seeks algebraic formulas for separated skew-position patterns and the next W(r) strata. The general path-block expansion below removes the dependence on individual gap positions and gives exact formulas for the first three nontrivial coefficients, all orders. This is a different stratification from rotation292's low-r odd-cycle-block exponential.

Let W_T(r)=Σ_{P vertex ordering}∏ consecutive (r+s_uv), s_uv=±1/2 for tournaments. For any k with 2k≤n−1,

  [r^(n−1−2k)] W_T(r) =
    (n−2k)! Σ_(disjoint nontrivial odd blocks B_i, Σ_i(|B_i|−1)=2k) ∏_i W_{T[B_i]}(0),

where the collection is unordered, all other vertices singleton. All opposite-parity coefficients vanish.

Proof: expand each path by its selected skew edges. These form disjoint named path components, each contiguous in the ordering. Sum over the two orientations of a component: an odd number of skew edges cancels. Thus each surviving nontrivial block has odd vertex count. Summing all internal oriented paths on that block exactly equals W_B(0). Contract blocks, then order the n−2k (distinct named) resulting units in (n−2k)! ways. This gives the formula. It also explains gap-independence of separated runs: singleton interstitial nodes are free ordered blocks, not separate constraints. This is exact for arbitrary skew weights; the following closed formulas specialize to ±1/2.

Write t=C3, v=C5, z=C7, D=unordered disjoint triangle pairs, G=disjoint (triangle,5-cycle) pairs, J=unordered disjoint triangle triples. Use binomial coefficients with out-of-range entries zero. By OCF at orders 3 and 5,
W3(0)=2t−1/2, W5(0)=1−t+2v. For any n:

  w_(n−3)=(n−2)![2t−binom(n,3)/2].

For k=2 the block profiles are one five-block or two three-blocks. Counting full directed cycles inside each selected block gives

  **w_(n−5)/(n−4)! = binom(n,5) − binom(n−2,3)t + 2v+4D + binom(n,3)binom(n−3,3)/8.**

At n7 this recovers −60t+12v+24D+231 exactly. More importantly rotation279 proves v+2D is determined by the named score vector s=S1 and its second skew iterate, so the ENTIRE fourth skew coefficient at every n only needs that two-step score register, not the full pair or high-cycle data. For regular tournaments it is constant at fixed order, not just at n7.

## New explicit sixth skew coefficient

Using W7(1/2)=H7=1+2(t+v+z)+4D and the preceding top strata at order7 gives W7(0)=2t−v+2z−2D−17/4. For k=3 the only block-size profiles are 7; 5+3; 3+3+3. Hence at every n≥7,

  w_(n−7)/(n−6)! = A + B + C,

  A = 2 binom(n−3,4)t − binom(n−5,2)v + 2z − 2 binom(n−6,1)D − (17/4)binom(n,7),

  B = −binom(n,5)binom(n−5,3)/2 + 2t binom(n−3,5) + (t/2)binom(n−3,2)binom(n−5,3) −4D binom(n−6,2) − v binom(n−5,3) +4G,

  C = −binom(n,3)binom(n−3,3)binom(n−6,3)/48 + (t/4)binom(n−3,3)binom(n−6,3) −2D binom(n−6,3) +8J.

A counts one seven-block by W7(0), extending a particular triangle/5-cycle/pair to seven vertices as appropriate. B expands (1−t_B+2v_B)(2t_C−1/2) for disjoint 5,3 blocks; the D term has factor2 for which triangle is in size-five block, and two additional vertices. C expands the product of three (2t−1/2) factors, dividing by the appropriate unordered-block factorial in the constant and one-mark terms. Every term thus has a literal support-count proof; no regression or assumption of independent cycle placements. At n7, B=C=0 and A recovers the historical constant. At n8 B can see mixed 3/5 packing G, and at n9 C first sees J.

The fourth/sixth formulas verified independently against full path-polynomial DP and literal triangle, five-, seven-cycle DFS plus disjoint support counts on 100 deterministically chosen tournaments n5..9, zero mismatches. Every required binomial identity is algebraic, so these are all-order formulas.

Three roots: S25g separated-position coefficients, THM-058 leading triangle term, T169 Hopf subset hierarchy; peer exact cyclotomic sharp valuation from actual strong rows suggests applying this new coefficient formula before pooling scalar cycle counts. No assertion of unrestricted range or Erdős proof.

## Replay
```js
function check(A){let n=A.length,F=(1<<n)-1,fact=k=>{let z=1;for(let i=2;i<=k;i++)z*=i;return z},C=(n,k)=>k<0||n<k||n<0?0:fact(n)/fact(k)/fact(n-k);let dp=Array.from({length:F+1},()=>Array.from({length:n},()=>Array(n).fill(0)));for(let i=0;i<n;i++)dp[1<<i][i][0]=1;for(let S=1;S<=F;S++)for(let i=0;i<n;i++)if(S>>i&1)for(let j=0;j<n;j++)if(!(S>>j&1)){let a=dp[S][i],b=dp[S|1<<j][j],s=A[i]>>j&1?.5:-.5;for(let d=0;d<n;d++)if(a[d]){b[d]+=s*a[d];b[d+1]+=a[d]}}let W=Array(n).fill(0);for(let a of dp[F])a.forEach((x,i)=>W[i]+=x);let cycles={3:[],5:[],7:[]};for(let root=0;root<n;root++){function dfs(v,U,k){if(k>=3&&k%2&&(A[v]>>root&1))cycles[k].push(U);if(k===7)return;for(let V=A[v]&~U&~((1<<(root+1))-1);V;V&=V-1){let j=31-Math.clz32(V&-V);dfs(j,U|1<<j,k+1)}}dfs(root,1<<root,1)}let t=cycles[3].length,v=cycles[5].length,z=cycles[7].length,D=0,E=0,F3=0;for(let i=0;i<t;i++){let a=cycles[3][i];for(let b of cycles[5])if(!(a&b))E++;for(let j=i+1;j<t;j++){let b=cycles[3][j];if(a&b)continue;D++;for(let k=j+1;k<t;k++)if(!((a|b)&cycles[3][k]))F3++}}let p4=C(n,5)-C(n-2,3)*t+2*v+4*D+C(n,3)*C(n-3,3)/8;let a=2*C(n-3,4)*t-C(n-5,2)*v+2*z-2*C(n-6,1)*D-17/4*C(n,7),b=-C(n,5)*C(n-5,3)/2+2*t*C(n-3,5)+t*C(n-3,2)*C(n-5,3)/2-4*D*C(n-6,2)-v*C(n-5,3)+4*E,c=-C(n,3)*C(n-3,3)*C(n-6,3)/48+t*C(n-3,3)*C(n-6,3)/4-2*D*C(n-6,3)+8*F3;return {n,actual4:W[n-5],pred4:fact(n-4)*p4,actual6:n>=7?W[n-7]:null,pred6:n>=7?fact(n-6)*(a+b+c):null}}function test(){let fail=0,checks=0,r=7;for(let n=5;n<=9;n++)for(let l=0;l<20;l++){let A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r=(Math.imul(r,1664525)+1013904223)>>>0;if(r>>>16&1)A[i]|=1<<j;else A[j]|=1<<i}let z=check(A);if(z.actual4!==z.pred4||z.actual6!==z.pred6)fail++;checks++}return {checks,fail}}
console.log(test());
```
