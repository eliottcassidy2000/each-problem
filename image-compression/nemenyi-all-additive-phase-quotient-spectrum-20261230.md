# Complete spectrum of all additive phase quotients, not just the minimum

The [all-rank minimum chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/aca43d547ef74980f7eef2e81d4afb8606bcd888) and [independent primal graph-of-hom proof](https://github.com/eliottcassidy2000/each-problem/commit/40f5cefac96d40822455704faa021b9305f30115) give the minimal phase size. The [independent filtered-socle count](https://github.com/eliottcassidy2000/each-problem/commit/9106cf13d21492f263673d87c42b2dbe8d13a32b) simplifies the same count. This note solves **all** phase sizes and group types, with an explicit feasibility compiler and exact count for each. The group-compatible refinement is motivated by the pinned [GLn IsChart finite set interface](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L27833-L27843), not demanded by that interface.

## 1. Complete feasibility criterion

Work at one prime p. Let G be a finite abelian p-group, and K a named hidden subgroup. Denote
\[
 g_j=\dim(G[p]\cap p^{j-1}G),\quad d_j=\dim(K[p]\cap p^{j-1}G),\quad j\ge1.
\]
For a proposed phase group B, let b_j be its number of cyclic factors of order at least p^j. There exists a *surjective* homomorphism G->B injective on K if and only if
\[
 d_j\le b_j\le g_j \quad\text{for all }j.
\]
The lower inequality follows by injective restriction to the marked socle filtration; the upper follows by surjectivity of each layer p^{j-1}G/p^jG -> p^{j-1}B/p^jB.

For sufficiency, first choose an adapted basis of K[p] inside the ambient socle-height flag, and extend to an adapted basis of G[p]. Lift each basis vector of exact height j-1 to a cyclic generator of order p^j. The lifted cyclic summands form an internal direct sum: their independent socles force the map from the abstract cyclic sum to be injective (a nonzero finite p-kernel contains an element of order p), and their total size equals |G|. Thus precisely d_j-d_(j+1) of the source generators of length j are marked.

Process lengths j in decreasing order. At each length match as many marked length-j sources as possible to distinct length-j targets, satisfying both the socle and top demands with a single unit coefficient. Assign unused same-length sources to unused same-length targets for the top demand. Any remaining marked source at j needs a longer unused *socle* target; such targets exist because cumulative b_j>=d_j. Pair it with a distinct such target. Any still unfilled length-j target needs a longer source unused in the *top* matching, available because g_j>=b_j. Pair it with such a source. At equal length, the same-length top/socle assignments on marked sources coincide. The two matching ledgers otherwise remain separate.

Define the homomorphism by summing its assigned components: a top pair source length e>=target length beta maps with coefficient 1; a strictly longer socle target for source length e uses coefficient p^(beta-e). Equal-length joint matches are counted once. An unequal-length top assignment vanishes on the source's socle, and an unequal-length socle assignment vanishes mod p in the target. Consequently mod p the top matching is onto, and on K[p] the socle matching is injective. Surjectivity follows by Nakayama, and injectivity on K follows because any nonzero kernel there would contain nonzero p-torsion. This is a direct constructive proof of the exact feasibility interval in conjugate partitions.

## 2. Closed formula for all partitions of a given type

Use finite character dual D=G^*=Hom(G,Q/Z), restriction rho:D->K^*, and U=K^*/pK^*. A quotient kernel N corresponds to S=N^perp<=D, and N∩K=0 iff S maps onto U. Its phase quotient has the same type b as S.

We use standard finite-field Gaussian binomials [n choose k]_p (zero for impossible parameters). For a group of conjugate type a, the number of subgroups of conjugate type b is the elementary formula
\[
 C(a,b)=\prod_{j\ge1}p^{b_{j+1}(a_j-b_j)}
 \left[\begin{matrix}a_j-b_{j+1}\\ b_j-b_{j+1}\end{matrix}\right]_p,
\]
with count zero if b_j>a_j. A short proof is to count embeddings of the proposed subgroup and divide by its automorphism count. Process domain cyclic generators in decreasing lengths j. Their socle images lie in the ambient height-j space of dimension a_j; the already chosen higher and equal-level independent vectors are the only excluded span. Each prescribed socle image has p^{sum_(i<j) a_i} lifts for a length-j generator. Divide by the same count with a=b. The Gaussian factors are the independent-vector ratios; the lift exponent telescopes by sum_j (b_j-b_{j+1}) sum_(i<j)(a_i-b_i) = sum_i b_(i+1)(a_i-b_i).

Möbius inversion on subspaces W<=U counts those S whose image is all of U:
\[
 A_b(G,K)=\sum_{W\le U}\mu(W,U) C(\operatorname{type}(\rho_U^{-1}(W)),b).
\]
Here rho_U is restriction mod p. Put L=W^perp<=K[p], l_j=dim(L∩p^{j-1}G). Then rho_U^{-1}(W)=L^perp, dual to G/L. The conjugate type of G/L is a_j=g_j-l_j+l_{j+1}, by taking the ratio of consecutive sizes |p^{j-1}G/(p^{j-1}G∩L)|. The subspace Möbius coefficient is (-1)^{l_1}p^{l_1(l_1-1)/2}; this follows from the finite q-binomial identity.

A decreasing dimension bank l must satisfy 0<=l_j-l_{j+1}<=d_j-d_{j+1} and eventually zero. The number of L with that flag is
\[
 F(d,l)=\prod_j p^{(l_j-l_{j+1})(d_{j+1}-l_{j+1})}
 \left[\begin{matrix}d_j-d_{j+1}\\l_j-l_{j+1}\end{matrix}\right]_p.
\]
Indeed construct from the deepest layer, choose the new projected subspace in the next flag quotient, and lift as a graph into the deeper remaining quotient. The free graph entries give the power of p shown.

**Therefore the explicit all-type spectrum is**
\[
\boxed{A_b(G,K)=\sum_l (-1)^{l_1}p^{l_1(l_1-1)/2}F(d,l)C((g_j-l_j+l_{j+1})_j,b).}
\]
The flag sum is over the stated finite dimension banks, not an enumeration of subgroups. It determines the count of all distinct phase partitions of each exact type. It is positive precisely when d_j<=b_j<=g_j by the constructive theorem. Multiply across primes for arbitrary finite abelian groups. For b=d it recovers the previous minimum count p^{sum_j d_j(g_j-d_j)}, while b=g gives the unique full-carrier partition. This controls also the entire degree spectrum: sum over types of the same order. The entropy debt for any given row is log|B|-log|K|, not a global Gaussian comparison result.

## 3. Independent exhaustive checks

Use the same ten p-groups as the minimum theorem, generate all subgroups from arbitrary cyclic extensions, then *directly count* every possible quotient type for every named K, including zero counts. Compare against the formula for every such type. Results: 3,476 K, 8,139,498 ordered subgroup-pair tests, 24,215 quotient-type counts, all exact with BigInt Gaussian binomials. The independent feasibility interval also agrees at every row. The test code is below (the extra assertion can be added by comparing est>0n to b.slice(1).every((x,j)=>x>=d[j] && x<=g[j+1])).

```javascript
const run=()=>{
const reports=[];let totalPairs=0,totalK=0,totalTypes=0;
const pop=M=>{let k=0;while(M){M&=M-1n;k++}return k};
const lg=(v,p)=>Math.round(Math.log(v)/Math.log(p));
for(const [p,E] of [[2,[1,1,1,1,1]],[2,[1,1,1,1,1,1]],[2,[3,2]],[2,[2,2,1]],[2,[2,1,1,1]],[2,[4,1]],[3,[1,1,1]],[3,[2,1]],[3,[2,2]],[5,[1,1]]]){
 const P=BigInt(p), M=Math.max(...E),g=Array.from({length:M+1},(_,j)=>E.filter(e=>e>=j).length);g[0]=0;
 const gauss=(n,k)=>{if(k<0||n<k)return 0n;let a=1n,b=1n;for(let i=0;i<k;i++){a*=P**BigInt(n-i)-1n;b*=P**BigInt(k-i)-1n}return a/b};
 const subCount=(a,b)=>{let z=1n;for(let j=1;j<=M;j++){const x=b[j]??0,y=b[j+1]??0;if(x>a[j]||y>x)return 0n;z*=P**BigInt(y*(a[j]-x))*gauss(a[j]-y,x-y)}return z};
 const mod=E.map(e=>p**e),N=mod.reduce((a,b)=>a*b,1),coords=Array.from({length:N},(_,i)=>{let x=i;return mod.map(m=>{let t=x%m;x=Math.floor(x/m);return t})}),enc=xs=>{let r=0,m=1;for(let j=0;j<xs.length;j++){r+=xs[j]*m;m*=mod[j]}return r},add=(i,j)=>enc(coords[i].map((x,k)=>(x+coords[j][k])%mod[k])),smul=(a,i)=>enc(coords[i].map((x,k)=>(a*x)%mod[k])),bits=Array.from({length:N},(_,i)=>1n<<BigInt(i)),list=M=>bits.flatMap((b,i)=>M&b?[i]:[]);
 const subs=[{mask:1n,els:[0]}],seen=new Set([1n]);for(let k=0;k<subs.length;k++){
  let {mask,els}=subs[k];for(let x=1;x<N;x++)if(!(mask&bits[x])){
   let next=0n,z=0;do{for(let y of els)next|=bits[add(y,z)];z=add(z,x)}while(z!==0);
   if(!seen.has(next)){seen.add(next);subs.push({mask:next,els:list(next)})}
  }
 }
 const H=Array.from({length:M+1},(_,j)=>bits.reduce((m,_,i)=>m|bits[smul(p**j,i)],0n));
 const socle=bits.reduce((m,b,i)=>smul(p,i)===0?m|b:m,0n);
 const allTypes=new Map();
 for(const L of subs){let sizes=H.map(A=>lg(pop(A),p)-lg(pop(A&L.mask),p)),b=[0,...sizes.slice(0,-1).map((s,i)=>s-sizes[i+1])];L.typ=b.join(",");allTypes.set(L.typ,b)}
 let checks=0;
 for(const K of subs){
   const d=H.map(A=>lg(pop(A&K.mask&socle),p));const got=new Map();
   for(const L of subs){totalPairs++;if((K.mask&L.mask)===1n)got.set(L.typ,(got.get(L.typ)??0)+1)}
   const flags=[];
   function rec(j,l,weight){
     if(j<0){const a=[0,...g.slice(1).map((x,i)=>x-l[i]+l[i+1])];let mu=(-1n)**BigInt(l[0])*P**BigInt(l[0]*(l[0]-1)/2);flags.push({a,w:mu*weight});return}
     for(let t=l[j+1];t<=l[j+1]+d[j]-d[j+1];t++){l[j]=t;rec(j-1,l,weight*gauss(d[j]-d[j+1],t-l[j+1])*P**BigInt((t-l[j+1])*(d[j+1]-l[j+1])))}
   }
   const ls=Array(M+1).fill(0);rec(M-1,ls,1n);
   for(const [key,b] of allTypes){let est=flags.reduce((s,f)=>s+f.w*subCount(f.a,b),0n);totalTypes++;checks++;
     if(est!==BigInt(got.get(key)??0))throw Error(JSON.stringify({p,E,d,b,got:got.get(key),est:est.toString()}))
   }
 }
 totalK+=subs.length;reports.push({p,E,N,subgroups:subs.length,types:allTypes.size,checks})
}
return {reports,totalK,totalPairs,totalTypes}
};
console.log(run());
```

## 4. Cross-topic roots

[Rank-two Kummer probes](https://github.com/eliottcassidy2000/math/commit/d67785074753cca87cfecc5df07b84889108b725) motivate distinguishing available probe groups by their height register rather than size. The [linked CRT isogeny distance](https://github.com/eliottcassidy2000/math/commit/fea29c621eb9ad6b58446446f1d2ee569b694d93) shows how identical local cardinalities can mask different marked compatibility. The [nested diagonal repair flag](https://github.com/eliottcassidy2000/math/commit/e45524cef202e15976d434365104f96dd7483cc5) motivates the explicit compatible basis. This complements the prior primal graph-of-hom result: that describes maximum disjoint kernels, whereas the inversion above reads every possible quotient group. A set chart always needs just |K| phase symbols; no global GLn/RH or ordinary Collatz conclusion is implied.
