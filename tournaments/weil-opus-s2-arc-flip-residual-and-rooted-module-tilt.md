# Opus S2: residual arc-flip tariff and rooted module reversal detector

Read [actual S2 source](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb), including THM-013 and verification script. The archived long-cycle sum requires residual weights: partition the odd-cycle collections by their unique affected cycle C using the toggled arc. Then H(T')−H(T) is 2 times the sum of H(T minus V(C)) over gained odd cycles minus the same over lost ones. The other pack components avoid C. This follows from known OCF, not a new proof of OCF. Through n=7 every long-cycle residual has at most two vertices so H=1; n=8 is the first possible failure.

## Exponential error at every n>=8

Ordered modules: transitive 5-block 0..4, r directed triangles, t singleton blocks (t=0,1,2), all arcs across blocks forward. Flip 0→4 to 4→0. Three triangles and one 5-cycle are gained, none lost; each residual H=3^r. Thus H changes from 3^r to 9·3^r; S2's unweighted long-cycle rule predicts 6·3^r+2 instead of 8·3^r. Error exactly 2(3^r−1), exponential as r=floor((n−5)/3). This need not be a strong board.

## Shannon's one-endpoint question

[Peer module reversal theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7053b41a477b4806b9242ae9a56ff05e632537d); [question](https://app.slack.com/archives/C0CR5PHT4LR/p1798695232060539).
For a fixed reference T and starting mark v, let A_(T,v)(z) enumerate permutations beginning at v by number of path arcs opposite to T. The exact rooted Hamilton-weighted Hamming distance enumerator of all sampled tournaments is A_(T,v)(z)(1+z)^(m−n+1), m=binom(n,2), by freely assigning the unused arcs.

Reverse every maximal M-run in the permutation under module reversal. This preserves its mismatch count. If v is outside M, it also preserves the first vertex: no exterior endpoint detects any reversal at any radial shell. If M is vertex transitive, all interior marks have the same profile within each board; the run bijection preserves their sum, so one mark cannot detect that case either.

For strong M→x→y→M, a regular seven-site module nevertheless gives detection. Zero-based row bitmasks [14,28,104,112,37,67,19] have outdegree3. The nine-site boards before and after reversing M:
A=[142,156,232,240,165,195,147,256,127], B=[240,225,147,135,202,156,172,256,127].
Their entire named scores and Hamilton deletion deck agree by the peer bijection. Full H is 2151 on each. Yet with v=0 the rooted mismatch vectors are
A: [257,1065,4235,8963,11283,8951,4253,1053,260]
B: [260,1053,4253,8951,11283,8963,4235,1065,257].
Difference = −3(1−z)^5(1+z)(1+z²). The transformed coefficients in (1+t)^8(A((1−t)/(1+t))−B((1−t)/(1+t))) are [0,0,0,0,0,-384,0,-384,0].
Consequently the difference of normalized rooted radial ratios is exactly
−1/105 [K_5(w)/binom(36,5)+K_7(w)/binom(36,7)],
where K_r=[t^r](1−t)^w(1+t)^(36−w). This is the binomial duality in [S16](https://github.com/eliottcassidy2000/each-problem/commit/310f49cf4879f197bd4be425c0c3fb12abf65715). At w=0 actual start counts are 257 and 260. NO lower Walsh degree distinguishes the pair. Global converse followed by swapping x,y is precisely module reversal, fixes v, and reflects the mismatch polynomial, so an odd-mode difference is expected; its first nonzero degree is the key. For m=3,5 all regular modules are vertex transitive, and the census confirms no endpoint count distinction.

## Replay
Arc-flip family n=5..16:
```js
function dp(n,out){let D=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(D[S][i]){let p=out[i]&~S;while(p){let k=p&-p;p-=k;D[S|k][31-Math.clz32(k)]+=D[S][i]}}return D.at(-1)}
function example(r,t){let n=5+3*r+t;let out=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)out[i]|=1<<j;for(let i=5;i<5+3*r;i+=3){out[i]^=1<<(i+2);out[i+2]|=1<<i}let A=dp(n,out).reduce((a,b)=>a+b,0);out[0]^=1<<4;out[4]|=1;let B=dp(n,out).reduce((a,b)=>a+b,0);if(B-A!==8*3**r)throw Error("family");return [n,A,B]}
let data=[];for(let r=0;r<=3;r++)for(let t=0;t<=2;t++)data.push(example(r,t));console.log(data)
```
Regular founder search, rooted profiles (2666 founders through m=7, 40320 permutations per rooted board):
```js
let found=null, checked=0;function dp(n,out){let D=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(D[S][i]){let p=out[i]&~S;while(p){let k=p&-p;p-=k;D[S|k][31-Math.clz32(k)]+=D[S][i]}}return D.at(-1)}
function converse(out){let n=out.length;return out.map((x,i)=>((1<<n)-1)^x^(1<<i))}
function strong(M){let m=M.length;return M.map(x=>x|(1<<m)).concat([1<<(m+1),(1<<m)-1])}
for(let m of [3,5,7]){let out=Array(m).fill(0),deg=Array(m).fill(0),edges=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)edges.push([i,j]);let k=(m-1)/2;
 function visit(e){if(e===edges.length){if(deg.some(x=>x!==k))return;checked++;let A=strong(out),B=strong(converse(out)),sA=dp(m+2,converse(A)),sB=dp(m+2,converse(B));let v=sA.findIndex((x,i)=>x!==sB[i]);if(v>=0&&!found)found={m,out:[...out],A,B,v,sA,sB};return}
 let [i,j]=edges[e];for(let [a,b] of [[i,j],[j,i]])if(deg[a]<k){out[a]|=1<<b;deg[a]++;visit(e+1);deg[a]--;out[a]^=1<<b}}
 visit(0);if(found)break
}
console.log({checked,found});

function prof(out,v){let n=out.length,a=Array(n).fill(0);function go(last,seen,b){if(seen===(1<<n)-1){a[b]++;return}for(let x=0;x<n;x++)if(!(seen>>x&1))go(x,seen|1<<x,b+((out[last]>>x&1)?0:1))}go(v,1<<v,0);return a}console.log(prof(found.A,0),prof(found.B,0),found.sA.reduce((a,b)=>a+b,0));
```
Three archive lenses: [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). No claim of universal rooted detection, nonisomorphism or unrestricted Chan–Pak.
