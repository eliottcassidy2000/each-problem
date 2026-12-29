# Transfer 1261 — exact four-region return law and sharp labeled nontwin incidence

Source [Opus S244 staircase decomposition](https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043). Its four-region numerical pattern is an all-order exact consequence of relabel symmetry, not a recursive hypothesis.

Write N=binom(n,2), F=number of labeled directed transitions (T,e) such that T^e≅T. The archived F_arch=F/2 is the number of unordered labeled cube edges satisfying this, not edge orbits. A fixed unordered physical coordinate occurs in exactly F/N directed self-return transitions, since S_n acts transitively on unordered pairs and the self-return predicate is invariant. Split the coordinate grid using the two end labels: the apex has one coordinate, each end-exclusive region has n−2, and the overlap has binom(n−2,2). Consequently
(F_bottom,F_top,F_overlap,F_apex)=F_arch/N·(n−2,n−2,binom(n−2,2),1)
in the archive's unordered convention. This proves every region proportion at every order and explains why the overlap divided by F(n−2) is not a simple scaling.

**Sharp labeled asymptotic.** Let p_n be the chance that a specified physical pair coordinate of a uniform labeled n-tournament flips to an isomorphic tournament. Then
p_n=2^(−(n−2)) + (1+o(1))4(n−2)(n−3)·2^(−3n+6).
The first term is exact twin-pair probability. The second is the asymptotic nontwin sector, not a formula for every finite n.

Proof: a given pair is twins exactly when its two independent external rows match at all n−2 other vertices: probability 2^{−(n−2)}. It flips to an isomorphic board by transposing the twin labels. For the nontwin sector use the exact witness sum of [transfer 1258](https://github.com/eliottcassidy2000/each-problem/commit/036f0bdff44094ea46d9792c091467546bd24b85). A nontwin loop transition cannot have a witness permutation whose unique even cycle is a transposition, by the twin criterion. Each such labeled transition has at least one witness with even cycle length≥4. The total witnesses with d≥4, including possible twin witnesses with longer even cycles, is n!·(W_n−R_{n−1}). The previous proof establishes W_n−R_{n−1}~2·2^binom(n−3,2)/(n−4)!. Therefore the number of labeled nontwin transitions is at most (1+o(1))2·(n)_4·2^binom(n−3,2).

Matching lower bound: choose four labels and a labeled copy of the strong four-site tournament (24 choices since its automorphism group is trivial), and make them a module by inflating the distinguished root in any labeled prime quotient on n−3 sites. There are (1−o(1))2^binom(n−3,2) such quotient boards for any fixed root. Random quotient primeness follows from the module union bound as in transfer1258. For each output the strong four-site module is unique: equal-size distinct strong modules are disjoint, and another disjoint one would project to a proper module of the prime quotient. Thus these labeled choices count distinct output boards. Each has two nontwin diagonal return flips inside its strong four-cycle. The lower count is therefore (1−o(1))2·binom(n,4)·24·2^binom(n−3,2), matching the upper count. Divide by N·2^N. Since binom(n−3,2)−N=−3n+6 and 2(n)_4/N=4(n−2)(n−3), the claimed second term follows exactly. This also shows the nontwin incidence conditioned on its rare event is carried with asymptotic probability one by the prime-quotient four-module construction.

## Exact finite replay
(n,F directed,twin directed,nontwin directed, archived apex,bottom,overlap [half of directed], leading nontwin predicted count before taking limit)
3, 12, 12, 0, 2, 2, 0, 0
4, 144, 96, 48, 12, 24, 12, 48
5, 1760, 1280, 480, 88, 264, 264, 480
6, 37920, 30720, 7200, 1264, 5056, 7584, 5760
The entries n=3..6 reproduce the archived four pieces exactly. n=6 nontwin count 7200 vs leading 5760 illustrates why an asymptotic term must not be called an exact finite count.
```js
function census(n){
const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);const N=pairs.length,L=1<<N,F=L-1;
const ix=Array.from({length:n},()=>Array(n));pairs.forEach(([i,j],k)=>{ix[i][j]=ix[j][i]=k});
const perms=[];for(let r=0;r<n-1;r++){let p=Array.from({length:n},(_,i)=>i);[p[r],p[r+1]]=[p[r+1],p[r]];perms.push(p)}
const trans=perms.map(p=>pairs.map(([i,j])=>[ix[p[i]][p[j]],p[i]>p[j]]));
function relabel(x,t){let y=0;for(let k=0;k<N;k++)if(((x>>t[k][0])&1)^t[k][1])y|=1<<k;return y}
const ids=new Int32Array(L).fill(-1),reps=[];for(let x=0;x<L;x++)if(ids[x]<0){const c=reps.length;reps.push(x);ids[x]=c;const Q=[x];for(let i=0;i<Q.length;i++)for(const t of trans){let y=relabel(Q[i],t);if(ids[y]<0){ids[y]=c;Q.push(y)}}}
const cv=reps.map(x=>ids[F^x]);const V=reps.length,merge=cv.map((y,i)=>Math.min(y,i));const G=Array.from({length:V},()=>new Set());for(let i=0;i<V;i++)for(let k=0;k<N;k++){const j=ids[reps[i]^(1<<k)];if(i!==j)G[i].add(j)}
let sz=new Uint32Array(V);for(let i of ids)sz[i]++;let Loop=0,Twin=0;for(let i=0;i<V;i++){let x=reps[i];for(let k=0;k<N;k++){let y=x^(1<<k);if(ids[y]===i)Loop+=sz[i];let [a,b]=pairs[k],twin=true;function beat(u,v){return (((x>>ix[u][v])&1)=== +(u<v))}for(let c=0;c<n;c++)if(c!==a&&c!==b&&beat(a,c)!==beat(b,c))twin=false;if(twin){if(ids[y]!==i)throw Error("twin");Twin+=sz[i]}}}return {n,F:Loop,Twin,nontwin:Loop-Twin,apex:Loop/N,bottom:(n-2)*Loop/N,overlap:(n-2)*(n-3)/2*Loop/N,leading:2*24*fac4(n)*2**((n-3)*(n-4)/2)};function fac4(n){return n*(n-1)*(n-2)*(n-3)/24}}
for(let n=3;n<=6;n++)console.log(census(n));
```

Archive lenses: [exact two-scale shared blocker](https://github.com/eliottcassidy2000/math/commit/c238539acd3b9e51dfb0ce318427656e346db3f9) distinguishes an exact fixed relation from its asymptotic error; [fragmentation count proof audit](https://github.com/eliottcassidy2000/math/commit/30c57d6c077b0686c6129db33de6a70b2c984bec) retains literal pieces; [near-graph circular indifference](https://github.com/eliottcassidy2000/math/commit/5131f15b53596803f90b6995e3487bbdabfbb225) separates graph adjacency from a physical membership predicate. This extends [Gauss's sparse inflation and recoverable module](https://github.com/eliottcassidy2000/proven-conjectures/commit/6ed9209706ff41a7fd36d08c2eab1e3d7f11add6) using a four-site module rather than three.

Scope: labeled incidence asymptotic and exact geometric partition; simple graph parallel corrections remain distinct, no general Chan–Pak proof.
