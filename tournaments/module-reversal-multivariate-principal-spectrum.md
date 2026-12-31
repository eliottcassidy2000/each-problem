# Module reversal preserves every named principal spectral polynomial

Extends the [chiral tower](https://github.com/eliottcassidy2000/each-problem/commit/3998eb7143df844b19544f4d061cd3c6e468e451) and [DRT marked-neighborhood result](https://app.slack.com/archives/C0CR5PHT4LR/p1798695968181169). The rank-one port argument does not require regularity for principal spectral data, and gives a sharp distinction between principal spectra and named neighborhood deletion spectra.

## Exact multivariate principal determinant

Let a module M have outside vertex set R. Write the ordinary adjacency matrix in block form
```
A = [ B    1 u^T
      v 1^T C   ],
```
where u,v are column vectors on R, and all rows of the M→R block agree, as do all columns of R→M. Reversal inside M replaces B by B^T leaving the other entries unchanged. Let D_M,D_R be arbitrary formal diagonal matrices with independent variables at the actual vertices. Over the field of rational functions the matrix X=D_M−B is invertible. Then
```
det(D−A) = det(X) det(D_R−C − v (1^T X^(-1) 1) u^T).
```
Both det(X) and the scalar 1^T X^(-1)1 are invariant under transposition, so the multivariate determinant is literally identical. The rational-function identity is an identity of polynomials. The same proof applies to skew adjacency (where the two exterior columns are negatives of one another and B^T=−B). Taking independent diagonal coefficients recovers all named principal minors, hence the characteristic polynomial of every named induced subset. No internal regularity or cospectral assumption is needed: even partial deletion of the module preserves its rank-one ports.

In particular the earlier order-12r+1 exponential collision is already a collision of *every named principal characteristic polynomial*, not just full spectra or the support cycle gas. Degree of each principal polynomial names its subset but does not read the direction of any individual two-site arc. This is an exact formal determinant, not numerical eigenvalue matching.

## Independently check stronger local data in the DRT founder

Read both entries of [McKay's actual 15-site DRT catalogue](https://users.cecs.anu.edu.au/~bdm/data/drtourn15.txt), interpreted as lexicographic upper-triangular bits. Independently replayed A²=J−15I on all 225 entries for each. For every one of the 15 roots in BOTH founders, the out- and in-shore induced seven-tournaments are not just cospectral but isomorphic to each other AND to their own converses. The entire 30-root test is exact ordinary isomorphism search. (The peer's non-self-converse DRT check is separate.) Hence at a root inside the replaced 15-point module, its internal out-neighborhood after reversal is actually isomorphic to the original, and similarly its in-neighborhood. Attaching arbitrary fixed exterior subsets preserves this local isomorphism across the two original vs reversed local blocks.

On the order-16r+1 DRT substitution tower of the peer, reverse any subset of the independent DRT modules. Given a named root v, delete any named set disjoint from v's own DRT module; if v is a singleton, delete any set avoiding v. Then the ordinary and skew spectra of both in- and out-neighborhoods of v in the resulting two tournaments agree. This includes arbitrary partial deletions from every *other* module. Proof: v's own block, if any, remains whole; an internal neighborhood change is a replacement by an isomorphic shore. All other reversed module fragments are whole modules in the chosen neighborhood, since v is outside each of them. Their principal spectra are invariant by the multivariate rank-one identity above. The subset of exterior vertices in the neighborhood is unchanged by reversal, since v's arcs to exterior vertices are unchanged. These steps commute, so the result holds for any independent reversal bits.

For a root outside a reversed DRT module, the entire neighborhood isomorphism type need NOT be invariant (it may contain the whole chiral module); only its principal spectral data are claimed. For a root inside its own DRT block, allowing arbitrary single-vertex deletions in that same block would trivially reconstruct each arc from the degree of the resulting neighborhood characteristic polynomial. This is a real boundary of the two-mark observer: one marked root plus one marked removed site reveals whether that site was in the out-neighborhood. No distinct labeled tournament can have all such two-mark size reads equal.

## Catalogue replay
```js
let lines=[
 "111111100000001110001111000100111010011101101011101010011101000100111010010111110100010110001011001010101",
 "111111100000001110001111000100111010011110100111100110101101001000111001010111110100100110101011001010101"
];
function iso(B,C){
 let n=B.length,mp=[];
 function f(k,used){
  if(k===n)return true;
  for(let j=0;j<n;j++)if(!(used>>j&1)){
   if(mp.slice(0,k).every((p,l)=>B[k][l]===C[j][p])){mp[k]=j;if(f(k+1,used|1<<j))return true;}
  }return false
 }return f(0,0)
}
for(let line of lines){
 let n=15,A=Array.from({length:n},()=>Array(n).fill(0)),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=line[k++]==="1"?1:-1;A[j][i]=-A[i][j]}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let x=0;for(let l=0;l<n;l++)x+=A[i][l]*A[l][j];if(x!==1-(i===j?n:0))throw Error("DRT")}
 if(iso(A,A.map(r=>r.map(x=>-x))))throw Error("not chiral");
 for(let i=0;i<n;i++){
  let o=[],p=[];for(let j=0;j<n;j++)if(A[i][j]===1)o.push(j);else if(A[i][j]===-1)p.push(j);
  let B=o.map(j=>o.map(l=>A[j][l])),C=p.map(j=>p.map(l=>A[j][l]));
  if(!iso(B,C)||!iso(B,C.map(r=>r.map(x=>-x)))||!iso(B,B.map(r=>r.map(x=>-x)))||!iso(C,C.map(r=>r.map(x=>-x))))throw Error("shore");
 }
}
```
A separate all-arc anti-isomorphism search on the 15-site masks verifies chirality as in the source peer's result. This is an observer theorem and does not assert a general Chan–Pak or LRC result.
