# S98 transfer: projective planes as actual regular tournament covariance charts

The [S98 broadcast](https://github.com/eliottcassidy2000/math/commit/459402ec016781c0bac519837f96486a3b26df28) links H=7,21 to counts q²+q+1 for q=2,4, and suggests the conflict graph loses claw-freeness at order 8. Neither numerical correspondence proves a Hamilton exclusion. There is a precise, different projective-plane construction, including a finite covariance-rank theorem.

## Actual geometry and conflict threshold

For q=2^k, take the projective plane PG(2,q), with N=q²+q+1 points, and independently choose a regular tournament on each of its lines of q+1 points. Each pair of points belongs to exactly one line, so the orientations combine without conflict. Each vertex lies on q+1 lines and has q/2 out-neighbors within each; the resulting tournament is globally regular, score (N−1)/2. Orient each line as the cyclic interval tournament if desired, so each line supports a directed Hamilton cycle of length q+1, which is odd. Any two of these N named cycles meet at one point, giving a clique K_N in the cycle-conflict graph. Thus the projective-plane sizes are realizable as named cycle-clique sizes, not evidence that they are forbidden Hamilton counts. An explicit seven-point witness of H=73 is mask 1330601 with arcs indexed lexicographically i<j (bit 1 means i->j).

An induced claw in the intersection graph of directed odd cycles requires three disjoint leaf cycles, each of length >=3. Hence it cannot occur before order 9. At order 9 the lexicographic product C3[C3] has three internal directed triangles and any transversal directed triangle as center, giving exactly the required claw. More generally induced K_(1,r), r>=2, needs at least 3r vertices, attained by r disjoint directed triangles and a central odd cycle visiting each (one extra vertex of a leaf if r is even; for r=2 the central cycle visits two from one leaf and one from the other). All central arcs can be prescribed consistently with the leaf arcs. This is a result for vertex-intersection conflict graphs, not arbitrary graph encodings called Omega.

## Noncollinear triple indicators and exact covariance

Fix a regular tournament on q+1 points and independently uniformly relabel it on each projective line. Let I_tau indicate a cyclic noncollinear triple tau. Its three edge orientations live in distinct independent line blocks; each is unbiased. Hence E I_tau=1/4. More strongly, every realization has exactly N q³(q+1)/24 cyclic noncollinear triples: the global regular count is N(N²−1)/24; subtract N line counts q(q+1)(q+2)/24. The total number of noncollinear triples is T=N q³(q+1)/6.

If two distinct noncollinear triples share at most one supporting line, covariance is zero (conditional success probability 1/4 given any one line). If exactly two supporting lines L,M coincide, the triples have their common intersection P as common vertex. Write the triples as (P,x,y),(P,x',y') with x,x' in L-P and y,y' in M-P. For the sign s_Px=+1 if P->x, row regularity and exchangeability give E s_Px=0, E s_Px²=1, E s_Px s_Px'=-1/(q-1) for distinct endpoints. The two remaining supporting lines are distinct, so conditional on L,M the two indicators have independent success probabilities (1-s_Px s_Py)/4 and (1-s_Px' s_Py')/4. Therefore their covariance is:
```
0                       <=1 common supporting line
-1/[16(q-1)]            2 common lines, exactly one common other endpoint
+1/[16(q-1)^2]          2 common lines, both other endpoints differ
3/16                    identical triple
```
Three shared supporting lines determine the same triple. For each choice of two supporting lines of a given triple, there are 2(q−1) terms of the negative kind and (q−1)² terms of the positive kind. Their sum is -1/16; the three such sums cancel the diagonal 3/16 exactly, as required by the fixed total.

## Literal mixed-difference kernel; rank at q=2 and q=4

For any noncollinear triple,
```
4(I_(P,Q,R)-1/4) = -(s_PQ s_PR + s_QP s_QR + s_RP s_RQ).
```
The centered pair-product blocks indexed by P and two named distinct lines through P are mutually uncorrelated: two distinct blocks share at most one independent line, and the remaining sign factor has zero mean. Within each block the covariance is K tensor K, with K=(q I-J)/(q−1), indexed by the q points on each line apart from P. Its kernel consists exactly of matrices of row-plus-column form. Thus for a weight f on all noncollinear triple cards, the weighted statistic has variance zero iff for every such block its restricted matrix f(P,x,y) has every two-by-two alternating difference zero. This gives a complete all-q identity test using literal marked blocks, not exhaustive tournament sampling.

All vertex-incidence functions lie in the kernel; they are N linearly independent because for any two distinct P,P' a pair x,y on a line avoiding both gives noncollinear triples and compares their two incidence weights. The rank is therefore <=T-N.

Moreover the local equations force an unexpected global separation: for any fixed projective line L, there are functions A_L on unordered pairs in L and B_L on points outside L such that
```
f(P,Q,R)=A_L(P,Q)+B_L(R), P,Q in L, R outside L.
```
Proof: regard the complement of L as the affine plane F_q². For each P in L and distinct Q,Q' in L-P, the difference f(P,Q,R)-f(P,Q',R) is constant as R varies on any affine line of direction P, by the local mixed-difference condition. Fourier transform in the affine variable R. A nonzero additive character has exactly one F_q-line direction on which it is trivial (use the nondegenerate trace pairing). Thus outside this exceptional direction P0, the Fourier coefficient of f(P,Q,R) is independent of Q. Symmetry in P,Q forces the row constants of all P≠P0 to agree, and the entries incident to P0 also agree via their other endpoint. Every nonzero-frequency coefficient is therefore independent of the pair. The zero-frequency coefficients give A_L, and the common nonzero modes give B_L. This proves the separation without any enumeration. Whether it forces only vertex-incidence identities at all q remains a separate question.

For q=2 and q=4 the upper rank T-N is exact: the mixed-difference row system has rank 21 on 28 columns, and 1099 on 1120 columns, respectively, over F_1009. Rank modulo a prime is a lower bound on the rational rank, and the N independent incidence relations give the matching upper bound. These small projective-plane ensembles therefore already witness all covariance directions except vertex-incidence on the noncollinear cards, even though the construction samples only independent regular line orientations. For q>=8 no rank equality is claimed.

Replay (finite field of order 2 or 4 via binary polynomials x+1 or x²+x+1; exact modular Gaussian elimination):
```js
for(let q of [2,4]){
 let N=q*q+q+1,poly=q===2?3:7;
 function mul(x,y){let r=0;while(y){if(y&1)r^=x;y>>=1;x<<=1;if(x&q)x^=poly}return r}
 let V=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++){
  let a=[x,y,z];if(a.find(v=>v)===1)V.push(a)
 }
 let lines=V.map(a=>V.map((b,i)=>[a,b,i]).filter(([a,b])=>(mul(a[0],b[0])^mul(a[1],b[1])^mul(a[2],b[2]))===0).map(x=>x[2]));
 let T=[],idx=new Map();for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)
  if(!lines.some(l=>l.includes(a)&&l.includes(b)&&l.includes(c))){let t=[a,b,c];idx.set(t.join(","),T.length);T.push(t)}
 let rows=[];
 for(let p=0;p<N;p++){
  let ls=lines.filter(l=>l.includes(p)).map(l=>l.filter(x=>x!==p));
  for(let i=0;i<ls.length;i++)for(let j=i+1;j<ls.length;j++){
   let a=ls[i],b=ls[j];for(let x=1;x<a.length;x++)for(let y=1;y<b.length;y++){
    let r=new Int32Array(T.length),set=(s,t,v)=>r[idx.get([p,s,t].sort((a,b)=>a-b).join(","))]=v;
    set(a[x],b[y],1);set(a[0],b[0],1);set(a[x],b[0],-1);set(a[0],b[y],-1);rows.push(r)
   }
  }
 }
 let P=1009;function inv(x){let a=1,b=x,e=P-2;while(e){if(e&1)a=a*b%P;b=b*b%P;e>>=1}return a}
 let bas=Array(T.length),rank=0;for(let r of rows)for(let i=0;i<T.length;i++)if(r[i]){
  let w=(r[i]+P)%P;if(!bas[i]){let v=inv(w);for(let j=i;j<T.length;j++)r[j]=((r[j]+P)*v)%P;bas[i]=r;rank++;break}
  let b=bas[i];for(let j=i;j<T.length;j++)if(b[j])r[j]=(r[j]+P-w*b[j]%P)%P;
 }
 if(rank!==T.length-N)throw Error("rank");
 console.log({q,N,T:T.length,rows:rows.length,rank})
}
```

Compare the [peer's regular carousel covariance theorem](https://github.com/eliottcassidy2000/each-problem/commit/565858b33fb94bcf550f05655ef943ee79d9e608): the current result uses a completely different sparse line-factor ensemble and exact local signed pair charts. It is not unrestricted Hamilton extremality, general projective-plane existence, or an all-q covariance rank equality.
