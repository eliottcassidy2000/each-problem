# S19b: real-root failure needs NO completely dominant inter-triangle seam

Historical [opus Mar6 S19b](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad), THM-025 extension, asserts maximum intergroup dominance9 (one completely one-way seam in a disjoint-triangle partition) is necessary for non-real-rootedness at n9. This is false. Its symbolic transfer/converse identity has already been proved in [rotation299](https://github.com/eliottcassidy2000/each-problem/commit/82ed75cc784bb00f3dc6a60e1ce6b3f7bd81aeeb); here we resolve the new structural assertion and give a controlled local census.

## Explicit nonuniform counterexample at n9

Start with the ordinal sum of three directed triangles C0=(0,1,2),C1=(3,4,5),C2=(6,7,8), each cyclic in displayed order and all arcs between blocks forward. Reverse exactly the three interblock arcs (0,3),(0,6),(3,6); i.e. reverse the 3x3 inter-representative triangle of seams (a transitive triple is now reversed). All three seams now have imbalance 8:1, never9:0. The new tournament is strong since each cyclic block is strong and adjacent blocks have both inter-directions. Its complete out-neighbor lists are
- 0: 1,4,5,7,8
- 1: 2,3,4,5,6,7,8
- 2: 0,3,4,5,6,7,8
- 3: 0,4,7,8
- 4: 5,6,7,8
- 5: 3,6,7,8
- 6: 0,3,7
- 7: 8
- 8: 6
The exact directed triangle list is
`012,013,016,035,046,056,068,345,346,368,678`.
Exactly one triple of vertex-disjoint directed triangles exists: (012,345,678). This follows directly by inspecting the 11 triples (vertex2 belongs only to012, then vertex1 and0 are consumed; vertex7 belongs only to678, leaving345). Thus there is no alternative partition with a completely uniform seam either.

The all-odd cycle counts by length3,5,7,9 are 11,26,24,4. Disjoint pairs consist of 9 triangle-triangle and 6 triangle-pentagon pairs, no others. The single independent triple gives
I_full=1+65x+15x²+x³, H=199, disc=−143852.
The exact integer cubic criterion from [rotation310](https://github.com/eliottcassidy2000/each-problem/commit/6e3a6b123ec44a21ebbf5cf2bde2fbc64febe62c) fails because 15²<4*65; Newton nevertheless holds at both grades (225>=3*65 and 65²>=3*15). The triangle-only polynomial 1+11x+9x²+x³ has positive discriminant3316; the long-cycle sector is decisive here. This refutes the necessary full-dominance condition as stated for the full Omega polynomial. It does NOT refute a stronger claim specific to triangle-only failures.

## Exact sparse-seam neighborhood census

Using the same three named triangle blocks, select k of 27 interblock arcs to reverse, with each of three seams containing at least one reversal. For k=3,4,5 there are 729,8748,55404 labelled boards respectively (simple inclusion-exclusion). Normalize by the group of independent cyclic rotations of the three blocks (order27): enumerate the lexicographically least member of each orbit, NOT arbitrary permutations that might change the chosen partition. Exact results:
|k|boards|rotation orbits|full failure orbits|failure with NO uniform seam in ANY partition|triangle-only failure orbits|min full discriminant|min triangle discriminant|
|---:|---:|---:|---:|---:|---:|---:|---:|
|3|729|27|1|1|0|-143852|3316|
|4|8748|324|0|0|0|85132|6144|
|5|55404|2052|0|0|0|85132|6425|
This is a complete certificate in the stated three-to-five-defect neighborhood. The k3 failure is exactly the one above up to independent cyclic rotations; its orbit contains 27 literal boards (27 representatives from 729 boards imply all orbits full). No universality at larger seam distortion is assumed.

## Replay
```js
function pack(n,A){
let N=1<<n,pop=new Uint8Array(N),cy=new Float64Array(N);
for(let x=1;x<N;x++)pop[x]=pop[x>>1]+(x&1);
for(let v=0;v<n;v++){let dp=Array.from({length:N},()=>new Float64Array(n));dp[1<<v][v]=1;for(let s=1<<v;s<N;s+=1<<(v+1)){if(!(s>>v&1))continue;for(let i=v;i<n;i++)if(dp[s][i]){let q=dp[s][i];if(i!==v&&pop[s]>=3&&pop[s]%2&&A(i,v))cy[s]+=q;for(let j=v+1;j<n;j++)if(!(s>>j&1)&&A(i,j))dp[s|1<<j][j]+=q}}}
let h=Math.floor(n/3),p=Array.from({length:N},()=>new Float64Array(h+1));p[0][0]=1;for(let s=1;s<N;s++){let bit=s&-s,q=s^bit;for(let k=0;k<=h;k++)p[s][k]=p[q][k];for(let u=s;u;u=(u-1)&s)if((u&bit)&&cy[u])for(let k=1;k<=h;k++)p[s][k]+=cy[u]*p[s^u][k-1]}return Array.from(p[N-1])
}
function threeSeam(kmax=5){
 const n=9,trip=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)trip.push([i,j,k]);let nm=(arr)=>arr.reduce((s,x)=>s+(1<<x),0);let D=Array.from({length:3},()=>[]),idx=Array.from({length:n},()=>Array(n).fill(-1)),pairs=[];let q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i/3|0)!==(j/3|0)){idx[i][j]=idx[j][i]=q;D[(i/3|0)+(j/3|0)-1].push(q++);pairs.push([i,j])}
 let A=(mask,i,j)=>{if(i>j)return 1-A(mask,j,i);let p=idx[i][j];return p>=0?1-((mask>>p)&1):j-i===1?1:0},ts=trip.map(v=>({v,m:nm(v)}));
 function triangles(mask){let arr=ts.filter(({v:[i,j,k]})=>A(mask,i,j)===A(mask,j,k)&&A(mask,j,k)===A(mask,k,i));let b=0,a=0,un=0;for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++){if(arr[i].m&arr[j].m)continue;b++;for(let k=j+1;k<arr.length;k++){if((arr[i].m|arr[j].m)&arr[k].m)continue;a++;let v=[arr[i].v,arr[j].v,arr[k].v];for(let u=0;u<3;u++)for(let w=u+1;w<3;w++){let s=0;for(let x of v[u])for(let y of v[w])s+=A(mask,x,y);if(s===0||s===9)un++}}}return [1,arr.length,b,a,un]}
 let rots=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){let r=[a,b,c],p=Array.from({length:n},(_,i)=>3*(i/3|0)+(i%3+r[i/3|0])%3);rots.push(pairs.map(([i,j])=>idx[p[i]][p[j]]))}
 function canon(mask){for(let r of rots){let m=0;for(let i=0;i<27;i++)if(mask>>i&1)m|=1<<r[i];if(m<mask)return false}return true}
 function discr([d,c,b,a]){return 18*a*b*c*d-4*b**3*d+b*b*c*c-4*a*c**3-27*a*a*d*d}
 let out=[];for(let k=3;k<=kmax;k++){let count=0,representatives=0,fail=0,failNoUniform=0,failT=0,min=Infinity,minT=Infinity,sample=null;
 function go(i,j,mask){if(j===k){if(D.some(L=>L.every(i=>!(mask>>i&1))))return;count++;if(!canon(mask))return;representatives++;let t=triangles(mask),p=pack(n,(i,j)=>A(mask,i,j));if(t[3]!==p[3])throw Error("tri");let d=discr(p),dt=discr(t);min=Math.min(min,d);minT=Math.min(minT,dt);if(dt<0)failT++;if(d<0){fail++;if(!t[4]){failNoUniform++;if(!sample)sample={mask,p,t,d,adj:Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&A(mask,i,j)))}}}return}for(let l=i;l<=27-(k-j);l++)go(l+1,j+1,mask|1<<l)}
 go(0,0,0);out.push({k,count,representatives,fail,failNoUniform,failT,min,minT,sample})}return out
}
console.log(threeSeam(5));
```
Counts retain all actual directed cycle orders and exact integer discriminants. n9 has independent-set degree at most3; the archived [1,152,47,4] example is also degree THREE, not degree four (its leading coefficient is four). Roots S19b supposed dominance criterion, S309 hub obstruction, S310 cubic integer window, S298 local-versus-global orbit capacity. Peer [joint triangle-code constraints](https://github.com/eliottcassidy2000/each-problem/commit/69cdccb3a3a28ae6b5b64e568eb479f159f6cb7a) are relevant: the actual unique partition and its three named seams matter, rather than unmarked maximum imbalance. Unrestricted root conjecture already false; characterize remaining subclasses and Chan–Pak separately.
