# Gilbreath orange cones: exact minimum area with a fixed number of colors

A color is a dependency-input lane: triangles of the same color may not share a grid square, but different colors can carry distinct copies of the same input. Required orange cells can be assigned to one covering piece, so counting marks does not require counting copies. This is a relaxation of the [one-color obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b90f638d55f5903166a0c0e988bbe11cf6deb9dc), not a change to the Gilbreath recurrence.

Given any finite marks on a permitted domain, retain their inclusion-maximal base intervals. Sort them as [l_i,r_i]; both endpoints are now strictly increasing. Every dependency triangle covers a consecutive range of these intervals. From any colored cover, discard all pieces whose range is empty or contained in another piece's range. The remaining ranges have strictly increasing starts and ends. Assign every index to the earliest range containing it. The resulting assigned ranges form a partition into consecutive blocks. Shrink each piece to [l_i,r_j] for its assigned block i..j. Every piece is a subtriangle of its original; boundary clearance remains valid, area cannot increase and the old colors still work. Every erased required interval was contained in a retained interval and is still covered. Thus the optimum is attained by such a partition.

For blocks in order of increasing i, both ends of the resulting base intervals are increasing. A partition admits k colors iff each block is disjoint from the block k places earlier, whenever it exists: otherwise those k+1 intervals share a base site. Conversely that condition colors the blocks cyclically. Therefore a finite exact minimum-area dynamic program stores the last k block ends. At next start i, reject if the oldest of k previous right endpoints is ≥l_i; otherwise try each j≥i such that [l_i,r_j] is boundary-admissible, pay (r_j−l_i+1)(r_j−l_i+2)/2, and append j. This gives exact optimum even if overlap between different colors is charged twice as physical copies. It is not only a fractional cover.

For the unit wall x>t from the [prime-prefix witness](https://github.com/eliottcassidy2000/each-problem/commit/b90f638d55f5903166a0c0e988bbe11cf6deb9dc), primes through 1031 and rows t≤16 give 539 marks, 68 inclusion-maximal intervals, no one-color cover, and a two-color minimum area of 1262 (37 pieces in one minimizer). All indices and boundary tests follow the same convention. This computation omits cells outside the wedge by definition; at this prefix no orange cell lies outside it. On the first 650 and 1500 primes restricted to t≤16, the inside-wedge optima at two colors are 7125 and 18950 respectively. No all-prime two-color claim follows. Geometry alone cannot give a constant: for a positive integer m use synthetic bases [i,2i−1], m≤i≤2m−1. They all meet at 2m−1, each is individually legal, and no two can merge under x>t; hence at least m colors are needed.

Replay:
```js
function lane(N,k,cap=Infinity,sl=1){
let p=[];for(let x=2;p.length<N;x++)if(p.every(y=>y*y>x||x%y))p.push(x);
let row=p.slice(2).map((v,i)=>v-p[i+1]),I=[];
for(let t=0;row.length&&t<=cap;t++){for(let x=sl*t+1;x<row.length;x++)if(row[x]>=4)I.push([x,x+t]);row=row.slice(1).map((v,i)=>Math.abs(v-row[i]));}
I.sort((u,v)=>u[0]-v[0]||v[1]-u[1]);let Z=[],end=-1;
for(const v of I)if(v[1]>end){Z.push(v);end=v[1]}
const M=Z.length,D=Array.from({length:M+1},()=>new Map());D[0].set("",{cost:0,chain:[]});
for(let i=0;i<M;i++)for(const [hist,P] of D[i]){
  const prev=hist?hist.split(",").map(Number):[];
  if(prev.length===k&&Z[prev[0]][1]>=Z[i][0])continue;
  for(let j=i;j<M&&Z[i][0]>sl*(Z[j][1]-Z[i][0]);j++){
    const hist2=[...prev,j].slice(-k).join(","),b=Z[j][1]-Z[i][0]+1,cost=P.cost+b*(b+1)/2;
    if(cost<(D[j+1].get(hist2)?.cost??Infinity))D[j+1].set(hist2,{cost,chain:[...P.chain,[i,j]]});
  }
}
let best=[...D[M].values()].sort((a,b)=>a.cost-b.cost)[0];return {N,cap,k,sl,M,marked:I.length,cost:best?.cost??null,pieces:best?.chain?.map(([i,j])=>[Z[i][0],Z[j][1]])??null};
}
const a=lane(174,1,16),b=lane(174,2,16);
if(a.cost!==null||b.cost!==1262||b.M!==68||b.marked!==539||b.pieces.length!==37)throw Error('replay');
```

Three archive lenses: [S164's literal endpoint gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S164.md) keeps the relative placement bit, here the actual end index; [S200's bounded physical lifting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S200.md) insists all local choices have a simultaneous realization, here via interval coloring of one common partition; [S243's synchronized graft windows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S243.md) distinguish individually legal windows from shared room. A [peer adaptive partition](https://github.com/eliottcassidy2000/each-problem/commit/dac12df4a078f6d884041cb521c9d0a9a021df) likewise keeps ordered sides; here the last k block ends are the state needed at a cut. No proof of Gilbreath or of a uniform prime-board lane bound.
