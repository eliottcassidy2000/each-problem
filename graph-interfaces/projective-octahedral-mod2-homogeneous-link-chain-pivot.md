# Exact mod-two homogeneous link-chain splitting of the projective octahedral carrier

The [integral sign-cover link splitting and odd-character quotient](https://github.com/eliottcassidy2000/each-problem/commit/1949ef006679e11138acf22de58f61cd47fa6e5c) leaves characteristic two genuinely nonsemisimple. Nevertheless there is an **exact homogeneous chain pivot**, stronger than an associated-graded approximation. The mod-two quotient decomposes into explicit link-chain cokernels. The named maps between links, not just their Betti numbers, supply the missing information.

Let K be a finite simplicial complex, X its octahedralization and Q=X/(global sign reversal), with nonempty K. Work over F2 and use ordinary cellular chains (reduce H_0 at the end if desired). Fix a global order of vertex names.

## Natural triangular change of basis

For each nonempty face F of K, use the sign module basis u=[+], v=[-]+[+]. Identify its tensor product over F with the vector space of the square-zero algebra
```
E_F=F2[x_i:i in F]/(x_i²:i in F),
```
where a squarefree monomial x_J denotes v on J and u on the other vertices. The cellular boundary for deletion i is simply x_i->0 (and fixes all other x variables); signs of orientation vanish in F2. Global sign reversal g acts by multiplication by prod_(i in F)(1+x_i), since it sends u to u+v and fixes v.

For each F introduce the algebra automorphism
```
Phi_F(x_i)=x_i prod_(j in F:j<i)(1+x_j).
```
It is invertible by triangular substitution, and it commutes with every deletion map (terms involving the deleted variable become zero). The key telescoping identity in characteristic two is
```
Phi_F(sum_i x_i)=prod_i(1+x_i)-1.
```
Indeed each product increment in increasing order is exactly the corresponding summand. Thus the natural chain automorphism Phi conjugates multiplication by the homogeneous linear form ell_F=sum_i x_i to the nonhomogeneous global-sign difference g-1.

Every nonempty signed face has a free two-element sign orbit, so cellular chains of its quotient identify with coinvariants E_F/(g-1)E_F. Therefore Phi gives the natural exact chain isomorphism
```
C_i(Q;F2) = direct sum_{|F|=i+1} E_F/(ell_F),
```
with differential the usual sum of deletions x_i->0. Unlike the original coinvariants, this presentation is homogeneous in the x-degree. In particular
```
C_*(Q;F2) = direct sum_{k>=0} D_k,
D_{k,i}=direct sum_{|F|=i+1} (E_F/(ell_F))_k.
```
This is an actual chain splitting, not a spectral sequence whose higher differentials might be unknown. Its facewise dimension is binom(|F|-1,k), as expected from the sign-normalized quotient.

## Recovering the chain pivots directly from links

Let C^(k) be the degree-k summand of the cover's ordinary chain complex before quotient, i.e. the direct sum over named k-faces J of augmented link chain complexes shifted by k (for k=0 use ordinary chains of K, because the empty face is not included in ordinary chains). Define delta:C^(k-1)->C^(k) facewise by multiplication by ell_F. It is a chain map of cellular degree zero; in terms of named links it sends a marked face J to J union {v} whenever that vertex is present in the remaining link face. It retains literal link incidence rather than just aggregate Betti dimensions.

We have D_k=coker(delta), and on each nonempty face F multiplication by ell_F has kernel equal to its image (it is exterior multiplication by a nonzero vector). Thus there are exact short sequences of chain complexes
```
0 -> D_(k-1) --delta--> C^(k) -> D_k -> 0  (k>=1),
D_0=C^(0)=C_*(K;F2).
```
These hold for ordinary cellular chains; reduced H_0 of Q is obtained by subtracting one from ordinary H_0 when Q is nonempty.

Hence if r_(k,i) denotes the rank of the induced map H_i(D_(k-1))->H_i(C^(k)), the long exact sequence gives
```
b_i(D_k)=b_i(C^(k))-r_(k,i)+b_(i-1)(D_(k-1))-r_(k,i-1).
```
The final b_i(Q) is sum_k b_i(D_k). All C^(k) Betti numbers come from the named residual links; the ranks r_(k,i) are obtained by a finite chain pivot on the delta maps. This is an explicit recursive answer at the bad prime, without dividing by two or guessing that all link maps vanish. For example for a circular graph K, the map H_1(K)->sum_v H_0~(link v) is nonzero; link ranks alone do not justify setting r=0.

## Direct small block algorithm

On each face F choose its least vertex a, eliminate x_a by the relation x_a=sum_(j in F\{a}) x_j, and use all degree-k squarefree monomials not involving a. To delete i:
- if monomial contains x_i, the term is zero;
- otherwise restrict the monomial to F-i. If the old anchor a remains, it is already in normal form.
- if the old anchor is deleted, substitute the new anchor's relation whenever it occurs in the monomial; repeated variables vanish because all squares are zero.

Thus every boundary is computed within its homogeneous grade, with no large sign-bit orbit matrix. In tournament applications each marked J is an actual disjoint odd-cycle packing and its link is the carrier of T minus its occupied vertices, exactly as in the odd-character theorem.

## Exact independent checks

Generated 80 deterministic down-closed nonempty complexes on each of 1..7 possible vertices, computed the ordinary Betti vector from the literal signed quotient (relative sign masks normalized at the least surviving name after each deletion), and independently from the homogeneous pivot above. All 2240 Betti comparisons agree. The proof is the natural chain automorphism, not the finite checks. The following compact replay uses bit masks and F2 elimination.

```js
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n},low=x=>x&-x;
const rank=cols=>{let m=new Map;for(let x of cols){while(x){
 let j=x.toString(2).length-1;if(m.has(j))x^=m.get(j);else{m.set(j,x);break}
 }}return m.size};
function beta(K,n,graded){
 const faces=Array.from({length:n},()=>[]);
 for(let f=1;f<(1<<n);f++)if(K.has(f))faces[pop(f)-1].push(f);
 const out=Array(n).fill(0);
 for(let k=0;k<(graded?n:1);k++){
  const basis=faces.map(ff=>ff.flatMap(f=>{
   let result=[];for(let s=f;s>=0;s=(s-1)&f){
    if(!(s&low(f))&&(!graded||pop(s)===k))result.push([f,s]);if(!s)break
   }return result
  })),rr=Array(n+1).fill(0);
  for(let d=1;d<n;d++){
   let map=new Map(basis[d-1].map((x,i)=>[x.join(","),i]));
   let cols=basis[d].map(([f,s])=>{
    let v=0n;
    for(let i=low(f),rem=f;rem;rem^=i,i=low(rem)){
     let g=f^i,j=s&g,a=low(g);
     if(!graded){
      if(j&a)j^=g;v^=1n<<BigInt(map.get(g+","+j));
     }else{
      if(s&i)continue;
      if(j&a){let b=j^a;for(let r=g^a;r;r&=r-1){
       let x=low(r);if(!(b&x))v^=1n<<BigInt(map.get(g+","+(b|x)))
      }}else v^=1n<<BigInt(map.get(g+","+j));
     }
    }return v
   });rr[d]=rank(cols)
  }
  for(let d=0;d<n;d++)out[d]+=basis[d].length-rr[d]-rr[d+1];
 }return out
}
let seed=1024,rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed};
let checks=0;for(let n=1;n<=7;n++)for(let t=0;t<80;t++){
 let K=new Set([0]);for(let f=1;f<(1<<n);f++)if(rand()%7===0||pop(f)===1){
  for(let s=f;s>=0;s=(s-1)&f){K.add(s);if(!s)break}
 }
 const a=beta(K,n,false),b=beta(K,n,true);
 if(a.join()!=b.join())throw Error("mod2 pivot");checks+=n;
}
console.log(checks);
```

This theorem computes mod-two Betti numbers of the given named carrier, not a general integral torsion decomposition or cup-product-ring presentation. The homogeneous chain change should not be assumed to preserve a particular cellular cup product. The obstruction at the bad prime is handled by explicit substitution and link incidence maps, not by odd/even averaging.

## Integral reconstruction on torsion-free-link carriers

If every K-link has torsion-free integral homology, the integral link splitting for X in the odd-character note implies H_i(X;Z) is torsion-free, and double-cover transfer forces every quotient torsion class to have order at most two. Thus the present exact mod2 pivots and the previous rational even-link formula now recover the **entire integral homology group** of Q in this restricted case.

Write r_i=dim_Q H_i(Q;Q), b_i=dim_F2 H_i(Q;F2), and t_i for the number of Z/2 summands in H_i(Q;Z), with t_-1=0. The universal coefficient theorem gives b_i=r_i+t_i+t_(i-1), so
```
t_i=b_i-r_i-t_(i-1)
H_i(Q;Z) = Z^r_i direct sum (Z/2)^t_i.
```
This applies in particular to the forest conflict graphs covered by the earlier link-torsion-free proof. Without the link hypothesis mod2 and rational Betti numbers alone do not distinguish Z/2 from higher two-primary torsion or detect odd torsion; the claim is restricted accordingly.