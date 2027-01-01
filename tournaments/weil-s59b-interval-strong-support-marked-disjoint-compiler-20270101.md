# S59b: exact strong-support census, all marks and disjoint support pairs

Actual [S59b receipt](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00) explicitly distinguishes support presence from directed-cycle multiplicity and conjectures an all-length linear support slope. We prove the full affine support law, correct its proposed slope, and extend to arbitrary marked banks and disjoint supports. This is a support count, not an odd-cycle packing coefficient with multiplicities. Compare [actual directed five-cycle cubic](https://github.com/eliottcassidy2000/each-problem/commit/b822eb059736ee84a09999ec7f8fc2be3d833107).

Let n=2m+1 and interval arcs forward at steps 1..m. A subset S of size k≥3 admits a directed Hamilton cycle iff its successive circular gaps all have length≤m. If so the increasing circular tour is itself a cycle; otherwise the unique gap≥m+1 leaves all sites in a closed interval of length≤m, whose induced tournament is transitive. In particular every infeasible support has a UNIQUE first site just after its long gap. This proves the same claim for even k, with no primality assumption.

**All-mark census.** For a prescribed nonempty mark set R of size r≤k, let L be the shortest circular interval length containing R (L=0 for one mark). If L>m, EVERY extension is feasible. Otherwise there is one unique minimal oriented arc covering the marks (for r=1 this is its point), and a bad support's first site lies in the m−L+1 possible positions so that its forward m-interval contains R. Exactly one such first site is marked, the first point of this minimal arc; the other m−L are unmarked. Summing choices of the other sites gives the number of feasible k-supports containing R:

binom(n−r,k−r)−binom(m−r+1,k−r)−(m−L)binom(m−r,k−r−1),

with the two subtractions omitted for L>m. Binomial counts are zero outside nonnegative valid ranges; if r=m+1 then L=m and the last term is zero. For empty R, the count is binom(n,k)−n binom(m,k−1) by choosing the first site. For r=2 with distance d=1..m the slope is exactly binom(m−2,k−3), not the archived general binomial. E.g. n17,k7 gives slope15 rather than10. The formula remains valid for composite n and k≥m+2 (all supports then feasible). In particular the entire higher-arity support deck reduces to the shortest covering span when that span≤m, or a single unrestricted binomial otherwise. It cannot recover directed multiplicities.

**All-size disjoint support count.** Let G_(a,b) count ORDERED pairs of disjoint feasible supports of sizes a,b≥3, a+b≤n. Then
G_(a,b)=binom(n,a)binom(n−a,b)
 − n binom(m,a−1)binom(n−a,b)
 − n binom(m,b−1)binom(n−b,a)
 + n [ binom(m,a)(binom(m+1,b)−binom(m−a+1,b))
       +binom(m,b)(binom(m+1,a)−binom(m−b+1,a)) ].
For equal sizes, divide by two to obtain unordered pairs. For unequal sizes this is already one marked pair of the specified lengths.

Proof: subtract pairs in which either support is infeasible, then add those both infeasible. Each infeasible support has its unique first site as above. Translate the first support to root 0, second root d. Their roots must differ. For 1≤d≤m the available nonroot positions of the first and second supports have sizes m−1 and m (exclude the other mandatory root), with overlap c=m−d. Their disjoint-choice generating polynomial for additional sites is
(1+x)^(m−1−c)(1+y)^(m−c)(1+x+y)^c.
Sum over c=0..m−1. With P=(1+x)(1+y), Q=1+x+y, P−Q=xy, the sum is (1+y)(P^m−Q^m)/(xy). Reading coefficient x^(a−1)y^(b−1) gives binom(m,a)[binom(m+1,b)−binom(m−a+1,b)]. The other orientation exchanges a,b and contributes the symmetric expression. Multiply by n translations to obtain the final add-back. This uses literal marked starts, not independent placement.

**Replay.** Independently compute strong connectivity by both forward and reverse reachability on each actual induced tournament; compare counts for every mark bank of size≤4 through n17 (87,956 comparisons). Then enumerate all disjoint support pairs through n13 (70 ordered-size comparisons).
```js
function C(n,k){if(k<0||n<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function check(n){
 let m=(n-1)/2,N=1<<n,adj=Array(n).fill(0);for(let i=0;i<n;i++)for(let d=1;d<=m;d++)adj[i]|=1<<((i+d)%n);
 let sz=new Uint8Array(N),strong=new Uint8Array(N);
 for(let s=1;s<N;s++){sz[s]=sz[s>>1]+(s&1);if(sz[s]<2)continue;
   let root=s&-s,x=root,y=root,last;
   do{last=x;for(let q=x;q;q&=q-1){let v=31-Math.clz32(q&-q);x|=adj[v]&s}}while(x!==last);
   do{last=y;for(let v=0;v<n;v++)if((s&(1<<v))&&(adj[v]&y))y|=1<<v}while(y!==last);
   strong[s]=+(x===s&&y===s)
 }
 let checks=0;for(let r=0;r<N;r++){
  let R=sz[r];if(R>4)continue;
  let L=n;if(R===1)L=0;if(R>=2){let a=[];for(let v=0;v<n;v++)if(r&(1<<v))a.push(v);let gap=a[0]+n-a[a.length-1];for(let j=1;j<a.length;j++)gap=Math.max(gap,a[j]-a[j-1]);L=n-gap}
  let count=Array(n+1).fill(0),free=N-1^r;
  for(let t=free;;t=(t-1)&free){let s=t|r;if(strong[s])count[sz[s]]++;if(!t)break}
  for(let k=Math.max(3,R);k<=n;k++){
    let f=C(n-R,k-R);
    if(!R)f-=n*C(m,k-1);else if(L<=m)f-=C(m-R+1,k-R)+(m-L)*C(m-R,k-R-1);
    if(count[k]!==f)throw Error([n,r,k,count[k],f]);checks++
  }
 }return {n,checks}
}
for(let n of [3,5,7,9,11,13,15,17])console.log(check(n));
```
[{"n":3,"checks":8},{"n":5,"checks":88},{"n":7,"checks":460},{"n":9,"checks":1666},{"n":11,"checks":4728},{"n":13,"checks":11308},{"n":15,"checks":23868},{"n":17,"checks":45830}]

```js
function C(n,k){if(n<0||k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function dis(n,a,b){let m=(n-1)/2,good=C(n,a)*C(n-a,b)-n*C(m,a-1)*C(n-a,b)-n*C(m,b-1)*C(n-b,a);
let both=n*(C(m,a)*(C(m+1,b)-C(m-a+1,b))+C(m,b)*(C(m+1,a)-C(m-b+1,a)));return good+both}
function literal(n){let m=(n-1)/2,N=1<<n,g=[],sz=new Uint8Array(N),count=0;for(let s=1;s<N;s++){sz[s]=sz[s>>1]+(s&1);if(sz[s]<3)continue;let a=[];for(let i=0;i<n;i++)if(s&(1<<i))a.push(i);let gap=a[0]+n-a[a.length-1];for(let j=1;j<a.length;j++)gap=Math.max(gap,a[j]-a[j-1]);if(gap<=m)g.push(s)}
let D=Array.from({length:n+1},()=>Array(n+1).fill(0));for(let s of g)for(let t of g)if(!(s&t))D[sz[s]][sz[t]]++;
for(let a=3;a<=n;a++)for(let b=3;b<=n-a;b++){if(D[a][b]!==dis(n,a,b))throw Error([n,a,b,D[a][b],dis(n,a,b)]);count++}
return [n,count,D[3][3],D[3][5],D[5][5]]}
for(let n of [5,7,9,11,13])console.log(literal(n));
```
[[5,0,0,0,0],[7,3,28,0,0],[9,10,240,180,0],[11,21,1100,2860,2244],[13,36,3640,20202,53508]]

Example n13: unordered 5–5 supports 26,754, mixed 3–5 supports 20,202. The directed 3–5 count is 23,842 (from preceding transfer), so support placement and multiplicity must stay separate. These exact formulas do not prove the Hamilton maximization conjecture.
