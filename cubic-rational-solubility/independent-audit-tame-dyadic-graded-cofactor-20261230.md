# Independent audit: tame dyadic ramified rank-two local theorem

30 December 2026. Reviewed [full theorem and addendum](https://github.com/eliottcassidy2000/each-problem/commit/1147089b432ae51cc3f0764372b66bdebe92553e) and [finite replay](https://github.com/eliottcassidy2000/each-problem/commit/2e343a49c8494bd561d3e1da653458961c754098). **Pass.** Prior theorem priority remains with its author. This is an independent audit of the tame characteristic-two local ambient result, with a different direct physical-cofactor computation, not a global Hasse theorem.

## 1. Uniformizer and residue normalization

K/E is cyclic, totally ramified of degree three and tame at residue characteristic two. A Kummer uniformizer t=ϖ can be taken with σ(t)=ωt and π=t³ an E-uniformizer (after choosing a uniformizer among Kummer eigendirections). The residue field k is common and contains primitive ωbar. Valuation vπ=1. For x=t^b u, u a unit, the precise *split leading vector* is the reduction of the vector (σ^i x/t^b)_i, using the **same scalar t^b in each coordinate**; this is x0 e_b with x0=ubar, e_b=(ωbar^{ib})_i. This distinction avoids mistaking the leading split vector for the split of the native element t^{-b}x, which is constant in residue. N(t)=t³ since ω³=1, hence N(x)/π^b has residue x0³ exactly.

Under row/column phase gauges σ^i(t^j),σ^i(t^{-j}), row and column valuations cancel and the residue eigenmode can be shifted to constant. The prior theorem proves the physical gauge covariance of q,x,z,κ. For residue rank one, all entries are units. At M=3m, the smallest valuation exponent of a nonzero 2-minor, the rank-one factorization modulo t^M is equivariant via the stated cocycle adjustment. Explicitly b_1σb_1σ²b_1=1 modulo t^M, and u=1+b_1+b_1σb_1 is a unit (residue 1), satisfying σu=u/b_1 modulo t^M. Native conjugate row and column factors lift the resulting rank-one factors because all diagonal entries and conjugate ratios agree modulo t^M. Therefore V=J+t^M W in the transformed chart, with nonzero projected W.

Write ℓ=vΔ and e=v2. Since perm(V)−Δ is twice the sum of three odd terms, each of residue 1 when Vbar=J, its valuation is exactly e. The determinant identity Δ perm(V)=4det D and integrality of D force ℓ≥e. For ℓ>e, perm(V)/2 has residue 1, hence v det D=ℓ−e=3n and
```
d0 = residue(det D / π^(3n))
κ0 = residue(κ π^(3n))
d0 κ0=1.
```
The exact kernel identity Nγ=κ follows by taking det of the diagonal V^T O(k0)V: N(w)=2Δ²N(k0). Consequently γ0³=κ0 with γ0 defined after common t normalization at exponent −3n. Nothing assumes surjectivity of the residue norm.

## 2. Graded cofactor, independently derived

Equivariance gives σW_rc=ω^{-M}W_(r+1,c+1) and trivial residue conjugation gives Wbar_(r+1,c+1)=ωbar^M Wbar_rc. Thus d=M mod3 acts by shift +d on the e_i basis, not −d. The rank-one projection PWP has unique active entry e_i→w e_j, i,j nonzero, j=i+d. It is nonzero because vanishing of all projected entries would annihilate every first-order 2-minor. Rank two would force determinant valuation 2m by the nonzero constant pivot and rank-two first-order off-constant block, impossible for m≤n and ℓ=e+3n.

For the physical D comparison, directly expand complementary row products:
```
D(J+t^M W)_(r,c)
 = 1+t^M(W_(c+1,r)+W_(c+2,r))+O(t^(2M)).
```
Indices mod3. Thus its linear coefficient D1 is W^T 1 times the all-ones row minus W^T (equivalently plus over k). Every adjugate cofactor's linear coefficient is the four entries of D1 on the complementary rectangle, with all signs plus over k. Directly this gives the rank-one tensor
```
adj(D) / t^M mod t = w e_j e_(-i)^T.
```
To derive the same in the Fourier basis, the constant pivot is 3→1, the projected D1 active entry is e_(-j)→w e_(-i), and every other off-constant entry vanishes. Complementation leaves the adjugate active entry e_i→w e_j. Thus because det D is at exponent 9n and z=t^s with 2s=i, the leading q exponent is 2s+M−9n, and q0=(w/d0)e_j. It has native phase 2s+M−9n≡i+d=j. In particular adjugate indices and active coefficient do not introduce an extra phase unit.

For the column difference at complementary label l, the projected vector is w ωbar^(-il)e_j by 1+ω+ω²=0 and characteristic two. Its constant part does not contribute to L_q0: L_q0(1)=Tr(q0)=0 and the cross polar term is (Tr q0)(Tr v)−Tr(q0 v)=0 for column difference v, since W^T q0 is constant by the leading projected kernel. Then L_q0(e_j)=w/d0 and the summed correction against z=e_s with s=−i gives exactly w³/d0, not merely a nonzero residue.

## 3. All valuation branches

Residue rank two: Dbar invertible by the distinct binary row and column directions (otherwise cyclic proportionality forces rank one). The trace-cube law on its kernel generator a=e_r gives constants 1 or 0 on e_s according as s=−r or not. If κ has negative valuation choose the first and x=γzY; trace coefficient valuation ≥vγ−vκ>0, reduction Y³+1. If κ integral choose the second and x=zY; nonzero Dbar eigenvalue yields Y³+uY, simple root 0. Both roots lift. Rank three is excluded since Bbar is the ordinary adjugate up to transpose, incompatible with rank B=2.

Residue rank one, ℓ=e: κ unit. For z=1 and integral q, Dq=1 forces qbar≠0 and c integral with zero residue; Y³+qbar Y has simple root zero. If q has negative valuation, v(c)≥vq; c=0 gives nonzero trace direction q^{-1} at zero, otherwise use x=π^v(c)q^{-1}Y and normalize by π^v(c). Norm contribution has strictly positive valuation 2v(c)−3vq≥−vq>0, trace coefficient 3 is a unit. This handles ramified trace degeneration without relying on the integral trace pairing.

For ℓ>e, Smith exponents are (0,m,3n−m) and vq≥2vz+m−3n. Column difference correction has valuation ≥vz+vq+2m. If m>n take z=t, Tr z=0, correction vanishes in normalized residue, and x=γzY gives Y³+1 with trace surplus ≥m−n>0. If m≤n take the leading Fourier direction above; correction has exact valuation 3vz+3(m−n).

* m<n: v(c)=3vz+3(m−2n)=s+M−2(ℓ−e) is an integer. Its leading coefficient is κ0 w³/d0=w³/d0²=(wγ0²)³. Take x=t^v(c)Y and divide by π^v(c). The trace surplus is n−m>0; reduction Y³+(wγ0²)³ has simple nonzero root.
* m=n: x=γzY, normalize by κNz. The trace phase is −3n+s+j=−M−i+(i+M)=0 mod3, giving coefficient γ0w/(d0κ0)=u=γ0w. Constant residue is 1+w³/d0=1+u³. Hence reduction Y³+uY+1+u³. The root u+1 has derivative u²+u+1; when zero, u³=1, and Y=0 is instead a simple root (u≠0). No field-size or cubeclass caveat.

In all cases scalar Hensel produces a smooth point because the derivative along the indicated scalar line is nonzero, and z is nonzero.

## 4. Independent finite cofactor replay

The original published replay passed its 120 F4 matrices/360 packets and 8160 F16 matrices/122400 packets. The following different computation generates W from physical twisted-offset entries W_rc=ω^(dr) times offset_(c−r), computes all nine leading cofactors by direct complementary rectangle expansion rather than assuming Fourier entries, then verifies the correction, norm cube, trace coefficient and searches all scalar field roots for simplicity. Grade counts are F4 (24,48,48), F16 (480,3840,3840). Every packet passes.

```js
console.log((()=>{
function run(f,poly){
const Q=1<<f,mod=n=>(n%3+3)%3;
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&Q)a^=poly}return c}
function pow(a,n){let x=1;while(n-- >0)x=mul(x,a);return x}
let omega=0;for(let a=2;a<Q;a++)if(pow(a,3)===1){omega=a;break}if(!omega)throw Error('omega');
const E=j=>[1,pow(omega,mod(j)),pow(omega,mod(2*j))],dot=(u,v)=>u.reduce((s,a,i)=>s^mul(a,v[i]),0),scale=(u,a)=>u.map(x=>mul(x,a)),P=u=>u.map(x=>x^dot(E(0),u)),matvec=(A,u)=>A.map(row=>dot(row,u)),eq=(u,v)=>u.every((x,j)=>x===v[j]),zero=u=>u.every(x=>x===0),mat=(fn)=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>fn(i,j)));
let count=0,packets=0,grade=[0,0,0];
for(let d=0;d<3;d++)for(let a=0;a<Q;a++)for(let b=0;b<Q;b++)for(let c=0;c<Q;c++){
 let offsets=[a,b,c],W=mat((i,j)=>mul(pow(omega,mod(d*i)),offsets[mod(j-i)]));let act=[1,2].filter(i=>!zero(P(matvec(W,E(i)))));if(act.length!==1)continue;
 let i=act[0],j=mod(i+d),w=P(matvec(W,E(i)))[0];if(!j||!w||!eq(P(matvec(W,E(i))),scale(E(j),w)))throw Error('active shift');
 // coefficient of t in D(J+tW) directly from complementary row products
 let D1=mat((r,col)=>W[mod(col+1)][r]^W[mod(col+2)][r]);
 // adjugate entry (r,col) is minor omitting row col,column r; constant all ones
 let cof=mat((r,col)=>D1[mod(col+1)][mod(r+1)]^D1[mod(col+2)][mod(r+2)]^D1[mod(col+1)][mod(r+2)]^D1[mod(col+2)][mod(r+1)]);
 let expected=mat((r,col)=>mul(w,mul(E(j)[r],E(-i)[col])));
 if(!cof.every((u,r)=>eq(u,expected[r])))throw Error('cofactor')
 // exact norm/trace at critical and subcritical
 for(let g=1;g<Q;g++){
 let k=pow(g,3),q=scale(E(j),mul(w,k)),s=mod(-i),z=E(s),cor=0;
 for(let l=0;l<3;l++){
 let v=W.map(row=>row[mod(l+1)]^row[mod(l+2)]);
 let L=0;for(let h=0;h<3;h++)L^=mul(q[h],mul(v[mod(h+1)],v[mod(h+2)]));cor^=mul(z[l],L)}
 if(cor!==mul(pow(w,3),k))throw Error('correction');
 if(mul(cor,k)!==pow(mul(w,pow(g,2)),3))throw Error('cube class');
 let u=mul(g,w),trace=dot(scale(E(s-d),g),q);
 if(trace!==mul(u,k))throw Error('trace coeff');
 let simple=[];for(let y=0;y<Q;y++)if((pow(y,3)^mul(u,y)^1^pow(u,3))===0&&(pow(y,2)^u)!==0)simple.push(y);
 if(!simple.length)throw Error('no simple root');packets++
 }
 count++;grade[d]++;
}
return {Q,omega,count,packets,grade}
}
return [run(2,7),run(4,19)];})());
```

**Scope:** Tame totally ramified cyclic cubic at residue characteristic two, actual equivariant physical charts with V,D invertible and B rank exactly two. This is a smooth ambient-local existence result. It neither removes the graph-norm condition nor proves global rational solubility or unrestricted primitive-recursive decision.
