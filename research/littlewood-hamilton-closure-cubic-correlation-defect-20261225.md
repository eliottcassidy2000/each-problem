# Hamilton closure fraction: a cubic correlation defect and second-order fluctuation

Transfer 515/5413, index 251. Source [Kind-Pasteur March 14 S83](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a) proposes H=nC+R. Here C counts unrooted directed Hamilton cycles and R counts nonclosing paths. The identity is correct but equal H does not fix C, even at the order-five maximum, as [Hardy's exact closure Walsh filter](https://github.com/eliottcassidy2000/each-problem/commit/154d4efa86b3500d36bc0d7f73075e52a2721039) demonstrates. A coefficient at k=3 in OCF cannot begin before nine sites, so the archive's attributed n=8 escape mechanism is false. We give the asymptotic relation between H and closure under uniform labeled tournaments, not a deterministic extremal theorem.

Set μ=n!/2^(n−1), X=H/μ, Y=2nC/μ, P_e=degree-e part of X. Their expectations are one. On any live even forest of e<n edges the closure coefficient is n/(n−e) times the path coefficient, by the cited filter; at even n an extra spanning-cycle layer of Y has squared norm 2/(n−1)!, since each cycle support has magnitude 2/(n−1)! and there are (n−1)!/2 supports. Thus
```
Y−1 = Σ_even e<n [n/(n−e)] P_e + U_n,
```
where U_n is the full-cycle Walsh layer and is zero for odd n. The exact variance, covariance, and regression formulas follow from orthogonality and
```
V_e=E[P_e²]= Σ_(1≤c≤min(j,n−2j)) 2^c binom(j−1,c−1)binom(n−2j,c)/(n)_(2j),
e=2j.
```

## Sharp correlation loss
Remove the common first Walsh sector at its *exact* gain b=n/(n−2):
```
W=Y−1−b(X−1).
```
Then
```
Var W = 8 n^-4 + O(n^-5),
Cov(X,W) = 4 n^-3 + O(n^-4),
1−Corr(X,Y) = 2 n^-3 + O(n^-4).
```
Proof: V_2=2(n−2)/(n(n−1))∼2/n, V_4=2/n²+O(n^-3). The first nonzero multiplier for W is δ_4=2n/[(n−4)(n−2)]∼2/n. All e=2j≥6 up to n/2 have |δ_e|≤Cj/n and V_e≤(2/3)(6/n)^j from [the exact second-moment layer audit](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/session196/second-moment-audit/REVIEW.md). Their summed variance is O(n^-5), covariance O(n^-4). For e>n/2 the multiplier is at most n, while the same geometric layer estimate gives superpolynomial decay; U_n is negligible. This proves the first two formulas. The least-squares slope for predicting Y−1 from X−1 is
```
β=b+Cov(X,W)/Var X=1+2/n+6/n²+O(n^-3).
```
The regression error variance is Var W−Cov(X,W)^2/Var X=8/n⁴+O(n^-5). Since Var Y=2/n+O(n^-2), the exact identity 1−Corr²=regression_error/Var Y gives the third. This is a sharper statistical relation than same leading CLT; no named finite equality is implied.

## Second-order closure fraction: the fluctuation is not independent
Use [the degree-four square limit](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17): (sqrt(n/2)(X−1), nP_4) jointly converge to (G,G²−1) with G standard normal. That proof uses the signed wedge CLT and vertex-disjoint pair of wedges, not independence of Walsh levels. The tail estimates above show n²W−2nP_4 tends to zero in L². Hence jointly
```
( sqrt(n/2)(X−1), n²W ) → (G, 2(G²−1)).
```
The actual closing fraction is L=nC/H=Y/(2X). Since X→1 in probability and X>0 by Rédei,
```
n^(3/2)(2L−1) → sqrt(8) G,
n²[2L−1−2/(n−2)(X−1)] → −2(G²+1).
```
Indeed with a=b−1=2/(n−2), the expression in brackets equals [W−a(X−1)^2]/X; now n²W→2(G²−1) and n²a(X−1)^2→4G². The second-order limiting residual is always negative, although finite samples may have positive values. No exchange of expectation through 1/X is claimed: weak convergence is not a uniform-integrability proof for the fraction. The first-order ratio CLT and cubic correlation defect are under the ordinary uniform labeled law, not regular or H-size-biased.

## Three archival links
* [Third-order random Hamilton fluctuation](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/tournament_random_hamilton_paths_third_order_fluctuation_20261210.md): explicit hierarchy of correlated powers, giving the motivation for subtracting the exact degree-two gain.
* [Balanced pants switch Fourier](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/balanced_pants_switch_fourier_20261127/README.md): named support boundaries can vanish exactly and must be retained rather than imposing scalar similarity.
* [Path-cycle metagraph transfer](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/riemann_tournament_path_cycle_metagraph_transfer_20261211.md): rooted path and cyclic multiplicity normalizations are distinct. This is why Y contains 2n C, not C.

The peer's [named rook-style signed seam transfer](https://github.com/eliottcassidy2000/each-problem/commit/e0f42734efbce6b7a4afb528822354ea49adbabe) likewise keeps a collision correction. Here the shared quadratic score read almost removes the entire discrepancy, but a specific fourth-sector term survives. Search across each-problem and the supporting abstract-structures, numerology and translations did not surface the exact cubic correlation defect or the second limiting closure-fraction residual. Not a deterministic high-degree bound or Chan–Pak argument.

## Replay
Direct permutation accumulation over every labeled tournament at orders 3..6 (33,864 boards) exactly verifies all three raw second moments E[X²],E[XY],E[Y²] by integer cross multiplication. JS function body:
```js
function fac(n){let z=1n;for(let k=1n;k<=BigInt(n);k++)z*=k;return z}function C(n,k){if(k<0||k>n)return 0n;return fac(n)/fac(k)/fac(n-k)}let out=[];for(let n=3;n<=6;n++){let id=Array.from({length:n},()=>Array(n).fill(0)),m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)id[i][j]=id[j][i]=1<<m++;let H=new Uint32Array(1<<m),K=new Uint32Array(1<<m);function perm(p,used){if(p.length===n){let mask=0,one=0;for(let j=1;j<n;j++){let a=p[j-1],b=p[j];mask|=id[a][b];if(a>b)one|=id[a][b]}let free=((1<<m)-1)^mask,close=id[p[0]][p[n-1]],want=p[n-1]>p[0];for(let s=free;;s=(s-1)&free){let t=s|one;H[t]++;if(Boolean(t&close)===want)K[t]++;if(!s)break}return}for(let j=0;j<n;j++)if(!(used>>j&1))perm([...p,j],used|1<<j)}perm([],0);let D=fac(n)**2n,N=BigInt(H.length),scale=2n**BigInt(2*n-2);let hh=0n,hk=0n,kk=0n;for(let i=0;i<H.length;i++){let h=BigInt(H[i]),k=2n*BigInt(K[i]);hh+=h*h;hk+=h*k;kk+=k*k}let xx=D,xy=D,yy=D;for(let j=1;2*j<n;j++){let e=2*j,a=BigInt(n-e),num=0n;for(let c=1;c<=Math.min(j,n-e);c++)num+=2n**BigInt(c)*C(j-1,c-1)*C(n-e,c);let s=num*fac(n-e)*fac(n);xx+=s;xy+=s*BigInt(n)/a;yy+=s*BigInt(n*n)/(a*a)}if(n%2===0)yy+=2n*D/fac(n-1);if(hh*scale!==xx*N||hk*scale!==xy*N||kk*scale!==yy*N)throw Error('moment '+n);out.push([n,H.length,String(xx),String(xy),String(yy)])}return out
```
Numerical layer evaluation n=10..640 (illustrative, not the proof): columns n,n⁴ VarW,n³ Cov(X,W),n³(1−Corr),n VarX at n640 give approximately 640,8.160279,4.033496,2.024173,1.999989. JS:
```js
function choose(n,k){if(k<0||k>n)return 0;let p=1;for(let j=1;j<=k;j++)p*= (n-j+1)/j;return p}
function row(n){let f=1,den=1;for(let i=2;i<n;i++)f*=i;let full=n%2?0:2/f;let vx=0,vw=full,cw=0,vy=full,b=n/(n-2);for(let j=1;2*j<n;j++){den*= (n-2*j+2)*(n-2*j+1);let s=0;for(let c=1;c<=Math.min(j,n-2*j);c++)s+=2**c*choose(j-1,c-1)*choose(n-2*j,c)/den;let a=n/(n-2*j),d=a-b;vx+=s;vw+=d*d*s;cw+=d*s;vy+=a*a*s}let reg=vw-cw*cw/vx;let loss=reg/vy/(1+Math.sqrt(1-reg/vy));return [n,n**4*vw,n**3*cw,n**3*loss,n*vx]}
return [10,20,40,80,160,320,640].map(row)
```
