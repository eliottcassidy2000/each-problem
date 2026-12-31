# All-order mass-three Hamilton path tiling classification

Ramanujan supplied the strong-four-prefix reduction; Hadamard independently excluded the order-nine residual and identified the reflection-fixed pentagon tilings. Nemenyi reviewed the reduction and independently reproduced both exact finite censuses. [Mass-one/two predecessor](https://github.com/eliottcassidy2000/each-problem/commit/88e3a241c619318c3c340f620b5de2df63509870).

The unique strong tournament with t=H/|Aut|=3 is the regular cyclic pentagon R5. General t=3 tournaments have one R5 and singleton/triangle SCCs elsewhere. Thus unmerged class GF is z^5/(1-z-z^3)^2, and merged mass-three nodes occur only at n=5+2a, with c_a such nodes where c_a counts ordered compositions into 1 and 3. Every such node is a palindrome with R5 at its center.

## Proof
Strong components are ordered and path tiling masses multiply. In a strong T choose a Hamilton cycle (Camion, elementary proof in predecessor). Its Aut-orbit contributes e=n/|Stab(C)| path tilings because its stabilizer acts by cyclic rotations. If t=3 there is a cycle with e<=3 and rotation by e positions is an automorphism. Thus e divides n and m=n/e is odd (all tournament automorphisms have odd order). There are e cyclic regular shores of size m, the residue classes in cycle order modulo e.

Every strong tournament of order >=4 has a strong four-set: take a directed triangle. Any mixed contact supplies a strong four-set. Otherwise every outside vertex either dominates or is dominated by the triangle; strong connectivity forces an edge from a dominated to a dominating vertex, which with any triangle edge forms a strong directed four-cycle. The unique strong four-tournament is rigid and has five Hamilton path patterns (finite replay below).

If deleting the first three vertices of each path on a strong four-set leaves T strong, all five prefixes extend, using a Hamilton path on the remainder starting at the last prefix vertex (cut a Hamilton cycle there). Since the first four slot patterns differ, t>=5, contradiction.

When e=1, T is regular. For a vertex cut S splitting the remainder A->B, averaging outdegrees on A and indegrees on B gives |A|,|B|<=|S|, hence |S|>=ceil(n/3). For n>=11 the prefix deletion leaves T strong. When e=2 or 3 and m>=5, use a strong four-set in one regular shore. Delete three vertices, leaving that shore nonempty. All other shores remain regular and strong. Each surviving reduced-shore vertex has the incoming and outgoing original cycle-neighbor contacts to adjacent intact shores, hence the remaining graph is strong: for e=2 both directions go to the same intact shore; for e=3 the two intact shores are joined in the cyclic order and a reduced-shore vertex closes the reverse route. Again the prefix contradiction.

The only orders left are <=8 and order nine. At n=9 the cycle is invariant under rotation by 3 (including the e=1 case), so steps 2,3,4 each use three periodic bits, step1 is fixed; 512 masks exhaust the cases. Below are independent exact checks. The only strong mass3 is R5 at n=5; SCC multiplication and the mass-one result finish the proof. Converse reverses the component sequence and preserves all allowed component types. The central R5 is unique, hence the palindrome enumeration.

## Finite replay
```js
for(let n=3;n<=8;n++){
 let e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);
 let N=2**e.length,seenAll=new Uint8Array(N),classes=0,mins=Infinity,three=[];
 let A=Array.from({length:n},()=>Array(n).fill(0));
 for(let b=0;b<N;b++)if(!seenAll[b]){
  classes++;for(let i=0;i<n-1;i++)A[i][i+1]=1,A[i+1][i]=0;
  for(let k=0;k<e.length;k++){let [i,j]=e[k],v=b>>k&1;A[i][j]=v;A[j][i]=1-v}
  let seen=new Set();
  function go(p,m){if(p.length===n){let x=0;for(let k=0;k<e.length;k++){let [i,j]=e[k];if(A[p[i]][p[j]])x|=1<<k}seen.add(x);return}
   for(let j=0;j<n;j++)if(!(m>>j&1)&&(!p.length||A[p.at(-1)][j]))go([...p,j],m|1<<j)}
  go([],0);for(let x of seen){if(seenAll[x])throw Error("overlap");seenAll[x]=1}
  let reach=1,rev=1;
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach>>i&1)for(let j=0;j<n;j++)if(A[i][j])reach|=1<<j;
  for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(rev>>i&1)for(let j=0;j<n;j++)if(A[j][i])rev|=1<<j;
  if(reach===(1<<n)-1&&rev===(1<<n)-1){mins=Math.min(mins,seen.size);if(seen.size===3)three.push(b)}
 }
}
let min=Infinity,mins=[];
const n=9,e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);
for(let mask=0;mask<512;mask++){
 let A=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let d=1;d<=4;d++){let j=(i+d)%n,v=d===1?1:(mask>>((d-2)*3+i%3))&1;A[i][j]=v;A[j][i]=1-v}
 let seen=new Set;
 function go(p,b){if(p.length===n){let x=0;for(let k=0;k<e.length;k++){let [i,j]=e[k];if(A[p[i]][p[j]])x|=1<<k}seen.add(x);return}
  for(let j=0;j<n;j++)if(!(b>>j&1)&&A[p.at(-1)][j])go([...p,j],b|1<<j)}
 for(let i=0;i<3;i++)go([i],1<<i);
 let z=seen.size;if(z<min){min=z;mins=[mask]}else if(z===min)mins.push(mask);
}
if(min!==39||mins.length!==14)throw Error("residual");
```
Ordinary class counts n=3..8: 2,4,12,56,456,6880; total 7410. Strong minima: 1,5,3,9,9,17. Only n5 representative mask12 has t=3 (R5). For n9 min39 at masks 198,254,323,379,389,445,448,456,464,472,480,488,496,504. Starts 0,1,2 suffice by rotation by 3. Both independently reproduced. This is computer-assisted classification, not formal verification or a Chan–Pak proof.
