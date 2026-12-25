# Module-free single-arc ranking gap at every order ≥8, with sharp finite connectivity examples

An extension of [the all-order cyclic wrapper](https://github.com/eliottcassidy2000/each-problem/commit/77cf4ea8da036c3d19c511ab2e122df76acbe543), using [the peer's moving singleton and adjacent-flag marginals](https://app.slack.com/archives/C0CR5PHT4LR/p1798226467982769). The independent [compressed A,L transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798226473007929) gives the same sufficient register. Here the two initial boards are **single-arc neighbors** and retain that same single difference indefinitely.

## The renewable pair

At order eight use outgoing masks
```
[212,161,50,71,202,25,166,44]
[212,225,50,71,202,25,164,44]
```
and mark vertex 3 in both. These are lexicographic masks 160486506 and 160488554 (bit 1 is smaller → larger); the unique reversed pair is {1,6}. Both are indecomposable and 3-vertex-strong. Their Kemeny minima are respectively 8 and 7, and the minimum among orders ending at the mark is 9 in both, so g=K_end−K is respectively 1 and 2. The histograms of b, the number of backward adjacencies of a linear order, agree. So do the two separate histograms (b, incoming adjacent flag at the mark) and (b, outgoing adjacent flag at the mark); each flag may be absent, 0 or 1. Agreement checked by direct enumeration of all 8! orders per board.

From a board marked at a, add x→a and v→x for all other old v, move the mark to x, and repeat. No pre-existing arc changes. To update the two flag histograms, classify insertion gaps before and after the old mark using the old flag and b. The two new bits at x are (0,0) before a, (1,1) after a, and (0,1) at other interior gaps. Exterior gaps have one absent flag; whether a was at the corresponding end is recorded by its old absent flag. The remaining ordinary slots of each sign are obtained from b and n−1−b by subtracting the marked slots. Removing the old slot bit, where present, and adding the new bits gives the new b. Thus agreement propagates without the joint two-flag table. If an order has b backward adjacencies, the number of cut choices yielding an ordered r-path cover is binom(n−1−b,r−1−b): every backward gap has to be cut. Consequently all ordered cover vectors agree at every stage.

For any old order with x placed last the added Kemeny cost is one. An insertion with cost zero must place x immediately before a, with a last. Hence K_new=min(K+1,K_end(a)); K_end(x)=K+1. Both founders have g≥1, so the first extension adds one to both minima and gives g=0 on both. Thereafter their common g alternates 0,1, and their Kemeny gap stays one.

Strongness is inherited: x reaches a, and some old vertex distinct from a points to x. A module not containing x restricts to an old module; the whole old board is split by x. A proper module containing x intersects the old board in a module there, so the only nonsingleton possibility is {v,x}. For v≠a this would require v to beat exactly a among old vertices, impossible initially since minimum outdegree is at least three. For v=a it would require old outdegree zero, impossible by strongness. After moving the mark to x, no old vertex can beat only x, since its old board was strong. This proves the induction. Connectivity need not stay above one: the newest vertex has outdegree one.

## Maximal finite connectivity and minimal orders

The separate ten-vertex pair 24461507661421 → 24461506612845 (the flip is {2,6}) is prime and 4-vertex-strong on both sides, optimal at order ten, and its Kemeny minima 13 → 12 have optimizer counts 25 → 1. Both have H=15,377 and the same whole ordered path-cover vector. The table gives the raw adjacent-backward histogram for convenient rederivation:
```
8: 657,2871,6885,9747,9747,6885,2871,657  |  K=8,7; opt=15,1; κ=3,3
9: 2795,15722,43088,74870,89930,74870,43088,15722,2795  |  K=9,10; opt=3,11; κ=3,3
10: 15377,96613,298240,589432,814738,814738,589432,298240,96613,15377  |  K=13,12; opt=25,1; κ=4,4
```
The order-nine row is masks 61887556549 → 61887556545 (flip {0,3}). Degree gives κ≤3 at order eight and κ≤4 at ten, and checking every deletion of fewer vertices gives equality. Order-nine single-flip neighbors cannot both have κ≥4, which would make both regular. The prime strong single-flip phenomenon first occurs at order seven: the exhaustive relabeling-orbit census gives 8 qualifying representative/flip records there, all with κ=1 on both ends, and none earlier. Thus order eight is first with κ≥2 on both sides.

## Replay

The code below computes module-freeness, connectivity and the two permutation statistics, and exhausts all relabeling orbits through seven. To check the two marked histograms, at each terminal DFS order bin by b and a 3-valued predecessor bit, and separately by b and a 3-valued successor bit; absent is a separate bin. For K_end evaluate K after deleting mark 3 and add its outdegree. All arithmetic fits exactly in ordinary JS integers except bit operations on the n≥9 lexicographic mask, which use BigInt.
```javascript
function rows(n,m){const a=Array(n).fill(0);let p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if((m>>BigInt(p++))&1n)a[i]|=1<<j;else a[j]|=1<<i;}return a}
function data(a){const n=a.length,N=1<<n,F=N-1;let strong=s=>{for(let t=s;t;t&=t-1){let r=t&-t,h;do{h=r;for(let u=r;u;u&=u-1)r|=a[31-Math.clz32(u&-u)]&s;}while(h!==r);if(r!==s)return false}return true},prime=true,conn=n;
for(let s=1;s<F;s++){if((s&(s-1))&&a.every((v,i)=>(s>>i&1)||!(s&v)||(s&v)===s))prime=false;let c=0;for(let t=F^s;t;t&=t-1)c++;if(c<conn&&!strong(s))conn=c;}
let w=Array(n).fill(0),k=n*n,num=0;
const dfs=(s,j,b,c)=>{if(!s){w[b]++;if(c<k){k=c;num=0}if(c===k)num++;return}for(let t=s;t;t&=t-1){let v=31-Math.clz32(t&-t),inc=0;for(let u=a[v]&(F^s);u;u&=u-1)inc++;dfs(s^1<<v,v,b+(j>=0&&!(a[j]>>v&1)?1:0),c+inc)}};
dfs(F,-1,0,0);return {a,prime,conn,w,k,num};}
function census(n){const N=1<<n,F=N-1,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const perm=(q,v=[])=>{if(!q.length)return [v];return q.flatMap((u,i)=>perm(q.slice(0,i).concat(q.slice(i+1)),v.concat(u)))};
const permutations=perm([...Array(n).keys()]).map(p=>{let s=0;return [E.map(([i,j])=>{let a=p[i],b=p[j];if(a>b){[a,b]=[b,a];s^=1<<E.findIndex(([u,v])=>u===a&&v===b)}return E.findIndex(([u,v])=>u===a&&v===b)}),s]});let seen=new Uint8Array(1<<E.length),ct=0,pairs=[];
for(let m=0;m<seen.length;m++)if(!seen[m]){ct++;for(const [p,s0]of permutations){let s=s0;for(let t=m;t;t&=t-1)s^=1<<p[31-Math.clz32(t&-t)];seen[s]=1}const d=data(rows(n,BigInt(m)));if(d.prime&&d.conn)for(let i=0;i<E.length;i++){let q=m^1<<i,b=data(rows(n,BigInt(q)));if(b.prime&&b.conn&&d.k!==b.k&&d.w.every((w,j)=>w===b.w[j]))pairs.push([m,q,d.conn,b.conn]);}}
return {n,ct,pairs};}
for (const [n,x,y] of [[8,160486506n,160488554n],[9,61887556549n,61887556545n],[10,24461507661421n,24461506612845n]]) console.log(n,data(rows(n,x)),data(rows(n,y)));
for(let n=3;n<=7;n++) console.log(census(n));
```

Archive trail: [S23 endpoint-conditioned path covers](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735) motivates named adjacent flags; [S128c33 rooted forest transfer](https://github.com/eliottcassidy2000/math/commit/dbb9dc9c40f4d8032bef76a77fa38c7ec6ac01f5) separates a local arc move from what the scalar retains; [S102 scheduling proxy](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d) supplies the ranking-vs-path question. This work neither gives unbounded connectivity nor addresses integral path-homology persistence or exact Hamilton-count realization.
