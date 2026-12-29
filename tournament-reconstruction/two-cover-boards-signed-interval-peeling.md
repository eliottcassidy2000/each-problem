# Signed interval peeling counts two-cover determinant-zero boards without overcount

Fix the named Hamilton cycle π=(0,1,…,n−1). The [exchange length theorem](https://github.com/eliottcassidy2000/each-problem/commit/f85352beb59ed5b9e06c39b3826b9ae6a5d835a6) says that in a strong board with permanent 2 and determinant 0 there is only one Hamilton cycle and the alternative is a transposition of successor assignments at a unique unordered row pair S={a,b}. Both cyclic distances between a and b must be at least 3. For each candidate S require the n matched arcs and the two exchange arcs. Contract S to one vertex in the exchange digraph and suppress loops. The desired condition is now exactly acyclicity; the two forced arcs give the only possible internal cycle.

The indicator of acyclicity on m named digraph vertices is a signed sum over ordered partitions into nonempty independent blocks, with all arcs going from later to earlier blocks. A partition with d blocks has weight (−1)^(m−d). Indeed choose any nonempty subset B of current sinks for the first block, give it factor (−1)^(|B|−1), and recurse. For an acyclic graph each residue is acyclic and the sum over nonempty subsets of the sink set is one by the binomial theorem. For a cyclic graph no sequence of sink deletions can remove the directed cycle. This is why multiple topological orders do not overcount.

Every removed union in the uncontracted board is a terminal SCC union in the acyclic case; more generally for any valid partition it has no outgoing exchange edge. By the cyclic interval lemma in the cited classification, any nonempty proper such union is a single interval of the named π-order. So enumerate chains of cyclic intervals, increasing on either end, never splitting S; jumps represent a whole tie block and the last interval is the entire circle. If a physical edge i→j is not one of the required arcs, it is permitted iff i=π⁻¹(j), or both rows i and π⁻¹(j) lie in S, or layer(i)>layer(π⁻¹(j)). Keep the required-arc constraints even when the opposite direction also passes this formula. Since each unordered physical edge is otherwise independent, a chain contributes zero if some edge has no allowed orientation and contributes 2^(number of edges allowing both) otherwise, with its signed weight. Summing over S counts each board exactly once.

This yields the marked counts **6, 28, 112, 378, 1190, 3542** for n=6,…,11; first three match the exhaustive marked census. Dividing by n and multiplying by n! recovers the count on an unrestricted labeled set (equivalently multiply by (n−1)!), because every qualifying board has exactly one Hamilton cycle. This is an exact signed enumeration, not yet a closed form or asymptotic.

```js
function solve(n){
let total=0,chains=0, by={};
const p=i=>(i+n-1)%n, next=i=>(i+1)%n;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
 if(b-a<3||n-(b-a)<3)continue;
 const S=x=>x===a||x===b;
 const T=Array(n).fill(-1);
 let result=0;
 const F=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)F[i][next(i)]=1;F[a][next(b)]=1;F[b][next(a)]=1;
 function check(){
  let free=0;
  const allowed=(i,j)=>{const k=p(j);return i===k||(S(i)&&S(k))||T[i]>T[k];};
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   const u=allowed(i,j)&&!F[j][i],v=allowed(j,i)&&!F[i][j];if(!u&&!v)return 0;
   free+=u&&v;
  }
  return 2**free;
 }
 function add(start,len,depth,ns){
  if(len===n){chains++;result+=((n-1-depth)%2?-1:1)*check();return;}
  function pick(i,d,append){
   const B=[];let h=0;
   for(let j=0;j<d;j++){const x=(i+j)%n;if(T[x]<0){B.push(x);if(S(x))h++;}}
   if(h===1)return;
   for(const x of B)T[x]=depth;
   append();
   for(const x of B)T[x]=-1;
  }
  pick(0,n,()=>add(0,n,depth+1,true));
  if(!len){for(let u=0;u<n;u++)for(let d=1;d<n;d++)pick(u,d,()=>add(u,d,depth+1,true));}
  else for(let l=0;l<n-len;l++)for(let r=0;r<n-len-l;r++)if(l+r){const u=(start-l+n)%n,d=len+l+r;pick(u,d,()=>add(u,d,depth+1,true));}
 }
 add(0,0,0,true);total+=result;by[b-a]=result;
}
return {n,total,chains,by};
}
for(let n=6;n<=11;n++) console.log(solve(n));
```

Archive parallels: [order rather than scalar defect](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26870-L26877), [aggregate spectrum misses the named incidence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51428-L51435), and [endpoint-owner cuts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72560-L72567). Exchange SCCs are not physical tournament SCCs.
