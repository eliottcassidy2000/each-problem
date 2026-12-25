# Transfer 702 — the actual 3×7 arc chart is semidirect, with a sharp three-bank Smith defect

Historical [S116n3](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23) identifies the 21 odd residues mod42 with the 21 arcs of a seven-site tournament and claims that H mod42 preserves separate curvature and position channels. CRT is an exact bijection of *scalar residues*, not an identification of 21 binary arc variables with one 21-valued scalar. There is nevertheless a literal affine arc chart; it has different composition and a nontrivial integral defect when aggregated.

## Physical 3×7 chart

For the Paley tournament on F7 label each directed arc by (x,k), tail x∈F7 and step d=2^k∈{1,2,4}, k∈Z/3. The three step rows are directed Hamilton cycles, and the seven tail columns are three-out-arc stars. The affine group (x,k): y↦2^k y+x acts freely and transitively on these arcs (map the arc 0→1 to x→x+2^k). Its multiplication is
```
(x,k)(y,l)=(x+2^k y,k+l).
```
Thus the chart is literally 3×7 as a set, but its natural vertex-induced symmetry is C7⋊C3, not the additive C7×C3 CRT clock. There is no regular cyclic order-21 action on these arcs induced by vertex permutations: such an action would require a vertex permutation of order divisible by 21, impossible on seven vertices since disjoint cycles of lengths 7 and 3 need ten sites. The action on unordered pairs is faithful for n≥3. Equivalently the centralizer of a 7-cycle on the vertices is C7, so an independent commuting order-three vertex rotation cannot exist. The same affine action is regular on the directed arcs for every prime p≡3 mod4, with additive group F_p and multiplicative quadratic-residue subgroup of order (p−1)/2. This does not identify scalar Hamilton residues with a tournament.

## Three-bank count map, all cyclic moduli

For n≥3, let S⊂Z/n be nonempty, h=|S|, and take a named array w_(d,x) for d∈S, x∈Z/n. When S excludes zero and opposite differences this is a subset of physical tournament arcs x→x+d; arbitrary integer weights are allowed. Read all h step row sums, n tail sums and n head sums. Let A be the integral (h+2n)×hn read matrix with a column containing ones at R_d,T_x,H_(x+d), all other entries zero.

Fix d0∈S, put g=gcd(n,{d−d0:d∈S}), m=n/g. Then
```
coker A ≅ Z^(g+1) ⊕ Z/m,
rank_Q A = h+2n−g−1.
```
All nonzero Smith factors are 1 except the final one m (when m=1 all are units). Over any field the rank drops exactly one when its characteristic divides m and otherwise is unchanged. This is not the rank of a full affine Radon bank, only these three named classes.

Proof via exact presentation. The cokernel has generators R_d,T_x,H_y with relations R_d+T_x+H_(x+d)=0 for every d,x. Use d0 to eliminate T_x=−R_d0−H_(x+d0). The remaining relations say H_(y+s)−H_y=R_d0−R_d, independent of y, for s=d−d0. Such translations commute; the increments add, including negative steps. By Bézout some integer combination of these s and n equals g, so define c to be that combination of increments. Then H_(y+g)−H_y=c for all y. Iterating m times gives m c=0. For j=0,...,g−1 and k mod m,
```
H_(j+kg)=H_j+k c,
R_d=R_d0−[(d−d0)/g] c
```
where the bracket is taken mod m. Conversely take g+1 free symbols R_d0,H_0,...,H_(g−1), and one symbol c of order m; the displayed expressions and the eliminated T_x give a valid assignment of every generator satisfying every original column relation. Thus no hidden relation remains and the presentation proves the theorem integrally. For h=1, g=n, m=1 and the cyclic slot is trivial, as expected.

At n=7 and S={1,2,4}, g=1,m=7. There are 17 literal readings of 21 marks, rank 15 over Q,F2,F3, rank 14 over F7, and exactly one nonunit Smith slot 7. In particular the three-bank parity observer on arbitrary binary arc labels has 2^6 indistinguishable states per attainable transcript (six independent blind bits); the row+tail observer alone has rank h+n−1=9 and twelve blind bits. The latter rank follows by the connected complete bipartite incidence, or by directly eliminating its row/tail equations. This is the loss in named summed comparisons, not a theorem about the possible Hamilton counts H mod42. The dimension of the binary arc cube is 21, whereas the 21 odd scalar residues carry only log₂21 bits in a single read.

## Exact replay
The following performs ordinary integer row and column Euclidean operations, additionally feeding an offending residual entry into the pivot row whenever a pivot does not divide the remaining block. It verifies the rectangular Smith factors for 712 named step sets.
```js
const gcd=(a,b)=>{a=Math.abs(a);while(b)[a,b]=[b,a%b];return a};
function snf(A){
 A=A.map(r=>r.map(BigInt));let nr=A.length,nc=A[0].length,d=[];
 const row=(a,b,q)=>{A[a]=A[a].map((x,i)=>x+q*A[b][i])};
 const col=(a,b,q)=>{for(let i=0;i<nr;i++)A[i][a]+=q*A[i][b]};
 const swapc=(a,b)=>{for(let r of A)[r[a],r[b]]=[r[b],r[a]]};
 for(let k=0;k<Math.min(nr,nc);k++){
  let ii=-1,jj=-1;for(let i=k;i<nr&&ii<0;i++)for(let j=k;j<nc;j++)if(A[i][j]){ii=i;jj=j;break}
  if(ii<0)break;[A[k],A[ii]]=[A[ii],A[k]];swapc(k,jj);
  for(;;){
   let changed=false;
   for(let i=k+1;i<nr;i++)if(A[i][k]){
    row(i,k,-A[i][k]/A[k][k]);if(A[i][k])[A[k],A[i]]=[A[i],A[k]];changed=true;break
   }
   if(changed)continue;
   for(let j=k+1;j<nc;j++)if(A[k][j]){
    col(j,k,-A[k][j]/A[k][k]);if(A[k][j])swapc(k,j);changed=true;break
   }
   if(changed)continue;
   let bad=-1;for(let i=k+1;i<nr&&bad<0;i++)for(let j=k+1;j<nc;j++)
    if(A[i][j]%A[k][k]!==0n){bad=i;break}
   if(bad>=0){row(k,bad,1n);continue}break;
  }
  d.push(A[k][k]<0n?-A[k][k]:A[k][k]);
 }
 return d;
}
let checks=0;
function test(n,S){
 let h=S.length,g=S.reduce((g,d)=>gcd(g,d-S[0]),n),A=Array.from({length:h+2*n},()=>Array(h*n).fill(0));
 for(let i=0;i<h;i++)for(let x=0;x<n;x++){
  let j=i*n+x;A[i][j]=A[h+x][j]=A[h+n+(x+S[i])%n][j]=1;
 }
 let d=snf(A),m=n/g,rank=h+2*n-g-1;
 if(d.length!==rank||d.slice(0,-1).some(x=>x!==1n)||d.at(-1)!==BigInt(m))throw Error([n,S,g,d]);
 checks++;
}
for(let n=3;n<=15;n++){
 for(let a=1;a<n;a++){test(n,[a]);for(let b=a+1;b<n;b++)if(a+b!==n)test(n,[a,b])}
 for(let a=1;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)
  if(a+b!==n&&a+c!==n&&b+c!==n&&n<=11)test(n,[a,b,c]);
}
test(7,[1,2,4]);test(11,[1,3,4,5,9]);console.log(checks); // 712
```

## Archive lenses
- [Heptagon atoms and two actions](https://github.com/eliottcassidy2000/math/commit/66ef67461d4085e7785039a87ccb9af3c0bd5ce1) distinguishes additive rotation and unit multiplication. Their genuine composition here is semidirect.
- [Integral tensor separation and marked seam](https://github.com/eliottcassidy2000/math/commit/80020bcc600c79db3303695133eefe03e1542849) keeps both incident labels before eliminating a common middle coordinate. The above row relations exhibit exactly the resulting nonunit drift.
- [Paley observer bridge](https://github.com/eliottcassidy2000/math/commit/3cb9a3f662390f5416f5346f9964758ebbd131a8) builds a literal QR arc choice. This is the actual setwise carrier; no general extremal assertion from the archived analogy is needed.
- [Euler's minimal Radon bank](https://github.com/eliottcassidy2000/each-problem/commit/9ba53d351c496f92d421e7f9e83c57a860ba0040) and its [sharp largest Smith factor](https://github.com/eliottcassidy2000/each-problem/commit/3208260421845ba8025d2bbd047ddf218a75f495) show why characteristic-zero line recovery does not imply integral invertibility. The restricted three-bank map has a single explicit cyclic defect. The [matrix halves atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) motivates retaining both incidence labels rather than merely the CRT scalar. No LRC or Chan–Pak theorem follows.
