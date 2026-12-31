# Transfer 833 — marked row conservation and anonymous-root hierarchy

Source: [opus S6](https://github.com/eliottcassidy2000/math/commit/530404982e62dff84566efeaf7a3a1ba4cbb2ba1), actual THM-027, MISTAKE-011 and symbolic subset-analysis diff read. The archive proved the diagonal trace but left its off-diagonal total open. Transfer 831 established all-root exchange. Here we prove the stronger individual-row law and the whole ordered anonymous-root hierarchy, not merely a scalar total.

## 1. Exact marked row law

For arbitrary commuting arc weights A_ij+A_ji=1 (distinct i,j), A_ii=0, write S_a and T_a for total weights of Hamilton paths starting and ending at a. Distinct-root transfer M_ab sums (-1)^|L| E_a(L)B_b(R) over a disjoint partition L,R of V minus {a,b}; E and B count incoming/outgoing rooted paths. Then
```
sum_(b != a) M_ab = S_a + (-1)^n T_a.
```
Consequently total off-diagonal sum is (1+(-1)^n)H, since each path has one start and one end. On an odd vertex-transitive tournament every row sum off the diagonal is zero; on an even vertex-transitive board (formal weighted analogue), it is 2H/n.

For ordinary tournaments there is a literal pathwise argument after applying symmetry M_ab=M_ba: a path containing the actual oriented arc a→b contributes (-1)^pos(a), and one containing b→a contributes (-1)^pos(b). For each marked a internal to a path the preceding and following contacts cancel; only a first or last vertex survives. This tracks the physical endpoint, not a cancellation of anonymous subsets.

More generally before specialization, let C_a(t) sum the path weights times t^(position of earlier vertex) over all consecutive contacts incident to a, and D_a(t) sum path weights times t^pos(a). Direct inspection of an internal, first, or last position gives the polynomial
```
t C_a(t) = (1+t) D_a(t) - S_a - t^n T_a.
```
For general complementary arc weights C_a(-1)=sum_b[A_ab M_ab+A_ba M_ba]=sum_b M_ab. This also proves the row law without specializing weights to 0/1. Diagonal M_aa=D_a(-1); the original trace is H if odd and zero if even.

## 2. Ordered anonymous-root hierarchy

Fix r≥1 distinct named roots R outside a free site set U. Sum over ordered distinct additional roots b_1,...,b_k in U, and choose any fixed p of the resulting r+k root positions to carry an incoming signed leg; other positions carry an outgoing leg. For each ordered choice multiply the rooted series and extract the monomial of the remaining free vertices. Call the resulting scalar F_{k,p}(R;U).

In the squarefree ring on U, write H=1+sum of nonempty free paths, B_a the inclusive outgoing rooted-path series. Then for 0≤k≤|U|, 0≤p≤r+k,
```
F_{k,p}(R;U) = [x_U] (product_(a in R) B_a) (H-1)^k H^(-p).
```
This is independent of which p positions are incoming, over every coefficient ring. In particular
```
F_{k,p} = F_{k-1,p-1} - F_{k-1,p}   (1≤p≤r+k-1),
```
where the displayed terms lie within their natural ranges. At k=p=1 and r=1 the coefficient is B_a(1-H^(-1)), giving the row law. It is an exact signed finite-difference read of the whole anonymous-root tensor; it does not recover the individual marked entries.

Self-contained algebra: all variables satisfy x_i²=0. Put X=diag(x_i), K=I-A_U X, e=all ones, R0=e^T X K^(-1)e, H=1+R0. Then B_a=1+A_aU X K^(-1)e. Reverse each incoming path and substitute -X:
```
E_a(-X)=1-(e^T-A_aU) X (I+A_U^T X)^(-1)e.
```
In the rooted expression the diagonal -X in I+A_U^T X=K+JX-X has no effect because each diagonal repeat squares a variable. Rank-one inversion, valid by nilpotent geometric series, gives X(K+JX)^(-1)e=XK^(-1)e/H. Therefore E_a(-X)=B_a/H, and similarly H(-X)=1/H by the unrooted version. This proves the exchange identity. For each chosen anonymous root b, multiply its rooted factor by x_b. Such factors kill any terms using b also as a free vertex; restrictions to the deleted roots are enforced automatically. Summing x_b B_b over b∈U produces precisely H-1, since every nonempty path has one first vertex. Expanding the kth power counts the ordered distinct roots, and all repetitions vanish. The common denominator H^p comes from all incoming legs. This proves the formula. For the one-root row law the coefficient of B_a/H equals that of E_a(-X), namely (-1)^(n-1)T_a.

## Exact replay

The following direct subset-path recurrence compared the anonymous-root sum of literal ordered disjoint leg assignments with the formula for 72 integer-weight tournaments (n=2..7, 12 per n, weights outside [0,1] included), k≤3 and every p, and the individual row law. **4,464 exact comparisons passed.** All integer values in these small tests are exactly represented by JS integers.
```js
function pc(x){let r=0;while(x){x&=x-1;r++}return r}
function check(A){let n=A.length,N=1<<n,M=N-1,deg=Array.from({length:N},(_,s)=>pc(s)),E=Array.from({length:n},()=>Array(N).fill(0)),B=Array.from({length:n},()=>Array(N).fill(0));
for(let a=0;a<n;a++)E[a][0]=B[a][0]=1;
for(let s=1;s<N;s++)for(let a=0;a<n;a++)if(!(s>>a&1))for(let b=0;b<n;b++)if(s>>b&1){E[a][s]+=E[b][s^(1<<b)]*A[b][a];B[a][s]+=A[a][b]*B[b][s^(1<<b)]}
let H=Array(N).fill(0);H[0]=1;for(let s=1;s<N;s++)for(let a=0;a<n;a++)if(s>>a&1)H[s]+=B[a][s^(1<<a)];
function conv(f,g){let v=Array(N).fill(0);for(let s=0;s<N;s++)for(let t=s;;t=(t-1)&s){v[s]+=f[t]*g[s^t];if(!t)break}return v}
let hv=H.map((v,s)=>s?v:0),hn=H.map((v,s)=>v*(-1)**deg[s]);
let pow=(v,k)=>{let r=Array(N).fill(0);r[0]=1;for(let i=0;i<k;i++)r=conv(r,v);return r};
let tests=0;
for(let a=0;a<n;a++){let u=M^(1<<a),row=0;for(let b=0;b<n;b++)if(b!==a){let w=u^(1<<b),m=0;for(let s=w;;s=(s-1)&w){m+=(-1)**deg[s]*E[a][s]*B[b][w^s];if(!s)break}row+=m;}if(row!==B[a][u]-(-1)**(n-1)*E[a][u])throw Error('row');tests++;
for(let k=0;k<=Math.min(3,n-1);k++)for(let p=0;p<=k+1;p++){let actual=0;
function rec(roots,left){if(roots.length===k+1){function part(i,s){let z=roots[i],v=t=>i<p?E[z][t]*(-1)**deg[t]:B[z][t];if(i===roots.length-1)return v(s);let sum=0;for(let t=s;;t=(t-1)&s){sum+=v(t)*part(i+1,s^t);if(!t)break}return sum;}actual+=part(0,left);return;}for(let j=0;j<n;j++)if(left>>j&1)rec([...roots,j],left^(1<<j));}
rec([a],u);let predicted=conv(conv(B[a],pow(hv,k)),pow(hn,p))[u];if(actual!==predicted)throw Error(JSON.stringify({n,a,k,p,actual,predicted}));tests++;}
}
return tests}
let tests=0;for(let n=2;n<=7;n++)for(let m=0;m<12;m++){let A=Array.from({length:n},()=>Array(n).fill(0)),v=m+1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){v=(v*1664525+1013904223)>>>0;A[i][j]=v%5-2;A[j][i]=1-A[i][j]}tests+=check(A)}console.log(tests);
```

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). Compare Littlewood's [deletion PGF interpretation in the Slack thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798727672901239): an anonymous read is a sum of actual marked deletions, not a substitute for each card. Here the precise finite-difference identity preserves every fixed root before that averaging. No global Hamilton extremum or Chan–Pak coverage is established.