# C094: exact minimum polarized repair of a marked finite obstruction group

2026-12-30, Fermat. Companion to [the Collatz inverse-cylinder extension](https://github.com/eliottcassidy2000/each-problem/commit/ea62e250bc225a5010050da6928b755a7fecaf1c). Conversation C094 is read in full (owner attachment F0D0483V8P9, offsets [936539,946284), FNV-1a d581282c of entire source). It proposes, conditional on the supplied Sha-realization theorem, placing a root-pinned group F_3^10 ⊕ Z/9 ⊕ F_5^11 as a direct summand of a Tate–Shafarevich group. Abstract group realization alone does not preserve a marked pairing. We give an exact minimal defect formula for this next gate.

## 1. Sharp completion theorem

Let D be a finite abelian group with a specified alternating bilinear form b:D×D→Q/Z, possibly degenerate. Seek a finite abelian group C and a perfect alternating pairing on D⊕C whose restriction to the literal named D is b. This is a **direct-summand**, not merely injection, condition.

For each p-primary component and e≥1, define the intrinsic exponent layer
    V_e = D_p[p^e] / (D_p[p^(e−1)] + p D_p[p^(e+1)]).
Its dimension n_e over F_p is the multiplicity of Z/p^e in D_p. The alternating form
    b_e(x,y) = p^(e−1) b(x,y)   in (1/p)Z/Z≅F_p
is well-defined on V_e: a term killed by p^(e−1) gives zero; replacing x by pz with p^(e+1)z=0 also gives zero because y is killed by p^e. Let k_e=dim ker b_e (nullity over F_p). Then the smallest possible complement, in group order, has the unique abelian-group type
    C_min ≅ ⊕_{p,e} (Z/p^e)^(k_e).
In particular its order is exactly ∏_{p,e} p^(e k_e). This is a complete minimum for abstract alternating direct-summand repair, with all named original entries of b retained.

### Proof

Cross-prime pairing entries vanish, so work with one p. Choose cyclic generators x_i of length p^(e_i), in increasing exponent order, and dual generators x_i^* of the same lengths. The adjoint D→D^* of b has row-i, column-j coefficient p^(e_i) b(x_i,x_j) reduced modulo p^(e_i), up to swapping the convention of adjoint sign. If e_i>e_j this entry is divisible by p^(e_i−e_j), hence zero mod p. The matrix on D/pD→D^*/pD^* is therefore block upper triangular. Its diagonal blocks are exactly b_e (mod p, with harmless sign convention).

The adjoint is an isomorphism precisely when these diagonal blocks are all nonsingular: surjectivity mod p implies surjectivity by iterating modulo p until the p-power annihilator kills the error; the two finite groups have equal order. Thus every exponent layer must carry a perfect F_p alternating matrix, not just the direct sum or its total cardinality.

For a candidate complement C with m_e extra summands at exponent e, the layer matrix has shape
    [ B_e   X_e ]
    [−X_e^T Y_e ],
where B_e is the fixed original matrix. Any vector in ker B_e annihilated by X_e^T would be in the radical of the enlarged block. Hence m_e≥k_e. This holds independently at *each* exponent and proves the lower bound.

To attain it, choose exactly k_e columns X_e extending the column space of B_e to all of F_p^(n_e), which can be done by ordinary pivot selection from the standard coordinate columns. Take Y_e=0. Because B_e is alternating, the image of B_e is the annihilator of its radical under the standard coordinate duality; the chosen columns induce a basis of the radical's dual. If B_e u+X_e v=0 and X_e^T u=0, pairing the first equation with each radical vector gives v=0, then u∈ker B_e with X_e^T u=0 forces u=0. Thus the enlarged block is nonsingular. Lift the new same-exponent entries to multiples of 1/p^e, keep all new unequal-exponent entries zero, and preserve the original pairing entries exactly. All diagonal blocks are now nonsingular, so the constructed adjoint is perfect. This proves the asserted minimum, even at p=2 when b itself is alternating.

## 2. Why the ungraded radical is insufficient

Take D=(Z/9)^2 with b(x,y)=1/3 (and the opposite off-diagonal sign). Its ordinary radical is 3D≅(Z/3)^2, of order 9. But b_2=0 on the exponent-two layer, so the minimum direct complement is (Z/9)^2 of order 81, not (Z/3)^2. Any new element of order three necessarily pairs trivially with 3D. Thus the ordinary radical charge would undercount the needed repair by a factor nine. This is the same warning as a saturation quotient with its exponent marks discarded: first-residue rank does not remember the correct order of the missing partners.

For the unmarked example in C094,
    D=(Z/3)^10 ⊕ Z/9 ⊕ (Z/5)^11,
minimizing even over the choice of original alternating form gives k_(3,1)=0, k_(3,2)=1 and k_(5,1)=1. Therefore the minimum *possible* additional group is Z/9⊕Z/5, of order 45. One attains this by pairing ten order-three generators into five hyperbolic pairs, ten order-five generators into five hyperbolic pairs, and using the two new generators to pair the unmatched order-nine and order-five sites. If instead the entire marked D is required to be isotropic, all k_e=n_e and the smallest repair is its full dual D^*. These are different statements.

## 3. Scope of the arithmetic application

For a principally polarized abelian variety, the Cassels–Tate pairing on Sha modulo its maximal divisible subgroup is nondegenerate and skew-symmetric; on an odd-primary finite part it is alternating. See [Poonen–Stoll, The Cassels–Tate pairing on polarized abelian varieties](https://arxiv.org/abs/math/9911267). At the prime two a principal polarization need not give an alternating pairing; our theorem at two applies only if alternation is given. The 3/5 example above therefore supplies an unconditional necessary charge for any finite *marked* polarized realization as a group direct summand, and an exact sufficient charge in the abstract pairing category. It does not construct such an abelian variety or assert that this minimum is realizable by its Sha.

Conditional on the realization theorem cited in C094 (not independently established in this session), the original group-only conclusion can be strengthened to allow a principally polarized ambient abelian variety: first choose the prescribed prime-primary realizations, take their product A, and apply Zarhin's trick (A×A^∨)^4, which has a principal polarization over Q; see [Milne, Abelian Varieties, Theorem 13.12](https://www.jmilne.org/math/CourseNotes/AVc.pdf). The original finite direct summand of Sha(A) remains a marked group direct summand of Sha((A×A^∨)^4) by product functoriality (and survives quotient by the divisible part). This gives no control of the induced pairing on the selected copy or of minimal ambient order. The distinction between group realization, pairing realization, and minimal geometric realization is essential.

## 4. Independent literal replay

For p=2,3 and exponent lists [1],[2],[1,1],[1,2],[2,2],[1,1,1],[1,1,2],[1,2,2],[2,2,2], enumerate every alternating pairing (each upper-diagonal entry ranges over the group of allowed denominators). For each original form, construct the completion by selecting columns as in the proof. Check against the ACTUAL p-torsion of the enlarged group, rather than reusing the layer criterion: any nontrivial kernel of a p-group map has an element of order p. All 987 pairings give zero kernel. The following integer-only code performs that replay.
```js
let checks=0;
const rank=(a,p)=>{if(!a.length)return 0;a=a.map(r=>r.map(x=>((x%p)+p)%p));let r=0;
 for(let j=0;j<a[0].length;j++){let i=a.findIndex((row,i)=>i>=r&&row[j]);if(i<0)continue;
 [a[i],a[r]]=[a[r],a[i]];let inv=1;while(inv*a[r][j]%p!==1)inv++;
 a[r]=a[r].map(x=>x*inv%p);
 for(let k=0;k<a.length;k++)if(k!==r){let v=a[k][j];a[k]=a[k].map((x,l)=>(x-v*a[r][l]+p*p)%p)}
 r++}return r};
for(let p of [2,3])for(let E of [[1],[2],[1,1],[1,2],[2,2],[1,1,1],[1,1,2],[1,2,2],[2,2,2]]){
 let n=E.length,M=p**Math.max(...E),A=Array.from({length:n},()=>Array(n).fill(0)),pairs=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 const rec=k=>{if(k<pairs.length){let [i,j]=pairs[k],m=p**Math.min(E[i],E[j]);
  for(let c=0;c<m;c++){A[i][j]=c*(M/m);A[j][i]=-A[i][j];rec(k+1)}return}
  let ex=E.slice(),B=A.map(x=>x.slice());
  for(let e of [...new Set(E)]){let I=E.map((x,i)=>x===e?i:-1).filter(i=>i>=0);
   let D=I.map(i=>I.map(j=>A[i][j]/(M/p**e))),C=D.map(row=>row.slice()),r=rank(C,p);
   for(let a=0;a<I.length&&r<I.length;a++){let C1=C.map((row,j)=>row.concat(j===a?1:0)),t=rank(C1,p);
    if(t===r)continue;C=C1;r=t;let j=ex.length;ex.push(e);
    for(let row of B)row.push(0);B.push(Array(j+1).fill(0));
    B[I[a]][j]=M/p**e;B[j][I[a]]=-B[I[a]][j];}}
  let m=ex.length;for(let code=1;code<p**m;code++){let z=code,v=[];
   for(let i=0;i<m;i++){v.push((z%p)*p**(ex[i]-1));z=Math.floor(z/p)}
   if(B.every(row=>row.reduce((s,x,i)=>s+x*v[i],0)%M===0))throw Error("degenerate");}
  checks++;
 };rec(0);
}
console.log(checks); // 987
```

Related C094 themes: prime-factor cuts of 2n! and the advertised effective abc finiteness argument are separate from this proof (the cited source's complete proof was not audited here). The even-parity three-bit state can have I_3=-1 while the collective parity product is +1; likewise the order of an ordinary radical and its exponent-wise dual repair are different projections. The companion Collatz cylinder theorem turns that distinction into a literal marked continuation count, without claiming a proof of forward convergence.