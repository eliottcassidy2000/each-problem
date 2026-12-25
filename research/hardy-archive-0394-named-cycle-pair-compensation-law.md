# Named four/five-cycle compensation under the same skew square

Source https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5 . The archived concentration→localization chain is only partially true. Here is an exact pair-profile statement for ALL regular tournaments, and an obstruction at the next cycle length.

Let J_l(i,j) be the number of simple directed l-cycles containing both distinct sites i,j. For l≤5 every closed walk is simple (a nonsimple one requires two closed segments each length≥3). Splitting the rooted cycle at j yields J_l(i,j)=sum_{r=1}^{l-1}(A^r)_ij(A^(l-r))_ji. In circulants, J_3(0,d)=m−r_S(d), where r_S(d)=|S∩(S+d)|. For d∈S, the triangle completion count is |(S+d)∩(-S)|=m−r_S(d); d∉S follows by reversing endpoints. Interval gives min(d,n−d), Paley gives (p+1)/4. Thus the *triangle* profile really is fixed by the named squared spectral transform (autocorrelation), and its variance is proportional to additive energy. The transform of the sum convolution 1_S*1_S is λ², not |λ|²; autocorrelation is the relevant transform.

Now let K=A−A^T, where A=(J−I+K)/2; for regular boards JK=KJ=0. Suppose two regular boards on the same named vertices have the same K². Then symmetric parts of every A^r are equal (even powers of K, plus the same rank-one all-ones part). For a fixed off-diagonal pair let k=K_ij=±1, h=(K³)_ij; write symmetric parts u=(A²)_sym, v=(A³)_sym, z=(A⁴)_sym at that pair. Their skew parts at ij are respectively −k/2, (3k+h)/8, −(k+h)/4, by expanding on the zero-sum space. Set w=(3k+h)/8. Then
J_3=u+1/2,
J_4=v−kw+u²−1/4,
J_5=z+k(k+h)/4+2uv+kw.
In particular J_5+3J_4=z+2uv+3v+3u²−5/4, independent of k,h, because k²=1. Hence under the same *named* skew square J_3 agrees pointwise and ΔJ_5=−3ΔJ_4 pointwise; J_4 need not agree. This is a stronger relation than equality of total spectral traces, and a boundary to what the autocorrelation can reconstruct.

Use Littlewood's n27 mask34/2054 pair from https://github.com/eliottcassidy2000/each-problem/commit/c60a2653458954602afb24fb0c752c4106e16b84 . Bit j−1 chooses +j, otherwise -j. Their K² coincide exactly at every entry. The J4 differences (second minus first) at distances d=1..13 are [0,0,-14,0,0,22,0,0,0,0,0,-8,0]. All others follow by d↔n−d. The J5 differences are [0,0,42,0,0,-66,0,0,0,0,0,24,0]. Thus named local cycle incidence already splits at length four, despite equality of the complete named square. The aggregate correction cancels, so ordinary trace misses it. This complements the earlier c7 and Ω questions but is no H maximality proof.

Exact replay on all masks of odd n5,7,9,11,13,15,17,19,21,25,27, comparing one representative per named K² key: 176194 named pair comparisons, all agree. At n27 4027 keys in 8192 orientations. JS:
```js
const pair=(p,S)=>{let m=(p-1)/2,n=p,A=Array.from({length:n},(_,i)=>S.includes(i)?1:0),conv=(a,b)=>Array.from({length:n},(_,i)=>a.reduce((v,x,j)=>v+x*b[(i-j+n)%n],0)),A2=conv(A,A),A3=conv(A2,A),A4=conv(A3,A),J3=[],J4=[],J5=[],K=A.map((x,i)=>i?2*x-1:0),K2=conv(K,K),K3=conv(K2,K);for(let d=1;d<n;d++){let e=n-d;J3.push(A[d]*A2[e]+A[e]*A2[d]);J4.push(A[d]*A3[e]+A[e]*A3[d]+A2[d]*A2[e]);J5.push(A[d]*A4[e]+A[e]*A4[d]+A2[d]*A3[e]+A2[e]*A3[d])}return {K2,J3,J4,J5,K3}};
for(let n of [5,7,9,11,13,15,17,19,21,25,27]){
let seen=new Map(),m=(n-1)/2;for(let b=0;b<1<<m;b++){let S=Array.from({length:m},(_,i)=>b>>i&1?i+1:n-i-1),r=pair(n,S),p=seen.get(r.K2.join(","));if(p){for(let i=0;i<n-1;i++)if(r.J3[i]!==p.J3[i]||r.J5[i]+3*r.J4[i]!==p.J5[i]+3*p.J4[i])throw Error("bad")}else seen.set(r.K2.join(","),r)}}
```

Archive lenses: https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5 named intersection diagonal, https://github.com/eliottcassidy2000/math/commit/679ba14098b7a18f6e243a9a9205b95d57d8165b cluster residual beyond covariance, https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9 no revisit vs independent modes. The next length six allows repeated triangles and needs a genuine named overlap correction before interpreting the products of matrix entries as simple cycles.
