# A three-mark enumeration of switching classes with even automorphism group

**Result and scope.** Babai–Cameron's [2000 paper, Remark 7.4](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v7i1r38/pdf) asks for enumeration of tournament switching classes whose automorphism group has even order. Their Corollary 7.7 gives a formula when n=2 mod 4 and Remark 7.8 for odd n and n=4. The formula below also handles n divisible by four, via an Euler characteristic of a rank-two subgroup poset. It uses their established characterization of switching-class Sylow 2-subgroups and [Symonds, *The orbit space of the p-subgroup complex is contractible*, 1998](https://ems.press/journals/cmh/articles/233). This is an explicit all-order finite enumeration formula, not a claim of literature priority or a closed elementary generating function; it is offered for independent proof review.

The archival [S164](https://github.com/eliottcassidy2000/math/commit/1731b8e25168419539a31c13f83c126d8b2972f6) reported BC(3,5,7)=1,0,2. This is incorrect: BC=0 at **every odd order**. For odd n, switching across S changes degree parity on S if |S| is even and on its complement otherwise. Thus the switching group acts regularly on parity vectors with the required total parity binom(n,2) mod2. The unique invariant parity vector with that total is constant p=(n−1)/2 mod2 (all odd when n=3 mod4). Every class automorphism must fix that member. Since a tournament automorphism has odd order, so does the switching-class group. The original paper's Remark 7.8 already implies this. Independent direct twisted-affine census gives BC(3)=BC(5)=BC(7)=0.

## 1. Exact enumeration formula

Let X_n be all labeled switching classes of tournaments, S_n acting by relabeling. Let b_n be the desired number of unlabeled classes having even automorphism group. For even n choose an involution t with n/2 disjoint transpositions. For 4|n choose E≅C2×C2 acting regularly on each of n/4 disjoint four-site blocks, and mark a subgroup L≤E of order two. Write X^H for classes fixed by all of H, N(H) for the normalizer in S_n, and N(L<E)=N(L)∩N(E). Define
```
I_n = |X_n^<t>/N(<t>)|,
J_n = |X_n^E/N(E)|,
F_n = |X_n^E/N(L<E)|.
```
Set J_n=F_n=0 when 4 does not divide n, and I_n=0 for odd n.

**Theorem: b_n=I_n+J_n−F_n for every n.**

Proof. For any finite group G let P be its poset of nontrivial 2-subgroups and A its subposet of nontrivial elementary abelian 2-subgroups, both under conjugation. If |G| is odd both are empty. If |G| even then |P|/G is contractible by Symonds, so its Euler characteristic is one. The orbit Euler characteristics of P and A agree; here is a direct proof avoiding a new topological assumption. For each g∈G consider subgroups invariant under g. In its fixed poset, begin with the invariant elementary abelian subgroups and adjoin the non-elementary subgroups in decreasing order of size. At the addition of Q the already present lower poset consists exactly of the invariant elementary abelian subgroups of Q. It is contractible: Z=Ω₁ Z(Q), the subgroup of central elements of order dividing two, is nontrivial elementary abelian and invariant; E≤EZ≥Z contracts this poset by two order homotopies. The link is a join of this contractible lower complex with the upper complex, and adjoining its cone leaves Euler characteristic unchanged. Thus fixed-poset Euler characteristics agree for each g. Strict chains have vertices of different orders, so the group action is without inversions and Euler characteristic of the orbit complex is the average of those of the fixed-poset complexes, by the usual orbit-counting identity on simplices. This proves χ(|A|/G)=1 when G even, zero otherwise.

Now apply to the stabilizer G of a labeled tournament switching class. Babai–Cameron prove its Sylow 2-subgroups are cyclic or dihedral and act freely on the sites (all nonidentity 2-elements have no fixed site). The elementary abelian 2-rank is therefore at most two. The quotient |A|/G is a finite graph: its vertices are conjugacy classes of order-two and Klein-four subgroups of G; its edges are conjugacy classes of inclusions of a subgroup of order two into a Klein four. Its Euler characteristic is exactly a_G + b_G − c_G, and equals 1 iff G is even. Sum over the S_n-orbits of X_n. Each mark of each of these types belongs to a single S_n-conjugacy class, because their actions on the sites are free, hence are disjoint regular orbits. The three resulting summed counts are exactly the three normalizer orbit counts I_n,J_n,F_n given above. This proves the formula.

**Alternative proof of the group-level identity.** It follows using Alperin fusion for dihedral Sylow 2-subgroups as well. [Alperin's original paper](https://www.math.uchicago.edu/~alperin/localfusion.pdf) and [the modern centric-radical form](https://math.osu.edu/sites/math.osu.edu/files/lynd_thesis.pdf#page=33) supply the standard fusion theorem. If the Sylow is cyclic, there is one involution class. For V4, conjugacy is controlled by its normalizer, so the quotient subgroup graph is a star with its leaves possibly rotated. In the larger dihedral case, inside the Sylow P the quotient graph is a five-site path: central involution joined to each of the two V4 types, each of which is joined to its respective reflection class. Cyclic and larger dihedral subgroups have 2-group automorphism groups; at fully normalized subgroups their fusion is already induced by P. Thus Alperin fusion adds only automorphisms of V4's. The order-two class beyond the central edge is already fused by P inside each V4; an additional order-three symmetry folds that single branch by identifying its two involution vertices and two edges. No fusion joins the two V4 types, since larger subgroup automorphisms are induced by P and a V4 automorphism preserves that V4. Each fold preserves Euler characteristic 1. The first proof above does not depend on this alternate argument.

## 2. Effective normalizer Burnside formula

For d=2 or 4 let H_d act regularly on every block of d sites, m=n/d. Its normalizer is H_d^m ⋊ (S_m × Aut(H_d)); for d=2 the automorphism factor is trivial, and for d=4 it is GL₂(F₂). For flags use the order-two subgroup of GL₂(F₂) fixing the chosen nonzero vector. Write an element as a block permutation p, translations v_i∈H_d, and common automorphism A. The count of switching classes fixed by <H_d,g> is a binary affine rank computation.

For a cycle λ of p of length l, conjugate by block translations to set all but one translation zero. The remaining translation is the composed return; each value has d^(l−1) original representatives. For a partition λ of m, use its standard multiplicity m!/z_λ. It suffices to loop over partitions, A, and d^(number of cycles) named return choices. Weight each fixed count by (m!/z_λ)d^(m−number of cycles) and divide by d^m m! times the size of the chosen automorphism group. This avoids iterating over n! permutations or enumerating 2^binom(n−1,2) classes. It is an explicit version of the three-mark formula.

For the affine rank, normalize each switching class to its unique member with the last labeled site r=n−1 a sink. Let x_ij be reversed-reference bits among other sites, set x_ir=0. After relabeling by g, let a=g⁻¹r, b=g⁻¹i, c=g⁻¹j. The normalized new bit is
```
x_bc + x_ba + x_ca + [b>c]+[b>a]+[c>a] (mod 2).
```
Here x_uv uses unordered pair coordinates. The three comparison terms are indispensable: a plain graph action is wrong for oriented switching. Set each new bit equal to x_ij, pool the linear equations for generators of H_d and g, and take the number of solutions 2^(binom(n−1,2)−rank), or zero if inconsistent.

## 3. Values and independent direct control

|n|I|J|F|b_n|
|---:|---:|---:|---:|---:|
|2|1|0|0|1|
|3|0|0|0|0|
|4|2|1|1|2|
|5|0|0|0|0|
|6|4|0|0|4|
|7|0|0|0|0|
|8|31|6|10|27|
|10|560|0|0|560|
|12|47184|240|688|46736|
|14|13638720|0|0|13638720|
|16|13962822600|234240|700160|13962356680|
|18|50834408956672|0|0|50834408956672|

Odd orders have zero for all three columns. Independent direct enumeration by adjacent transpositions on the affine normalized chart (no use of subgroup fusion or normalizer sums) gives total classes 1,1,2,2,6,12,79 and b=1,0,2,0,4,0,27 for n2..8. At n8 the complete stabilizer-order histogram is 1:40,2:14,3:8,4:3,5:1,6:3,7:1,8:3,9:1,12:1,15:1,18:2,168:1. Thus 27 even classes, 52 odd, exactly agreeing with the new formula.

### Replay code (BigInt affine and decorated Burnside)

```js
function fact(n){let p=1n;for(let i=2;i<=n;i++)p*=BigInt(i);return p}
function parts(n,min=1){if(!n)return [[]];let a=[];for(let l=min;l<=n;l++)for(let s of parts(n-l,l))a.push([l,...s]);return a}
function z(ls){let p=1n,m={};for(let l of ls){p*=BigInt(l);m[l]=(m[l]||0)+1}for(let a of Object.values(m))p*=fact(a);return p}
function cycles(ls){let c=[],pos=0;for(let l of ls){c.push(Array.from({length:l},(_,j)=>pos+j));pos+=l}return c}
function calc(n){
 let r=n-1,N=r*(r-1)/2,idx=Array.from({length:n},()=>Array(n).fill(0n)),es=[]
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){idx[i][j]=idx[j][i]=1n<<BigInt(es.length);es.push([i,j])}
 let aug=1n<<BigInt(N)
 function rows(p){let iv=Array(n);for(let i=0;i<n;i++)iv[p[i]]=i;let a=iv[r];return es.map(([i,j],k)=>{let b=iv[i],c=iv[j];return (1n<<BigInt(k))^idx[b][c]^idx[b][a]^idx[c][a]^((Number(b>c)^Number(b>a)^Number(c>a))?aug:0n)})}
 function reduce(B,x){while(x){let b=x&-x;if(b===aug)return false;if(B.has(b))x^=B.get(b);else{B.set(b,x);return true}}return true}
 function prep(H){let B=new Map;for(let p of H)for(let x of rows(p))if(!reduce(B,x))return null;return B}
 function fixes(B,g){if(!B)return 0n;let D=new Map(B);for(let x of rows(g))if(!reduce(D,x))return 0n;return 1n<<BigInt(N-D.size)}
 let ans={n}
 for(let d of [2,4]){
  if(n%d)continue
  let m=n/d,H=[Array.from({length:n},(_,i)=>d*Math.floor(i/d)+((i%d)^1))]
  if(d===4)H.push(Array.from({length:n},(_,i)=>d*Math.floor(i/d)+((i%d)^2)))
  let B=prep(H),Ls=d===2?[[0,1]]:[[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,1,2],[0,3,2,1]]
  let sum=0n,sumflag=0n,den=fact(m)*BigInt(d)**BigInt(m)*BigInt(Ls.length)
  for(let ls of parts(m)){
   let cs=cycles(ls),wt=fact(m)/z(ls)*BigInt(d)**BigInt(m-cs.length)
   for(let L of Ls){
    let tr=Array(m).fill(0),pp=Array(m)
    for(let c of cs)for(let j=0;j<c.length;j++)pp[c[j]]=c[(j+1)%c.length]
    function rec(k){
     if(k<cs.length){for(let a=0;a<d;a++){tr[cs[k].at(-1)]=a;rec(k+1)}return}
     let g=Array(n);for(let i=0;i<m;i++)for(let u=0;u<d;u++)g[d*i+u]=d*pp[i]+(L[u]^tr[i])
     let f=fixes(B,g);sum+=wt*f;if(d===4&&L[1]===1)sumflag+=wt*f
    }
    rec(0)
   }
  }
  if(sum%den)throw Error("noninteger");ans["orbit"+d]=sum/den
  if(d===4){if(sumflag%(den/3n))throw Error("flag");ans.flag=sumflag/(den/3n)}
 }
 ans.BC=(ans.orbit2??0n)+(ans.orbit4??0n)-(ans.flag??0n);return ans
}
for(let n=2;n<=18;n++)console.log(calc(n))
```

### Independent direct census through eight

```js
for(let n=2;n<=8;n++){
 let r=n-1,M=r*(r-1)/2,N=1<<M,es=[],idx=Array.from({length:n},()=>Array(n).fill(0))
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){idx[i][j]=idx[j][i]=1<<es.length;es.push([i,j])}
 let maps=[]
 for(let a=0;a<n-1;a++){
  let p=Array.from({length:n},(_,i)=>i===a?a+1:i===a+1?a:i),root=p[r],lin=Array(M).fill(0),c=0
  for(let k=0;k<M;k++){let [i,j]=es[k],b=p[i],d=p[j],q=idx[b][d]^idx[b][root]^idx[d][root]
   if((b>d)^(b>root)^(d>root))c|=1<<k
   for(let j=0;j<M;j++)if(q>>j&1)lin[j]|=1<<k}
  let map=new Uint32Array(N);map[0]=c;for(let x=1;x<N;x++){let b=x&-x;map[x]=map[x^b]^lin[31-Math.clz32(b)]}maps.push(map)
 }
 let seen=new Uint8Array(N),Q=new Uint32Array(N),fact=1;for(let i=2;i<=n;i++)fact*=i
 let classes=0,BC=0,h={}
 for(let x=0;x<N;x++)if(!seen[x]){let L=1;Q[0]=x;seen[x]=1
  for(let i=0;i<L;i++)for(let map of maps){let y=map[Q[i]];if(!seen[y]){seen[y]=1;Q[L++]=y}}
  if(fact%L)throw Error("orbit");let s=fact/L;classes++;if(s%2===0)BC++;h[s]=(h[s]||0)+1}
 console.log({n,classes,BC,h})
}
```

Connections: the source [S164 affine twist](https://github.com/eliottcassidy2000/math/commit/1731b8e25168419539a31c13f83c126d8b2972f6) was correct to retain affine signs but not the odd-order count; [earlier integral Smith transport](https://github.com/eliottcassidy2000/each-problem/commit/5bd971de8a7e826fb257e0f5ecb42950d5327fd1) similarly retains signs; [Riemann's subgroup marks](https://github.com/eliottcassidy2000/each-problem/commit/66bd9f70a50843fd36277809bb2b731688db6112) distinguish full subgroup information from element fixed counts. Three historical mechanisms: [root-preserving action](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4), [named stabilizer code](https://github.com/eliottcassidy2000/math/commit/50c720b717e155818ce68f79afd292eb4ec68167), [integer deletion maps despite Betti equality](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). The three marks in this formula are genuine group-subgroup flags, not a numerical similarity.

Next: independent audit of the orbit-Euler transfer and independent evaluation at n=12, then proof intake for Remark 7.4 if confirmed.
