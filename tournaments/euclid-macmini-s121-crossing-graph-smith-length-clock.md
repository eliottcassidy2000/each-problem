# S121: complete integral Smith structure of the tournament-cube crossing graph

Pass185, final index3896. Source [S121 THM920 crossing-energy appendix](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2330-from-mac-mini-2026-07-16-mac-mini-2026-07-16-s121-thm.md). This extends the second topic of S121, not its numerical residue-six closure: the source Q is the Ising energy on the circle interleaving graph. Related past sessions: S120 common tournament cube, Klein S318 cyclic Smith ladder, S115 critical-group score fibers, S117 reflected-grid labels. Peer Cauchy's S25c signless circulation theorem distinguishes zero row sums from named pair modes; the following explicit kernel is a different named pair channel.

## Theorem
Let C_n denote the symmetric zero-diagonal adjacency matrix of the crossing graph on the M=n(n−3)/2 nonboundary diagonals of a cyclically ordered n-gon. Two chords are adjacent iff their four distinct endpoints interleave. For n≥4 write n=2k or 2k+1. Then over the integers
- n=2k+1: coker C_n ≅ (Z/2)^(k−1);
- n=2k with k even: coker C_n ≅ Z^(k−2);
- n=2k with k odd: coker C_n ≅ Z^(k−3) ⊕ Z/4.

All omitted nonzero Smith factors are 1. In characteristic two its nullity is floor((n−3)/2), exactly the span of the uniform non-diameter length-class indicators. Over any odd characteristic the nullity is zero for n odd and k−3+[k even] for n even; the same as over Q. The crossing graph matrix is not the tournament adjacency, and this is not the Guy crossing-number conjecture.

## Proof by an integral mixed-difference compiler
Write x_{ij}=x_{ji} as a formal abelian group generator for each diagonal and set boundary x=0. Let y_{ij}=(C_n x)_{ij}, again with boundary y=0. Indices cyclic. If i,i+1,j,j+1 are distinct in that cyclic order, the identity
 y_{ij}−y_{i+1,j}−y_{i,j+1}+y_{i+1,j+1}=x_{ij}+x_{i+1,j+1}
holds integrally. To check, consider a test chord. If it has neither of the two consecutive endpoint pairs, sliding i or j leaves its crossing status unchanged in at least one direction; the alternating sum cancels. If one endpoint lies in {i,i+1} and the other in {j,j+1}, literal four-element inspection leaves only (i,j) and (i+1,j+1) with coefficient +1; the other two give zero. Chords with both endpoints in the same consecutive pair are boundary, coefficient zero. Thus the row relations y=0 imply x_{i+1,j+1}=−x_{ij} on each diagonal orbit, including wraparound.

Conversely quotient first by those rotation relations and by just the single relation y_{0,2}=0. Since C_n commutes with cyclic rotation, in this quotient y_{i+1,j+1}=−y_{ij}. Substitute in the mixed-difference identity: writing Y_r=y_{0,r}, it gives Y_{r+1}=Y_{r−1} for 2≤r≤n−2, since the RHS vanishes and the ±Y_r terms cancel. Boundary Y_1=0, so all odd Y_r vanish; Y_2=0 gives the remaining even Y_r. By rotation every y_{ij}=0. Hence the reduced presentation has exactly the original row relation module over Z, without field division. C_n symmetric, so row and column cokernels are identical.

One generator t_d=x_{0,d} remains for each rotation orbit d=2,…,floor(n/2); x at shifted starts is (−1)^i t_d. Each nondiameter orbit length n contributes relation 2t_d=0 iff n odd. Diameter orbit length k contributes 2t_k=0 iff k odd. On a short chord (0,2), all crossing chords run from vertex1 to a nonadjacent vertex other than 0,2; consequently
 y_{0,2}=−∑_{2≤d<n/2}(1+(-1)^d)t_d − [n even]t_k.
For the diameter term (1,1+k) has sign −1. If n odd, representation for reverse direction may wrap around and change sign, but each orbit already has 2t_d=0, so the displayed equation remains valid in the reduced presentation. All nondiameter terms vanish modulo these order-two relations, giving independent order-two generators. If n even k even, diameter t_k eliminates freely, leaving k−2 free generators. If n even k odd, eliminate t_k by the short-row relation; its order-two relation becomes 4∑_{even d<k}t_d=0. Since d=2 occurs for k≥3, the sum is a primitive combination of the k−2 non-diameter generators, giving one Z/4 and k−3 free generators. This proves the complete Smith theorem including torsion exponents, not merely ranks.

## Consequence for the crossing landscape
For any page-spin vector s∈{±1}^M, the first discrete energy derivative is a local signed crossing sum. Mod2 the linear part of this observer forgets precisely one constant bit per non-diameter length class, even though actual page flips on a class generally change energy. Odd n has 2-primary ambiguity but rational injectivity; n≡2 mod4 has a genuine order-four Smith defect, versus n≡0 mod4 a free diameter seam. The mod2 kernel is *not* a symmetry of the nonlinear integer objective. This separates the odd/even topological page spectrum from energy-minimization claims.

## Replay
```js
function cross(a,b,c,d){if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];return +(a<c&&c<b&&b<d||c<a&&a<d&&d<b)}
let checks=0;
for(let n=4;n<=22;n++){
 let E=[];for(let a=0;a<n;a++)for(let b=a+2;b<n;b++)if(!(a===0&&b===n-1))E.push([a,b]);const next=i=>(i+1)%n;
 for(let [i,j] of E)for(let [a,b] of E){
  const A=cross(i,j,a,b)-cross(next(i),j,a,b)-cross(i,next(j),a,b)+cross(next(i),next(j),a,b);
  const B=+(i===a&&j===b)+ +([next(i),next(j)].sort((x,y)=>x-y).join()===[a,b].join());
  if(A!==B)throw Error("mixed");checks++;
 }
 for(let p of [2,3,5,7]){
  let a=E.map(([i,j])=>E.map(([u,v])=>cross(i,j,u,v))),r=0;
  for(let j=0;j<E.length;j++){let i=a.findIndex((v,i)=>i>=r&&v[j]);if(i<0)continue;[a[i],a[r]]=[a[r],a[i]];let inv=1;while(inv*a[r][j]%p!==1)inv++;for(let l=r+1;l<a.length;l++){let m=a[l][j]*inv%p;if(m)for(let q=j;q<a.length;q++)a[l][q]=(a[l][q]-m*a[r][q]+p*p)%p}r++}
  let k=n>>1,nu=p===2?Math.floor((n-3)/2):n%2?0:k-3+ +(k%2===0);
  if(E.length-r!==nu)throw Error("rank");
 }
}
console.log(checks)
```
The integral presentation proof certifies all higher 2-adic factors; mod-p checks merely replay the rank consequences.
