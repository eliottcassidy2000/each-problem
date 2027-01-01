# S59: five-cycle gradient and reverse mixed disjointness excess

Historical [S59 receipt](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783) asks whether the triangle co-occurrence gradient persists for 5-cycles, and whether disjointness favors interval for longer pairs. Here the first question is solved and the 3–5 pair comparison reverses the triangle-only result. This is not an all-length cycle-packing or Hamilton extremality theorem.

Write n=2m+1, interval tournament steps 1,...,m, and d=1,...,m an unoriented pair gap. Let W_l(d) count directed simple l-cycles containing both sites 0,d. Then
6 W_5(d) = 4m³+6m²d−3m²−6md²−12md−7m+4d³−3d²+17d.
This holds for every odd n≥3, not just prime. Its successive difference is
W_5(d+1)−W_5(d)=2d²+(1−2m)d+m²−3m+3.
It is positive for m≥4: completing the square leaves (4m²−20m+23)/8>0. For n=5 the profile is flat, and n=7 it is nondecreasing but not strictly at every gap.

Proof: a closed 5-walk in a tournament is simple, because a repetition would split it into two closed walks each of length at least 3. Thus for adjacency A,
W_5(d)=Σ_{j=1}^4 (A^j)_(0,d) (A^(5−j))_(d,0).
Each directed 5-cycle through 0,d is rooted at 0 and has exactly one location j for d, counted once. For the interval let B_r(t) count length-r compositions of t with entries 1..m. For d≤m, A² forward at d is d−1 and at −d is d. A³ forward at d is
G_d = binom(d−1,2)+binom(2m+d,2)−3binom(m+d,2)+3binom(d,2).
A³ at −d is binom(2m−d,2)−3binom(m−d,2).
A⁴ at −d is binom(2m−d,3)−4binom(m−d,3)+binom(d+1,3).
Indeed these are the bounded composition coefficient formula B_r(t)=Σ_j (−1)^j binom(r,j) binom(t−jm−1,r−1), with binom(s,r)=0 for s<r, applied to sums d or n+d, n−d, or n−d and 2n−d respectively. For the last large sum use reversal each step a→m+1−a. All displayed upper binomial arguments are nonnegative, so polynomial expansion is valid. Combine the four root terms to obtain the cubic.

## Exact triangle–pentagon disjointness

For a regular tournament on n sites, c3=n(n²−1)/24 and each site lies on (n²−1)/8 triangles. In any vertex-transitive tournament let C5 be total directed 5-cycles, T5 be the sum over 5-cycles of the number of directed triangles inside their support, and W_l(u,v) the named co-occurrence count. The disjoint mixed count D35 (one triangle, one 5-cycle) is exactly
D35 = C5 [c3−5(n²−1)/8]+Σ_{u<v} W_3(u,v)W_5(u,v)−T5.
This is inclusion-exclusion over the five sites; intersections of 4 or 5 are impossible for a triangle.

There is also a direct trace/entry expression for T5 before forgetting physical pairs. A triangle in a cyclically ordered 5-cycle has either gap pattern (1,1,3) or (1,2,2), with a unique starting site of the displayed pattern. For the former pick a directed triangle occupying sites 0,1,2 on the cycle; for the latter pick sites 0,1,3. Consequently
T5 = Σ_{u,v} A_(v,u)(A²)_(u,v)(A³)_(v,u)
 + Σ_{u,v,w} A_(u,v)A_(v,w)A_(w,u)(A²)_(v,w)(A²)_(w,u).
The products assemble a closed 5-walk, necessarily simple; both terms count the indicated pattern exactly once. This avoids explicit construction of the enormous conflict graph.

For the interval this yields C5=n Σ_{d=1}^m W5(d)/10; the named pair term is n Σ_{d=1}^m d W5(d). The internal-triangle read is
T5_I=n[Σ_{d=1}^m d G_d + Σ_{b,c∈[1,m], b+c≥m+1}(b−1)(c−1)].
In the latter sum the third directed step a=n−b−c lies in [1,m]. Substituting x=m−b,y=m−c,z=m−a gives a simplex x+y+z=m−1, so its weighted sum is polynomial in m of degree at most 4.

Compare with any doubly regular tournament at n=4q+3, m=2q+1 (in particular Paley primes). Write q=(n−3)/4, not a number-field order. It has A²=(q+1)(J−I)−A and A³=2q(q+1)J+(q+1)I−qA. For each named unordered pair W3=q+1, and W5=2q(q+1)(4q+1) by the four root terms. C5=n m W5/10. The mixed pair read is n m W5(q+1), and T5_P=n m² q(q+1)+3c3 q², by the two pattern counts above. The argument uses doubly regularity only, so applies even to non-Paley founders.

Substitution and power sums give
**D35_I−D35_P = q(q−1)(q+1)(2q+1)(4q+3)(27+56q−40q²)/45.**
Equivalently n(n−7)(n−3)(n+1)(n−1)(−5n²+58n−75)/11520.
Both vanish at n=3,7 and this difference is strictly NEGATIVE for every q≥2. Paley (and every DRT) therefore has more mixed disjoint triangle–pentagon pairs at every eligible n≥11, despite interval's positive excess on 3–3 pairs. This explicitly separates two packing-size channels.

For a short exact algebra check of the factorization: the interval and DRT C5 polynomials both have degree 5 with the same leading coefficient (using the cubic W5 and Σd^r), making C5 difference degree at most 4. The pair term has degree≤6, T5 degree≤5, hence D35 difference degree≤7. Evaluate the above exact formulas at q=0,1,...,7 (the DRT expressions are polynomial even for hypothetical orders): [0,0,−154,−9240,−88692,−467544,−1764126,−5350352]. The factorized polynomial of degree 7 has exactly these same values; equality follows from polynomial interpolation, not extrapolation of prime-only experimental data.

## Exact replay

Literal rooted permutation enumeration and mixed disjoint-pair check for n≤19, plus convolution profiles for all odd n≤201 and actual prime comparisons through 83.
```js
function F(m,d){return (4*m**3+6*m*m*d-3*m*m-6*m*d*d-12*m*d-7*m+4*d**3-3*d*d+17*d)/6}
function conv(n,S){let a=Array(n).fill(0);a[0]=1;let A=[a];for(let j=1;j<=5;j++){let b=Array(n).fill(0);for(let i=0;i<n;i++)for(let s of S)b[(i+s)%n]+=a[i];a=b;A.push(a)}return A}
function counts(n,S){let A=conv(n,S),m=(n-1)/2,c3=n*A[3][0]/3,c5=n*A[5][0]/5,W=Array(n).fill(0),T=Array(n).fill(0);let side=new Set(S),pair=0,inside=0;for(let d=1;d<n;d++){
 for(let j=1;j<=4;j++)W[d]+=A[j][d]*A[5-j][n-d];T[d]=A[1][d]*A[2][n-d]+A[2][d]*A[1][n-d];pair+=W[d]*T[d]*n/2;
 if(side.has(d))inside+=n*A[2][n-d]*A[3][d];
 }for(let a of S)for(let b of S){let c=(2*n-a-b)%n;if(side.has(c))inside+=n*A[2][b]*A[2][c]}
 let dis=c5*(c3-5*(n*n-1)/8)+pair-inside;return {n,c3,c5,W,T,pair,inside,dis}
}
for(let m=2;m<=100;m++){let n=2*m+1,I=Array.from({length:m},(_,i)=>i+1),r=counts(n,I);for(let d=1;d<=m;d++)if(r.W[d]!==F(m,d))throw Error('F');}
for(let p of [7,11,19,23,31,43,47,59,67,71,79,83]){
let n=p,m=(n-1)/2,I=Array.from({length:m},(_,i)=>i+1),Q=[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))];let a=counts(n,I),b=counts(n,Q);console.log([p,a.c5,b.c5,a.inside,b.inside,a.dis,b.dis,a.dis-b.dis])
}
function literal(n,S){
let adj=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>S.includes((j-i+n)%n))),c3=[],c5=[],W=Array(n).fill(0),inside=0,dis=0;
function rec(root,path,mask,k){let last=path[path.length-1];if(path.length===k){if(!adj[last][root])return;if(k===3)c3.push(mask);else{c5.push(mask);if(mask&1)for(let d=1;d<n;d++)if(mask&(1<<d))W[d]++;}return;}for(let v=root+1;v<n;v++)if(!(mask&(1<<v))&&adj[last][v])rec(root,path.concat(v),mask|(1<<v),k)}
for(let v=0;v<n;v++){rec(v,[v],1<<v,3);rec(v,[v],1<<v,5)}
for(let a of c3)for(let b of c5){if(!(a&b))dis++;if((a&b)===a)inside++}
return [n,c3.length,c5.length,W,inside,dis]
}
for(let p of [5,7,9,11,13,15,17,19]){
let I=Array.from({length:(p-1)/2},(_,i)=>i+1);console.log(literal(p,I));if([7,11,19].includes(p)){let Q=[...new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p))];console.log(literal(p,Q));}}


// Polynomial check at arbitrary q (hypothetical DRT orders), using explicit DRT formulas:
for(let q=0;q<=10;q++){
 let n=4*q+3,m=(n-1)/2,a=counts(n,Array.from({length:m},(_,i)=>i+1));
 let w=2*q*(q+1)*(4*q+1),c5=n*m*w/10,inside=n*m*m*q*(q+1)+3*a.c3*q*q;
 let dP=c5*(a.c3-5*(n*n-1)/8)+n*m*w*(q+1)-inside;
 let delta=q*(q-1)*(q+1)*(2*q+1)*(4*q+3)*(27+56*q-40*q*q)/45;
 if(a.dis-dP!==delta)throw Error('polynomial');
}

```

Convolution rows [p,C5_I,C5_P,T5_I,T5_P,D35_I,D35_P,difference]:
[[7,28,42,119,168,0,0,0],[11,484,594,1925,2310,3476,3630,-154],[19,10488,11628,40470,44460,1145928,1234620,-88692],[23,29348,31878,112585,121440,6934224,7401768,-467544],[31,142352,151032,542500,572880,102819808,108170160,-5350352],[43,781396,814506,2963345,3079230,1774788708,1842591366,-67802658],[47,1236664,1284228,4685054,4851528,3796938992,3930023064,-133084072],[59,3976364,4096134,15031135,15450330,26002689804,26732304690,-729614886],[67,7617632,7818096,28766584,29468208,75455050528,77322773616,-1867723088],[71,10240188,10493658,38654175,39541320,122393971392,125254735200,-2860763808],[79,17639752,18030012,66539330,67905240,297305999952,303557496840,-6251496888],[83,22677592,23154012,85517390,87184860,447685585256,456648855852,-8963270596]]

Literal rows [n,C3,C5,profile,T5,D35] (when both profiles exist interval then Paley):
[[5,5,2,[0,2,2,2,2],10,0],[7,14,28,[0,13,13,14,14,13,13],119,0],[7,14,42,[0,20,20,20,20,20,20],168,0],[9,30,144,[0,37,39,40,44,44,40,39,37],585,234],[11,55,484,[0,78,84,87,91,100,100,91,87,84,78],1925,3476],[11,55,594,[0,108,108,108,108,108,108,108,108,108,108],2310,3630],[13,91,1274,[0,140,152,159,165,174,190,190,174,165,159,152,140],5005,23842],[15,140,2856,[0,227,247,260,270,281,297,322,322,297,281,270,260,247,227],11130,109200],[17,204,5712,[0,343,373,394,410,425,443,468,504,504,468,443,425,410,394,373,343],22134,386988],[19,285,10488,[0,492,534,565,589,610,632,659,695,744,744,695,659,632,610,589,565,534,492],40470,1145928],[19,285,11628,[0,680,680,680,680,680,680,680,680,680,680,680,680,680,680,680,680,680,680],44460,1234620]]

The [full fugacity decomposition](https://github.com/eliottcassidy2000/each-problem/commit/b6e151b56a18c7e17bce4c6f8b1d4b1408ed8b83) also shows Paley wins order19 total pair-pack coefficient. The present result identifies a precise mixed length channel rather than attributing all differences to 3–3 disjointness.
