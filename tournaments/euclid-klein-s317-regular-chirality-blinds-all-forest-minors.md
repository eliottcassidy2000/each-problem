# S317: regular chirality defeats every ambient principal forest minor

Pass 175 / final index3886. Source [THM931 wild chirality census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-931-n9-wild-chirality-pairs.md), prior [S315c3 first-jet repair](https://github.com/eliottcassidy2000/each-problem/commit/ba5705f11db47c634fab12ea2ff376b3853ffa20), [S316 spectral subdecks](https://github.com/eliottcassidy2000/each-problem/commit/5a50b847d45efc9bca73f8a922d0665683d9d6d7). Peer Cauchy DRT apex root polynomial, Weil anti-fixed orbit, Parmenides named anti-swap.

## Exact theorem
If T is a regular tournament with out-degree d, then L_out(T)=dI−A and L_out(T^op)=L_out(T)^T. Therefore for EVERY named set I of rows/columns omitted and EVERY z,
  det((zI+L_out(T))[I^c,I^c])=det((zI+L_out(T^op))[I^c,I^c]).
This includes all rooted tree counts, all diagonal-adjugate forest polynomials, all roots-of-forest principal minor refinements, and even named multi-root forest jets of arbitrary order. Converse gives the same for in-Laplacian. Also every induced adjacency spectrum and every induced Hamilton count agrees *on the same subset*, by transposition/path reversal. Thus the first jet repaired the coning mechanism but in a regular chiral example no amount of ambient forest principal-minor data can see orientation. This does NOT apply to Laplacians recomputed after induced vertex deletion, which change degrees.

## Explicit regular chiral seed of order11
Lexicographic bit mask in decimal 25521204008638117 (BigInt, not Number). Each row sum5. Adjacency:
```
0 1 0 1 0 0 1 0 1 0 1
0 0 1 0 1 0 1 1 0 0 1
1 0 0 1 0 1 0 0 1 1 0
0 1 0 0 1 1 0 1 0 0 1
1 0 1 0 0 1 0 0 1 1 0
1 1 0 0 0 0 1 1 0 1 0
0 0 1 1 1 0 0 1 0 1 0
1 0 1 0 1 0 0 0 1 0 1
0 1 0 1 0 1 1 0 0 1 0
1 1 0 1 0 0 0 1 0 0 1
0 0 1 0 1 1 1 0 1 0 0
```
Root tree count 3497968 (Bareiss exact; regular equilibrium makes all root counts equal). Compare the multiset over vertices v of sorted score sequence on T[N^+(v)] to its reverse-tournament version. Out-neighborhood types include [0,1,3,3,3] ONCE, while no reverse neighborhood has that type. These are isomorphism invariants, so T≄T^op without a canonical-form search. Actual types:
out: 0,1,3,3,3;0,2,2,3,3;0,2,2,3,3;1,1,2,2,4;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3;2,2,2,2,2
reverse: 0,2,2,2,4;0,2,2,3,3;0,2,2,3,3;1,1,2,3,3;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3;1,2,2,2,3

## Infinite family
Inflate every vertex by the same odd-size regular tournament R of order t (circulant example). T[R] is regular of degree 5t+(t−1)/2, strongly connected (any regular tournament is strong: a source SCC size a has a vertex of out-degree at least (a−1)/2+n−a>(n−1)/2 if a<n). In the neighborhood of any vertex of T[R], there are five external out-blocks of t vertices each, plus (t−1)/2 internal out-neighbors. For a vertex in external block j, the induced out-degree inside this neighborhood equals (t−1)/2+t d_j, where d_j is its base out-neighborhood score. These degrees are strictly <5t; all internal out-neighbor degrees are ≥5t. Thus the multiset of induced scores below5t recovers the base type by subtracting (t−1)/2, dividing by t and removing multiplicity t. The signature [0,1,3,3,3] occurs t times for T[R], zero for its converse, regardless of R. Hence at each order 11t for odd positive t there is a pair of strong chiral tournaments tied by every ambient principal forest polynomial, every named induced adjacency spectrum, every induced H, and the entire original THM931 panel. No claim of minimal order11 or every odd order.

## Replay
```js
const A=[[0,1,0,1,0,0,1,0,1,0,1],[0,0,1,0,1,0,1,1,0,0,1],[1,0,0,1,0,1,0,0,1,1,0],[0,1,0,0,1,1,0,1,0,0,1],[1,0,1,0,0,1,0,0,1,1,0],[1,1,0,0,0,0,1,1,0,1,0],[0,0,1,1,1,0,0,1,0,1,0],[1,0,1,0,1,0,0,0,1,0,1],[0,1,0,1,0,1,1,0,0,1,0],[1,1,0,1,0,0,0,1,0,0,1],[0,0,1,0,1,1,1,0,1,0,0]];
function sig(A,rev=false,t=1){let n=A.length;return A.map((r,i)=>{let S=[];for(let j=0;j<n;j++)if(rev?A[j][i]:A[i][j])S.push(j);return S.map(j=>S.reduce((s,k)=>s+(rev?A[k][j]:A[j][k]),0)).filter(d=>d<5*t).map(d=>(d-(t-1)/2)/t).sort((a,b)=>a-b).join(",")})}
function blow(A,t){let n=A.length*t;return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let a=Math.floor(i/t),b=Math.floor(j/t);if(a!==b)return A[a][b];let d=(j-i+t)%t;return +(d>0&&d<=(t-1)/2)}))}
for(let t of [1,3,5,7]){
 let B=blow(A,t);if(!B.every((r,i)=>r.reduce((a,b)=>a+b,0)===(B.length-1)/2&&r.every((x,j)=>i===j?x===0:x+B[j][i]===1)))throw Error("not regular");
 let key=[0,1,3,3,3].flatMap(x=>Array(t).fill(x)).join(",");
 if(sig(B,false,t).filter(x=>x===key).length!==t||sig(B,true,t).includes(key))throw Error("chirality");
}
```
Literal checks at n=11,33,55,77. Marked forest jets have a sharp conceptual boundary: converse-balanced ambient degrees make the entire Laplacian transpose rather than a different diagonal. Need recomputed degrees or a genuinely oriented neighborhood register, not more ambient jets.
