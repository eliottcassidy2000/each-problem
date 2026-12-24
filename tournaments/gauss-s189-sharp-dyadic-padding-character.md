# S189: minimal geometric-profile width and exact ordinary-padding obstruction

**Proved:** the exact TT profile widths at every dyadic precision; nonuniform source thickening along the actual prime-ancestor tree; an exact finite criterion for normalizing an arbitrary tournament by adjoining transitive singletons; universal ordinary-padding success through modulus 128, sharp failure at 256. The third statement concerns *ordered padding*, distinct from inflating every old vertex. No unrestricted reconstruction or absolute-shtuka existence is claimed.

Read [S189 navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S189.md), the [Seidel energy theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/seidel_energy/PROOF.md), its [source-thickening integration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/thickening/PROOF.md), collision distance tomography and circuit port accounting. Source already proves separation after sufficiently dyadic inflation. Here we price exact widths for its geometric profile criterion and derive a distinct padding obstruction that cannot be repaired by increasing that padding.

## 1. Geometric profile in color coordinates

For nonempty tournament A, ordered nonempty path covers q_k(A) and color polynomial P_A(t)=sum_k binom(t,k)q_k(A), H=P_A(1) odd. The all-order geometric congruence is q_k(A)/H ≡(-2)^(k−1) mod 2^L for all k>=1; division by H is in the odd-unit ring. By binomial inversion this is **equivalent** to
```
P_A(j)/H = 1 if j odd, 0 if j even (mod 2^L)
```
for every nonnegative integer j (evaluate the binomial sum of the geometric sequence). It suffices to check j modulo 2^L since P_A has integer coefficients: q_k/k! is an integer by the free permutation of ordered cover slots; each binomial term is q_k/k! times the integer falling factorial.

For TT_N, P(t)=t^N and H=1. The even test at j=2 is exactly N>=L (sufficient also for all even j). The odd test is exactly that the exponent of the odd-unit group divides N. Put e_L=1 for L=1,2 for L=2, and 2^(L−2) for L>=3. These exponents follow from the elementary 2-adic square-unit structure, or the order of 5 and unit decomposition into ± powers of 5. Therefore
```
TT_N has geometric profile modulo 2^L iff N>=L and e_L divides N.
N_min(L)=e_L ceil(L/e_L).
```
Values for L=1,2,3,4,5,6,7,...: 1,2,4,4,8,16,32,... . In particular for L>=4 the exact minimum is 2^(L−2), a factor four below the original sufficient 2^L. This is a sharp width for the geometric congruence, not necessarily the smallest width that separates a given quotient.

## 2. Ancestor-dependent thickening

Use S189's computed sufficient L_Q=1+v2(E(Q)) for each actual prime quotient in the original strong-module tree. Let each old vertex v have L_v=max of those L_Q whose node contains v, or 0 if no prime ancestor. Replace v by a TT cell of width N_v=N_min(L_v) for L_v>=1, otherwise use one vertex. More generally any widths satisfying the exact divisibility/size tests locally work.

The S189 prime-tree preservation proof does not require all cell sizes equal: every cell is nonempty and transitive. At a prime node no proper module can overlap a child or unite several children because its support in the prime quotient would be a nontrivial module or force a source/sink; at a linear node only singleton padding expands, and recurse within old strong components. Thus no new prime quotient type is introduced, and prime-node child sets are exactly the inflated original children. For each prime Q, every cell inside its node has geometric profile modulo 2^L_Q. S189 substitution closure then gives the normalized geometric profile for each entire inflated child of Q. Apply its fixed-ambient separator at the highest changed prime node and restore all disjoint equal-profile outsiders, exactly as in the reviewed thickening proof. Linear highest nodes are handled by its ordered-block separator.

Hence source-relative separation of every nontrivial original-inflated-module XOR family holds at total old vertex order sum_v N_v. This improves the global uniform exponent allocation, not the correctness of the existing source. Vertices with no prime ancestor need no thickening at all. The separation theorem remains source-relative; it does not compare arbitrary pairs of outputs, nor give separation of the original uninflated core.

## 3. A different question: can one normalize by ordinary ordered TT padding?

Fix A itself and adjoin TT_N by ordered sum (before or after; N may be 0). Then P(t) multiplies by t^N, and H stays unchanged. This is NOT the arbitrary substitution TT_N inflation in Section2.

Use the established odd-cycle packing formula for the color polynomial (see the archive [pair-cover readout](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/chanpak_pair_cover_readout_20261114/PROOF.md)): only powers with the same parity as n=|A| occur; the leading coefficient at t^n is1, every lower coefficient is even. Equivalently
```
P_A(t)=t^n R(t^(-2)),
R(X)=1+sum_{e>=1} a_e X^e, a_e even nonnegative, H=R(1).
```
The negative exponents cancel in the displayed polynomial. Define f(u)=R(u)/H modulo 2^L for u in U={odd squares}={1 mod8} (L>=3, with U trivial when L=3). This is a map U→U, in fact into 1 mod16 by the even a_e. The group U is cyclic generated by 9, order 2^(L−3); this follows by the elementary lifting v2(9^(2^d)−1)=3+d and the count of residues 1 mod8.

The odd-unit test for the padded polynomial is
```
j^(n+N) f(j^(-2))=1  for every odd j.
```
At L>=2, comparison j and −j forces n+N even. For L>=3, the map j↦j^(-2) is onto U. Thus the equation is equivalent to f(u)=u^d for every u in U, with d=(n+N)/2 modulo |U|. Since U is cyclic, **ordinary padding is possible at precision L>=3 iff f is a group homomorphism**. A finite exact test is: find d from f(9)=9^d and check f(9^j)=f(9)^j for one full period. If it fails, no amount of ordered transitive padding can succeed. If it passes, N≡2d−n modulo e_L. For L=1,2 the square subgroup is trivial and the odd test is just N≡−n modulo e_L.

The even-unit tests require N v2(j)+v2(P_A(j))>=L for every nonzero even residue j mod2^L, with valuation infinity at zeros. j=0 vanishes anyway for nonempty A. Their exact combined lower bound is
```
N0=max(0, max_{nonzero even j mod 2^L}
         ceil((L−min(L,v2(P_A(j))))/v2(j))).
```
The least allowed N is the smallest nonnegative integer in the odd-unit congruence class at least N0. This is an exact finite algorithm, not just a sufficient padding prescription. Its residue checks may be exponential in L.

## 4. Sharp universal padding boundary: seven bits

Write f(1+X)=1+mu1 X+mu2 X²+..., where mu_k=R^(k)(1)/(k! H) is an even 2-adic integer for k>=1. For u=1+X and v=1+Y in U, both X,Y multiples of 8. Constant, pure, and linear terms cancel in f(uv)−f(u)f(v). Its degree-two mixed coefficient is
```
C=mu1+2mu2−mu1².
```
All degree-three and higher coefficients in the mixed defect are even: each nonconstant coefficient in either f expansion is even, and the products preserve this property. Thus for L<=10 (2^10=1024), every degree>=3 term vanishes modulo 2^L, because each contains at least three factors divisible by8 and has even coefficient. Hence
```
f(uv)−f(u)f(v) = C X Y  (mod 2^L),  L<=10.
```
C is even. Therefore for EVERY tournament f is a homomorphism modulo 128 (L<=7). For L=8,9,10 the exact padding condition is v2(C)>=L−6: sufficiency is immediate; necessity follows by taking X=Y=8, actual elements u=v=9. At L=8 this simplifies to R'(1) divisible by4 since H odd, 2mu2 and mu1² divisible by4.

The directed triangle has P(t)=t³+2t, R(X)=1+2X, H=3. Then C=2/9, valuation1. It cannot be normalized by ANY ordered transitive padding modulo 256, hence not at any higher precision either. This is the first possible obstruction (every tournament is paddable through modulo128), and its minimum old order is three (orders1,2 are transitive). Its exact least padding lengths for L1..7 are 0,1,1,5,9,9,25; thereafter impossible. In contrast, replacing every vertex by a sufficiently dyadic transitive cell always works by the original substitution closure. The two operations are genuinely different.

This seven-bit boundary is useful for the older fixed-point and receiver theories: an increase in the ordinary neutral pad can never resolve a failed odd-unit character. The missing information is an exact multiplicative defect of the polynomial across unit charts, not the number of available vertices.

## 5. Exact controls and connections

All 1,099 labelled tournaments on orders1–5 (sum 1+2+8+64+1024); independent subset path counts and ordered-cover convolution recover integer P coefficients. The exact finite padding criterion at L1..10 gives:
- L1..7: 1099 possible, 0 impossible at each precision.
- L8: 697 possible, 402 impossible.
- L9: 433 possible, 666 impossible.
- L10: 313 possible, 786 impossible.
999,786 literal normalized color-value congruence checks after computed padding; the small C3 minimum lengths above are exact. The power map obstruction proof and all-order width/ancestor arguments are independent of these finite controls.

Roots S93 Frobenius precision, S112 mixed-weight root fibers, S153 local-global comparison; connect Littlewood KP S28 irreducible profile monoid and Lagrange's exact lattice support densities: multiplying a color polynomial by a monomial moves its exponent on every odd unit but cannot alter its multiplicative character defect. This is a genuine finite local chart comparison relevant to absolute shtuka; no global arithmetic-geometric existence is inferred.

## Replay (Node.js)
```javascript
console.log(Function("function poly(R){let n=R.length,L=1<<n,A=new Float64Array(n*L),H=Array(L).fill(0);H[0]=1;for(let i=0;i<n;i++)A[(1<<i)*n+i]=1;for(let s=1;s<L;s++)for(let i=0;i<n;i++){let x=A[s*n+i];H[s]+=x;if(x){let b=R[i]&~s;while(b){let u=b&-b;b^=u;A[(s|u)*n+31-Math.clz32(u)]+=x}}}let D=Array(L).fill(0);D[0]=1;let P=Array(n+1).fill(0),F=[1],fac=1;for(let k=1;k<=n;k++){let E=Array(L).fill(0);for(let s=1;s<L;s++)for(let t=s;t;t=(t-1)&s)E[s]+=H[t]*D[s^t];D=E;fac*=k;let J=Array(k+1).fill(0);for(let i=0;i<F.length;i++){J[i]-=(k-1)*F[i];J[i+1]+=F[i]}F=J;let q=D[L-1]/fac;if(!Number.isInteger(q))throw Error(\"factor\");for(let i=0;i<F.length;i++)P[i]+=q*F[i]}return [P,H[L-1]]}\nfunction board(n,m){let R=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>k++&1)R[i]|=1<<j;else R[j]|=1<<i;return R}\nfunction mod(a,m){return ((a%m)+m)%m}function inv(a,m){for(let i=1;i<m;i+=2)if(a*i%m===1)return i;throw Error(\"inv\")}\nfunction evalp(P,x,m){let y=0;for(let i=P.length-1;i>=0;i--)y=mod(y*x+P[i],m);return y}\nfunction root(P,H,L){let m=1<<L,I=inv(H%m,m),n=P.length-1,R=[];for(let j=0;j*2<=n;j++)R.push(P[n-2*j]);let lambda=L===1?1:L===2?2:1<<(L-2),d=0;if(L>=3){let u=mod(evalp(R,9,m)*I,m),v=1;while(v!==u&&d<lambda/2){v=v*9%m;d++}if(v!==u)return null;let a=1,b=1;for(let j=0;j<lambda/2;j++){if(evalp(R,a,m)*I%m!==b)return null;a=a*9%m;b=b*u%m}}\nlet e=0;for(let a=2;a<m;a+=2){let b=evalp(P,a,m);if(!b)continue;let v=0,w=a;while(!(w%2)){v++;w/=2}let k=0;while(!(b%2)){k++;b/=2}e=Math.max(e,Math.ceil((L-k)/v))}let N=mod(2*d-n,lambda);while(N<e)N+=lambda;return N}\nlet counts={},controls=0,small=[],bad=[];for(let n=1;n<=5;n++)for(let z=0;z<1<<(n*(n-1)/2);z++){let R=board(n,z),[P,H]=poly(R);for(let i=0;i<n;i++){if(i%2!==n%2&&P[i])throw Error(\"parity\");if(P[i]%2)throw Error(\"even\")};let polyR=P.filter((_,i)=>i%2===n%2).reverse(),A=polyR.reduce((s,v,i)=>s+i*v,0),B=polyR.reduce((s,v,i)=>s+i*(i-1)/2*v,0),C=(A+2*B)*H-A*A;\nfor(let L=1;L<=10;L++){let N=root(P,H,L);if(!counts[L+\"\"])counts[L]=[0,0];counts[L][N===null?1:0]++;if(L<=7&&N===null)throw Error(\"universal\");if(L>=8&&((C%2**(L-6)===0)!==(N!==null)))throw Error(\"criterion\");if(N!==null){let m=1<<L;for(let j=0;j<m;j++){let u=1,b=j,k=N;while(k){if(k%2)u=u*b%m;b=b*b%m;k=Math.floor(k/2)}if(evalp(P,j,m)*u%m!==(j%2?H%m:0))throw Error(\"pad\");controls++}}if(n===3&&z===5)small.push([L,N]);if(n===3&&N===null&&L===8)bad.push([z,P,H]);}}\nreturn {counts,controls,small,bad}")());
```
