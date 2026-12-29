# Six-deck restores joint path/cycle/score reconstruction up to converse at order eight

Follow-up to [Heraclitus's five-deck collisions](https://app.slack.com/archives/C0CR5PHT4LR/p1798583189358169), and [four-deck confirmation](https://github.com/eliottcassidy2000/each-problem/commit/4024b771ecfaefa499a315f680f13f9db7d58a0d).

Exact finite theorem: for two eight-vertex tournaments, equality of the full simple-path and directed simple-cycle vectors, sorted score list and full induced isomorphism SIX-deck forces isomorphism or converse isomorphism. In particular this data determines distinct-vertex path homology over every coefficient ring, since reversing each path gives a chain isomorphism to the converse after multiplying its p-boundary sign by (-1)^p as needed: reverse sends boundary to (-1)^p times the reversed boundary, so the chain map is (-1)^(p(p+1)/2) times reversal. It preserves allowed and forbidden paths.

Enumeration by one-vertex augmentation and canonicalization gives class counts at orders 1..8: 1,1,2,4,12,56,456,6880. Grouping by joint path/cycle signatures and sorted scores leaves 2334 classes in nonsingleton groups. Computing their 6-decks (memoized exact canon on 4055 distinct induced labeled masks) leaves EXACTLY two nonsingleton groups, four boards total:
- masks 17387748,17118433: path (8,28,96,270,608,1028,1148,645), cycles (20,42,76,110,98,49). Converse isomorphism p=[7,5,6,4,2,3,0,1].
- masks 8541409,21311720: path (8,28,96,270,612,1032,1140,633), cycles (20,42,78,113,96,48). Converse isomorphism p=[4,6,7,5,1,2,3,0].

The permutations take the first named board to the transpose of the second. Both are exact, hence no homology rank or torsion inference relies on modular rank. This is an order-eight result, not an all-order deck-reconstruction theorem.

## Complete dependency-free replay (JavaScript)
```js
function adj(n,m){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>>k++)&1;A[j][i]=1-A[i][j]}return A}
function canon(A){let n=A.length;const groups={};for(let i=0;i<n;i++){let d=A[i].reduce((a,b)=>a+b);(groups[d]??=[]).push(i)}let G=Object.keys(groups).sort((a,b)=>+a-+b).map(d=>groups[d]);let best=Infinity,p=[];function recGroup(g){if(g===G.length){let m=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)m+=A[p[i]][p[j]]*2**k++;best=Math.min(best,m);return}const v=G[g];function perm(mask){if(mask===(1<<v.length)-1){recGroup(g+1);return}for(let i=0;i<v.length;i++)if(!(mask>>i&1)){p.push(v[i]);perm(mask|1<<i);p.pop()}}perm(0)}recGroup(0);return best}
function sig(A){let n=A.length,paths=Array(n).fill(0),cyc=Array(n).fill(0);function dfs(root,last,mask,k){paths[k-1]++;if(k>=3&&A[last][root])cyc[k-1]++;for(let j=0;j<n;j++)if(!(mask>>j&1)&&A[last][j])dfs(root,j,mask|1<<j,k+1)}for(let i=0;i<n;i++)dfs(i,i,1<<i,1);return paths.join(",")+"|"+cyc.slice(2).map((v,i)=>v/(i+3)).join(",")+"|"+A.map(r=>r.reduce((a,b)=>a+b)).sort().join(",")}
let reps=[0];for(let n=2;n<=8;n++){let s=new Set();for(const m of reps){let A=adj(n-1,m);for(let bits=0;bits<2**(n-1);bits++){let B=A.map((r,i)=>r.concat(bits>>i&1));B.push(Array.from({length:n-1},(_,i)=>1-(bits>>i&1)).concat(0));s.add(canon(B))}}reps=[...s];console.log(n,reps.length)}
let memo=new Map;function deck(A,k){let n=A.length,out=[];for(let b=1;b<(1<<n);b++){let S=Array.from({length:n},(_,i)=>i).filter(i=>b>>i&1);if(S.length!==k)continue;let B=S.map(i=>S.map(j=>A[i][j]));let m=0,e=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)m+=B[i][j]*2**e++;if(!memo.has(m))memo.set(m,canon(B));out.push(memo.get(m))}return out.sort((a,b)=>a-b).join(",")}
let G=new Map;for(let m of reps){let s=sig(adj(8,m));if(!G.has(s))G.set(s,[]);G.get(s).push(m)}
let checked=0,groups=[];for(let V of G.values())if(V.length>1){let F=new Map;for(let m of V){let k=deck(adj(8,m),6);if(!F.has(k))F.set(k,[]);F.get(k).push(m);checked++}for(let V2 of F.values())if(V2.length>1)groups.push(V2)}
console.log(checked,groups,memo.size)
for(let [a,b,p] of [[17387748,17118433,[7,5,6,4,2,3,0,1]],[8541409,21311720,[4,6,7,5,1,2,3,0]]]){let A=adj(8,a),B=adj(8,b);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(A[i][j]!==B[p[j]][p[i]])throw Error("not converse")}
```
All bit masks fit in 28 bits; path counts and cycle counts fit ordinary exact integer range; every canonical form sorts by degree and enumerates all permutations within each degree group. Universal enumeration is by deleting the last vertex then considering all possible arcs to it. The converse permutations are a direct exact certificate.

The next step must increase order or weaken the register; there is no hidden order-eight six-deck/H3 witness with the other invariants fixed.
