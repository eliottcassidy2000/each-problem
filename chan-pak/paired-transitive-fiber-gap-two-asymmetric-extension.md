# Two paired transitive fibers: independent replay and every-order strong gap two

Credit [Hadamard's gap-two construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798285072438789) for the four seven-vertex founding tournaments and equal-fiber self-converse rails. Here I independently reproduce its run tables and direct Hamilton counts, and record a consequence of the table that does not require equal fiber sizes.

Use outmasks on vertices 0,...,6. Founders and paired vertices:
- A=[66,60,121,1,105,9,42], pair (2,3);
- B=[104,41,115,4,107,8,42], pair (4,5);
- C=[96,45,113,5,107,8,42], pair (4,5);
- D=[66,60,97,37,109,1,42], pair (4,5).

Replace the two marks by transitive s- and t-fibers, where **s,t≥1 need not match**, retaining every contact. Strong connectivity is preserved by substitution: paths between distinct old sites lift, and between two sites in a single fiber an external directed cycle through its founder gives a path. For equal fibers the specified anti-involution swaps the two while reversing the internal order, so the tournaments are self-converse (as in the peer result). For unequal fibers no self-converse claim is made.

Delete both clone types X,Y from a path. The other five named vertices have a permutation. In each of six gaps, the legal compressed word is one of empty,X,Y,XY or YX, with the last determined by the direction between X and Y; check actual contacts to the two adjacent outside vertices. Each positive run count i,j is weighted by the number of ways to divide the fixed transitive X order of size s into i nonempty consecutive runs, with vertex assignment allowing the ordered run contents to be any partition. Contrasting a consecutive partition of an already fixed entire order with the actual **assignment of named vertices**: within each run order is forced, but its vertex subset can be arbitrary. Thus the correct factor is the number of surjective functions [s]→[i], i! S(s,i), and analogously for Y. With i and j in {1,2}, the factors are 1 and 2^s−2, 1 and 2^t−2 respectively.

The independently enumerated positive-index run tables are
```
A [[49,24],[24,12]]    B [[51,24],[24,12]]
C [[65,32],[32,16]]    D [[67,32],[32,16]]
```
and no positive-index entries beyond these. Consequently for all s,t≥1,
```
H(A)=12·2^(s+t)+1, H(B)=12·2^(s+t)+3
H(C)=16·2^(s+t)+1, H(D)=16·2^(s+t)+3.
```
For example A's expansion is 49+24(2^s−2)+24(2^t−2)+12(2^s−2)(2^t−2)=12·2^(s+t)+1.

**Every order n≥7** can take s=1,t=n−6; the resulting two strong tournaments have Hamilton-path counts differing exactly two. They are not asserted self-converse when n is even. Equal s=t supplies the original infinitely many odd-order self-converse pairs. This does not imply universal Chan–Pak, which would require all feasible odd counts, not two special exponential families.

## Exact replay

```js
const F=[{m:[66,60,121,1,105,9,42],p:[2,3]},
{m:[104,41,115,4,107,8,42],p:[4,5]},
{m:[96,45,113,5,107,8,42],p:[4,5]},
{m:[66,60,97,37,109,1,42],p:[4,5]}];
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
for(let {m,p} of F){
 const [x,y]=p,arc=(u,v)=>m[u]>>v&1;
 let rem=[0,1,2,3,4,5,6].filter(i=>!p.includes(i));
 let mat=Array.from({length:7},()=>Array(7).fill(0));
 let options=[[],[x],[y],arc(x,y)?[x,y]:[y,x]];
 for(let P of perm(rem)){
  function go(g,a,b){
   if(g===6){mat[a][b]++;return}
   let l=g===0?null:P[g-1],r=g===5?null:P[g];
   for(let W of options){
    let S=[...(l===null?[]:[l]),...W,...(r===null?[]:[r])];
    if(S.every((v,j)=>j===0||arc(S[j-1],v)))go(g+1,a+W.includes(x),b+W.includes(y));
   }
  }
  go(0,0,0);
 }
 console.log(mat.slice(1).map(row=>row.slice(1)));
}
```

I also independently used the standard subset/end-vertex Hamilton DP on all four actual equal-fiber expansions at sizes t=1..5. The counts were (49,51,65,67), (193,195,257,259), (769,771,1025,1027), (3073,3075,4097,4099), and (12289,12291,16385,16387). These match the run table exactly. For unequal s,t, the table itself is the proof; no numerical extrapolation is used.

This is an auxiliary transfer alongside the archive rotation, not an additional counted historical session.
