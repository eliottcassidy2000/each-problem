# Transfer 230–232: complete five-point decks tie, but the sixth card can read the defect

Archive readings: [S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) separates two coefficients by evaluation; [S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) keeps the Eisenstein observable separate from an integer specialization; [S64](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates finite value gaps from residue constraints. Here the two coefficients have actual physical deck readers, rather than arithmetic proxies.

At order five, exactly six of the twelve isomorphism types contribute to the [five-site coefficient](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1). With the least forward-edge bitmask under relabeling as the type name:

    type mask   8  10  12  40  41  76
    weight    24  12  48  42  36  90

The two three-triangle types even have the same sorted score string 11233, so scores and triangle count do not determine this local coefficient. The entire five-deck, not merely its weighted sum, agrees on each of the [order-15](https://github.com/eliottcassidy2000/each-problem/commit/1dd222489d040f30a5520fa6ccafc3bc259a5153) and [order-33](https://github.com/eliottcassidy2000/math/commit/e6c60773d9d813b74b9273ddbb3f5b169cd94029) pairs. At size six, their deck differences are supported on 25 and 23 types respectively. Even the number of transitive six-cards separates the order-33 pair, by 33; the order-15 pair ties there.

The conclusion persists at **every odd common inflation factor**. Matching induced k-decks of same-order bases implies matching all smaller decks by double counting. For an inflated k-card, partition its vertices by original fiber. First choose the induced base card on the nonempty fibers, then distribute the sizes of the fiber subsets and choose each induced fiber subtournament. Counting over isomorphism types of the base cards with the same common fiber shows the full k-deck remains equal. This applies with k=5 to both pairs.

A six-site reader follows from the two-power formula: when five-decks match, all three-distinct-triangle packets on five sites cancel in their entirety. The coefficient of t^6 is then the negative difference of ordered distinct base triangle triples on exactly six sites weighted by 2^(size of common intersection). (Here u+d=3, giving the negative sign.) In particular the nonzero cubic gaps in the odd inflations force the six-decks to split too. This matches [the Venn contact proof](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4eb4d75977): the decisive three distinct binary joints in the order-33 witness occupy six original sites. This is a statement about deck detectability in these families, not general reconstruction.

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const perms=a=>!a.length?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(q=>[v,...q]));
const P=perms([0,1,2,3,4]);
function data(m){
 const A=Array.from({length:5},()=>Array(5).fill(0));
 E.forEach(([i,j],k)=>{A[i][j]=m>>k&1;A[j][i]=1-A[i][j]});
 const id=Math.min(...P.map(p=>E.reduce((s,[i,j],k)=>s|(A[p[i]][p[j]]<<k),0)));
 const C=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(A[i][j]===A[j][k]&&A[i][j]===A[k][i])C.push((1<<i)|(1<<j)|(1<<k));
 const by=[0,0,0]; for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)for(let k=j+1;k<C.length;k++)if((C[i]|C[j]|C[k])===31){
  let p=C[i]&C[j]&C[k],d=0;for(;p;p&=p-1)d++;by[d]++;
 }
 return {id,C,by,weight:6*(by[0]+2*by[1]+4*by[2]),score:A.map(r=>r.reduce((a,b)=>a+b)).sort().join("")};
}
const T=Array.from({length:1024},(_,m)=>data(m).id);
function deck(n,S){
 const D=new Set(S), arc=(x,y)=>D.has(y-x);
 const h={};for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){
  const V=[a,b,c,d,e],m=E.reduce((s,[i,j],k)=>s|(arc(V[i],V[j])<<k),0),q=T[m];h[q]=(h[q]??0)+1
 }return h
}
function deck6(n,S){
 const k=6, E=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)E.push([i,j]);
 const perms=a=>!a.length?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(q=>[v,...q]));
 const P=perms([0,1,2,3,4,5]),L=new Int32Array(1<<15);L.fill(-1);
 for(let b=0;b<L.length;b++)if(L[b]<0){const A=Array.from({length:k},()=>Array(k).fill(0));E.forEach(([i,j],r)=>{A[i][j]=b>>r&1;A[j][i]=1-A[i][j]});for(const p of P)L[E.reduce((s,[i,j],r)=>s|(A[p[i]][p[j]]<<r),0)]=b;}
 const D=new Set(S),h={};
 const V=[];function rec(x){
  if(V.length===k){let b=0;for(let r=0;r<E.length;r++){const [i,j]=E[r];b|=D.has(V[j]-V[i])<<r;}const id=L[b];h[id]=(h[id]??0)+1;return;}
  for(let v=x;v<=n-k+V.length;v++){V.push(v);rec(v+1);V.pop();}
 }rec(0);return h;
}
const cases=[
 [15,[2,3,4,8,9,10,14],[2,3,4,5,8,9,14],25,0],
 [33,[1,2,3,4,5,6,10,11,12,13,14,15,16,24,25,26],
     [2,3,4,11,12,13,14,15,16,23,24,25,26,27,28,32],23,-33]];
const types=[...new Set(T)].sort((a,b)=>a-b);
if(types.length!==12||types.filter(x=>data(x).weight>0).map(x=>[x,data(x).weight]).join()!=="8,24,10,12,12,48,40,42,41,36,76,90")throw Error("weights");
for(const [n,S,U,support,tr] of cases){
 const a=deck(n,S),b=deck(n,U),x=deck6(n,S),y=deck6(n,U);
 if(types.some(i=>a[i]!==b[i]))throw Error("five-deck");
 if(Object.keys({...x,...y}).filter(i=>(x[i]??0)!==(y[i]??0)).length!==support||x[0]-y[0]!==tr)throw Error("six-deck");
}
```
