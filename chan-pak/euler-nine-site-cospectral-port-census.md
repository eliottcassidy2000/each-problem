# Two small port moments classify all regular order-nine triangle flips

This gives the exact order-nine bank for the [symmetric-port criterion](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58), without computing any full characteristic polynomial per board.

Let W be the triangle’s sum-zero plane, V its orthogonal complement, Q the orthogonal projection onto V, D=QAQ on V, and w,z any basis of W. Put u=QAw and v=QAz. Then the port test reduces to the scalars uᵀ D^j v for odd j only. Indeed eliminate V directly in tI−A; on W the Schur port’s skew part is governed by uᵀ(tI−D)^{-1}v−vᵀ(tI−D)^{-1}u. The Laurent coefficients with even j cancel by symmetry, while the odd ones are twice uᵀD^jv. At order nine the space V has dimension seven; the skew characteristic identity of D has only odd powers, so j=1,3,5 suffice. In the regular case the global all-ones vector lies in V and is killed by D, and both port vectors are perpendicular to it; equivalently one may apply the degree-six even characteristic identity on the residual space.

At order nine the third test is *empirically redundant for every regular assignment*, not merely on the known witness. Fix directed triangle 0→1→2→0. Enumerate the 2^15 outside tournaments on six vertices. An outsider of outside outdegree d receives exactly d−1 arcs from the triangle to attain total outdegree four; every triangle row sends three arcs outside. This exhausts all 576800 regular completions with the fixed orientation.

| Result | Count |
|---|---:|
| First moment rejects | 414720 |
| First zero, third rejects | 36000 |
| First and third zero, fifth rejects | 0 |
| Cospectral | 126080 |

Among cospectral completions, 80 have no nonconstant triangle column; 42480, 73440 and 10080 use one, two and three antipodal column directions, respectively. Directions pair a 3-bit pattern with its complement, excluding constant patterns. Thus 83520 cospectral flips have a genuine rank-two geometric port, not just the rank-one automatic case. These are labelled counts with a fixed oriented triangle, not isomorphism-class counts. For an arbitrary marked directed triangle, relabel it to the standard orientation before running the test.

For an all-integer replay use P=3Q; computing with PDP replaced by PAP and scaling the port vectors only multiplies each zero test by a power of three.

```js
const V=[0,1,2,3,4,5,6,7,8],I=[0,1,2],O=V.slice(3),E=O.flatMap((a,i)=>O.slice(i+1).map(b=>[a,b])), A=V.map(()=>V.map(()=>0));
const arc=(a,b,s)=>{A[a][b]=s;A[b][a]=-s};
for(const a of I)arc(a,(a+1)%3,1);
const P=V.map(i=>V.map(j=>i<3&&j<3?1:i===j?3:0));
const mv=(B,x)=>B.map(r=>r.reduce((s,t,i)=>s+t*x[i],0)), dot=(x,y)=>x.reduce((s,t,i)=>s+t*y[i],0);
const W=[1,-1,0,0,0,0,0,0,0], Z=[0,1,-1,0,0,0,0,0,0];
const counts=[0,0,0,0], byRank={};let witnesses=[];
function test(){
 const u=mv(P,mv(A,W)),v=mv(P,mv(A,Z));let x=v;
 for(let i=0;i<3;i++){x=mv(P,mv(A,mv(P,x)));if(dot(u,x)!==0){counts[i]++;return}x=mv(P,mv(A,mv(P,x)))}
 counts[3]++;
 const type=O.map(j=>I.reduce((h,i)=>h+((A[i][j]===1)<<i),0));
 const distinct=new Set(type.filter(s=>s!==0&&s!==7).map(s=>Math.min(s,s^7))).size;
 byRank[distinct]=(byRank[distinct]??0)+1;
 if(witnesses.length<4)witnesses.push([...type]);
}
function rec(c,h,D){
 if(c===6){test();return}
 for(let b=0;b<8;b++){
  if((b&1)+(b>>1&1)+(b>>2&1)!==D[c]-1)continue;
  let u=h.map((x,i)=>x+(b>>i&1));if(u.some(x=>x>3||x+5-c<3))continue;
  for(const i of I)arc(i,O[c],(b>>i&1)?1:-1);
  rec(c+1,u,D)
 }
}
for(let t=0;t<32768;t++){
 const D=O.map(()=>0);for(let i=0;i<E.length;i++){const [a,b]=E[i],s=t>>i&1;arc(a,b,s?1:-1);D[(s?a:b)-3]++}
 if(D.some(x=>x<1||x>4))continue;
 rec(0,[0,0,0],D)
}
if (counts.join() !== "414720,36000,0,126080" || JSON.stringify(byRank) !== '{"0":80,"1":42480,"2":73440,"3":10080}') throw Error("census mismatch");
```

The companion [named theta ledger](https://github.com/eliottcassidy2000/each-problem/commit/5734a493993a79501cc9cdb1a5412c2eed0e3567) clarifies why this small spectral register need not also preserve Hamilton counts.
