# Flip-versus-converse: path-only reversal orbit census and entropy bounds

Pass 335/5413, actual index 71, [Opus March S16](https://github.com/eliottcassidy2000/math/commit/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8). The archive observed F(T)≅T^op on 2/8, 8/64, 40/1024 staircase tilings at n=4,5,6. This is not the self-flip predicate studied in [pass330](https://github.com/eliottcassidy2000/each-problem/commit/65d5591e606a718ab113d3d14027de45530cde7b). We derive an exact permutation-first test, extend the entire count through order nine, and show the fraction is exponentially small in n².

Fix Hamilton path 0→1→…→n−1. F reverses all nonpath arcs. Thus F(T)≅T^op iff R(T)≅T where R reverses exactly the n−1 path arcs. This is a different operation from F.

## Orbit criterion and finite census

For permutation π and unordered pair e={i,j}, i<j, encode x_e=0 for i→j. A witness π:T→R(T) requires
x_{πe}=x_e XOR 1[πi>πj] XOR 1[πe is a path edge].
Along each pair orbit sum these increments mod 2. If not zero, reject. If zero, one free bit remains unless the orbit contains one or more path edges, where x=0 pins the bit; reject inconsistent pins. This is necessary and sufficient. It enumerates each feasible witness and an explicit affine subcube; take the union of masks, not the sum over witnesses.

|n|all staircase tilings|feasible witness permutations|largest free dimension|distinct satisfying masks|
|---:|---:|---:|---:|---:|
|3|2|0|—|0|
|4|8|2|0|2|
|5|64|2|2|8|
|6|1024|14|2|40|
|7|32768|34|3|176|
|8|2097152|202|5|852|
|9|268435456|784|10|14864|

At n9 there are 24 feasible witnesses moving five vertices, four moving six, 492 moving seven, 220 moving eight, 44 moving nine. This counts physical tilings, not classes. Exact replay enumerates n! permutations and only the feasible subcubes, avoiding 268 million trial tournaments.

There are two independent easy necessary conditions: summing all orbit constraints gives sign(π)=(−1)^(n−1); and the fixed sites form an independent set in the physical undirected path (an adjacent fixed pair would be toggled while fixed).

Score preservation precisely requires s_start=s_finish+1, since the path-only reversal changes the two endpoints by −1,+1 and all other scores stay unchanged. For independent uniform free bits, with X,Y independent Bin(n−3,1/2) and shared endpoint arc bit B, the condition is X−Y=1−2B. Thus for n≥3 the fraction passing the score filter is binom(2n−6,n−2)/4^(n−3), asymptotic 1/sqrt(π(n−3)). Passing the score filter does not certify actual isomorphism.

## Quadratic-exponential rarity

Let s be number of moved sites of a witness. The fixed-site condition implies s≥floor(n/2). The number of fixed unordered pairs is at most binom(n−s,2)+s/2 (pairs of fixed sites or transpositions). The other L≥s(2n−s−2)/2 pairs lie in orbits of size≥2, so there are at most binom(n,2)−L/2 free bits before imposing Hamilton path pins. Hence under uniform staircase bits the fraction for one witness is at most 2^(n−1−L/2); a union bound over all n! witnesses gives
Pr[F(T)≅T^op] ≤ 2^(−3n²/16+O(n log n)).
No assumption about random automorphism groups is used.

A complementary growing family exists at n=2m+1 with m even (n≡1 mod4). Move all even sites by one cycle of length m+1, fix all m odd sites. Each fixed site has two even neighbors. For each fixed site the incident moving-site orbit sees exactly two path-edge toggles; going from its left neighbor to right neighbor along π encounters the target toggle only, so the required opposite arc directions are consistent. No path edges join two even or two odd sites. Choose freely every odd-odd edge, and one direction per nonzero difference pair in the odd cycle of moving sites (m/2 choices of independent bits). The moving subboard is circulant, so all its pair constraints hold, and the pinned fixed-moving columns have exactly one solution. This gives precisely 2^(binom(m,2)+m/2) = 2^(m²/2) tilings for that witness. In particular on this subsequence the favorable fraction is at least 2^(−3n²/8+O(n)). The exponent gap is open. This construction is explicitly different from blue/self-flip, which asks F(T)≅T, not T^op.

Exact JavaScript census:
```js
function census(n){let pairs=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=pairs.length;pairs.push([i,j])}
let N=pairs.length,path=pairs.map(([i,j])=>j===i+1),non=pairs.map((_,i)=>i).filter(i=>!path[i]),bitidx=Array(N).fill(-1);non.forEach((e,k)=>bitidx[e]=k);let p=[],used=Array(n).fill(false),hist={},dim=-1,examples=[],masks=new Set(),sol=0;
function visit(){let nxt=pairs.map(([i,j])=>idx[p[i]][p[j]]),delta=pairs.map(([i,j],e)=>Number(p[i]>p[j])^Number(path[nxt[e]])),seen=Array(N).fill(false),free=[],base=0;for(let e=0;e<N;e++)if(!seen[e]){let orbit=[],cur=e,par=0,forced=-1;do{seen[cur]=true;orbit.push([cur,par]);if(path[cur]){if(forced>=0&&forced!==par)return;forced=par}par^=delta[cur];cur=nxt[cur]}while(cur!==e);if(par)return;let a=0,b=0;for(let [t,v]of orbit)if(!path[t]){a^=v<<bitidx[t];b^=1<<bitidx[t]}if(forced>=0){base^=a^(forced?b:0)}else{base^=a;free.push(b)}}let key=p.map((v,i)=>v===i?"f":"m").filter(x=>x==="m").length;hist[key]=(hist[key]||0)+1;sol++;if(free.length>dim){dim=free.length;examples=[[...p]];}else if(free.length===dim&&examples.length<5)examples.push([...p]);for(let b=0;b<1<<free.length;b++){let x=base;for(let j=0;j<free.length;j++)if(b>>j&1)x^=free[j];masks.add(x)}}
function rec(){if(p.length===n){visit();return}for(let i=0;i<n;i++)if(!used[i]){p.push(i);used[i]=true;rec();used[i]=false;p.pop()}}
rec();return {n,total:2**non.length,sol,supporthist:hist,dim,examples,count:masks.size}}

console.log([3,4,5,6,7,8,9].map(census));
```

Other archived statements now have separate receipts: [all-even blueself construction](https://github.com/eliottcassidy2000/each-problem/commit/ddfc6fa31e116d9ae45aeff694a92870823f79b5), [SF/SC census](https://github.com/eliottcassidy2000/each-problem/commit/0630a9147cd2890339d1a6e9005d8e3859ba70be), [SF asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/65d5591e606a718ab113d3d14027de45530cde7b). We do not re-assert mutual exclusivity at n≥8.

Three archive lenses: [knight per-edge tour parity](https://github.com/eliottcassidy2000/math/commit/0fba6c30eeeec05e4c6f3ec5002349c8f9fa1bc3) retains pair orbit parity; [crossed/nested path reversals](https://github.com/eliottcassidy2000/math/commit/7a5af608d5cf16657ebeb136dd3625fb074b6b31) distinguishes whether path positions actually participate; [affine permutation cube exceptional columns](https://github.com/eliottcassidy2000/math/commit/a807cf2c9f576ee4d5d87aa64948342ab816d483) similarly prices large permutation support as a separate register. [Euler's exceptional S5 packet stabilizer law](https://github.com/eliottcassidy2000/each-problem/commit/ea27a0b6c9162c36215edf559cded475d5d3f5ab) separates fixed and moving exterior sites; here the fixed sites must form a path-independent set.
