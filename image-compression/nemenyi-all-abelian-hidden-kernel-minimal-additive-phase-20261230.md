# Every finite abelian hidden kernel: exact minimum additive alphabet and partition count

The [cyclic-kernel theorem](https://github.com/eliottcassidy2000/each-problem/commit/afe7ac53e80b66fc1dd4b7b1ef722543f198cf25) extends to arbitrary rank. In the pinned [GLn finite chart definition](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L27833-L27843), an ordinary chart is a bijection to a Cartesian product of setoid quotient sets. Our extra demand is group-compatible completion; the source itself does not impose it.

## 1. Exact marked socle-height theorem

Let G be any finite abelian group, K<=G any named subgroup. We seek the smallest finite target A for an additive homomorphism G->A injective on K. Replacing the target by the image reduces to an abelian quotient G/N with N∩K=0. Treat each p-primary component independently.

Write the ambient p-group as G_p=direct sum_i C_(p^e_i). For j>=0 put
\[
 D_j=\dim_{\mathbb F_p}(K[p]\cap p^jG),\qquad r=D_0.
\]
The sequence is decreasing and eventually zero. Let h_1<=...<=h_r be the positive integers with exactly D_(j-1)-D_j entries equal to j. Then:

- The minimum alphabet is the group direct sum_i C_(p^h_i) at p, of order p^{sum_j D_j}.
- Its group type is unique among minimizing images.
- The number of optimal phase partitions (distinct kernels N, not named target labels) is
\[
 p^{\sum_{i=1}^r\left[\sum_t\min(e_t,h_i)-\sum_{k=1}^r\min(h_k,h_i)\right]}.
\]
Multiply these orders and counts over all p. All minima are attained, irrespective of the relative position of K in G. In particular the minimum depends only on the marked socle-height filtration K[p]∩p^jG, not higher torsion embeddings. This does not mean the actual optimal partitions are determined as named subsets by that list.

## 2. Dual filtration, proof of minimum

Use the finite character dual G^*=Hom(G,Q/Z), and restriction rho:G^*->K^*. A quotient G/N is injective on K iff its dual S=N^perp maps surjectively onto K^*. This follows from annihilators (rho(S)^perp in K is K∩N). By Nakayama for finite abelian p-groups, surjectivity is equivalent to spanning U=K^*/pK^*, a vector space of dimension r.

For each j, define V_j as the image of G^*[p^j] in U. Its annihilator in U^*=K[p] is exactly K[p]∩p^jG, because the annihilator of G^*[p^j] in G is p^j G. Thus dim V_j=r-D_j. The heights h_i are the least j such that dim V_j>=i.

Suppose S maps onto K^*, decompose S as a sum of cyclic p^a factors, and choose one generator of each. Their images span U. Extract a basis from these images. Its ordered generator exponents b_1<=...<=b_r satisfy b_i>=h_i: the first i independent images belong to V_(b_i), which must have dimension >=i. Hence log_p |S|>=sum b_i>=sum h_i. If equality holds, S has exactly those r cyclic factors with exponents h_i, establishing uniqueness of type.

Conversely choose an ordered basis of U adapted to the flag V_j, ordering it so the ith vector first appears at height h_i. Lift each vector to a character in G^*[p^{h_i}] and generate S from those lifts. It maps onto K^*, and |S|<=p^{sum h_i}; the lower bound forces equality. Therefore the lifts generate a direct product of the selected cyclic factors; a minimum quotient exists. This argument applies to any rank, no aligned direct-summand assumption.

## 3. Exact optimal partition count

Count ordered lift tuples as above, then divide by the number contained in each minimal subgroup S.

At index i the earlier i-1 vectors span a subspace of V_(h_i), so the number of choices for the next independent vector is p^{dim V_(h_i)}-p^{i-1}. Each has exactly |G^*[p^{h_i}]|/p^{dim V_(h_i)} preimages of order dividing p^{h_i}. Multiply these factors over i.

For a fixed minimizing subgroup S of type (h_1,...,h_r), its mod-p reduction is isomorphic to U under restriction: the map is onto between r-dimensional spaces. The image of S[p^j] in S/pS has dimension # {i:h_i<=j}, which equals dim V_j. Since its image is a subspace of V_j of this same dimension, the two flags coincide. Thus the number of ordered adapted independent images is unchanged, and the preimage numbers are |S[p^{h_i}]|/p^{dim V_(h_i)}. Every such tuple generates S by Nakayama. Dividing cancels the basis factors and yields product_i |G^*[p^{h_i}]|/|S[p^{h_i}]|. Substitute the cyclic factor sizes to obtain the displayed formula. Distinct minimal S correspond bijectively to distinct optimal kernels by duality. This avoids counting isomorphic targets as different physical partitions.

## 4. Entropy and examples

For uniform G, the ordinary set chart extending G->G/K needs precisely |K| labels. An optimal additive phase onto G/N has conditional entropy log|K| given the descended quotient (each coset of K maps bijectively to |K| phase values), and marginal entropy log|G/N|. Consequently extra mutual information is log(|G/N|/|K|). The phase is an ordinary Cartesian completion iff |G/N|=|K|, equivalently K splits as an actual direct summand.

- For a subgroup K of an elementary abelian C_p^n with rank r, all h_i=1: m=p^r and p^{r(n-r)} optimal partitions, the complement count.
- For K=G[p] in a general p-group, the heights h_i are exactly its ambient cyclic exponents. Any nonzero subgroup of G contains an element of order p, so the only allowed N is zero. The formula correctly gives m=|G| and one partition even though |K| may be far smaller.
- For G=C_8 x C_4 and K=< (2,0),(0,2) >, rank two socle heights are 3 and 2; all phase maps injective on K must also be injective on G, so m=32 while |K|=8.
- For rank one the result is exactly the minimum cyclic-target theorem of the previous note: the least exponent detecting the order-p socle of t is the ambient height plus one. Our earlier hidden-diagonal phase formula is a special case.

## 5. Exhaustive replay

Enumerated *all* subgroups K and N of ten explicit p-groups (including C_2^6, C_8×C_4, C_4^2×C_2, C_4×C_2^3, C_16×C_2, C_3^3, C_9×C_3, C_9^2, C_5^2 and C_2^5). For each K, directly found the largest N with trivial intersection and counted all maximizing N. The formula agrees on every one of 3,476 K subgroups and 8,139,498 ordered pairs (K,N). No subgroup classification is assumed by the replay: grow subgroups by union with every external cyclic translate, deduplicate bitmasks.

```javascript
const run=()=>{
const reports=[];let totalPairs=0,totalK=0;
for(const [p,E] of [[2,[1,1,1,1,1]],[2,[1,1,1,1,1,1]],[2,[3,2]],[2,[2,2,1]],[2,[2,1,1,1]],[2,[4,1]],[3,[1,1,1]],[3,[2,1]],[3,[2,2]],[5,[1,1]]]){
 const mod=E.map(e=>p**e),N=mod.reduce((a,b)=>a*b,1),coords=Array.from({length:N},(_,i)=>{let x=i;return mod.map(m=>{let t=x%m;x=Math.floor(x/m);return t})}),enc=xs=>{let r=0,m=1;for(let j=0;j<xs.length;j++){r+=xs[j]*m;m*=mod[j]}return r},add=(i,j)=>enc(coords[i].map((x,k)=>(x+coords[j][k])%mod[k])),smul=(a,i)=>enc(coords[i].map((x,k)=>(a*x)%mod[k])),bits=Array.from({length:N},(_,i)=>1n<<BigInt(i)),list=M=>bits.flatMap((b,i)=>M&b?[i]:[]);
 const subs=[{mask:1n,els:[0]}],seen=new Set([1n]);for(let k=0;k<subs.length;k++){
  let {mask,els}=subs[k];
  for(let x=1;x<N;x++)if(!(mask&bits[x])){
   let next=0n,z=0;do{for(let y of els)next|=bits[add(y,z)];z=add(z,x)}while(z!==0);
   if(!seen.has(next)){seen.add(next);subs.push({mask:next,els:list(next)})}
  }
 }
 const heightMasks=Array.from({length:Math.max(...E)+1},(_,j)=>bits.reduce((m,_,i)=>m|bits[smul(p**j,i)],0n));
 const socleMask=bits.reduce((m,b,i)=>smul(p,i)===0?m|b:m,0n);
 for(const K of subs){const dims=heightMasks.map(M=>Math.round(Math.log(list(M&K.mask&socleMask).length)/Math.log(p))),J=[];for(let j=1;j<dims.length;j++)for(let k=dims[j];k<dims[j-1];k++)J.push(j);
   const m=p**J.reduce((a,b)=>a+b,0), cnt=p**J.reduce((a,j)=>a+E.reduce((a,e)=>a+Math.min(e,j),0)-J.reduce((a,e)=>a+Math.min(e,j),0),0);
   let maxN=0,count=0;for(const L of subs){totalPairs++;if((K.mask&L.mask)!==1n)continue;if(L.els.length>maxN){maxN=L.els.length;count=1}else if(L.els.length===maxN)count++}
   if(N/maxN!==m||count!==cnt)throw Error(JSON.stringify({p,E,J,m,cnt,got:N/maxN,count}));
 }
 totalK+=subs.length;reports.push({p,E,N,subgroups:subs.length})
}
return {reports,totalK,totalPairs}
};
console.log(run());
```

## 6. Cross-topic lenses

- [Wild seam Smith spectrum](https://github.com/eliottcassidy2000/math/commit/85a78845e37e79e6532854418b6e5c8ada13556e) shows why the prime-power list, not just a determinant, must be kept.
- [Common-depth scalar characters](https://github.com/eliottcassidy2000/math/commit/94d91d88447db1384d73de8128af4ce307730251) distinguish persistent characters from moving top digits. Here the whole character-height filtration is the exact register.
- [Named matroid basis covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) motivates selecting independent marked lifts rather than counting projected dimension alone.

This connects directly to the [actual GLn mixed-depth Smith observer](https://github.com/eliottcassidy2000/each-problem/commit/b2699c70fc6a707a61f46a792519fa1c06ec9952) as a complementary optimization of the output group. It is not a global comparison or evidence for RH. It is a complete finite abelian theorem with actual optimal homomorphism construction and partition count.
