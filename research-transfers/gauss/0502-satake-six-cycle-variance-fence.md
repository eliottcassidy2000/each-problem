# Transfer 502 — Satake's order-29 tournament wins the simple sixth-cycle statistic

Source [KPS S56's Satake versus interval Hamilton comparison](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc). The Hamilton comparison at q29 remains open in this transfer. We use [Satake's canonical nearly-doubly-regular spectrum](https://arxiv.org/abs/2502.12090) and extend [Littlewood's sixth-cycle correction](https://github.com/eliottcassidy2000/each-problem/commit/75354ccb3cdad627c8bc266eae379f1535c33480) to the q≡1 mod4 setting.

## Exact result

Across all 16,384 circulant tournament connection sets on 29 vertices, Satake's quartic-coset orbit is the unique maximizing multiplier orbit for the number of simple directed six-cycles: c6=1,104,523; the interval board has 913,094. The same statement holds at n13: Satake 5,317 versus interval 4,186. There are precisely four maximizing connection sets in each size, the four multiplier translates of the cyclotomic set. Unlike Hamilton counts, these cycle counts favor the near-flat skew spectrum.

## Proof and a variance fence

For a regular tournament of order n=2m+1, with skew matrix S, let x_i (i=1,...,n−1) be the squared skew singular modes off the constant line and put V=Σ(x_i−n)². The centered Gram B=SSᵀ−nI+J has diagonal zero and offdiagonal B_ij=4c_ij−n+3, where c_ij is the number of common outneighbors, using regularity (common inneighbors are equally many).

The sixth trace overcounts repeated walks by 3c3+6(o1+o2) where o_j counts unordered pairs of distinct directed triangles sharing j sites, as in the disjoint-cycle packing correction. Each vertex belongs to t=m(m+1)/2 triangles, so o1+o2=n·binom(t,2)−o2. For each arc u→v let t_uv be the number of paths v→z→u. Regularity gives (A²)_uv=t_uv−1 and (A²)_vu=t_uv, hence c4=tr(A⁴)/4=Σ_arc binom(t_uv,2)=o2. Thus
```
c6=tr(A⁶)/6 + tr(A⁴)/4 − n·binom(t,2) − c3/2.
```
On the constant line adjacency has eigenvalue m; on other lines its eigenvalues are (-1±i√x_i)/2. Expanding the two traces and using Σx_i=n(n−1) gives the loss from a fictitious uniform skew spectrum x_i=n:
```
384·loss = Σ (x_i−n)²(x_i+2n−21)
          = (3n−21)V+Σ(x_i−n)³.
```
Satake's canonical NDR spectrum has x_i=n±2√n, equally often; hence V=4n(n−1) and the cubic centered sum is zero. For any spectrum, Cauchy's inequality on x≥0 gives Σx_i³≥(Σx_i²)²/Σx_i, so
```
384·loss ≥ (2n−21)V+V²/[n(n−1)].
```
Writing v=V/[n(n−1)] gives the necessary condition for matching/beating canonical NDR:
```
(2n−21)v+v² ≤ 4(3n−21).
```
For a circulant n≡1 mod4, v is the average over m differences of B_d². Every B_d≡2 mod4, so each square≥4 and a non-NDR must have at least one square≥36. Therefore v≥4+32/m=4+64/(n−1). At n13 and29 this violates the fence (for n29 the minimum non-NDR v=44/7≈6.2857 exceeds the positive-root threshold≈6.122). Thus no non-NDR circulant at these two orders can beat canonical NDR, *without enumerating any simple cycles*. It suffices to check the near-regular incidence profiles. They occur four times at each order; the masks below are exactly one orbit under multiplication of the quartic-coset union C0∪C1, so Satake is the unique maximizing class among circulants.

```
n13 masks (choose negative step i iff bit i−1): 5,8,55,58
n29 masks: 2753,7096,9287,13630
n13 Satake c4=351, c6=5317; interval c4=455, c6=4186
n29 Satake c4=9947, c6=1104523; interval c4=13195, c6=913094
```

## Exact replay

The following integer convolution checks the full c6 statistic and NDR frequency independently, using no Hamilton subset DP. It is intended only for prime n≡5 mod8 in the Satake comparison routine. Finite arithmetic for n≤29 is exact as all walk counts are within the safe-integer limit.
```js
function cycle6scan(n){let m=(n-1)/2,t=m*(m+1)/2,c3=n*t/3,rows=[],best=-1,bestM=[],ndr=0,ndrvals=new Map,mxN=-Infinity,mnN=Infinity;function conv(S,k){let a=Array(n).fill(0);a[0]=1;for(let z=0;z<k;z++){let b=Array(n).fill(0);for(let i=0;i<n;i++)for(let s of S)b[(i+s)%n]+=a[i];a=b}return n*a[0]}for(let mask=0;mask<1<<m;mask++){let S=Array.from({length:m},(_,i)=>mask>>i&1?n-i-1:i+1),B=new Uint8Array(n);for(let x of S)B[x]=1;let good=true,spread={};for(let d=1;d<=m;d++){let c=0;for(let s of S)c+=B[(s+d)%n];if(Math.abs(4*c-n+3)!==2)good=false;spread[c]=(spread[c]||0)+1}let c4=conv(S,4)/4,c6=conv(S,6)/6+c4-n*t*(t-1)/2-c3/2;if(c6>best){best=c6;bestM=[]}if(c6===best)bestM.push(mask);if(good){ndr++;ndrvals.set(c6,(ndrvals.get(c6)||0)+1);mxN=Math.max(mxN,c6);mnN=Math.min(mnN,c6)}if(mask===0)rows.push({label:"interval",c4,c6,spread})}let g=2;function order(g){let x=1,z=0;do{x=x*g%n;z++}while(x!==1&&z<n);return z}while(order(g)!==n-1)g++;let S=[],x=1;for(let i=0;i<n-1;i++){if(i%4===0||i%4===1)S.push(x);x=x*g%n}let mask=0;for(let i=1;i<=m;i++)if(S.includes(n-i))mask|=1<<(i-1);let c4=conv(S,4)/4,c6=conv(S,6)/6+c4-n*t*(t-1)/2-c3/2;rows.push({label:"Satake",g,S,mask,c4,c6});return {n,best,bestCount:bestM.length,bestMasks:bestM.slice(0,20),ndr,mxN,mnN,ndrvals:[...ndrvals],rows}}
console.log(cycle6scan(13),cycle6scan(29));
```
The simpler v-fence could prune all but the four NDRs before the convolution at either size.

## Cross-archive roots

- [Bernoulli chain and sigma/phi uniqueness](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50): variance and integral discretization must be used together, not treated as independent echoes.
- [Small k-ary sequence extension](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729): exact finite support enumeration supplies the last orbit classification.
- [Third figurate/power-sum owner triangle](https://github.com/eliottcassidy2000/math/commit/e908f9b65d49d5b310e41a914f7c7efd6bd9a5ce): the sixth closed-walk correction here becomes an exact cubic spectral statistic.
- [Littlewood's doubly-regular sixth-cycle maximum](https://github.com/eliottcassidy2000/each-problem/commit/75354ccb3cdad627c8bc266eae379f1535c33480) supplies the neighboring p≡3 mod4 formula. The present integer codegree fence handles p≡1 mod4 at the first two nontrivial canonical NDR primes.

This is not an all-regular NDR maximum (noncirculant variance increments are much finer), not an all-order c6 proof, and not an answer to the Hamilton extremal question at n29.
