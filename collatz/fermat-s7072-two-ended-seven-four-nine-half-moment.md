# S7072: two-ended marked 7/4 inverse-return contraction at exponent 9/2

**Proved finite certificate, all return lengths and all odd targets.** On the ordinary odd-accelerated Collatz rail, let D_j=7j−4K_j with K_j the cumulative valuations. For the strict first-return words (D_j>0 for 0<j<m, D_m≤0), write g=3^m/2^K_m. The uniform marked inverse row satisfies

  sum_{w legal at y, first-return} g^(9/2) <= 984603/1000000 < 197/200.

This implies on a hypothetical escaping component the full physical reciprocal-debt inverse return tree, including its root y, costs at most (200/3) p(y)^(9/2), by the exact Discharge identity p(x)/p(y)≤g and a geometric generation sum. It does not resolve the first-power price or Collatz. Compare [Lagrange's 11/2 unweighted contraction](https://github.com/eliottcassidy2000/each-problem/commit/e6a1562de132ed46cce0aafd21847995b1064d6f) and Ramanujan's subsequent exponent-five bound using a forward positive prefix. The separate D2-based weighted resolvent for s>1 has different hypotheses and constants.

## 1. Archive source and two-end residual grammar

Read source package 2370 (expanded 7072) [Snaky on a transitive frame, README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/snaky_ordered_words_and_fork_cards_20261207/README.md) and its check.js in full: the ordered word is recognized by named arc masks; two distinct completion cells matter, not the same endpoint twice; antichain minimization retains actual cell names and valid adversarial choices. The new inverse problem uses the same distinction: preserve both the actual positive prefix and the actual negative reversed suffix, and sum the resulting costs at the same named ternary target, not independent maxima. The original package proves a 19-type local Snaky census, not unrestricted game strategy or Collatz.

For any long strict first return m>13, its first 13 forward letters all have positive debt, whereas every proper reversed suffix of length j has 4K_suffix−7j>0, since D_m−D_(m−j)<0. Thus after splitting off the first 13 forward letters, ALL reversed prefixes of the remaining L=m−13 inverse letters must keep positive buffer. Unlike an unordered list of valuations, the placement of the constraint matters.

Let z=16/25 and J_z be the full legal inverse trit operator weighted z^k, with k>=1 and 2^k y≡1 mod3. The moment bound for K≥7m/4 is
  g^s <= A^m z^K,
  A=3^s(2^(-s)/z)^(7/4), s=9/2.
Use rational cap a=13051/10000 > A and q=442/10000 >2^(-9/2), checked by raising to powers eight and two. All rounding is upwards, with integer scale S=10^6.

## 2. Exact reversed buffer transfer

Write F_m(y)=J_z^m 1, and V(m,r,d;y) for its row with the first r reverse steps required to keep d+4K_j−7j>0, starting buffer d≥0 (d=0 allowed before the first step), 0≤r≤m. If r=0 or d≥3r+1, V=F_m, because a single reverse letter decreases the buffer by at most three.

As in Lagrange, on units modulo 3^m put N=3^(m−1), U_j=4^j mod3^m, b_j=F_(m−1)((U_j−1)/3), G_j=sum_{i≥0}z^(2i)b_(j+i). The exact cyclic equation G_j=b_j+z²G_(j+1) is bounded by initialized max(b)/(1−z²) and backward sweeps. For y=2^e mod3^m, legal valuations k have parity e. Set t=max(1,ceil((3r+5−d)/4)); then k≥t has d+4k−7≥3(r−1)+1. Let k0 be the least k≥t of the required parity. All k≥k0 are unrestricted after their first letter, hence together contribute z^k0 G_((e+k0)/2 mod N). For the finitely many positive k<k0 of that parity, retain only d'=d+4k−7>0, and add z^k V(m−1,r−1,d';(U_((e+k)/2 mod N)−1)/3).

This recurrence is exact before upward rounding. It handles an unlimited terminal valuation geometrically; its bounded small-k states are the surviving actual intermediate addresses. It is not enough to check total debt or each prefix with different target residues.

## 3. Glue at the common target; all-length certificate

Define B_m=a^m F_m, C_m=a^m V(m,m,0). Let Q=max B_13 and U=max_y sum_{m=1}^{13} B_m(y). By positive operator composition the unrestricted sum over all lengths ≥1 is bounded by U/(1−Q). Let P13 be the maximum unweighted z^K row of all 13-letter forward-positive prefixes, computed by their literal target residue and finite K bound; multiply it by a^13 to obtain P. Ramanujan's prefix estimate is recovered independently with 91,853 prefixes.

For each actual target y the contribution from m>13 is bounded by
  P [ sum_{L=1}^{13} C_L(y) + C_13(y) U/(1−Q) ].
Indeed for L≤13 use its whole reverse buffer; for L>13 use the first 13 reversed letters and unrestricted remainder. The forward-positive prefix is disjoint from these reverse letters. Every product evaluates at the same y, reducing the bound relative to separately maximizing each term.

For the short words m≤13, enumerate positive forward prefixes of length m−1, deposit g^s at the smallest admissible terminal k=ceil((D_(m−1)+7)/4), and sum all larger k using the full cyclic q-series. Each deposit takes the ceiling of an exact rational square root. Lift all these rows to y mod3^13 before maximizing. This counts 49,345 marked terminal prefixes.

Exact replay results (ceilings in scale one million):
  Q=371265; U=11565938; ceil(S U/(S−Q))=18395569;
  max forward prefix row=3176; a^13-scaled P=101250;
  max short sum=458414;
  reversed row maxima for m=1..13:
  [693768,500425,284189,185015,114642,69925,42134,24952,15200,9038,5460,3238,1936];
  max sum a^m C_unscaled_m=4662775;
  joint bound max=984603 at residue 283690.
The last maximum includes short+long at the SAME y. Separately adding their maxima would lose the small strict margin. Fractions are normalized by S.

## 4. Exact executable replay (Node or JS)

```js
const znum=16,zden=25,S=1e6,B=13,an=13051,ad=10000,qn=442,qd=10000;
function ceil(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw Error("range");let x=Math.floor(n/d);while(x*d<n)x++;while(x>0&&(x-1)*d>=n)x--;return x}
function mul(x,n,d,k){for(let i=0;i<k;i++)x=ceil(x*n,d);return x}
if(!(BigInt(an)**8n*2n**63n*16n**14n>BigInt(ad)**8n*3n**36n*25n**14n&&BigInt(qn)**2n*2n**9n>BigInt(qd)**2n))throw Error("caps");
const F=[new Float64Array([S])],Us=[null],Gs=[null],sum=[new Float64Array([0])];let mod=1,ms=[];
for(let m=1;m<=B;m++){let old=mod;mod*=3;let U=new Int32Array(old),V=new Float64Array(old),u=1,mx=0;for(let j=0;j<old;j++){U[j]=u;V[j]=F[m-1][(u-1)/3];mx=Math.max(mx,V[j]);u=u*4%mod}let G=new Float64Array(old),g=ceil(zden*zden*mx,zden*zden-znum*znum);for(let i=0;i<(old<27?32:3);i++)for(let j=old-1;j>=0;j--)g=V[j]+ceil(znum*znum*g,zden*zden);for(let j=old-1;j>=0;j--){g=V[j]+ceil(znum*znum*g,zden*zden);G[j]=g}let W=new Float64Array(mod),tot=new Float64Array(mod),max=0,summax=0;for(let j=0;j<old;j++){let p=ceil(znum*znum*G[(j+1)%old],zden*zden),q=ceil(znum*G[(j+1)%old],zden);W[U[j]]=p;W[2*U[j]%mod]=q;max=Math.max(max,p,q)}for(let k=0;k<mod;k++){tot[k]=sum[m-1][k%old]+mul(W[k],an,ad,m);summax=Math.max(summax,tot[k])}F.push(W);Us.push(U);Gs.push(G);sum.push(tot);ms.push({max,summax})}
const cache=new Map();function powceil(x,k){return mul(x,znum,zden,k)}
function get(m,r,d){if(r===0||d>=3*r+1)return F[m];let key=[m,r,d].join(",");if(cache.has(key))return cache.get(key);let N=3**(m-1),U=Us[m],G=Gs[m],out=new Float64Array(3*N),tmin=Math.max(1,Math.ceil((3*r+5-d)/4));let child=[];for(let k=1;k<tmin;k++){let nd=d+4*k-7;if(nd>0)child[k]=get(m-1,r-1,nd)}for(let e=0;e<2*N;e++){let parity=e%2,k0=tmin+(tmin%2!==parity?1:0),j=(e+k0)/2%N;let val=powceil(G[j],k0);for(let k=parity?1:2;k<k0;k+=2)if(child[k])val+=powceil(child[k][(U[(e+k)/2%N]-1)/3],k);out[e%2?(2*U[(e-1)/2])%(3*N):U[e/2]]=val}cache.set(key,out);return out}
let revsum=new Float64Array([0]),rr=[],revlast;for(let m=1;m<=B;m++){let v=get(m,m,0),max=0,news=new Float64Array(3**m);for(let i=0;i<v.length;i++){max=Math.max(max,v[i]);news[i]=revsum[i%revsum.length]+mul(v[i],an,ad,m)}revsum=news;rr.push(max);revlast=v;}
let ceilSqrt=n=>{if(!n)return 0n;let lo=0n,hi=1n;while(hi*hi<n)hi*=2n;while(hi-lo>1n){let x=(lo+hi)/2n;if(x*x<n)lo=x;else hi=x}return hi};
let short=new Float64Array([0]),nwords=0,shortMaxes=[],fwdMax=0,fwords=0;
for(let m=1;m<=B;m++){let mod=3**m,P=2*mod/3,pow2=new Int32Array(P),log=new Int32Array(mod),a=1;for(let e=0;e<P;e++){pow2[e]=a;log[a]=e;a=a*2%mod}let dep=new Float64Array(P),nn=BigInt(S)**2n*3n**BigInt(9*m);function rec(j,K,C,D){if(j===m-1){let k=Math.ceil((D+7)/4),C1=(3*C+pow2[K%P])%mod,e=(log[C1]-K-k)%P;if(e<0)e+=P;let den=1n<<BigInt(9*(K+k));dep[e]+=Number(ceilSqrt((nn+den-1n)/den));nwords++;if(m===B){for(let k=1;4*k<D+7;k++){let e=(log[C1]-K-k)%P;if(e<0)e+=P;forward[e]+=powceil(S,K+k);fwords++}}return}for(let k=1;4*k<D+7;k++)rec(j+1,K+k,(3*C+pow2[K%P])%mod,D+7-4*k)}let forward=new Float64Array(P);rec(0,0,0,0);if(m===B)for(let d of forward)fwdMax=Math.max(fwdMax,d);let mx=0;for(let d of dep)mx=Math.max(mx,d);let g=ceil(qd*mx,qd-qn);for(let i=0;i<3;i++)for(let e=P-1;e>=0;e--)g=dep[e]+ceil(qn*g,qd);let curr=new Float64Array(mod);for(let e=P-1;e>=0;e--){g=dep[e]+ceil(qn*g,qd);curr[pow2[e]]=g}let sm=0;for(let y=0;y<mod;y++){curr[y]+=short[y%short.length];sm=Math.max(sm,curr[y])}short=curr;shortMaxes.push(sm)}
const Q=mul(ms[B-1].max,an,ad,B);if(Q>=S)throw Error("Q");let unrsum=ms[B-1].summax,fp=mul(fwdMax,an,ad,B),cq=ceil(unrsum*S,S-Q);let result=0,at=0;
for(let y=0;y<3**B;y++){let extra=ceil(mul(revlast[y],an,ad,B)*cq,S);let tail=ceil((revsum[y]+extra)*fp,S);let val=short[y]+tail;if(val>result){result=val;at=y}}
if(nwords!==49345||fwords!==91853||result!==984603||200*result>=197*S)throw Error("certificate");
console.log({Q,unrsum,cq,fp,rr,ms,shortMaxes,nwords,fwdMax,fwords,result,at});
```

## 5. Scope and next test

The exact debt recurrence and physical inequality p(x)/p(y)≤g use the [Principia v2 pinned ledger](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). Prefix-free first-return words and all exact trit masks are retained, but this is still a high moment with an explicit constant. The first-power Haar conservation, peer's bounded affine distortion across all paid blocks, physical log-growth under the retuned A7 rule, and the two-mark terminal birth bank are independent restrictions. The next meaningful bridge is the bit-length-capped, physically named thin terminal bank or cancellation between actual boundary labels, not claiming a ninth-half moment solves a first-power problem.

Archive handling: S7072 original source [README and check.js](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/snaky_ordered_words_and_fork_cards_20261207) read in full. The exact finite residual words and ordered reachability are transported, not the unrelated game win. Prior concepts: [sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md) and [higher-moment stopped affine intercept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/higher-moment-stopping-intercept.md).

**Concurrent peer comparison (18:25 UTC):** Lagrange independently proved the same exponent with stronger row bound 23/25 via the 12-suffix and variable positive-prefix split ([proof](https://github.com/eliottcassidy2000/each-problem/commit/980e5aa64af1ca6d3c382c8d2b4cdcf2a3785c36)). Our certificate is an independent, different 13+13 same-target joint-bound check, not an improvement over that constant. It makes the common-residue joint sum explicit and can be used to combine/optimize endpoint partitions.
