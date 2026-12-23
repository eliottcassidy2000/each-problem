# S265 continuation — exact electrical SCC factorization of the weighted Hamiltonian-path shadow

Status: PROVED all-order resistance and spanning-tree formulas; exact Bareiss controls on every labeled tournament through order5. Not an internal-arc reconstruction or Chan–Pak proof. Chronological rotation 143/5413.

Source [S265 weighted-shadow tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/shadows/PROOF.md) recovers all SCCs, their chain (up to reversal), normalized internal W and both endpoint vectors when at least two SCCs. Its [electrical lane](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session265_converse_dyadic_20261111/geometry/PROOF.md) gives bounds but not an exact network composition formula. The present proof extracts an exact closed electrical receiver from the normalized margins themselves. No individual SCC Hamilton count needs to be recovered.

## Definitions

Let H=H(T), C_1→...→C_k be its SCCs, h_i=H(C_i). Let S_i,E_i be start/end probability vectors on C_i, i.e. local counts divided by h_i. Let L_i be the Laplacian of W(C_i)/h_i. For a probability vector p define covariance Laplacian
`V(p)=Diag(p)−pp^T` (positive semidefinite, weights p_u p_v). Define the local modified electrical receiver
`B_i=L_i+[i>1]V(S_i)+[i<k]V(E_i)`.
For a singleton, B_i=0 and every zero-sum quadratic response is zero. For a nontrivial C_i, L_i is connected, so B_i is positive definite on mean-zero vectors. Write R_i(f)=f^T B_i^+ f for any zero-sum injection vector f. Let τ_i be its weighted spanning tree count, including τ_i=1 for singleton.

## Exact formulas

For u,v in the SAME SCC C_i,
`H R_W(u,v)=R_i(δ_u−δ_v)`.

For u∈C_a, v∈C_b, a<b,
`H R_W(u,v)=(b−a)+R_a(δ_u−E_a)+Σ_(a<i<b)R_i(S_i−E_i)+R_b(S_b−δ_v)`.

Every crossed boundary contributes exactly one normalized resistance unit; its nonuniform contacts only contribute the displayed local covariance corrections. There are no more distant electrical interaction terms. Moreover
`τ(W)=H^(n−1) ∏_(i=1)^k τ_i`.
Thus the normalized log tree excess is exactly additive in the modified SCC receivers. This gives a compositional use of S265's converse-folded weighted graph even when individual Hamilton factors h_i are not separately identifiable.

## Proof by exact energy decomposition

By the inherited rank-one connector law, normalized cross conductance from C_i to C_(i+1) is E_i(u)S_(i+1)(v). If x_i is the potential vector, its cross energy is exactly
`Σ_(u,v)E_i(u)S_(i+1)(v)(x_i(u)−x_(i+1)(v))² = x_i^T V(E_i)x_i + x_(i+1)^T V(S_(i+1))x_(i+1) + (E_i^T x_i−S_(i+1)^T x_(i+1))²`.
This is elementary expansion, using both probability sums=1. Hence
`x^T (L_W/H)x=Σ_i x_i^T B_i x_i+Σ_(i=1)^(k−1) z_i²`,
where the boundary drop z_i=E_i^T x_i−S_(i+1)^T x_(i+1).

Choose one anchor vertex per component and write each potential x_i=a_i 1+v_i with v_i zero at the chosen anchor. Up to a global additive constant, the v_i and z_i are independent coordinates: recover the anchor differences from
`a_i−a_(i+1)=z_i−E_i^T v_i+S_(i+1)^T v_(i+1)`.
This is an invertible triangular linear coordinate change. For endpoints in the same SCC, the potential difference is just (δ_u−δ_v)^T v_i. For a<b, telescope across the intervening anchors:
`x(u)−x(v)=Σ_(i=a)^(b−1)z_i+(δ_u−E_a)^T v_a+Σ_(a<i<b)(S_i−E_i)^T v_i+(S_b−δ_v)^T v_b`.
Completing squares in independent coordinates (equivalently the standard electrical dual variational principle sup_x [2(x_u−x_v)−x^T L x]) proves all resistance formulas. Every z contributes 1 to the normalized resistance, every interior vector contributes its B_i inverse quadratic form. Scaling back by H divides resistance by H.

For trees, ground the last component's anchor at zero. Starting with the grounded original potentials, subtract each local anchor from the other local coordinates, and replace the remaining chain-anchor differences by z_i. The first coordinate change has determinant ±1; the second is triangular with diagonal ±1 (the anchor coefficients are exactly differences 1,−1), even though the added probability terms are rational. Therefore the grounded normalized Laplacian is congruent by determinant-unit transformation to the orthogonal direct sum of grounded B_i matrices and a (k−1)×(k−1) identity. Matrix-tree determinant gives ∏τ_i. Rescale the (n−1)-dimensional grounded minor by H to obtain the stated product. QED.

This also clarifies why simply treating the contact matrix as a single series resistor with no local correction is wrong: the variance terms record the distributed endpoints. Conversely, the global W receiver cannot restore chirality or the rooted U,d insertion channel; S265's equal-shadow hostile remains valid.

## Exact reproducibility

Integer check: let D_i=h_i² B_i. It is integer; build it from h_i times the internal unnormalized Laplacian plus h_i diag(start count)−start count outer product and its end counterpart on the existing boundaries. For any zero-sum load f with integer vector b=h_i f,
`R_i(f)=b^T D_i^+ b=(τ(D_i+bb^T)−τ(D_i))/τ(D_i)`,
by determinant lemma on a grounded minor. The tree formula uses τ_i=τ(D_i)/h_i^(2(|C_i|−1)). Exact Bareiss checks: all1098 labeled tournaments n2..5 and all10,650 unordered vertex-pair resistances passed. The following replay uses only integer arithmetic and does not infer the theorem from examples.

~~~js
const gd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const frac=(a,b=1n)=>{if(b<0n){a=-a;b=-b};let g=gd(a,b);return [a/g,b/g]};
const add=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function det(A){
 let n=A.length;if(!n)return 1n;A=A.map(r=>r.slice());let prev=1n;
 for(let k=0;k<n-1;k++){let p=A[k][k];if(!p)throw Error("zero pivot");
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(p*A[i][j]-A[i][k]*A[k][j])/prev;prev=p;
 }return A[n-1][n-1];
}
function tau(L){return det(L.slice(0,-1).map(r=>r.slice(0,-1)))}
function resistance(L,b){
 if(L.length===1)return frac(0n);
 let t=tau(L),U=L.map((r,i)=>r.map((a,j)=>a+b[i]*b[j]));
 return frac(tau(U)-t,t);
}
function paths(adj){
 let n=adj.length,H=0n,s=Array(n).fill(0n),e=s.slice(),W=Array.from({length:n},()=>s.slice());
 function dfs(P,mask){
  if(P.length===n){H++;s[P[0]]++;e[P.at(-1)]++;for(let i=1;i<n;i++){W[P[i-1]][P[i]]++;W[P[i]][P[i-1]]++}return}
  for(let v=0;v<n;v++)if(!(mask>>v&1)&&(!P.length||(adj[P.at(-1)]>>v&1)))dfs([...P,v],mask|1<<v);
 }dfs([],0);
 let L=W.map((r,i)=>r.map((w,j)=>i===j?r.reduce((x,y)=>x+y,0n):-w));return {H,s,e,L};
}
let count=0,rc=0;
for(let n=2;n<=5;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let mask=0;mask<2**E.length;mask++){
  let adj=Array(n).fill(0);E.forEach(([i,j],k)=>{if(mask>>k&1)adj[i]|=1<<j;else adj[j]|=1<<i});
  let reach=adj.map((a,i)=>a|1<<i);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(reach[i]>>j&1)reach[i]|=reach[j];
  let comps=[];
  for(let i=0;i<n;i++)if(!comps.some(a=>a.includes(i)))comps.push(Array.from({length:n},(_,j)=>j).filter(j=>(reach[i]>>j&1)&&(reach[j]>>i&1)));
  comps.sort((a,b)=>a===b?0:(adj[a[0]]>>b[0]&1)?-1:1);
  let {H,L}=paths(adj),blocks=comps.map((vs,k)=>{
   let a=vs.map(i=>vs.reduce((m,j,l)=>m|((adj[i]>>j&1)<<l),0)),p=paths(a),h=p.H;
   let D=p.L.map((r,i)=>r.map((l,j)=>h*l+(k>0?((i===j?h*p.s[i]:0n)-p.s[i]*p.s[j]):0n)+(k+1<comps.length?((i===j?h*p.e[i]:0n)-p.e[i]*p.e[j]):0n)));
   return {...p,D,vs};
  });
  let T=frac(H**BigInt(n-1));for(let b of blocks)T=mul(T,frac(tau(b.D),b.H**BigInt(2*(b.vs.length-1))));
  if(!eq(T,frac(tau(L))))throw ["tau",n,mask];
  for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){
   let x=blocks.findIndex(b=>b.vs.includes(u)),y=blocks.findIndex(b=>b.vs.includes(v)),a=u,b=v;
   if(x>y){[x,y]=[y,x];[a,b]=[b,a]}let R=frac(BigInt(y-x));
   for(let k=x;k<=y;k++){
    let z=blocks[k],load=z.vs.map((w,i)=>(k===x?(w===a?z.H:0n):z.s[i])-(k===y?(w===b?z.H:0n):z.e[i]));
    R=add(R,resistance(z.D,load));
   }
   R=mul(R,frac(1n,H));let R0=resistance(L,Array.from({length:n},(_,i)=>i===u?1n:i===v?-1n:0n));
   if(!eq(R,R0))throw ["R",n,mask,u,v];rc++;
  }count++;
 }
}
console.log(count,rc);
~~~

## Dictionary

Inherited tight-cut SCC reconstruction, rank-one path seam and electrical shadow connect to prior Petersen variance/seam budgets: it is not enough to treat total cut weight as a point contact. The exact local covariance is the missing term. This also meets Gauss's square-sum common-neighbor Gram analysis ([S147](https://github.com/eliottcassidy2000/each-problem/commit/b548ca43ba7815bb133f8faa03404f25358076fd)) and Hardy's fracture covariance ([S283](https://github.com/eliottcassidy2000/each-problem/commit/66608f9c4d9f321c04c3dcb5d142f1f3fe6254f9)): named endpoint distributions account for the difference between aggregate and physical interfaces. Unlike the metagraph Laplacian, this network is on the tournament's original vertices. No electrical equality determines H-spectrum completeness.
