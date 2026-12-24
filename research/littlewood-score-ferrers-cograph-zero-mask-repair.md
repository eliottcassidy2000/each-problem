# Score-Ferrers repair for arbitrary zero cographs and small cograph modulators

Source: [December 22 score-Ferrers signed repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_tournament_score_ferrers_signed_repair/README.md). It handles all-nonzero tournament reports and zero masks that are disjoint unions of cliques. Here the same exact signed objective extends to the whole hereditary cograph class, and admits a parameterized algorithm for any supplied small vertex deletion into that class. No uniform orientation or modularity condition on the nonzero marks is imposed.

For each pair of n vertices mark d_ij in {-1,0,1} with orientation i<j. Let D be the directed nonzero marks, Z the undirected zero mask, m=|E(D)|, s_i=out_D(i)-in_D(i), A={i:b_i=0}, k=|A|. The source proves exact error
E(A)=m - [k(n-k)+sum_A s_i - 3 e_Z(A,V-A)]/2.
Thus the entire orientation information enters through the named score vector, provided Z is retained literally.

## Cotree dynamic program

A cograph is built by disjoint unions and joins from singletons (join means adding every inter-child edge). Use any binary cotree for Z. For subtree H of size n_H, compute F_H(k) = max over k chosen vertices of (sum chosen scores - 3 internal zero-cut edges). Store tie count with every entry; use -infinity and zero for impossible entries. At a leaf i, entries F(0)=0,F(1)=s_i, each count1.

For child sizes u,v and child counts i,j:
- Union node: add F_left(i)+F_right(j).
- Join node: add the same, minus 3[i(v-j)+j(u-i)].
Then take the maximum for i+j=k. For tied maxima add the product of child counts. This is exact because all new zero-cut edges in a join are determined by the two named child counts, independent of the inter-child nonzero orientations. At the root select the maximizing k of k(n-k)+F(k) and count or reconstruct all optimizers from the tied root transitions. Score and every zero edge have been priced exactly.

The cost over all binary internal nodes is O(sum (u+1)(v+1))=O(n²): each unordered pair of leaves crosses the unique child split at its least common ancestor, so sum uv=binom(n,2); sum(u+v+1)=O(n²) even for a skew cotree. Space O(n²) for all tables and backtracking choices (store predecessor sets on request; cost stated in arithmetic operations, bit sizes of counts can grow O(n)). Recognize/build the cotree recursively by components of the graph or complement, using only polynomial graph work; with the cotree given, the repair stage is quadratic. A zero-clique partition is the special cotree of union nodes above joins of individual vertices.

Unlike the earlier zero-clique DP, this includes complete bipartite zero masks, arbitrary repeated joins/disjoint unions, and mixed-depth cotrees. It works with arbitrarily oriented nonzero marks between these blocks; the directed graph need not respect the cotree.

## Exact repair near a cograph

Let X be any supplied k-vertex set such that Z-X is a cograph. Branch on the bits of X. Put a_j=1 iff j chosen into A for j in X and k0=sum_X a_j. For a remaining vertex i its original score gets the shift
s'_i=s_i + 3 sum_{j in X: ij in Z}(2a_j-1),
because a cross zero edge contributes -3(a_i+a_j-2a_i a_j). The fixed constant is
C_X = sum_{j in X} s_j a_j -3 e_Z(A∩X,X minus A) -3 sum_{ij in Z, i outside X,j inside X} a_j.
For each branch run the cotree DP on the remaining Z with scores s'. Its global maximization is
max_l [(l+k0)(n-l-k0)+C_X+F_{Z-X}(l)].
Combine tied branches by summing counts; the branches encode disjoint bit assignments, so no duplication. This uses O(2^k n²) arithmetic after obtaining the cotree. Finding a minimum modulator is not part of the claimed bound. Likewise if Z differs from a given cograph Z' on a known edit set, take any vertex cover of the edited pairs as X; then Z-X=Z'-X is a cograph. This turns a sparse zero-mask deviation into a bounded exact complexity budget, not a claim of general directed-cut tractability.

## Exact independent verification

All 1,100 generated zero cographs on n=2..12, with arbitrary directed nonzero marks, matched literal exhaustive binary-subset optimum costs and tie counts. A further 500 generated graphs on n=3..12 with 1–3 supplied modulator vertices and arbitrary incident zero masks likewise matched. The following compact replay checks both.
```js
let rng=71;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>10)%n}
function tree(a,b){if(b-a===1)return {l:a,n:1};let k=a+1+rnd(b-a-1);return {join:!!rnd(2),n:b-a,child:[tree(a,k),tree(k,b)]}}
function mat(t,Z){if(t.l!==undefined)return[t.l];let V=t.child.map(c=>mat(c,Z));if(t.join)for(let x of V[0])for(let y of V[1])Z[x][y]=Z[y][x]=1;return V.flat()}
function merge(t,s){
 if(t.l!==undefined)return [{v:0,c:1n},{v:s[t.l],c:1n}];
 let x=merge(t.child[0],s),y=merge(t.child[1],s),u=t.child[0].n,v=t.child[1].n,F=Array.from({length:t.n+1},()=>({v:-Infinity,c:0n}));
 for(let i=0;i<=u;i++)for(let j=0;j<=v;j++){
  let z=x[i].v+y[j].v-(t.join?3*(i*(v-j)+j*(u-i)):0),w=x[i].c*y[j].c,k=i+j;
  if(z>F[k].v)F[k]={v:z,c:w};else if(z===F[k].v)F[k].c+=w;
 }return F;
}
function check(n,k){
 let l=n-k,t=tree(0,l),Z=Array.from({length:n},()=>Array(n).fill(0));mat(t,Z);
 for(let i=0;i<n;i++)for(let j=Math.max(i+1,l);j<n;j++)Z[i][j]=Z[j][i]=rnd(2);
 let s=Array(n).fill(0),m=0,arcs=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!Z[i][j]){
  let a=rnd(2)?i:j,b=a===i?j:i;s[a]++;s[b]--;arcs.push([a,b]);m++;
 }
 let best=-Infinity,ct=0n;
 for(let mask=0;mask<1<<k;mask++){
  let s2=s.slice(),c=0,k0=0;
  for(let j=l;j<n;j++){
   let e=(mask>>(j-l))&1;if(e){c+=s[j];k0++}
   for(let i=0;i<l;i++)if(Z[i][j]){c-=3*e;s2[i]+=3*(2*e-1)}
   for(let i=l;i<j;i++)if(Z[i][j]&&((mask>>(i-l))&1)!==e)c-=3;
  }
  let F=merge(t,s2);
  for(let i=0;i<=l;i++){let z=i+k0,v=z*(n-z)+c+F[i].v;if(v>best){best=v;ct=F[i].c}else if(v===best)ct+=F[i].c}
 }
 let err=m-best/2,bb=Infinity,nc=0n;
 for(let mask=0;mask<1<<n;mask++){
  let e=m;
  for(let[a,b]of arcs)if(((mask>>a)&1)&&!((mask>>b)&1))e--;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Z[i][j]&&(((mask>>i)^(mask>>j))&1))e++;
  if(e<bb){bb=e;nc=1n}else if(e===bb)nc++
 }if(err!==bb||ct!==nc)throw Error("repair");
}
for(let n=2;n<=12;n++)for(let r=0;r<100;r++)check(n,0);
for(let n=3;n<=12;n++)for(let r=0;r<50;r++)check(n,1+rnd(Math.min(3,n-1)));
```

Three archive roots: [determinant versus score at n5](https://github.com/eliottcassidy2000/math/commit/ed74aa2a562531d99ac74a3d98be79385ed0ba9c), [observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a), [regular modular substitution](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). The peer's recent trace correction and row-degree multiset question likewise illustrate where named incidence is needed: our scores suffice only after retaining Z as the nonuniform structural register. Cauchy's sharp H1 deletion bound (2653689fb4025522cb7ab12d45c3eca827a1c6f8) also uses an exact overlap rather than a generic scalar score. No assertion about tournament Hamilton maximizers or unrestricted repair hardness beyond the source.
