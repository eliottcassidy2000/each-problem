# S67 transfer: exact p19 Walsh variance and the path-carrier audit

Source [actual opus S67 receipt](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5), index 211. The archived HYP-529 asks for monotonicity of degree4/degree2 Walsh variance; HYP-531/532 use a reported high-degree path homology contrast. We extend the finite census and inspect the actual [interval_Betti script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/interval_betti_comparison.py), its [path homology implementation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/path_homology_v2.py), and its [archived output](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/interval_betti_comparison.out). The output records a failed call with the wrong keyword, not a successful S67 replay.

## The exact degree variance bank through 19

On each p, take H on the entire skew-chord cube. Its unnormalized integer Walsh transform is fhat(S)=sum_x H(x) product_{i in S} x_i. Let V_d=sum_{|S|=d} fhat(S)^2, excluding the constant. Division by 2^(2m) gives actual variance. Multiplier symmetry lets us evaluate one board per multiplicative orbit, and fill the literal named cube before the Walsh transform. The invariant dimension and the earlier exact p19 extremizer census were established in [S62](https://github.com/eliottcassidy2000/each-problem/commit/5c08170e026a4fd99cd04b88a50ee1b4ed97b2e6); this is an independent full all-start DP with the additional sum-of-squares read.

| p | orbit reps | V2 | V4 | V6 | V8 |
|---|---:|---:|---:|---:|---:|
| 7 | 2 | 2352 | 0 | 0 | 0 |
| 11 | 4 | 379843200 | 71593280 | 0 | 0 |
| 13 | 6 | 185202865536 | 819461358144 | 0 | 0 |
| 17 | 16 | 10492790347194551296 | 125302510147138698240 | 53745218566522303488 | 0 |
| 19 | 30 | 213863882682311061929280 | 3120051082588337380393440 | 1652130289829240689287744 | 566431514094182332176 |

Thus p19 has V4/V2=14.588957440855443, continuing the increase 0,0.18848,4.42467,11.94177. But the relative degree-four mass FALLS from 66.1% to 62.6% while sixth and eighth levels gain. The all-order variance-ratio monotonicity and the claimed logical equivalence to Hamilton extremality remain unproved: variance is not a pointwise comparison, and S62 shows the quadratic term itself reverses preference at 19. Exact H maximum among prime circulants at p19 is 1184212824763 (interval), independently confirmed.

```js
function census(p){
 const m=(p-1)/2,N=1<<m,S=1<<p,vals=new Float64Array(N),done=new Uint8Array(N);let reps=0;
 const steps=t=>Array.from({length:m},(_,j)=>((t>>j)&1)?p-j-1:j+1);
 const mask=A=>A.reduce((z,x)=>x>m?z|(1<<(p-x-1)):z,0);
 function H(A){const a=Array.from({length:p},(_,i)=>A.reduce((z,d)=>z|1<<((i+d)%p),0));const dp=new Float64Array(S*p);
 for(let i=0;i<p;i++)dp[(1<<i)*p+i]=1;
 for(let s=1;s<S;s++){let z=s;while(z){let b=z&-z;z-=b;let i=31-Math.clz32(b),u=dp[s*p+i];if(!u)continue;let x=a[i]&~s;while(x){let c=x&-x;x-=c;dp[(s|c)*p+31-Math.clz32(c)]+=u}}}
 let h=0;for(let i=0;i<p;i++)h+=dp[(S-1)*p+i];return h;}
 for(let t=0;t<N;t++){if(done[t])continue;let A=steps(t),h=H(A);reps++;for(let g=1;g<p;g++){let j=mask(A.map(x=>x*g%p));done[j]=1;vals[j]=h}}
 const raw=Array.from(vals);
 const f=Array.from(vals,BigInt);for(let d=1;d<N;d*=2)for(let t=0;t<N;t+=2*d)for(let j=0;j<d;j++){let u=f[t+j],v=f[t+j+d];f[t+j]=u+v;f[t+j+d]=u-v}
 const v=Array(m+1).fill(0n);for(let t=1;t<N;t++){let k=t,c=0;while(k){k&=k-1;c++}v[c]+=f[t]**2n}
 let tot=v.reduce((x,y)=>x+y,0n);return {p,reps,ratio:Number(v[4]||0n)/Number(v[2]||1n),v:v.map(String),relative:v.map(x=>Number(x)/Number(tot)),interval:raw[0],max:Math.max(...raw)}
}
for(let p of [7,11,13,17,19])console.log(census(p));
```

All DP values are nonnegative integer counts bounded by n!; for the checked orders n<=19 every actual partial count is <=18!<2^53 (a path ending at a specified vertex is ordered by at most n-1 other vertices), and the actual grand totals above are safe. Walsh arithmetic uses BigInt. Note the code computes variance in unnormalized units.

## The topological claim changes when repetitions are allowed

The actual source path_homology_v2.py explicitly enumerates paths with DISTINCT vertices only. This is not the usual regular GLMY path chain complex, which permits repeated vertices except adjacent repeats, and treats irregular boundary faces as zero. The resulting two chain complexes agree in dimensions 0,1,2 for tournaments (there are no loops or digons), so earlier H1 checks survive, but disagree in higher dimensions.

For either convention put A_k = number of length-k allowed paths, R_k = rank of their full boundary matrix (all regular face rows), P_k = rank after keeping only nonallowed face rows. Let Omega_k=ker(nonallowed projection). Its boundary rank is R_k-P_k, because the projection of the full boundary image onto nonallowed rows has dimension P_k. Thus the exact dimension formula
beta_k = A_k - R_k - R_(k+1) + P_(k+1)
needs no SVD or computed nullspace basis.

Over BOTH F2 and F3, the simple-path interval T7 has Betti list (1,1,0,0,0,0,0) and the simple-path Paley T7 has (1,0,0,0,6,0,0). These reproduce the archived numerical values on its actual carrier. With usual regular paths, through degree 4 the interval list is (1,1,0,0,0), while Paley becomes (1,0,0,0,0). In particular all six archived degree-four classes disappear in the regular-path carrier over these two fields. The finite computations do not claim that all higher regular-path Betti vanish, nor that the rational ranks or general prime case follow from two fields. The source's spectral-to-homology chain also conflates traces of closed walks with simple counts and unmarked counts with named conflict graphs; the previous S65 energy fiber already exhibits that loss.

```js
function modRank(cols,q){const bases=new Map,mod=x=>(x%q+q)%q;for(let col of cols){while(col.size){let k=Math.min(...col.keys()),c=col.get(k);if(!bases.has(k)){let inv=1;while(c*inv%q!==1)inv++;for(let [j,v] of col)col.set(j,v*inv%q);bases.set(k,col);break}for(let [j,v] of bases.get(k)){let z=mod((col.get(j)||0)-c*v);if(z)col.set(j,z);else col.delete(j)}}}return bases.size}
function homOdd(n,S,L,simple,q){const arc=(a,b)=>S.includes((b-a+n)%n);let paths=Array.from({length:n},(_,i)=>[i]);const R=[0],P=[0],A=[n],betti=[];for(let k=1;k<=L+1;k++){const next=[];for(const w of paths)for(let v=0;v<n;v++)if(arc(w[w.length-1],v)&&(!simple||!w.includes(v)))next.push([...w,v]);let ids=new Map(paths.map((w,i)=>[w.join(),i])),extra=new Map,columns=[],bad=[];let add=(z,j,c)=>{let u=((z.get(j)||0)+c+q)%q;if(u)z.set(j,u);else z.delete(j)};for(const w of next){let x=new Map,y=new Map;for(let i=0;i<w.length;i++){let f=w.filter((_,j)=>j!==i);if(f.some((v,j)=>j>0&&v===f[j-1]))continue;let key=f.join(),j=ids.get(key),sgn=i%2?-1:1;if(j!==undefined)add(x,j,sgn);else{if(!extra.has(key))extra.set(key,extra.size);let t=extra.get(key);add(y,t,sgn);add(x,paths.length+t,sgn)}}columns.push(x);bad.push(y)}R[k]=modRank(columns,q);P[k]=modRank(bad,q);A[k]=next.length;betti[k-1]=A[k-1]-R[k-1]-R[k]+P[k];paths=next;}return {A,R,P,betti}}
for(const q of [2,3])for(const A of [[1,2,3],[1,2,4]])for(const simple of [true,false]){
 const z=homOdd(7,A,simple?6:4,simple,q);
 console.log(q,A,simple,z);
 const expected=A[2]===3?(simple?[1,1,0,0,0,0,0]:[1,1,0,0,0]):(simple?[1,0,0,0,6,0,0]:[1,0,0,0,0]);
 if(String(z.betti)!==String(expected))throw Error("Betti");
}
```

Three archive lenses: [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md). The actual HN auxiliary surface is a particularly useful warning: genus from a genuine lifted carrier cannot be freely assigned to a different path observer. Chan-Pak and the all-order HYP-529 monotonicity are open.
