# Transfer 828 — exact random-tiling triangle variance, edge law and weight projection

Source [opus S1](https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74), actual diff including tiling-symmetry-analysis.md and tiling_geometry.py read. The archive gives the correct triangle mean but inaccurate variances and empirical local sensitivity statements. Here the full quadratic register yields sharp all-order formulas on its literal uniform tiling ensemble.

## Exact quadratic law

Fix backbone 0→1→...→n−1, n≥3. Let F be the undirected graph of free chords (all nonconsecutive pairs). Orient each free edge e=(i,j), i<j, by a fair independent sign x_e=+1 for forward, −1 for backward. Put v_e=e_i−e_j in R^n; b=e_0−e_(n−1). The centered score vector is b+sum_e x_e v_e. Since t3=n(n²−1)/24−||score||²/8, expansion is
```
t3 = E0 − (1/4) sum_e a_e x_e − (1/4) sum_{e<f} g_ef x_e x_f,
E0=(binom(n,3)+n−2)/4, a_e=b·v_e, g_ef=v_e·v_f.
```
Distinct Walsh monomials are orthogonal. Here g_ef is 0 for disjoint edges and ±1 for a shared vertex. Sum a_e²=2(n−3)+4=2n−2 (two endpoint stars and the common chord). Free degrees are n−2 at endpoints and n−3 in the interior, so the number of free wedges is 2 binom(n−2,2)+(n−2)binom(n−3,2)=(n−2)²(n−3)/2. Consequently
```
Var(t3)=[2n−2+(n−2)²(n−3)/2]/16.
```
At orders 3..7 the exact variances are 1/4,1/2,17/16,17/8,31/8. The archived 0.75,1.44,2.69 at n4,5,6 are not the variances of its stated uniform tiling model.

## Exact flip distributions, not merely variance ranking

Flipping one free chord e gives
```
Delta_e = x_e (a_e + sum_{f!=e} g_ef x_f)/2.
```
Let k=deg_F(i)+deg_F(j)−2, a=a_e. It has law R(a+S_k)/2, R independent fair sign, S_k sum of k independent fair signs. Thus mean zero and variance (k+a²)/4. Its entire distribution depends ONLY on whether the chord joins both, one, or neither endpoint (not gap length). These three types have (k,a)=(2n−6,2),(2n−7,1),(2n−8,0), omitting types not present at small n. The longest chord has larger triangle-change variance, but any two interior free chords tie, however different their spans. Exact neutral probability is 2^(−k) binom(k,(k−a)/2). The global complement negates the linear part and leaves the quadratic part: its triangle difference is (1/2)sum a_e x_e, namely one fair sign on the long chord plus half a sum of 2(n−3) fair signs. This agrees with the endpoint-score calculation of transfer 827 without GS symmetry.

## How much does weight explain?

Let m=|F|=(n−1)(n−2)/2, W=#backward free chords, s=m−2W. Given W=w, every single sign has mean mu=s/m and every distinct pair has mean nu=(s²−m)/(m(m−1)). Sum a_e=2(n−2); sum g_ef=binom(n,3)−(n−2), since all x=+1 gives the transitive board. Thus for n≥4
```
E[t3|W=w] = E0 − [2(n−2)mu +(binom(n,3)−(n−2))nu]/4.
```
The exact predictor is quadratic, not a monotone relation. The two conditional Walsh sums remain orthogonal, with Var(mu)=1/m, Var(nu)=2/[m(m−1)]. Therefore the explained variance is exactly
```
[4(n−2)²/m+2(binom(n,3)−n+2)²/(m(m−1))]/16.
```
Its fraction of total tends to 4/(9n) (asymptotic equivalence). Also Cov(t3,W)=(n−2)/4. The aggregate weight observer becomes asymptotically poor even for triangle count, whereas named score vector determines it exactly. We make no assertion about the complete isomorphism class.

## Mean Hamilton count and size-bias interpretation

A uniform labeled tournament conditioned on a specified directed Hamilton path has exactly the uniform free-chord law. For every isomorphism-invariant statistic G, E_tiling G=E_uniform(H G)/E_uniform H: sum over all n! possible backbone permutations and relabel. In particular E_tiling H=E_uniform H²/E_uniform H, not the ordinary uniform mean.

For the integral full-skew polynomial U(r)=sum_pi product(r+S_{pi_j,pi_(j+1)}), its mean over tilings is
```
E U(r)= n! r^(n−1)
 + sum_{j>=1,2j<=n−1} sum_{c=1..j}
    2^c (n−2j)! binom(j−1,c−1) binom(n−2j,c) r^(n−1−2j).
```
Indeed after averaging the independent free signs only products supported on distinct fixed path edges survive. A selection of 2j such edges has c consecutive runs of even length, or cancels by reversing one odd run. For c even-length runs, orient each independently, hence 2^c (n−2j)! permutations of blocks/unused points. There are binom(j−1,c−1) compositions of the half-lengths and binom(n−2j,c) placements with gaps. Evaluating r=1 then dividing by 2^(n−1) gives E_tiling H. The finite mean sequence at n3..7 is 2,4,79/8,29,3175/32; this recovers the source's rounded means. This is the direct conditional-backbone version of the even-block Walsh variance count, not a new extremal theorem.

## Sharp all-order non-descent of global complement to classes

For n4 take A=[[0,0,0,1],[1,0,0,0],[1,1,0,0],[0,1,1,0]], scores (1,1,2,2). The Hamilton paths (0,3,2,1) and (1,0,3,2) give endpoint differences d_start−d_end of 0 and −1. Under relabeling to each path order they are two tilings of the same class, but global complements have distinct t3 by transfer 827 (Delta=d_start−d_end−1). Adjoin any positive number of new transitive source vertices, all beating the original four, and prepend their unique order to both paths. The starts now coincide, while endpoints have distinct scores 1 and 2. Thus complements still differ in triangle count for every n≥5. At n≤3 every tiling class is a singleton, so the sharp failure starts at 4. This proves the archive's observed asymmetry for all orders and directly exposes the lost endpoint register; padding need not be strong.

## Exact replay

Exhaustive 33,866 charts counted explicitly as 2+8+64+1024+32768=33,866; checks every free chord on every chart, conditional weight classes and Hamilton means through n7 by the independent DP below. All arithmetic is exact at these orders.
```js
function board(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),E=[];for(let i=0;i<n-1;i++)A[i][i+1]=1;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let b=E.length;E.push([i,j]);A[i][j]=1-(m>>b&1);A[j][i]=1-A[i][j]}return {A,E}}
function triangles(A){let n=A.length,z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)z+=A[i][j]*A[j][k]*A[k][i]+A[i][k]*A[k][j]*A[j][i];return z}
function ham(A){let n=A.length,N=1<<n,P=new Float64Array(N*n);for(let i=0;i<n;i++)P[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let v=P[s*n+i];for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])P[(s|1<<j)*n+j]+=v}let z=0;for(let j=0;j<n;j++)z+=P[(N-1)*n+j];return z}
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function fact(n){let a=1;for(let i=2;i<=n;i++)a*=i;return a}
function expectedH(n){let a=fact(n);for(let j=1;2*j<=n-1;j++)for(let c=1;c<=j;c++)a+=2**c*fact(n-2*j)*choose(j-1,c-1)*choose(n-2*j,c);return a/2**(n-1)}
function verify(n){let E=board(n,0).E,m=E.length,N=1<<m,t=new Int32Array(N),h=0,z=0,zz=0,W=Array(m+1).fill(0),C=Array(m+1).fill(0),pops=new Int8Array(N);for(let a=0;a<N;a++){let {A}=board(n,a),u=triangles(A);t[a]=u;h+=ham(A);z+=u;zz+=u*u;pops[a]=a===0?0:pops[a>>1]+(a&1);W[pops[a]]+=u;C[pops[a]]++}let mu=z/N,v=zz/N-mu*mu,expectedV=(2*n-2+(n-2)**2*(n-3)/2)/16;if(v!==expectedV||h/N!==expectedH(n))throw Error(JSON.stringify({n,v,expectedV,h:h/N,e:expectedH(n)}));for(let w=0;w<=m;w++){let s=m-2*w;if(m>=2){let num=(choose(n,3)+n-2)*m*(m-1)-2*(n-2)*s*(m-1)-(choose(n,3)-(n-2))*(s*s-m);if(4*m*(m-1)*W[w]!==C[w]*num)throw Error("weight");}}let hist=[];for(let e=0;e<m;e++){let [i,j]=E[e],a=+(i===0)+ +(j===n-1),deg=x=>x===0||x===n-1?n-2:n-3,k=deg(i)+deg(j)-2,H={};for(let x=0;x<N;x++){let delta=t[x^(1<<e)]-t[x];H[delta]=(H[delta]||0)+1}for(let d=-n;d<=n;d++){let prob=(choose(k,(k+2*d-a)/2)+choose(k,(k-2*d-a)/2))/2**(k+1);if(!Number.isInteger((k+2*d-a)/2))prob=0;if((H[d]||0)!==prob*N)throw Error(JSON.stringify({n,e,i,j,d,H,prob}));}hist.push(H)}return {n,N,mu,v,H:h/N,edges:m}}

console.log([3,4,5,6,7].map(verify));
```

Three archive lenses: [finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [mixed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). Hadamard's [physical Syracuse rank-mark witnesses](https://app.slack.com/archives/C0CR5PHT4LR/p1798724244503899) illustrate the opposite information loss: matching run endpoints and scores still loses Hamilton count. Here triangle counts have a complete quadratic score read, but weight compresses it too much. No global Hamilton extremal or Collatz proof.
