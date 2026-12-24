# S86 transfer 287: integral kernel of cyclic-element reads on elementary abelian attachment actions

Source [S86 closed attachments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session86_relations_attachment_carriers_20261028/README.md) supplies an odd C3² example: a regular orbit plus three fixed points, versus four coset orbits, agree on every element-fixed count. The following gives a complete integral generation theorem at every prime and rank.

Let G=F_p^r, acting on a finite named-boundary fiber with equivariant gluing. Formal differences of finite G-sets form the free abelian group on orbit types [G/H], H≤G. (Abelian means no conjugate subgroup ambiguity.) The element-character map sends [G/H] to the function χ_H(g)=[G:H] 1[g∈H]. Equality of element-fixed tables determines the ordinary Burnside count but not whole subgroup stabilizer types.

For each H of codimension at least two, choose any L≥H with dim(L/H)=2. Define
 R_H = [G/H] − Σ_{H<K<L} [G/K] + p[G/L],
where the middle sum is over the p+1 intermediate subgroups K of index p in L. **The R_H, one per H of codimension≥2, are an integral basis for the kernel of the character map.**

Proof of relation: at g∉L every term vanishes; at g∈L\H exactly one K contains g and its negative contribution cancels p[G/L]; at g∈H all p+1 K contribute, and p²−p(p+1)+p=0 after factoring [G:L]. This also gives the concrete positive equivalence G/H ⊔ p copies of G/L vs the p+1 G/K orbits. Both sides contain p+1 orbits and p(p+1)[G:L] sites. The smaller side contains H-stabilized sites absent on the other, so this is a real collision, not an isomorphism.

Integral spanning: eliminate the coefficient of every H of codimension≥2 in increasing dimension by subtracting that coefficient times R_H. A relation R_H uses H with coefficient 1 and only strictly larger stabilizers otherwise; eliminating cannot restore earlier coefficients. The remainder uses only G and hyperplanes. It is zero because their characters are independent.

To prove independence, consider A, the incidence matrix between hyperplanes and one-dimensional subspaces. There are v=(p^r−1)/(p−1) of each. Every hyperplane contains k=(p^{r−1}−1)/(p−1) lines, two different hyperplanes share λ=(p^{r−2}−1)/(p−1), so AAᵀ=(k−λ)I+λJ, k−λ=p^{r−2}>0 for r≥2. If a character relation on G/hyperplanes has coefficients c,c_H, at every nonzero line gives c+p Σ_{H containing line}c_H=0. Invertibility of A forces all c_H equal (for r=2 the incidence is a permutation). At zero, c+p v c_H=0, whereas at a nonzero line c+p k c_H=0. Since v>k, all vanish. The r=0,1 cases separately have no kernel, as direct character reads distinguish the two orbit types. Independence of R_H themselves is the same triangular pivot argument. All is integral, not merely rational rank.

Consequences:
* Kernel rank = total subspaces − v − 1 = Σ_{j=0}^{r−2} Gaussian(r,j)_p. The kernel is saturated (image in a free lattice).
* The full element-character quotient has an explicit free orbit basis: [G/G] and all [G/H] with H a hyperplane. Any signed inventory canonically reduces to these, irrespective of choices of L; coefficients in this reduced formal basis need not be nonnegative.
* To supplement the element table with enough scalar reads for arbitrary signed inventories, exactly that kernel rank is necessary and sufficient: take every subgroup mark for a subgroup of dimension at least two. Element reads already give marks for dimension zero (identity) and one (any generator); the full subgroup table is triangular by inclusion with diagonal [G:H], so reconstructs the orbit multiplicities over Q. The number of added marks equals the kernel rank by Gaussian symmetry. Alternatively exact orbit multiplicities at codimension≥2 give a unimodular pivot completion. Fewer linear scalar reads cannot eliminate the rational kernel, and a nonzero integer difference of inventories splits into two actual finite G-sets.
* Character equality persists under product with any third G-set because fixed counts multiply; disjoint sum adds. Thus all operations in the character language fail to see these differences. Group marks can see them, and quotient by a larger attachment grammar may require additional structure. No arbitrary named port transporter conclusion follows.

Concrete ranks: p=2,r=2: 5 orbit types, 4 independent element reads, one relation. p=3,r=2: 6 orbit types, 5 reads, one relation (archive 81/27 context distinct). p=2,r=3: 16 orbit types, 8 reads, eight independent relations. p=3,r=3: 28 orbit types, 14 reads, fourteen independent relations. p=2,r=4: 67 orbit types, 16 reads, 51 independent relations.

## Finite replay
Results: [{"p":2,"r":2,"types":5,"relations":1,"checks":4},{"p":2,"r":3,"types":16,"relations":8,"checks":64},{"p":2,"r":4,"types":67,"relations":51,"checks":816},{"p":3,"r":2,"types":6,"relations":1,"checks":9},{"p":3,"r":3,"types":28,"relations":14,"checks":378}].

```js
for(const [p,r] of [[2,2],[2,3],[2,4],[3,2],[3,3]]){
 const N=p**r, add=(a,b)=>{let s=0,m=1;for(let i=0;i<r;i++){s+=((a%p+b%p)%p)*m;a=Math.floor(a/p);b=Math.floor(b/p);m*=p}return s};
 let seen=new Map([["0",[0]]]), queue=[[0]];
 for(let i=0;i<queue.length;i++)for(let x=1;x<N;x++){
  let H=queue[i]; if(H.includes(x))continue;
  let t=0,S=[];for(let j=0;j<p;j++){for(let h of H)S.push(add(h,t));t=add(t,x)}
  S.sort((a,b)=>a-b);let k=S.join(",");if(!seen.has(k)){seen.set(k,S);queue.push(S)}
 }
 let checks=0,relations=0;
 for(let H of queue.filter(H=>H.length*p*p<=N)){
  let contains=(A,B)=>B.every(x=>A.includes(x));
  let L=queue.find(L=>L.length===H.length*p*p&&contains(L,H));
  let K=queue.filter(K=>K.length===H.length*p&&contains(K,H)&&contains(L,K));
  if(K.length!==p+1)throw Error("middle");
  for(let g=0;g<N;g++){
   let val=(N/H.length)*+H.includes(g)-K.reduce((z,B)=>z+(N/B.length)*+B.includes(g),0)+p*(N/L.length)*+L.includes(g);
   if(val!==0)throw Error("character");checks++
  }relations++
 }
 console.log({p,r,types:queue.length,relations,checks})
}
```

Three archive lenses: [subgroup-marked attachment objects](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session86_relations_attachment_carriers_20261028/CLOSED_ATTACHMENT_CARRIERS.md), [marked degree-pair invariants](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). Peer [Legendre symbol affine bank](https://github.com/eliottcassidy2000/each-problem/commit/ce8abd0907a7deec3b26dfd5461624629230113c) recovers exact named bits after choosing an alphabet; here element reads alone miss an integral kernel even if unlimited. No A000568 enumeration or prime graph correspondence follows.
