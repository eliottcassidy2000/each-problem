# All-fugacity Morgan–Voyce minimum and exact carousel flip defect

Littlewood archive pass 459/5413, index 195. Source [Kind Pasteur S59c](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087) reports the spectral Fibonacci product for the interval tournament, poses a minimum claim on circulants, and speculates about Hamilton counts. The [previous Morgan–Voyce transfer](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) proves the polynomial and discriminant by integral minors. Here the extremal comparison applies to every regular tournament, not only circulants; its stability is explicit.

## 1. Coefficientwise spectral minimum

Let n=2m+1, T regular, S=A-A^t its skew sign matrix. S1=0, S has eigenvalues 0, ±i sigma_i. On the orthogonal complement of 1, A=(-I+S)/2; its squared singular values are Q_i=(1+sigma_i²)/4, each twice. Set
```
R_T(t)=prod_i(1+t Q_i).
c_r=sum_{|U|=2r} Pf(S[U])².
R_T(t)=4^(-m) sum_{r=0}^m c_r t^r (4+t)^(m-r).
```
The last equality follows by expanding det(zI+S)/z at z²=1+4/t. Each Pfaffian is a sum of an odd number (2r-1)!! of signs, so is odd and has absolute value at least 1. Consequently c_r>=C(n,2r). The transitive skew sign matrix has all these Pfaffians +1 in increasing index order, by the alternating first-row expansion. Switching preserves their squares. The alternating switch of an odd transitive sign matrix is regular, and the even-then-odd vertex order identifies it with the interval carousel.

Thus coefficientwise, for every regular T,
```
sum_{j=0}^m C(m+j,2j)t^j <= R_T(t) <= (1+(n+1)t/4)^m.
```
For the lower polynomial, substitute c_r=C(2m+1,2r) in the formula above and use the even-binomial identity. Its two recurrence roots are (t/4)(sqrt(1+4/t) ± 1)^2, with sum 2+t, product 1. The base values are 1,1+t. The recurrence gives exactly C(m+j,2j), by Pascal's identity. In particular at t=1 the minimum is F_n. For the upper bound sum Q_i=m(n+1)/4 by tr(S²)=-n(n-1); Maclaurin's inequalities give every coefficient bound, and equality at degree at least two occurs exactly for constant Q. This is S²=J-nI, or the doubly regular tournament condition. The upper bound can fail to be attained at an order lacking a doubly regular tournament. This has no implication of spectral determination of H.

## 2. Quantitative certificate and uniqueness

Let D be the number of four-sets with absolute Pfaffian 3, i.e. diamonds W4 and L4 (a directed triangle plus its dominating or dominated vertex). The four order-four types give Pfaffian magnitudes 1,1,3,3. Then c_2=C(n,4)+8D, hence
```
R_T(t)-R_carousel(t) >=_coeff (D/2)t²(1+t/4)^(m-2)   (m>=2).
e_2(Q_T)-C(m+2,4)=D/2.
```
Every coefficient of degree 2 through m is strictly greater for a noncarousel. If D=0, switch a fixed vertex to source; every three-set among the remaining vertices must be transitive or its quartet has Pfaffian 3. Therefore the switched board is transitive. If S_ij=eps_i eps_j for i<j in its transitive order, regularity gives sum eps = eps_i+2 sum_{h<i}eps_h. Hence eps alternates, proving uniqueness up to isomorphism.

The coefficients of R_T are integers: A A^t has integral characteristic polynomial (x-m²) times a monic square, and the unique monic square root of that quotient lies in Q[x] by coefficient recursion and then in Z[x] by Gauss's lemma. Thus D is even. By [the rooted carousel repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), every root of a noncarousel regular tournament has a cyclic triangle in one of its shores, each diamond counted exactly once over roots. Consequently D>=n+1 (n odd), attained at order seven. More generally its distance to a carousel is at most min(6D/n,4 sqrt((n-1)D/n)); the degree-two spectral defect by itself gives this edit upper bound. No inverse spectral reconstruction is asserted.

## 3. Exact single directed-triangle flip

In the carousel, a directed triangle corresponds to clockwise gaps a,b,c in [1,m], a+b+c=n. Reverse all three arcs to preserve regularity. Write x=m-a,y=m-b,z=m-c, so x+y+z=m-1. The new diamond count is exactly
```
D=8(xy+yz+zx).
```
A quartet with at most one flipped vertex keeps its Pfaffian. A quartet with all three has every term negated, so stays at absolute value 1. A quartet with exactly two flipped vertices i,j changes just the term S_ij S_uv. Since the original Pfaffian has magnitude 1, its new magnitude becomes 3 precisely when the other two terms have the same sign, equivalently S_iu S_ju and S_iv S_jv are opposite signs. For a forward pair with clockwise gap d, among the n-2 other sites there are 2d-1 with opposite rows and n-2d-1 with equal rows (the two shifted length-m windows have symmetric difference 2d, after excluding i,j). The third flipped vertex is opposite-row, so the number of new diamonds assigned to that pair is (2d-2)(n-2d-1). Sum d=a,b,c; the displayed formula follows. Distinct quartets are counted once.

The three-gap family gives a precise local second rung: zero iff two of x,y,z are zero, then the flip merely relabels the carousel. For m>=3 the smallest positive D is 8(m-2)=4(n-5), attained exactly at permutations of (m-2,1,0) (for m=3 this remains correct). This follows by maximizing sum of squares among nonnegative triples of sum m-1 with at least two positive entries. Therefore the smallest positive e2 gap among all such flips is 2(n-5). It is the global second rung at n=7 by the even lower bound; for larger n only the one-flip minimum is claimed.

## 4. Replay

All labeled regular boards of orders 3,5,7 and all cyclic step masks at orders 9,11,13,15 (2,906 boards), checking the Pfaffian expansion, integrality, lower and upper coefficients, and diamond/root equality. Order seven histogram D=0,8,14 has counts 720,1680,240. Verify the exact flip formula on all 679 ordered gap triangles for odd n=5 through 31. The total 3,585 boards are exact checks, not the proof.
```js
function C(n,k){if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
function count(T){const n=T.length,m=(n-1)/2,N=1<<n,pf=new Int32Array(N);pf[0]=1;const c=Array(m+1).fill(0n);c[0]=1n;
 for(let s=1;s<N;s++){let bits=[];for(let i=0;i<n;i++)if(s>>i&1)bits.push(i);if(bits.length%2)continue;const a=bits[0];let v=0;for(let j=1;j<bits.length;j++)v+=(j%2?1:-1)*T[a][bits[j]]*pf[s^(1<<a)^(1<<bits[j])];pf[s]=v;c[bits.length/2]+=BigInt(v)*BigInt(v)}
 const D=(c[2]??0n)-C(n,4);if(D%8n)throw Error("D");const d=D/8n;let rootD=0;for(let r=0;r<n;r++)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(T[r][i]===T[r][j]&&T[r][j]===T[r][k]&&T[r][i]&&T[i][j]===T[j][k]&&T[j][k]===T[k][i])rootD++;
 if(BigInt(rootD)!==d)throw Error("root D");
 const f=[];for(let j=0;j<=m;j++){let v=0n;for(let r=0;r<=j;r++)v+=c[r]*C(m-r,j-r);const den=4n**BigInt(j);if(v%den)throw Error("integral");v/=den;f.push(v);
 const lo=C(m+j,2*j);if(v<lo)throw Error("min");if(j>=2&&((v-lo)*4n**BigInt(j-2)*2n<d*C(m-2,j-2)))throw Error("gap");if(v*4n**BigInt(j)>C(m,j)*BigInt(n+1)**BigInt(j))throw Error("max");}
 if(m>=2&&f[2]-C(m+2,4)!==d/2n)throw Error("e2");
 return [String(d),f.map(String).join(",")];
}
function regular(n){let T=Array.from({length:n},()=>new Int8Array(n)),d=new Int8Array(n),m=(n-1)/2,counts={},total=0;
 function visit(a,b){if(a===n-1){if(d[n-1]!==m)return;let [D,f]=count(T);counts[D]=(counts[D]??0)+1;total++;return;}if(b===n){if(d[a]===m)visit(a+1,a+2);return;}if(d[a]<m){T[a][b]=1;T[b][a]=-1;d[a]++;if(d[a]+n-b-1>=m)visit(a,b+1);d[a]--;}if(d[b]<m){T[a][b]=-1;T[b][a]=1;d[b]++;if(d[a]+n-b-1>=m)visit(a,b+1);d[b]--;}}
 visit(0,1);return [n,total,counts]
}
function circ(n){let m=(n-1)/2,counts={},total=0;for(let a=0;a<2**m;a++){let S=new Set();for(let d=1;d<=m;d++)S.add(a>>(d-1)&1?d:n-d);let T=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:S.has((j-i+n)%n)?1:-1));let [D,f]=count(T);counts[D]=(counts[D]??0)+1;total++}return [n,total,counts]}
return {regular:[3,5,7].map(regular),circ:[9,11,13,15].map(circ)};
```
And the independent triangle-gap loop:
```js
let rows=[],checks=0;
for(let n=5;n<=31;n+=2){const m=(n-1)/2;let vals=[];for(let a=1;a<=m;a++)for(let b=1;b<=m;b++){const c=n-a-b;if(c<1||c>m)continue;
 const V=[0,a,a+b];function S(i,j){const t=(j-i+n)%n;if(!t)return 0;return (t<=m?1:-1)*(V.includes(i)&&V.includes(j)?-1:1);}
 let D=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)if(Math.abs(S(i,j)*S(k,l)-S(i,k)*S(j,l)+S(i,l)*S(j,k))===3)D++;
 let x=m-a,y=m-b,z=m-c;if(D!==8*(x*y+y*z+z*x))throw Error([n,a,b,c,D]);vals.push(D);checks++;
 }rows.push([n,vals.length,Math.min(...vals.filter(a=>a>0)),Math.max(...vals)]);
}return {checks,rows};
```

## Cross-index

* [Spectral transfer proof](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/04-computation/spectral_transfer_proof.py): transfers the Morgan–Voyce recurrence, but possession of the determinant does not determine H.
* [Weighted tetrahedron bank](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/euclid-weighted-tournament-dpp-optimal-tetrahedron-bank.md): the same principal four-site Pfaffian detects the first scalar spectral defect; weighted named reads distinguish much more.
* [Regular ray realization](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/05-knowledge/results/tournament_regular_ray_realization_odd_pfaffian_imbalances_20261210.md): the oddness of signed matching counts is here a spectral inequality rather than an integer regularity construction.
* [Peer rooted triangle deficit](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98): the geometric edit measure is now exactly the second elementary symmetric spectral excess multiplied by two.
