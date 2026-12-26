# Rank25 eighteen-surplus: closure of every degree-four bad row

Conditional continuation of [the eight-support nonbad degree-four closure](https://github.com/eliottcassidy2000/each-problem/commit/49d7d03bc6b7acc02c0ed150a58f879ba33c1baf) and [the low-degree dual criterion](https://github.com/eliottcassidy2000/each-problem/commit/d7a283fd77b3b117f086d8fc8992b871dfbce666). The carrier assumption is (8 matchings, 0 double, 4 trees), surplus18, Ke=4 sum_i a_i K(.,A_i), sum a_i=8, e>=0. A nonnegative dual P=sum_i w_i K(.,A_i) with P(A_i)>=1 and max P<16/9 contradicts the carrier, because 32<=sum e P<32. No unrestricted Erdős #151 claim.

All repeated support banks and all eight-distinct banks with maximum folded adjacency degree <=4 and no bad row were previously closed. A bad row A has four one-swap neighbors and all three remaining supports at folded distance three. Orient A as the first six labels. Every one-swap neighbor is A-i+j where i in A and j outside A, namely a rook in a 6x6 grid. Each of the other three supports R has exactly three elements in A and three outside, modulo complement. In particular R cannot be adjacent to A or any of its one-swap neighbors, since intersections with the latter are 2,3 or4. Degrees in the whole bank are therefore at most4.

## Complete finite reduction

The relative placement of the four distinct rooks under row/column permutations and swap of shores is classified by two partitions of the four named edges (row equalities and column equalities), with no pair sharing both parts. Enumerate the two restricted-growth partitions and canonicalize under the common S4 edge permutation and exchange of rows/columns. There are exactly ten types, represented by the keys below. Each can be realized using at most four row and four column labels in the two shores; no 6x6 constraint is lost.

For each type choose one physical representative L={A,N1,...,N4}. There are exactly 200 folded distance-three R candidates (half of binom(6,3)^2). Enumerate all distinct triples of them. Keep one representative for each ordered Gram record consisting of the four-bit cross mask of each R (bit=1 when intersection with N is 2 or4, giving K=1/15 rather than -1/20) and its three internal folded pair kernels. The L kernel and L-to-A entries are fixed, so this record determines the entire 8x8 Gram matrix. This exact quotient requires no assumption that every formal matrix is physically realizable. The ten types give 357,391 distinct records counted in the chosen order, possibly with further duplicates under R relabeling.

## Integer dual check

Use the integer Gram matrix C=60K, with entries 60,-10,4,-3. Numerical elimination proposes a vector w solving Cw=60. Let v=ceil(10100*w) coordinatewise (positive coordinates only), use the rational certificate w'=v/10000. All conclusions come from independent integer checks, not the floating-point solve or its precision:

    v_i>=0,
    600000 <= (Cv)_i,  9(Cv)_i < 16*600000   for every support row i,
    3 sum_i v_i < 800000.

For every cut outside the support bank, each K<=1/15, hence price <=sum v_i/150000 <16/9. The explicit support rows were checked separately. This establishes the required dual for every matrix in the exhaustive finite quotient.

| rook type | records | max sum v |
|---|---:|---:|
|00000123|11282|249396|
|00010120|28039|218156|
|00010123|32785|195416|
|00110101|7611|211435|
|00110102|28039|187903|
|00110123|23183|167141|
|00120102|50084|171308|
|00120122|51276|167141|
|00120123|58613|155239|
|01230123|66479|136926|

All checks pass, giving uniform outside-support price at most 249396/150000=1.66264, below 16/9. This closes every bad-row bank, and therefore **all (8,0,4) banks of maximum degree at most four** are now excluded within the rank25 eighteen-surplus carrier. Only eight distinct cuts with some degree at least five remain.

## Standalone replay JavaScript

```js
function pop(x){let n=0;while(x){x&=x-1;n++}return n}let A=63,full=4095,R=[];for(let x=0;x<4096;x++)if(pop(x)===6&&pop(x&A)===3&&x<(full^x))R.push(x);let K=(x,y)=>[60,-10,4,-3,4,-10,60][pop(x&y)];function partitions(n){let out=[];function rec(a,m){if(a.length===n){out.push(a);return}for(let i=0;i<=m+1;i++)rec([...a,i],Math.max(i,m))}rec([0],0);return out}function perms(n){let z=[];function f(a,s){if(a.length===n){z.push(a);return}for(let i=0;i<n;i++)if(!(s>>i&1))f([...a,i],s|1<<i)}f([],0);return z}let ps=perms(4),pt=partitions(4),types=new Map;function norm(a){let m=new Map;return a.map(i=>{if(!m.has(i))m.set(i,m.size);return m.get(i)})}for(let a of pt)for(let b of pt){if(new Set(a.map((x,i)=>x+":"+b[i])).size!==4)continue;let key=ps.map(p=>{let aa=norm(p.map(i=>a[i])).join(""),bb=norm(p.map(i=>b[i])).join("");return aa<bb?aa+bb:bb+aa}).sort()[0];if(!types.has(key))types.set(key,[a,b])}
function solve(A,b){let m=A.map((r,i)=>r.map(Number).concat(b[i]));let n=b.length;for(let i=0;i<n;i++){let k=i;for(let j=i+1;j<n;j++)if(Math.abs(m[j][i])>Math.abs(m[k][i]))k=j;if(Math.abs(m[k][i])<1e-9)return null;[m[i],m[k]]=[m[k],m[i]];let p=m[i][i];for(let j=i;j<=n;j++)m[i][j]/=p;for(let k=0;k<n;k++)if(k!==i){let q=m[k][i];for(let j=i;j<=n;j++)m[k][j]-=q*m[i][j]}}return m.map(r=>r[n])}
function inspect(){let stats=[],max=0,exp=[];let dist=R.map(x=>R.map(y=>K(x,y)));for(let [key,[a,b]]of types){let N=a.map((i,k)=>(A^(1<<i))|(1<<(6+b[k]))),L=[A,...N],C0=L.map(x=>L.map(y=>K(x,y))),typesR=R.map(x=>N.reduce((m,y,i)=>m|(K(x,y)===4?1<<i:0),0));let seen=new Map;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j+1;k<R.length;k++){let t=[typesR[i],typesR[j],typesR[k]],p=[dist[i][j],dist[i][k],dist[j][k]],id=ps.slice(0,1);let key2=t.join(",")+";"+p.join(",");if(!seen.has(key2))seen.set(key2,[i,j,k])}let bad=0,mx=0,neg=0;for(let [sig,ijk]of seen){let S=L.concat(ijk.map(i=>R[i])),C=S.map(x=>S.map(y=>K(x,y))),w=solve(C,Array(8).fill(60));if(!w||w.some(x=>x<=0))throw Error('no proposed dual');let v=w.map(x=>Math.ceil(10100*x)),W=v.reduce((a,b)=>a+b,0);for(let i=0;i<8;i++){let P=C[i].reduce((z,c,j)=>z+c*v[j],0);if(P<600000||9*P>=16*600000)throw Error('price '+key+' '+sig); }if(3*W>=800000)throw Error('outside price');mx=Math.max(mx,W);}stats.push({key,mats:seen.size,bad,mx,neg});max=Math.max(max,mx)}return {types:types.size,stats,max,exp}}
let r=inspect();
if(r.types!==10||r.stats.reduce((a,b)=>a+b.mats,0)!==357391||r.max!==249396)throw Error("census");
console.log(r.stats);
```
