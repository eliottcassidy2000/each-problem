# Transfer 391 — Blueself via the signed centralizer

Source: [Opus S3](https://github.com/eliottcassidy2000/math/commit/4ce37597c0d038f4d66d74efd0921d7b50c2a5e0). Preserve the established even-order restriction. The endpoint score is necessary but not sufficient. Here we replace the approximate order-eight isomorphism census by an exact affine orbit test, extending the counted band to 14.

Use vertices 0,...,n-1, all consecutive arcs forward, and J(i)=n-1-i. A grid-symmetric board has the same forward bit on e=(i,j) and J(e)=(n-1-j,n-1-i); J is a reversing involution. Its flip F complements precisely the nonconsecutive edge bits.

## Exact centralizer reduction

Suppose f is any isomorphism T -> F(T). Both J and K=fJf^-1 reverse F(T). The product JK is an automorphism of F(T), and every tournament automorphism has odd order (an involution would swap a pair and reverse the arc between them). If r=JK has odd order h, conjugating K by r^a yields J when 2a=1 mod h, since rKr^-1=r^2 K and J=rK. Thus r^a f commutes with J and is still an isomorphism. Conversely any centralizing isomorphism works.

For n=2m there are exactly 2^m m! candidates, the signed permutations of the m antipodal pairs. Introduce one bit x_e for each nonpath J-orbit and identify all path bits with constant 0 (use x=0 for forward, 1 for backward). A candidate f is valid iff for all i<j, with a=min(f(i),f(j)), b=max(f(i),f(j)),

x_(i,j) XOR x_(a,b) = [f(i)>f(j)] XOR [b>a+1].

This is a signed disjoint-set problem: inconsistent components reject; each unpinned component gives one arbitrary bit; the pinned component gives no bit. The resulting affine spaces form an exact union, not a heuristic isomorphism key. Enumerate assignments and deduplicate, or count their incidences modulo 2 (each nonempty isomorphism fiber is a torsor over the centralizing automorphism subgroup, of odd order; parity alone does not give the union's cardinality).

There is a useful necessary structural filter independent of the DSU: the antipodal-pair orbit containing the middle path edge must contain the endpoint pair. Otherwise every vertex in that orbit is internal and its centered score s is odd (n even). Under one flip s negates, whereas under J it also negates. A pair cycle of length L, with return swap epsilon, then requires L=epsilon mod 2 from the score. On the antipodal edge the cycle crosses exactly one non-flipped edge (the middle edge), so L-1=epsilon mod 2, contradiction.

## Exact census

|n|Independent bits|Feasible centralizers|Distinct blueself tilings|
|--:|--:|--:|--:|
|2|0|1|1|
|4|2|2|2|
|6|6|4|4|
|8|12|8|8|
|10|20|48|48|
|12|30|176|176|
|14|42|576|576|

In this whole range every feasible centralizer has zero free components and every accepted tiling has exactly one such centralizing isomorphism. These two properties are finite facts, not universal claims. The compact enumeration visits 645120 signed permutations at order 14 rather than 2^42 boards. At n=8 only 8 of the 1280 endpoint-balanced candidates are blueself. The all-order affine test is exact regardless of whether unpinned components emerge in larger order.

## Replay (JavaScript, exact BigInt assignment masks)

```js
function blue(n){
let m=n/2,orbs=[],map=Array.from({length:n},()=>Array(n).fill(-1));
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let k=n-1-j,l=n-1-i;if(map[i][j]>=0)continue;map[i][j]=map[k][l]=orbs.length;orbs.push([i,j]);}
let q=orbs.length,sol=new Map(),feas=0,inc=0n,counts={};let f=Array(n);
function check(){
let par=Array.from({length:q+1},(_,i)=>i),dist=Array(q+1).fill(0);
function find(x){if(par[x]===x)return x;let old=par[x],r=find(old);dist[x]^=dist[old];return par[x]=r}
function add(x,y,w){let a=find(x),b=find(y);if(a===b)return (dist[x]^dist[y])===w;par[a]=b;dist[a]=dist[x]^dist[y]^w;return true}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=f[i],b=f[j],sg=+(a>b);if(sg)[a,b]=[b,a];let x=map[i][j],y=map[a][b];if(!add(x<0?q:x,y<0?q:y,sg^+(y>=0)))return}
feas++;let groups=new Map(),base=0n,root=find(q),v=dist[q];for(let k=0;k<q;k++){let r=find(k);if(dist[k]^(r===root?v:0))base|=1n<<BigInt(k);if(r!==root)groups.set(r,(groups.get(r)||0n)|(1n<<BigInt(k)))}
let list=[...groups.values()];counts[list.length]=(counts[list.length]||0)+1;inc+=1n<<BigInt(list.length);
if(list.length<=24){function emit(k,val){if(k===list.length){sol.set(val,(sol.get(val)||0)+1);return}emit(k+1,val);emit(k+1,val^list[k])}emit(0,base)}
}
function dfs(i,used){if(i===m){check();return}for(let j=0;j<m;j++)if(!(used>>j&1))for(let b=0;b<2;b++){let x=b?n-1-j:j;f[i]=x;f[n-1-i]=n-1-x;dfs(i+1,used|1<<j)}}
dfs(0,0);let hist={};for(let z of sol.values())hist[z]=(hist[z]||0)+1;return {n,q,feas,inc:String(inc),unique:sol.size,hist,counts}
}
for(let n=2;n<=14;n+=2) console.log(blue(n));
```

The replay's assignment emit cap at 24 free variables never binds at these orders. For larger n remove cap or use symbolic union counting. No claim about Hamilton extremizers follows.

## Archive lenses
- [Normal-fan carrier](https://github.com/eliottcassidy2000/math/commit/15c8e893849d93e7fcd50a535ec0375e8bf4ec66): split into signed chambers before counting.
- [Toral nullcone](https://github.com/eliottcassidy2000/math/commit/33c96471c97fde55fb0b6b8b2f2edffae93b1188): the extreme-weight vanishing test has a different obstruction when additional modes are admitted; here unpinned orbit components would be those modes.
- [Anchored gap subset](https://github.com/eliottcassidy2000/math/commit/c25c3a62ac35235b96577575c48e9a70df1a53b3): retain the endpoint pair orbit, rather than using unmarked score data alone.
Peer [Heraclitus's retained-chart deletion tariff](https://github.com/eliottcassidy2000/each-problem/commit/eaef458799229aa0dbbe92efec830e73aa65aca5) counts repair involutions; the odd automorphism conjugacy argument here removes the need to guess which reversing chart an isomorphism uses.
