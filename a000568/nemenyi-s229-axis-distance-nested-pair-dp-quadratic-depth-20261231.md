# S229 transfer: exact principal-axis edit compiler and quadratic perpendicular depth

Primary source [S229 perpendicular black analysis](https://github.com/eliottcassidy2000/math/commit/f83a4ea25a7a4171bdb760b80309778974e73230), actual script, output and archived message read. It measures combined flip-graph BFS distance from the greedy SC axis. The claimed maximum depth “n-2” extrapolates 1,1,2,4,6 at n=4,...,8; actual growth is quadratic. Blue doesn't approach a complete graph in global density, and the archival “always upward” summary contradicts its own below-axis counts. We address literal combined distance, not a Euclidean drawing or black-only connectedness.

## 1. Named distance equals nested-pair edit distance

By [reviewed S223](https://github.com/eliottcassidy2000/proven-conjectures/commit/716269913ade4665d03623901bd3778476ca87a5) the axis consists of the central C_j inside n vertices with equal padding, j the parity-compatible orders through n. C_(j+2) wraps C_j by a->C_j->b and b->a. Thus every axis point is at most m=floor((n-1)/2) physical flips from the transitive class.

Combined merged distance is minimum Hamming distance between labeled representatives (allow isomorphism and converse): one direction follows by flipping differing arcs; the other lifts a quotient path successively to the common labeled cube, choosing the next representative in the appropriate orbit by the group action. For the axis every template is self-converse, so an ordinary representative relabeling suffices. If F(T) is minimum feedback arc deletion/reversal count to a transitive order and D(T) distance from the axis, triangle inequality gives the sharp uniform comparison

    F(T)-m <= D(T) <= F(T).

Both bounds are sharp. At the transitive point both are zero. At full C_n, all m reversed antipodal arcs make directed triangles with a common single central vertex; these triangles are EDGE-disjoint, since each uses its own two outer vertices and their own arcs to the center. Every transitive order must reverse one arc per triangle, hence F(C_n)=m and D(C_n)=0. This distinguishes pair flips from a shared vertex bottleneck.

## 2. Exact O(n²2^n) compiler, no global metagraph enumeration needed

For a named subset S let C(S) be minimum distance from T[S] to the unpadded wrapped core and A(S) be minimum distance to its full centered axis. Set C=A=0 for |S|<=2. For distinct ordered endpoints a,b in S put R=S minus {a,b}, and let inter(a,b;R) count errors on demanded a->R->b (actual arcs from R to a or b to R). Let e=1_{a->b in T}. Then

 C(S)=min_{a != b} [ inter+e+C(R) ],
 A(S)=min( C(S), min_{a != b}[ inter+1-e+A(R)] ).

The first wraps the entire remaining core; the second either starts the core at once or removes an outer transitive padding pair. Induction is exact because a realization's outer pair is intrinsic to its representation, and all edges touching that pair are paid once before recursion. Each remaining choice is freely relabeled, not assigned the founder's old labels. The ordinary transitive distance has its familiar minimum-last-site recurrence, F(S)=min_{v in S}[F(S-v)+outdeg_{S-v}(v)]. Subset cardinality order computes all three in O(n²2^n) time and O(2^n) memory.

Independent exact ordinary generation and quotient: exclude SC and keep one of each converse pair. The following recovered the archived distribution through n=8, including max depth 6 and mean 12433/3352:
```json
[{"n":2,"N":0,"sum":0,"sumT":0,"max":0,"delta":0,"hist":{}},{"n":3,"N":0,"sum":0,"sumT":0,"max":0,"delta":0,"hist":{}},{"n":4,"N":1,"sum":1,"sumT":1,"max":1,"delta":0,"hist":{"1":1}},{"n":5,"N":2,"sum":2,"sumT":2,"max":1,"delta":0,"hist":{"1":2}},{"n":6,"N":22,"sum":33,"sumT":50,"max":2,"delta":2,"hist":{"1":11,"2":11}},{"n":7,"N":184,"sum":514,"sumT":625,"max":4,"delta":3,"hist":{"1":12,"2":48,"3":90,"4":34}},{"n":8,"N":3352,"sum":12433,"sumT":16887,"max":6,"delta":3,"hist":{"1":35,"2":262,"3":944,"4":1517,"5":590,"6":4}}]
```
This verifies the DP against the old whole-metagraph BFS, a different access model.

## 3. Sharp order of the maximum and mean depth

Let M=binom(n,2). Write S(T)=max over vertex orders of signed forward-minus-backward arcs; F(T)=(M-S(T))/2. We prove elementary absolute constants c,C>0 with

    M/2-C n^(3/2) <= D(T) <= M/2-c n^(3/2)

for a uniformly random labeled tournament with probability 1-exp(-Omega(n)) (and the upper bound for EVERY tournament). Consequently BOTH the maximum perpendicular distance, even restricted to non-SC classes, and the mean over uniform merged non-SC classes are M/2-Theta(n^(3/2)); typical depth has this same two-sided scale. The maximum is not O(n).

### Lower bound on S for every tournament

Choose a random subset U by independent fair inclusion. For each vertex v outside U let D_v be its signed out-minus-in score against U. Put L before U when D_v>=0, R after U otherwise. Contributions on the U-to-(L union R) cross arcs sum to Q=sum_{v notin U}|D_v|. Let W be signed contribution on L-to-R edges in that order. If W>=-Q/2, order L,U,R with each group internally chosen to have nonnegative imbalance (any linear order or its reverse suffices). Its score is >=Q/2. If W<-Q/2, put R before L and U either first or last, choosing the better of those two positions, making the contribution between U and the other groups nonnegative. Internal ordering within groups costs nothing negative; score is >=-W>Q/2. Thus S(T)>=Q/2 for every split.

For fixed v conditional on v outside U, D_v is half its fixed total signed score plus half a sum of n-1 independent fair signs, by writing inclusion indicators as (1+epsilon)/2. Symmetry and convexity of absolute value imply E|D_v|>= half the mean absolute centered sign sum. For a sum Y of n-1 signs, E|Y|>= (E Y²)^(3/2)/(E Y^4)^(1/2)>=sqrt((n-1)/3) by Hölder and the fourth moment. Averaging over the split yields E Q>=n sqrt(n-1)/(4 sqrt3). Therefore S(T)>=n sqrt(n-1)/(8 sqrt3), universally. This is enough for the deterministic upper distance bound D<=F.

### Upper bound on S for a random tournament without a sqrt(log n) loss

For any ordering, recursively divide the ordered vertex sequence into two nearly equal contiguous halves until singleton leaves. Every arc contribution is charged to the unique level j at which its endpoints separate into different children of their common block; j=0,...,ceil(log2 n)-1. The level-j score for any fixed such assignment is a sum of independent centered fair signs over at most n ceil(n/2^j)/4 <=n²/2^(j+1) arcs. There are at most (2^(j+1))^n assignments of the vertices to the named ordered child blocks (pad unused labels), independently of how the order continues inside children.

For t_j=3 n^(3/2) sqrt((j+1)/2^j), Hoeffding and the union bound show the probability that ANY assignment at this level has score >t_j is <=exp(-c_0 n(j+1)), because t_j²/(2 N_j)>=9n(j+1) while log of the assignment count is at most n(j+1)log 2. A union bound over levels has total exp(-Omega(n)). On its complement every order's total score is at most sum_j t_j=O(n^(3/2)), since the geometric series with sqrt(j+1) converges. This proves S(T)=Theta(n^(3/2)) with high probability using an explicit multiscale partition rather than the weaker union bound over n! orders.

Now D>=F-m, and m=O(n) is lower order. This gives the high-probability lower bound. Uniform merged class law agrees in TV up to 2^(-Omega(n)) with pushforward from uniform labeled boards, by [S226 automorphism rarity at p=0](https://github.com/eliottcassidy2000/each-problem/commit/c0e3887e17e6f4c82704da1406ac354c6ca8de00); conditioning on NS changes negligible mass. The distance is bounded by M, so the mean estimates transfer. Existence of a labeled NS board satisfying the lower bound gives the maximum lower bound; deterministic upper applies to all. Finally distance, as a minimum of unit-Lipschitz Hamming distances, is itself 1-Lipschitz in each arc; bounded differences shows concentration around its own labeled mean on scale O(n), or O(n sqrt(log n)) with polynomially small exceptional probability. No assertion about the exact n^(3/2) constant.

## Replay

```js
const pop=new Uint8Array(512);for(let i=1;i<512;i++)pop[i]=pop[i&(i-1)]+1;
const low=new Int8Array(512);for(let i=1;i<512;i++)low[i]=31-Math.clz32(i&-i);
function canon(rows,n){
 const g=new Int16Array(n);for(let i=0;i<n;i++)g[pop[rows[i]]]|=1<<i;let cells=[];for(let x of g)if(x)cells.push(x);
 function solve(g){
   for(;;){
    if(g.length===n){let k=0;for(let i=0;i<n;i++){let u=low[g[i]];for(let j=i+1;j<n;j++)k=k*2+((rows[u]&g[j])?1:0);}return k;}
    const gg=[];let split=false;
    for(let cell of g){
      if(!(cell&(cell-1))){gg.push(cell);continue;}
      const groups=new Map();for(let z=cell;z;z&=z-1){let v=low[z],s=0;for(let c of g)s=s*10+pop[rows[v]&c];groups.set(s,(groups.get(s)||0)|(1<<v));}
      if(groups.size>1){split=true;for(let s of [...groups.keys()].sort((a,b)=>a-b))gg.push(groups.get(s));}else gg.push(cell);
    }
    g=gg;if(!split)break;
   }
   let i=g.findIndex(c=>c&(c-1)),cell=g[i],best=Infinity;
   for(let z=cell;z;z&=z-1){let v=z&-z;let h=[...g.slice(0,i),v,cell^v,...g.slice(i+1)];let k=solve(h);if(k<best)best=k;}
   return best;
 }
 return solve(cells)
}
function decode(k,n){let r=new Int16Array(n);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(k%2)r[i]|=1<<j;else r[j]|=1<<i;k=Math.floor(k/2);}return r}
function grow(prev,n){let out=new Set(),attempts=0;for(let k of prev){let r=decode(k,n-1);for(let b=0;b<(1<<(n-1));b++){let s=pop[b],ok=true;for(let i=0;i<n-1;i++)if(pop[r[i]]+((b>>i&1)?0:1)<s){ok=false;break;}if(!ok)continue;let rows=new Int16Array(n);for(let i=0;i<n-1;i++)rows[i]=r[i]|((b>>i&1)?0:1<<(n-1));rows[n-1]=b;out.add(canon(rows,n));attempts++;}}return {keys:[...out],attempts};}
function edges(keys,n,start=0,end=keys.length){let sum=0,loops=0,rawloops=0,degreeHist=Array(n*(n-1)/2+1).fill(0);const mp=new Map(keys.map((k,i)=>[k,i]));for(let ci=start;ci<end;ci++){let r=decode(keys[ci],n),adj=new Set();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r[i]^=1<<j;r[j]^=1<<i;let q=canon(r,n),id=mp.get(q);if(id===undefined)throw Error("not found");if(id===ci)rawloops++;adj.add(id);r[i]^=1<<j;r[j]^=1<<i;}if(adj.delete(ci))loops++;sum+=adj.size;degreeHist[adj.size]++;}return {start,end,sum,loops,rawloops,degreeHist}}


function H(A,n){let N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++){let off=S*n;for(let p=S;p;p&=p-1){let i=low[p],h=dp[off+i];if(h)for(let q=A[i]&~S;q;q&=q-1){let j=low[q];dp[off+(1<<j)*n+j]+=h}}}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h}

function distances(rows){
 const n=rows.length,N=1<<n,F=N-1,pop=new Uint8Array(N),lsb=new Int8Array(N);for(let s=1;s<N;s++){pop[s]=pop[s&(s-1)]+1;lsb[s]=31-Math.clz32(s&-s)};let incoming=rows.map((r,i)=>F^r^(1<<i));
 let A=new Int16Array(N),C=new Int16Array(N),D=new Int16Array(N);for(let s=1;s<N;s++){
  let sz=pop[s],f=32000,c=32000,a=32000;if(sz<=2)continue;
  for(let x=s;x;x&=x-1){let u=lsb[x],ux=1<<u,t=s^ux;f=Math.min(f,D[t]+pop[rows[u]&t]);
   for(let y=t;y;y&=y-1){let v=lsb[y],vx=1<<v,R=t^vx;let inter=pop[incoming[u]&R]+pop[rows[v]&R],uv=(rows[u]&vx)?1:0;
   c=Math.min(c,inter+uv+C[R]);a=Math.min(a,inter+1-uv+A[R]);
   }}
  D[s]=f;C[s]=c;A[s]=Math.min(c,a);
 }
 return {axis:A[F],trans:D[F],core:C[F]}
}

let keys=[0],out=[];for(let n=2;n<=8;n++){keys=grow(keys,n).keys;let F=(1<<n)-1,N=0,sum=0,sumT=0,max=0,delta=0,hist={};for(let k of keys){let a=decode(k,n),c=canon(a.map((r,i)=>F^r^(1<<i)),n);if(c<=k)continue;let d=distances([...a]);sum+=d.axis;sumT+=d.trans;N++;max=Math.max(max,d.axis);delta=Math.max(delta,d.trans-d.axis);hist[d.axis]=(hist[d.axis]||0)+1;}out.push({n,N,sum,sumT,max,delta,hist})}
console.log(out)

```

The axis-local rib imbalance is an independent issue; the present distance theorem does not determine upward versus downward black edge counts. No global H maximum, Chan–Pak, or Collatz conclusion.
