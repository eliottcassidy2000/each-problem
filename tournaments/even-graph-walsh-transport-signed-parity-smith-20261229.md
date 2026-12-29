# The signed Walsh transport between tournaments and even graphs

**Scope.** [Royle–Praeger–Glasby–Freedman–Devillers (2023), Theorem 1.1](https://arxiv.org/html/2204.01947v2) proves the equinumerosity of unlabelled tournaments and their automorphism-sign-even graphs. This gives a linear transport, two character-refined counting identities, and an exact 2-primary integral determinant, not an unlabelled set bijection. It addresses [S159](https://github.com/eliottcassidy2000/math/commit/e9188143788a554c3c1b04a0cd649cfd1f0d9af5)'s proposed signed transport and obstruction from unequal automorphism orders. We do not claim literature priority for the elementary Fourier reproof.

Fix n, M=binom(n,2) and a reference orientation of every edge. A labelled tournament is a sign vector x in {±1}^M. For a graph G (an edge subset), put w_G(x)=prod_{e∈G}x_e. These functions form the usual Walsh basis. A relabeling pi permutes coordinates and flips reference signs, hence carries w_G to eta(pi,G) w_(piG), where eta records reversal of the named reference arrows. On Aut(G), eta is the orientation-independent reversal-parity character in the paper. Global converse x→−x acts on w_G by (−1)^|G|. The full signed graph module is therefore equivariantly isomorphic to the tournament function module over every ring in which 2 is invertible (orthogonal Walsh transform with inverse 2^(-M) times its transpose).

## Refined counting law, including the sign-twisted graph class

Let t be the number of isomorphism classes of tournaments, s the self-converse count. For a graph orbit, an invariant Walsh combination exists in a one-dimensional space iff eta is trivial on its stabilizer. Choose any representative and transport coefficients with eta. This yields a basis of invariants indexed exactly by the paper's even graphs, giving t. Converse diagonalizes that basis by edge parity. On the tournament-class basis converse is a permutation with s fixed classes. Therefore the numbers of DFGPR-even graphs with even and odd edge counts are exactly (t+s)/2 and (t−s)/2.

A second graph condition is eta(pi,G)=sgn(pi) for EVERY pi in Aut(G), i.e. the reversal character is the vertex permutation sign. Call these sign-compatible graphs (not necessarily DFGPR-even). Their Walsh combinations form the sign-isotypic subspace. On the tournament side each class gives one basis element: Aut(T) has odd order, since an automorphism of order two would reverse its swapped vertex pair, so all of Aut(T) consists of even permutations. The dimension is again t.

Converse acts on a non-self-converse pair with trace zero. If a class is self-converse, a reversing permutation has square an automorphism of odd order; raising to its odd part gives a reversing involution. Such an involution fixes at most one vertex and hence has sign (−1)^floor(n/2). Every other reversing permutation differs from it by an even automorphism. Thus the trace of converse on the sign-isotypic space is (−1)^floor(n/2) s. This proves the sign-compatible graph counts by edge parity are

    (t+(−1)^floor(n/2)s)/2, (t−(−1)^floor(n/2)s)/2.

Equivalently, graph complementation sends eta to eta times sgn(pi), since the complete graph's reference reversal has sign sgn(pi). So complement is a genuine bijection from the even graph class to the sign-compatible class, with edge-parity change precisely M mod2 = floor(n/2) mod2. It does not produce the desired graph–tournament set bijection. The two character bases also explain why an odd-order tournament class splits into two A_n labelled chirality classes (in fact at every n>=2, regardless of parity of n).

At n=2,...,6, (t,s) are (1,1),(2,2),(4,2),(12,8),(56,12). Even graph parity bins are respectively (1,0),(2,0),(3,1),(10,2),(34,22); sign-compatible bins are (0,1),(0,2),(3,1),(10,2),(22,34).

## Exact integral volume of the transport

Work over the integers with the ordinary invariant spaces. Let B be the integer matrix of even-graph signed orbit Walsh sums evaluated at one representative per tournament class. Columns use coefficient +1 at the chosen graph representative, with transported signs. Let A be the reverse Walsh matrix whose (G,T)-entry sums w_G over the labelled tournament orbit. Orthogonality gives BA=2^M I. In particular all Smith factors of B are powers of 2; B is invertible at every odd prime, even if that prime divides n!.

Let D_T,D_G be diagonal matrices of labelled orbit sizes. Summing the same signed term in two orders gives D_T B=A^T D_G (transport makes the signs invariant in the simultaneous row–column sum). Consequently B^T D_T B=2^M D_G. Taking determinants, with d=t,

    2 v_2(det B) = M d − sum over even graph classes G of v_2(|Aut(G)|).

This is a quantitative integral penalty for forgetting symmetry, despite the rational equivalence. It uses v_2(|Aut(T)|)=0. For n>=2 B modulo 2 has rank exactly one: every row equals the orbit-size parity vector, and the empty graph column is odd. Meanwhile each entry of A is even because each tournament orbit has even size, so every Smith exponent of B is ≤M−1. These statements do not require a labelled set bijection. Choosing orbit representative orientations may negate columns but leaves Smith factors unchanged.

Exact exponents of the powers of 2 in the Smith form of B (multiplicity notation):
- n2: 0:1
- n3: 0:1, 2:1
- n4: 0:1, 2:1, 3:2
- n5: 0:1, 2:1, 3:2, 4:3, 5:2, 6:2, 7:1
- n6: 0:1, 2:1, 3:2, 4:4, 5:7, 6:9, 7:10, 8:10, 9:7, 10:3, 11:2

The determinant valuations are 0,2,8,49,378, respectively.

## Replay (JavaScript)

```js
for(let n=2;n<=6;n++){
 let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 const M=pairs.length,N=1<<M,ix=Array.from({length:n},()=>Array(n).fill(-1));pairs.forEach(([i,j],k)=>ix[i][j]=ix[j][i]=k);
 let gs=[];for(let i=0;i<n-1;i++){
  const p=Array.from({length:n},(_,j)=>j===i?i+1:j===i+1?i:j),dest=pairs.map(([i,j])=>1<<ix[p[i]][p[j]]),flip=1<<ix[i][i+1],move=new Uint32Array(N);
  for(let x=1;x<N;x++){let b=x&-x;move[x]=move[x^b]|dest[31-Math.clz32(b)];}gs.push({move,flip});
 }
 const seenT=new Uint8Array(N),T=[];for(let x=0;x<N;x++)if(!seenT[x]){
  let q=[x];seenT[x]=1;for(let j=0;j<q.length;j++)for(let g of gs){let y=g.move[q[j]]^g.flip;if(!seenT[y]){seenT[y]=1;q.push(y);}}T.push(q);
 }
 function graphs(twist){
  const seen=new Int8Array(N),G=[];for(let x=0;x<N;x++)if(!seen[x]){
   let q=[x],ok=true;seen[x]=1;for(let j=0;j<q.length;j++)for(let g of gs){let y=g.move[q[j]],s=seen[q[j]]*twist*(q[j]&g.flip?-1:1);if(!seen[y]){seen[y]=s;q.push(y);}else if(seen[y]!==s)ok=false;}
   if(ok)G.push(q.map(v=>[v,seen[v]]));
  }return G;
 }
 const G=graphs(1),J=graphs(-1),parity=x=>{let p=0;while(x){x&=x-1;p^=1;}return p;};
 const d=T.length,s=T.filter(q=>q.includes((N-1)^q[0])).length,bins=W=>[W.filter(q=>!parity(q[0][0])).length,W.filter(q=>parity(q[0][0])).length];
 let a=bins(G),b=bins(J);if(a[0]+a[1]!==d||b[0]+b[1]!==d||a[0]-a[1]!==s||b[0]-b[1]!==(-1)**Math.floor(n/2)*s)throw Error("trace");
 const B=T.map(q=>G.map(g=>g.reduce((s,[x,sg])=>s+(parity(q[0]&x)?-sg:sg),0)));
 const A=G.map(g=>T.map(t=>t.reduce((s,x)=>s+(parity(x&g[0][0])?-1:1),0)));
 for(let i=0;i<d;i++)for(let j=0;j<d;j++){let x=0;for(let k=0;k<d;k++)x+=B[i][k]*A[k][j];if(x!==(i===j?N:0))throw Error("BA");}
 function val(x){if(!x)return M+1;let k=0;while(!(x&1n)){x>>=1n;k++;}return k;}
 let Q=1n<<BigInt(M+1),mask=Q-1n,X=B.map(row=>row.map(x=>BigInt(x)&mask)),snf=[];
 for(let k=0;k<d;k++){let min=M+1,ii=-1,jj=-1;for(let i=k;i<d;i++)for(let j=k;j<d;j++){let v=val(X[i][j]);if(v<min){min=v;ii=i;jj=j;}}
  if(ii<0)throw Error("singular");snf.push(min);[X[k],X[ii]]=[X[ii],X[k]];for(let i=0;i<d;i++)[X[i][k],X[i][jj]]=[X[i][jj],X[i][k]];
  let shift=BigInt(min),u=X[k][k]>>shift,inv=1n;for(let j=0;j<6;j++)inv=inv*(2n-u*inv)&mask;
  for(let i=k+1;i<d;i++){let r=(X[i][k]>>shift)*inv&mask;for(let j=k;j<d;j++)X[i][j]=(X[i][j]-r*X[k][j])&mask;}
 }
 let fact=1;for(let i=2;i<=n;i++)fact*=i;
 let sumA=G.reduce((s,g)=>s+val(BigInt(fact/g.length)),0),sv=snf.reduce((s,v)=>s+v,0);
 if(2*sv!==M*d-sumA)throw Error("det");
 const h={};for(let v of snf)h[v]=(h[v]||0)+1;
 console.log({n,d,s,a,b,h,sv});
}
```

Archive connections: [S159's reversal character](https://github.com/eliottcassidy2000/math/commit/e9188143788a554c3c1b04a0cd649cfd1f0d9af5), [S158's actual A_n chirality](https://github.com/eliottcassidy2000/math/commit/213e516d695339df9472878980ab5f8ff9f5717f), [twisted Burnside line census](https://github.com/eliottcassidy2000/math/commit/b805877033388c502e3e472850b453f01ba1aa16). [Atlas cut/cycle Fourier observers](https://github.com/eliottcassidy2000/abstract-structures/commit/eded63c5689adf396ba2985534653876aa67f5b6) preserve support prior to quotient. [Euler's fixed critical-group splitting](https://github.com/eliottcassidy2000/each-problem/commit/77ef7e2ba7fe99e7848988df825ac10cbc813588) likewise identifies the 2-primary loss after equal cardinalities. Next: find a uniform rule for the 2-adic Smith histogram, or a natural unlabelled set bijection that does not preserve stabilizers.
