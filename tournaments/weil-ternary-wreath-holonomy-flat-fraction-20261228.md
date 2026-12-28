# Exact flat-triangle probability for iterated ternary tournament wreaths

Status: proved recurrence for the specific lexicographic family. Not a result on general tournament Hamilton count targets or Collatz. Extends the archived [transport theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session90_even_graphs_odd_descent_20261029/carriers/TRANSPORT_AND_HOLONOMY.md) and [iterated triangle family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session90_even_graphs_odd_descent_20261029/carriers/ITERATED_TRIANGLE_FAMILY.md). AI-assisted proof; no general novelty claim.

Let W_0 be one vertex; W_k=C3[W_(k-1),W_(k-1),W_(k-1)]. Its full group A_k=A_(k-1)^3 semidirect C3 is proved in the source by intrinsic recovery of its three top-level modules. Write t_k for digitwise negation, K_k={x in A_k:t_k x t_k=x^-1}. Let f_k be the fraction of ordered anti-involution triples with trivial triangular holonomy under the natural square-root transports. Put g_k=|A_k|=3^((3^k-1)/2), c_k=number of conjugacy classes of A_k.

**Theorem.**

    c_0=1, c_(k+1)=(c_k^3+8c_k)/3,
    f_0=1, f_(k+1)= f_k (c_k+8)/(9g_k).

In particular f_1=1, f_2=11/27, f_3=275/19683 and f_4=465025/282429536481. This gives an exponentially small flat fraction in the vertex number, not merely an embedded nonflat witness.

## Reduction to a commuting-pair probability

All anti-involution marks are conjugate, so take the first mark t_k without loss of probability. The other two can be written x^2 t_k,y^2 t_k with independently uniform x,y in K_k. Their transports compose flatly iff sqrt(y^2 x^-2)=y x^-1. Squaring and cancelling proves that this is equivalent to xy=yx. Thus f_k is precisely the commuting-pair probability on K_k (a twisted subset, not generally a group).

## Lift across the top three blocks

Write G=A_k, sigma(g)=t_k g t_k and K=K_k. An element of A_(k+1) has macro rotation a in Z/3 and local maps x_i on blocks i mapping to i+a. The negation condition is x_j=sigma(x_(-j-a)^-1). For each rotation there are |K||G| possibilities, since the index involution has one fixed site and one pair. All macro types therefore occur with probability 1/3.

For two elements with macro rotations both zero, write each as (u,v,sigma(v^-1)), u in K and v in G. They commute iff their u entries commute and their v entries commute. Conditional probability is f_k * c_k/g_k, since the commuting probability in any finite group is number of classes / order.

For one nonzero macro rotation we may assume a=1 (conjugation by t_(k+1) exchanges a=1 and a=2 while preserving K_(k+1)). Its local tuple is (v,u,sigma(v^-1)). Conjugate by the mark centralizer tuple (1,v^-1,sigma(v^-1)); in our source-block indexing conjugation sends x_i to h_(i+a) x_i h_i^-1. The result is (1,w,1), with w=sigma(v^-1) u v. This is in K and is uniformly distributed there, since for each fixed v the displayed change is a bijection K→K (check inversion by sigma, or invert the formula). Conjugation also permutes every macro fiber of K_(k+1).

A macro-zero tuple z in K_(k+1) commutes with this normalized x iff its three local entries are all the same z_0 in K and z_0 w=w z_0. Indeed commuting forces z_1=z_0, z_2=w z_1 w^-1 and z_0=z_2; and these relations also suffice.

For any desired macro rotation b of y commuting with x, y=x^b z with macro-zero z commuting with x. This is a bijection for the inverted elements: commuting powers/products of inverted elements are inverted, and the reverse transformation is z=x^-b y. Thus for each b separately the conditional probability, averaged over the uniform w, is f_k / |G|. By swapping x and y it is also this when a=0 and b is nonzero. Of the nine ordered macro-type pairs, one contributes f_k c_k/g_k and eight contribute f_k/g_k. This proves the recursion.

## Class count

In the zero-macro sector of G^3 semidirect C3, conjugation in G^3 independently chooses the three G-conjugacy classes; the macro C3 rotates those three labels. Burnside gives (c^3+2c)/3 classes. For each nonzero macro sector the product of the local maps around the 3-cycle, read from a chosen starting block, determines a G-conjugacy class. Conjugation in G^3 can gauge two of the maps to identity, leaving that product; changing starting block only conjugates it. Thus each nonzero macro sector gives exactly c more classes and the sectors are distinct (macro rotation is an abelian quotient). This gives (c^3+8c)/3.

For exponential scale put d_k=log_3(g_k/c_k). Then d_(k+1)=3d_k+2-log_3(1+8/c_k^2). At k>=1 c_k>=3, giving the last additive term between 1 and 2. Hence d_k=Theta(3^k) as k grows. The log of each factor in f_(k+1) is -d_k-2+log_3(1+8/c_k^2); summing gives -log f_k=Theta(3^k). This is probability for uniformly sampled named marks, not weighting isomorphism classes of arbitrary tournaments.

## Exact independent small replay

Generate the full groups at k=1,2 as permutation arrays, filter by inversion under digit negation, enumerate all ordered commuting pairs. At k=2 |G|=81, |K|=27, class count 17. In macro bins ordered (0,0),(0,1),...,(2,2), every bin has 81 pairs, the commuting counts are [81,27,27,27,27,27,27,27,27]. Thus 297/729=11/27; times 27 gives 8019/19683, matching the archive's independently enumerated triangle count. The k>=3 values use the proved recurrence, not full 27-vertex enumeration.

```javascript
let G=[[0]],K=[[0]],s=[0];
const compose=(a,b)=>b.map(x=>a[x]), inv=a=>{let r=[];a.forEach((v,i)=>r[v]=i);return r};
for(let k=1;k<=2;k++){
 let n=G[0].length,ng=[];
 for(let a=0;a<3;a++)for(let x of G)for(let y of G)for(let z of G){
  let p=[];[x,y,z].forEach((w,i)=>w.forEach(v=>p.push(((i+a)%3)*n+v)));ng.push(p)
 }
 let ns=[];for(let i=0;i<3;i++)for(let u of s)ns.push(((3-i)%3)*n+u);
 G=ng;s=ns;K=G.filter(x=>compose(compose(s,x),s).join()==inv(x).join());
 let bank=Array(9).fill(0),tot=Array(9).fill(0),comm=0;
 for(let x of G)for(let y of G)if(compose(x,y).join()==compose(y,x).join())comm++;
 for(let x of K)for(let y of K){
  let i=3*Math.floor(x[0]/n)+Math.floor(y[0]/n);tot[i]++;
  if(compose(x,y).join()==compose(y,x).join())bank[i]++;
 }
 console.log(k,G.length,comm/G.length,K.length,bank,tot);
}
```

The exact split is not an independence statement for three pairwise transports: it retains the macro type and the child centralizer compatibility. A based transport convention can still be flat on every mark. The result measures only the natural pair-local square-root rule, not unavoidable holonomy of every coordinate system.
