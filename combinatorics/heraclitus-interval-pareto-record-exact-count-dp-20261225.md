# Exact uncertainty budget for an ordered Pareto-record frontier

Read [crypto-notes map.md L101–180](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L101-L180): evidence conventions, measured versus estimated costs, comparison staircase and following cases. Next L181. We use only its abstract cost-frontier idea; no cryptographic implementation, attacks, protocol design or security claim.

Suppose n named items are ordered by a strict first criterion (smaller rank is better). Their second criterion is a freely chosen real cost x_i in an independent closed interval [L_i,U_i], all finite. An item is on the Pareto frontier iff its cost is a strict lower record, x_i<min_{j<i}x_j (ties favor earlier item). The first item is always a record. We determine every achievable number of records, even when neither the costs nor the record positions are known.

## Exact feasibility of a specified record list

Write s_1=1<s_2<…<s_k, and s_(k+1)=n+1. For a proposed record w_j=x_(s_j), all subsequent nonrecords up to the next mark must be ≥w_j. This can be achieved by choosing them at their upper bounds iff
    L_(s_j)≤w_j≤B_j=min_(s_j≤i<s_(j+1)) U_i.
The list is feasible exactly when L_(s_j)≤B_j for every j and B_j>L_(s_q) for all q>j. Necessity follows from strict descent. For sufficiency, choose a sufficiently small positive ε so all positive comparisons B_j−L_(s_q) exceed kε and set
    w_j=max_(q≥j)(L_(s_q)+(q−j)ε).
All bounds hold and w_j≥w_(j+1)+ε. Thus tied endpoints are not silently treated as strictly ordered.

## Cubic dynamic program, exact count set

Represent an infinitesimal value as a pair (a,b) meaning a+bε, with lexicographic order. A single common ε can realize all lexicographic comparisons with the finitely many original endpoints and b≤n. Let D(i,k) be the least possible value (in this symbolic ordering) of the first record at i among suffixes with precisely k records including i, or empty if impossible. This is a sufficient state: earlier items impose only an upper bound on the first subsequent record and require their own record to be strictly larger. The recurrence is
    D(i,1)=(L_i,0) if L_i≤min_(i≤z≤n) U_z,
    D(i,k)=min over j>i of max((L_i,0), D(j,k−1)+ε)
with an entry eligible iff D(j,k−1) is nonempty and the candidate is ≤(min_(i≤z<j)U_z,0). Induction proves exactness: all choices of the next record are searched; for a fixed choice taking its least symbolic feasible cost is best for all earlier constraints. The least preceding record is obtained by adding ONE ε when needed. This chooses minimum over the symbolic family, not a possibly unattained ordinary-real infimum; take any sufficiently small common ε at the end. A backpointer to the chosen j yields an explicit witness and all nonrecords can be filled at their U_i. Precompute interval minima in O(n²), then O(n³) time, O(n²) storage. Possible record counts are precisely the nonempty D(1,k).

The naive rule “avoid an optional new record now, otherwise choose its lowest cost” does not minimize the number of records: [10,10],[0,20],[5,5],[4,4] yields three under that rule, but deliberately taking cost0 at the second item produces only two. All possible record counts in this example are 2,3,4.

## Exact replay
```js
let opts=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]],checks=0;
let le=(a,b)=>a[0]<b[0]||a[0]===b[0]&&a[1]<=b[1],better=(a,b)=>!b||le(a,b);
function dp(A){
 let n=A.length,D=Array.from({length:n},()=>Array(n+1).fill(null));
 let cap=(a,b)=>Math.min(...A.slice(a,b).map(x=>x[1]));
 for(let i=n-1;i>=0;i--){
  if(A[i][0]<=cap(i,n))D[i][1]=[A[i][0],0];
  for(let k=2;k<=n-i;k++)for(let j=i+1;j<n;j++)if(D[j][k-1]){
   let p=D[j][k-1],q=[p[0],p[1]+1],v=le(q,[A[i][0],0])?[A[i][0],0]:q;
   if(le(v,[cap(i,j),0])&&better(v,D[i][k]))D[i][k]=v
  }
 }
 return D[0].map((x,i)=>x?i:0).filter(Boolean)
}
function brute(A){
 let n=A.length,out=new Set();
 for(let s=1;s<1<<n;s+=2){let ids=Array.from({length:n},(_,i)=>i).filter(i=>s>>i&1),ok=true;
  for(let k=0;k<ids.length;k++){let i=ids[k],j=ids[k+1]??n,U=Math.min(...A.slice(i,j).map(x=>x[1]));
   if(A[i][0]>U||ids.slice(k+1).some(v=>A[v][0]>=U)){ok=false;break}}
  if(ok)out.add(ids.length)
 }
 return [...out].sort((a,b)=>a-b)
}
for(let n=1;n<=6;n++){let A=[];function f(){if(A.length===n){if(dp(A).join()!==brute(A).join())throw Error("mismatch");checks++;return}for(let x of opts){A.push(x);f();A.pop()}}f()}
if(checks!==55986||dp([[10,10],[0,20],[5,5],[4,4]]).join()!=="2,3,4")throw Error("replay");
```
The code uses a direct cap scan for simplicity; the proof's cubic bound uses precomputed minima. 55,986 exact interval banks checked against every record-list mask. Three lenses: Euler's [Pareto seam spine](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/euler-seam-pareto-spine-linear-tree.md) keeps the actual decreasing chain instead of a cloud of incomparable records; [Ferrers greedy decoder](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/gilbreath-batch-ferrers-greedy-decoder-and-extrema.md) illustrates exact lexicographic tie resolution; [wild Frobenius record spectrum](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/euler-wild-frobenius-record-spectrum-asymptotic.md) keeps marked record order rather than just its cardinal. This is a generic mathematical interval-frontier model; it does not evaluate any of the source's concrete designs or security assumptions.
