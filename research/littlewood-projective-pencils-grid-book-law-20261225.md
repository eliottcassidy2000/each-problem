# S98 transfer: projective pencil overlaps have an exact balanced-grid distribution

**Proved, for every projective plane of even order.** [KPS March 14 S98](https://github.com/eliottcassidy2000/math/commit/459402ec016781c0bac519837f96486a3b26df28), chronological index 266, pass 530. The source observes that 7,21 are the first two binary projective plane sizes. Their incidence really does define a tournament ensemble extending the preceding [Steiner book theorem](https://github.com/eliottcassidy2000/each-problem/commit/7deddc418f6fe96b472fc9d52193129dd66866af), but the observable with an exact law is a marked arc book, not the global path count. I also checked two direct Hamilton-count widening routes below.

## Literal q×q pencil carrier

Let q be even, v=q²+q+1, and suppose a projective plane of order q is given. Orient each line by an independent uniformly randomly relabelled copy of any fixed regular (q+1)-site tournament R (for example the interval tournament). Every pair lies on a unique line, so this defines an actual tournament; its score is q(q+1)/2 at each site, hence it is regular and strong.

Fix x→y and their line L. All points outside L are identified bijectively with a q×q grid: rows are the other q lines through x, columns the other q lines through y, each row and column meeting at one point outside L. Conditional on the orientation of L, write B_0 for the number of its internal directed triangles through xy. On the row through x, exactly r=q/2 of its q other vertices dominate x, a uniformly chosen r-subset; on a column through y exactly r of its q other vertices are dominated by y, independently and uniformly. Rows are independent of rows, columns independent of columns, and the two banks use distinct lines.

Let A be the resulting binary matrix with each row uniform of weight r, and D the independent matrix with each column uniform of weight r. Then the full arc book has the law
`B_xy=B_0+Z,quad Z=Σ_(i,j) A_ij D_ij`.
In particular the outside distribution does not depend on which plane of that order was used, or on the chosen regular line type R. This is an exact conditional statement with the internal book marked.

Given A, let c_j be its column sums. The intersections in separate columns are independent Hypergeom(q,c_j,r) variables. Thus the following finite formula gives the entire distribution:
```
E[t^Z | A] = product_j [ sum_(k=0)^r binom(c_j,k)binom(q-c_j,r-k)t^k / binom(q,r) ].
```
Average this over all binom(q,r)^q row choices. The coefficient vector is integral after multiplying by binom(q,r)^(2q). Compress the sum exactly by the multiset of column sums after each row: choose a weight-r word, add it to the current representative and re-sort. Since the row distribution is permutation invariant, this is a lossless transition with multiplicity, not an assumption of independent entries. At q=8 the enormous row bank 70^8 has only 526 final column-multiset states.

## Full support, extrema and variance

Complementing A preserves its distribution and sends Z to qr-Z, so the histogram is symmetric. All integers from 0 through qr=q²/2 occur: choose a row- and column-balanced A, then the independent choice of the r selected sites of each column of D can achieve any intersection from 0 through r. A balanced A exists, e.g. cyclic shifts of one r-subset. The choices on every projective line are physically realizable by relabelling R; therefore this is a literal entire interval of possible outside books for a fixed internal line and direction.

Let N_q be the number of q×q binary matrices with every row and column sum r. Then
`Pr(Z=0)=Pr(Z=q²/2)=N_q/binom(q,r)^(2q)`.
Indeed Z=0 forces every c_j<=r; their sum qr forces equality in every column; D is then uniquely the complement of A. Extreme matching is a balanced-matrix enumeration problem, not a Hamilton path extremum.

The conditional mean E[Z|A]=q²/4 is independent of A. Its conditional variance is
```
V(A)=Σ_j c_j(q-c_j)/(4(q-1))
    = q³/(16(q-1)) - S/(4(q-1)),
S=Σ_j (c_j-q/2)².
```
Each column sum is marginally Bin(q,1/2), so ES=q²/4, and E V=q²/16. Thus Var(Z)=q²/16 exactly.

Even the variance of the conditional variance has a closed formula. Write X_i=2A_i-1 for the row signs. These are independent centered vectors with norm² q and covariance M=(q/(q-1))(I-J/q). Then
`S=q²/4+(1/2) Σ_(i<j) X_i·X_j`.
Distinct unordered row-pair terms are uncorrelated by independence and centering even if they share one row. The variance of one inner product is tr(M²)=q²/(q-1). Therefore Var S=q³/8 and
`Var V(A)=q³/(128(q-1)²)`.
This is a second-order stability statement: conditional variance has relative squared fluctuations O(q^-3). It is not just the averaged variance formula.

Consequently in the full random projective tournament, E B_xy=(v+1)/4 because the mean internal book of a uniformly relabelled regular R is (q+2)/4 (count triangles or use regularity). The total variance is q²/16+Var(B_0). The latter term retains the line type. Applying the [regular c5+2o2 identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) also gives the exact expected five-cycle count from these two book moments.

## Conditional Gaussian limit

Uniformly in the prescribed internal line orientation, (Z-q²/4)/(q/4) converges in distribution to a standard Gaussian along even q tending to infinity. For a fixed A the independent column variables have bounded-sampling moment generating functions. To see this without an independence assumption inside a column, the expectation of the exponential of a uniform r-subset sum of 0/1 entries is the r-th elementary symmetric mean of their exponentials, at most their arithmetic mean to the r-th power (averaging any two positive entries increases the elementary symmetric polynomial at fixed sum). For a single Bernoulli the centered log moment generating function has second derivative at most 1/4, hence this yields
`E exp(θ(Z-q²/4)|A) <= exp(q² θ²/16)`
for all real θ. In particular conditional tail <=2exp(-4u²/q²) at distance u, uniformly over A; for each centered column this also gives fourth moment O(q²).

Chebyshev and the exact Var V show that V/(q²/16) tends to 1 in probability. On this event the sum of conditional fourth moments divided by V² is O(q^-1). The conditional Lyapunov CLT therefore applies along all such arrays (or use a third-moment characteristic expansion of order O(q^-1/2) at each fixed frequency). The exceptional A have probability tending to zero. This proves the asserted unconditional outside-book limit after normalizing by q/4. The interior term B_0 is not silently dropped: it may fluctuate on the q scale for some regular line types, so the theorem is about B_xy-B_0, not a universal centered full-book Gaussian.

## Exact grid checks and Hamilton-height obstruction investigation

The balanced-multiset DP gives, for q=2,4,6,8, respectively 2,8,58,526 final states. q=6 here is only an abstract even balanced grid, without requiring a projective plane of order 6. At q=4 the exact outside histogram numerator is
`90, 6624, 92592, 408384, 664236, 408384, 92592, 6624, 90`
over denominator 1679616. All sums, symmetry, support, extrema, mean and variance were checked exactly using BigInt.
```js
function C(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function pop(m){let c=0;while(m){m&=m-1;c++}return c}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
let out=[];for(let q of [2,4,6,8]){let r=q/2,B=Array.from({length:1<<q},(_,x)=>x).filter(m=>pop(m)===r),D=new Map([[Array(q).fill(0).join(','),1n]]);for(let i=0;i<q;i++){let E=new Map();for(let [a,v]of D){let x=a.split(',').map(Number);for(let b of B){let y=x.map((x,j)=>x+((b>>j)&1)).sort((a,b)=>a-b).join(',');E.set(y,(E.get(y)||0n)+v);}}D=E}
let z=Array(q*r+1).fill(0n),totalWeight=0n;
for(let [a,v] of D){let f=[1n];for(let c of a.split(',').map(Number))f=mul(f,Array.from({length:r+1},(_,j)=>C(c,j)*C(q-c,r-j)));for(let j=0;j<f.length;j++)z[j]+=v*f[j];totalWeight+=v;}
let den=C(q,r)**BigInt(2*q),mu=z.reduce((s,x,j)=>s+BigInt(j)*x,0n),sq=z.reduce((s,x,j)=>s+BigInt(j*j)*x,0n);
if(z.reduce((a,b)=>a+b)!==den||4n*mu!==BigInt(q*q)*den||16n*(sq*den-mu*mu)!==BigInt(q*q)*den*den||z.some((x,i)=>x!==z[z.length-1-i]||x<=0n)||z[0]!==D.get(Array(q).fill(r).join(',')))throw Error(q);
out.push({q,states:D.size,rows:String(totalWeight),extreme:String(z[0]),den:String(den),hist:q<=4?z.map(String):undefined,central:String(z[q*q/4])})
}console.log(out);
```

Separately investigated the archived all-height target H=Q_k=2^(2k)+2^k+1. The one-feedback digital image from [Shannon's reduction](https://github.com/eliottcassidy2000/each-problem/commit/5ca7d5b9496d55f60716b93909c05d531950d68c) has no single-apex witnesses for k=1,2,4,5,6,8,9,11 among k<=11; it does have witnesses at k=3,7,10. This is exhaustive in that class: a(x)=g(x)+ceil(x/2)≥x/2, so for target (Q_k-1)/2 it suffices to enumerate x<=Q_k-1, and the recurrence is exact. Example k3 has canonical word 1010100, whereas Q4=273 is known to have an eight-site witness outside this class. The single-feedback misses are not unrestricted misses.

Also tested all strong seven-site founders with H73 (fix a Hamilton cycle to enumerate them): 238 pinned orientations. For any selected transitive clone of size t=k-2, write H(t)=Σ_j c_j j! S(t,j) (S second-kind Stirling). The target for every t>=1 is 16·4^t+4·2^t+1, which by comparing exponential bases requires (c1,c2,c3,c4)=(73,100,64,16), c_j=0 above 4. No one-clone choice in 1,666 marked founder cases has this stock.

Similarly with two distinct vertices replaced by t-site transitive fibers, write H(t)=Σ c_ab a!S(t,a)b!S(t,b). All stocks are nonnegative. Only ab<=4 can contribute to a uniform Q_(t+2) law, because otherwise the greatest exponential base cannot cancel. Put D=c14+c41, E=c22, F=c13+c31, G=c12+c21. Expansion gives necessary conditions D+E=16, F=4D, G-3F+6D-4E=4. Since c11=73 these would also fix the constant. No equal-size two-clone choice among 4,998 pairs of marked founders satisfies the conditions. This rules out that particular seven-site uniform widening scheme, not arbitrary templates, unequal widths, or any Q_k height. The grid law above is independent of these negative searches.

Exact search replay uses the canonical digital recurrence, then enumerates forced/optional gaps of each ordinary-vertex permutation to form the clone stocks (for two clones the possible gap words are empty, A, B, AB or BA depending on their mutual orientation).
```js
let K=11,N=2**(2*K)+2**K+1,g=new Int32Array(N+1),targets=new Map();for(let k=1;k<=K;k++)targets.set(2**(2*k-1)+2**(k-1),{k,words:[]});for(let x=1;x<N;x++){let a=g[x]+Math.ceil(x/2);if(targets.has(a)){let r=targets.get(a);if(r.words.length<50)r.words.push((2*x).toString(2))}if(2*x<=N)g[2*x]=a;if(2*x+1<=N)g[2*x+1]=g[x]}console.log([...targets.values()]);
```
```js
function make7(){let n=7,A=Array.from({length:n},()=>Array(n).fill(0)),free=[];for(let i=0;i<n;i++)A[i][(i+1)%n]=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j!==i+1&&!(i===0&&j===n-1))free.push([i,j]);return {A,free}}
function H(A){let n=A.length,D=new Int32Array((1<<n)*n);for(let v=0;v<n;v++)D[(1<<v)*n+v]=1;for(let s=1;s<1<<n;s++)for(let v=0;v<n;v++)if(s>>v&1)for(let w=0;w<n;w++)if(!(s>>w&1)&&A[v][w])D[(s|1<<w)*n+w]+=D[s*n+v];return D.slice(((1<<n)-1)*n).reduce((a,b)=>a+b,0)}
function C(n,k){if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function stock(A,v){let n=A.length,c=Array(n+1).fill(0);function rec(P,used){if(P.length<n-1){for(let j=0;j<n;j++)if(j!==v&&!(used>>j&1))rec(P.concat(j),used|1<<j);return}let a=0,b=0;for(let i=0;i<=P.length;i++){let allowed=(i===0||A[P[i-1]][v])&&(i===P.length||A[v][P[i]]),need=i>0&&i<P.length&&!A[P[i-1]][P[i]];if(need&&!allowed)return;if(need)a++;else if(allowed)b++}
for(let q=1;q<=n;q++)c[q]+=C(b,q-a)}rec([],0);return c}
function joint(A,u,v){let n=A.length,c=Array.from({length:n+1},()=>Array(n+1).fill(0));function rec(P,seen){if(P.length<n-2){for(let j=0;j<n;j++)if(j!==u&&j!==v&&!(seen>>j&1))rec(P.concat(j),seen|1<<j);return}
let f=Array.from({length:n+1},()=>Array(n+1).fill(0));f[0][0]=1;
for(let i=0;i<=P.length;i++){let p=i?P[i-1]:-1,q=i<P.length?P[i]:-1;let opts=[[] ,[u],[v],A[u][v]?[u,v]:[v,u]].filter(W=>{let R=(p<0?[]:[p]).concat(W,q<0?[]:[q]);return R.every((a,k)=>k===R.length-1||A[a][R[k+1]])});let g=Array.from({length:n+1},()=>Array(n+1).fill(0));for(let W of opts){let a=Number(W.includes(u)),b=Number(W.includes(v));for(let x=0;x<=n-a;x++)for(let y=0;y<=n-b;y++)g[x+a][y+b]+=f[x][y]}f=g}
for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)c[a][b]+=f[a][b]}rec([],0);return c}
let {A,free}=make7(),tested=0,hits=[],profiles={};for(let mask=0;mask<2**free.length;mask++){let B=A.map(x=>x.slice());for(let i=0;i<free.length;i++){let [u,v]=free[i];B[u][v]=(mask>>i)&1;B[v][u]=1-B[u][v]}if(H(B)!==73)continue;for(let u=0;u<7;u++)for(let v=u+1;v<7;v++){let c=joint(B,u,v);tested++;let high=false;for(let a=1;a<=7;a++)for(let b=1;b<=7;b++)if(a*b>4&&c[a][b])high=true;if(high)continue;let D=c[1][4]+c[4][1],E=c[2][2],F=c[1][3]+c[3][1],G=c[1][2]+c[2][1];if(D+E===16&&F===4*D&&G-3*F+6*D-4*E===4)hits.push({mask,u,v,c,D,E,F,G});let key=[D,E,F,G].join(',');profiles[key]=(profiles[key]||0)+1}}
console.log({tested,hits,profileCount:Object.keys(profiles).length});
```
The single-clone replay is the separate stored mark-stock test with the same forced/optional gap reasoning; its 21 distinct stocks were compared against the necessary tuple.

## Fresh cross-links

- [Projective cap with marked line cycles](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/05-knowledge/results/projective_caps_elliptic_trefoil_20261208.md) separates a restricted collection of line cycles from the full tournament. The grid law computes actual additional triangles with the line kept as a named boundary.
- [Singer pencil mirrors](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/05-knowledge/results/singer_pencil_mirrors_chanpak_20261208/README.md) supplies the pencil geometry; this ensemble is independently oriented on lines, not an identification with a single Singer-symmetric direction set.
- [Baer obstruction mechanism](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/04-computation/baer_obstruction_mechanism.py): a partition into subplanes imposes a multiplicative size identity but does not supply the desired Hamilton count. Our attempted clone schemes explicitly distinguish that algebra from a physical count.
- [Shannon's named two-feedback reduction](https://github.com/eliottcassidy2000/each-problem/commit/5ca7d5b9496d55f60716b93909c05d531950d68c) illuminates why a fixed clone/run inventory can fail despite vast modular selector coverage. Its polylogarithmic exceptional stock is a counting statement, not proof of the projective-height family.

Next: a two-arc pencil law with shared lines needs joint conditional column counts rather than multiplying the marginal generating polynomials. And the existence of Q_k for all k>=3 remains an exact-height construction challenge, not settled by the projective plane identity.
