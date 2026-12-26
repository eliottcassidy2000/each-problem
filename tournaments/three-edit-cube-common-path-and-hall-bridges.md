# Three-edit cube check and an all-order Hall certificate for common paths

Follow the [two-edit square common-chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/80a8b3ed7cce2a9bb9eb7942abe288491ca16f9f). Having a nonneutral square is not needed for the following sufficient criterion; it uses literal witnesses. The unrestricted all-nonneutral three-edit cube is not settled.

Let F be any bank of unordered edited pairs in a tournament T, and let U be all their endpoints. A witness for pair ab is a vertex w outside U for which either a→w→b or b→w→a (using original arcs). If the bipartite witness graph from F to \(V\setminus U\) has a matching covering F, then one Hamilton path survives **every choice** of the edits.

Indeed orient each missing pair in the induced tournament on U in the direction given by its assigned outside bridge. Find one Hamilton path of that completion by ordinary insertion. Replace each traversed missing pair by its designated two-edge bridge. Assigned vertices are distinct and are outside U, so this is a simple directed path in the original graph with the F edges deleted. All remaining vertices are adjacent to everyone on the partial path and among themselves because every deleted edge has both endpoints in U. Extend by ordinary one-vertex insertion, never reintroducing an edited arc.

## A uniform random carrier with a fixed edit bank

Fix F independently of the uniformly oriented tournament T on n names. Put \(m=|F|\) and \(N=n-|U|\). If \(N\ge m+\lceil4\log_2 n\rceil\), the criterion holds with probability tending to one. In particular any fixed bank of \(m\le n/3-O(\log n)\) edits fits the guarantee.

Here is a proof that avoids independence assumptions between pair-witness events. Let \(r_0=\lfloor\sqrt N/2\rfloor\). With high probability each individual pair has at least \(N/3\) outside witnesses, by a binomial Chernoff bound and union over at most \(n^2\) pairs. For an edge subset \(F'\) of graphic rank r below \(r_0\), it has at most \(\binom{r+1}{2}<N/3\) edges for large N. To see the extremum, each connected component with rank a has at most \(\binom{a+1}{2}\) edges, and concentrating a fixed sum of ranks increases this bound. Thus every nonempty small-rank F' satisfies Hall.

For large rank, choose a forest of \(r_0\) edges from F'. An outside vertex failing to distinguish every edge of this forest has the same orientation to every vertex of each tree component. The probability is \(2^{-r_0}\), and these events for distinct outside vertices are independent. Take \(s=\lceil4\log_2 n\rceil\). A union bound over choices of that forest and s distinct outside vertices gives at most \(n^{2r_0+s}2^{-r_0s}=o(1)\); here \(N=\Omega(n)\) follows from \(|U|\le2m\le2N\). So each large-rank F' has fewer than s nonwitnesses and at least \(N-s+1\ge m\) witnesses. This establishes Hall for all subsets of the fixed bank. It is not a claim uniform over adaptively chosen edit banks after exposing T.

## All-nonneutral cube census through seven

A separate exact check takes one source representative per labeled relabeling orbit. Each triple of edited arcs is accepted for testing only if all twelve edges of its edit cube change the isomorphism class. For each such cube test the incomplete orientation after deleting the three named pairs by subset endpoint reachability.

|Order|Source classes|All-nonneutral cube tests|No common path|
|---|---:|---:|---:|
|3|2|0|0|
|4|4|0|0|
|5|12|288|0|
|6|56|14094|0|
|7|456|478940|0|

These counts retain each triple on the representative, so they do not claim to quotient marked triples by its automorphism group. For comparison, if neutral sides are allowed, two disjoint edits already have a four-vertex counterexample: T has outmasks [8,1,3,6] and the marked pairs are {0,3} and {1,2}. Neither edit alone kills all paths, but their joint deletion does, with five original paths and named counts 4,3,2 in inclusion–exclusion.

```js
function cubes(n){
const E=[],I=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){I[i][j]=I[j][i]=E.length;E.push([i,j]);}
const m=E.length, G=[];
for(let i=0;i<n-1;i++){const p=Array.from({length:n},(_,j)=>j);p[i]=i+1;p[i+1]=i;const idx=E.map(([a,b])=>I[p[a]][p[b]]), C=1<<I[i][i+1];let tab=[];for(let r=0;r<m;r+=8)tab.push(Array.from({length:256},(_,x)=>{let u=0;for(let j=0;j<8&&r+j<m;j++)if(x>>j&1)u|=1<<idx[r+j];return u;}));G.push([C,tab]);}
const lab=new Uint16Array(1<<m), reps=[];
for(let x=0;x<lab.length;x++)if(!lab[x]){reps.push(x);const id=reps.length,Q=[x];lab[x]=id;for(const p of Q)for(const [c,t]of G){let y=c;for(let j=0;j<t.length;j++)y^=t[j][p>>(8*j)&255];if(!lab[y]){lab[y]=id;Q.push(y);}}}
function out(s){const A=Array(n).fill(0);for(let i=0;i<m;i++){let[a,b]=E[i];if(!(s>>i&1))[a,b]=[b,a];A[a]|=1<<b;}return A;}
const full=(1<<n)-1,D=new Uint16Array(1<<n);
function has(A){D.fill(0);for(let i=0;i<n;i++)D[1<<i]=1<<i;for(let s=1;s<full;s++){let b=D[s];while(b){const u=b&-b,i=31-Math.clz32(u);b^=u;let z=A[i] & (~s);while(z){const v=z&-z;z^=v;D[s|v]|=v;}}}return !!D[full];}
let tested=0,dead=0,hit;
for(const s of reps){const A=out(s);for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++){const f=[1<<i,1<<j,1<<k],q=Array.from({length:8},(_,x)=>s^((x&1)?f[0]:0)^((x&2)?f[1]:0)^((x&4)?f[2]:0));let pass=true;for(let z=0;z<8;z++){for(let t=0;t<3;t++)if(!(z>>t&1)&&lab[q[z]]===lab[q[z^(1<<t)]]){pass=false;break;}if(!pass)break;}if(!pass)continue;tested++;const B=A.slice();for(let h of [i,j,k]){let [u,v]=E[h];B[u]&=~(1<<v);B[v]&=~(1<<u);}if(!has(B)){dead++;hit??={A,marks:[E[i],E[j],E[k]],classes:q.map(x=>lab[x])};}}}
return {n,reps:reps.length,tested,dead,hit};}
for(let n=3;n<=7;n++)console.log(cubes(n));
```
