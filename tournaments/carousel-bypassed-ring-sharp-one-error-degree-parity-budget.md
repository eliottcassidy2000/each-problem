# Bypassed-carousel repair has a sharp parity budget without Sidon labels

Let n≥4 be even. Read every arc of the canonical singly punctured carousel, plus fixed XORs of its clean high-degree bits, with at most one false report total. To recover the labelled survivor ring (and its Rule 90 adjacency), the sharp additional budget is **1+ceil(log₂ n)**. This gives six at 32 and seven at 42. [Full-carrier repair](https://github.com/eliottcassidy2000/math/blob/72462bd9afb13c4b86feb598ed25afb91b79bfce/research/punctured-carousel-sidon-parity-packets-for-one-bad-report.md) has a Sidon obstruction because it must also distinguish moving the puncture without changing the survivor ring.

## Four-degree-bit changes preserve the ring

Put n=2m, puncture h=2m, high survivor i in [0,m−1], and low m+t with t in [0,m−1]. If two disjoint arc flips give a valid carrier, each must exchange a high with a low, and each original arc has i→m+t, i.e. t≤i. Let H and T be the respective sets of two changed indices. Complete at h by its score rule. For each added low m+t to the high side, it beats precisely the prefix of unchanged high indices <t and loses to the suffix. Both portions cannot be nonempty (they would make a triangle in the out-neighborhood of h). Similarly each added high i to the low side cannot straddle the surviving low indices at threshold i: it beats the prefix t≤i and loses to the suffix.

For m≥4 these constraints reduce the candidates to five:
```
(0,0) & (1,1)
(0,0) & (m−1,1)
(0,0) & (m−1,m−1)
(m−2,0) & (m−1,m−1)
(m−2,m−2) & (m−1,m−1)
```
Here (i,t) stands for flipping i→m+t. If both changed t exceed all retained highs, the two greatest highs were removed and t=i at both. If both t are at most the smallest retained high, high 0 must be removed; the candidates are (0,0),(j,1) with j=1 or m−1 by the low test. Otherwise there is one high t. If it is <m−1 then both largest highs must be removed, forcing the other t=0 and leaving low m−1; the high i paired with t=m−2 or the other changed high i=m−2 would then straddle the retained lows. Hence the high t is m−1 and paired with i=m−1; the low pair is (0,0) or (m−2,0).

The first and last candidates move the puncture by two steps and leave the ring unchanged. For each of the middle three the two transitive halves of the putative completion fix the order starting at h. The second candidate would require 1→0 although the unchanged edge is 0→1; the third and fourth candidates would require 2m−1→m although the unchanged edge is m→2m−1. At m=2 and m=3 the direct replay below checks all disjoint candidates: only the first and last types work (they coincide for m=2). Therefore four changed degree bits never occur between different target rings at arc distance two. If two flips share an endpoint, the degree difference is a pair or zero. Zero would leave the same completion arcs incident to h and contradict the odd-carousel minimum arc distance three. Any single flip changes a pair of degree bits.

## Sharpness

Give the n vertices distinct even-weight r-bit labels. A pair of changed degrees changes at least two parity bits, so two carriers with different rings have combined arc-and-report distance at least three. Their radius-one balls do not intersect; balls around different carriers for the same ring may intersect harmlessly. Conversely the available one-arc move that exchanges neighboring survivors changes the labelled Rule 90 adjacency. Relabeling can put its degree change on any desired pair. Thus all pair label sums must have weight at least two. There are at most 2^(r−1) such labels, by pairing the cube vertices along a fixed coordinate. This proves the exact budget.

```js
const compute=n=>{const m=n/2,N=n+1,h=n, A=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>+(0<(j-i+N)%N&&(j-i+N)%N<=m)));const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const [x,y]=A[i][j]?[i,j]:[j,i];if(A[h][x]&&!A[h][y])edges.push([x,y]);}function rev(i,j){A[i][j]^=1;A[j][i]^=1;}function order(){let sides=[[],[]];for(let v=0;v<n;v++)sides[1-A[h][v]].push(v);for(let S of sides){const scores=S.map(v=>[v,S.reduce((s,w)=>s+A[v][w],0)]).sort((a,b)=>b[1]-a[1]);if(scores.some((p,i)=>p[1]!==m-1-i))return null;S.splice(0,m,...scores.map(p=>p[0]));}let O=[h,...sides[0],...sides[1]];for(let i=0;i<N;i++)for(let d=1;d<=m;d++)if(!A[O[i]][O[(i+d)%N]])return null;O.shift();const j=O.indexOf(0);return O.slice(j).concat(O.slice(0,j));}
const valid=[];for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){const u=edges[i],v=edges[j];if(u.some(x=>v.includes(x)))continue;for(let e of [u,v]){rev(...e);rev(h,e[0]);rev(h,e[1]);}const O=order();if(O)valid.push([u,v,O.some((s,i)=>s!==i)]);for(let e of [u,v]){rev(...e);rev(h,e[0]);rev(h,e[1]);}}return valid;};
for(const n of [4,6,8,10,12,20,32,42]){
 const L=compute(n);
 if(L.length!==(n===4?1:2)||L.some(x=>x[2]))throw Error("disjoint flip classification "+n);
}
```
