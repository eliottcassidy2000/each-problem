# A literal eightfold tournament switching lift: Clifford cut algebra, cycle complement and spin cocycle

**Transfer 792/5413, index 528. PROVED, scoped.** [S90bf](https://github.com/eliottcassidy2000/math/commit/4d2b9742bd8c1814a6ba8786585a59b0d46d3280) speculates that natural-number dimensions repeat Bott stories. Here there is an actual mod-eight sign and real algebra type in a precisely defined *signed lift of the labeled tournament switching cube*. It is distinct from ordinary commuting arc flips, from path homology and from an assertion of periodic tournament isomorphism classes. In the source, order-three tournaments have two isomorphism types, a transitive tournament has H=1 at every size, and the transitive score sequence already occurs at every n. The first Mersenne prime is 3, not 7. A k-nacci trace period depends on k, modulus and observer; it is not universally 8. We use the explicit positive-square Clifford convention (not the opposite signature).

## 1. The physical signs

Let E be the unordered edges of K_n, M=|E|. The real Clifford algebra with e_i²=+1 and e_i e_j=−e_j e_i for distinct edge indices has basis monomials e_X indexed by subsets X⊂E, with each product in increasing lexicographic edge order. This can be implemented on the real vector space with one basis vector per labeled tournament orientation: e_i toggles bit i and multiplies by (−1)^(number of set bits before i). It is the left regular signed representation; forgetting the signs leaves actual edge reversals. The standard twisted-group-algebra framework is given in [Elduque–Rodrigo-Escudero](https://arxiv.org/abs/1801.07002).

The square and commutation signs are
q(X)=binom(|X|,2) mod2, B(X,Y)=|X||Y|+|X∩Y| mod2.
Thus e_X²=(−1)^q(X), e_Xe_Y=(−1)^B(X,Y)e_Ye_X. The polar form of q is B. Every edge subset has unit invertible monomial. In this signed lift the actual vertex cut δS corresponds to the monomial with that support; δS=δ(S^c).

Let C be the cut space of dimension n−1, and V_i=e_{δ{i}} the star generators. For n≥1:
- V_i²=(−1)^binom(n−1,2);
- distinct V_i,V_j anticommute iff n is odd;
- the exact product V_1···V_n=(−1)^binom(n,4), a truly mod-eight sign (negative precisely n≡4,5,6,7 mod8).

The first two claims follow from star sizes n−1 and their singleton intersection. For the product every edge occurs exactly twice; cancel each pair with sign equal to the number of interleaving occurrence pairs. Among two distinct edges sharing a vertex, each triple's three edge pairs give exactly two interleavings; among disjoint edges each quadruple gives exactly one interleaving, the crossing pair. Hence parity binom(n,4), and the mod-eight form follows from the binary coefficient rule. This retains edge ordering and is not a sign attached to an isomorphism class.

## 2. Exact cut algebra and maximal commuting involution count

Use A(C)=span_R{e_X:X∈C}. For n odd identify C with even subsets S of vertices, choosing the unique even shore. Direct incidence expansion gives |δS∩δT| ≡ n|S∩T|+|S||T| mod2. Since |δS|=|S|(n−|S|) is even, the restricted B is the ordinary dot product on the even subspace. It is nondegenerate there (its orthogonal line in F₂^n is the all-one vector, which is odd). Further q(δS)=|S|/2 mod2. Its signed Gauss sum is
Σ_(S even)(−1)^(|S|/2)=Re(1+i)^n=σ·2^m,
m=(n−1)/2, σ=+ at n≡1,7 mod8, − at n≡3,5 mod8.

A symplectic pair for B with a quadratic zero basis (hyperbolic) generates M₂(R), whereas two anticommuting negative-square basis elements generate H. Orthogonal pairs commute and give ordinary tensor products. Splitting pairs and using H⊗H≅M₄(R) yields the real Wedderburn type. The Gauss sum distinguishes an even vs odd number of anisotropic pairs. Equivalently this is the usual quadratic-form Arf classification (the cited paper gives details). For even n, the incidence identity and odd/even size show B restricted to cuts is zero; q is linear with each star q=1 if n≡0 mod4 and 0 if n≡2 mod4. Choose independent stars or a basis of q-kernel with one transverse element. The resulting commuting square+ or square− elements give the direct split algebra. Thus the exact cut table is:

| n | signed cut algebra | maximal rank of mutually commuting cut involutions |
|---|---|---|
| 1,7 mod8 | M_(2^m)(R) | m |
| 3,5 mod8 | M_(2^(m−1))(H) | m−1 |
| 0,4 mod8 (even) | C^(2^(n−2)) | n−2 |
| 2,6 mod8 (even) | R^(2^(n−1)) | n−1 |

Involution rank means dimension of a subspace W⊂C on which q=0 (all its monomials square+1, and commute because polar vanishes). In the nondegenerate case this is the Witt index: symplectic elimination of singular vectors gives hyperbolic planes until either zero or the unique anisotropic plane remains; a totally singular subspace of dimension m would generate a full hyperbolic basis, impossible in negative Gauss type. In the even case use the linear q-kernel. In particular at n=3,5,7 the ranks are 0,1,3: a literal jump in the *signed switching* observer, not a proof about Moore graphs or Hamilton counts. The finite subgroup generated by −1 and all cut monomials has order 2^n; at odd n≥3 it is extraspecial with plus/minus type according to σ, whereas at even n it is (C₂)^n or C₄×(C₂)^(n−2) according to q.

## 3. The cycle complement at odd orders

For n odd, the ordinary binary cycle space Z=C^perp under the dot product is also the B-orthogonal complement of C because cut sizes are even. Nondegenerate C gives a direct sum E-space=C⊕Z. The monomial algebras commute, and the multiplication map A(C)⊗A(Z)→Cl_(M,0) is a linear bijection by disjoint support decomposition (one basis monomial per edge subset). Thus an actual algebra tensor factorization holds. Write w=(n−1)(n−2)/2. The following table gives division-algebra type of A(Z); matrix sizes are determined by its dimension 2^w (two equal blocks if split):

| n mod16 | 1 | 3 | 5 | 7 | 9 | 11 | 13 | 15 |
|---|---|---|---|---|---|---|---|---|
| cycle type | R | C | H | H⊕H | H | C | R | R⊕R |

Proof: the ambient polar form has zero radical for M even, otherwise the all-edge line, on which q=binom(M,2) mod2. The full signed sum is Re(1+i)^M+Im(1+i)^M. For M even its sign is positive at residues0,2 mod8 and negative at4,6; for M odd, nonzero at1,5 with signs+/− and zero at3,7. Radical square+ gives two copies of the nondegenerate algebra and radical square− complexifies it. Orthogonal splitting divides the full sum by the cut sum with σ above; equivalently tensor by H toggles real/quaternion type and leaves complex type. Substituting M=n(n−1)/2 gives the table. Thus the cycle type has an actual 16-order period, not the same period as the cut algebra.

At even n the ordinary cut-cycle intersection is nontrivial. For the signed polar form its centralizer in the edge monomial group consists exactly of edge sets X with deg_X(i)≡|X| mod2 for every vertex i (test each star). This is not the same as arbitrary even graphs; in particular cuts themselves are in this centralizer, so an odd-order tensor split cannot simply be reused at even n. No general topological identification is made.

## 4. Relabeling the signed chart gives a Schur-type two-cover

The real orthogonal action of S_n on oriented edge generators uses e_(ji)=−e_(ij), so a vertex permutation induces a signed coordinate map of the Clifford algebra. On V_i this gives V_i→sgn(π)V_(πi): to see it, first form the ordered outgoing product U_i=product_(j≠i) e_(ij). The deleted-complement order has sign sgn(π)(−1)^(i+πi), and V_i=(−1)^(i−1)U_i with one-based indices. Thus exact normalization yields the claimed action.

For odd n≥3 put ε=(−1)^((n−1)/2). The normalized inner lift of the adjacent transposition is R_i=(V_i−V_(i+1))/√2 in A(C). It has R_i²=ε and conjugation sends V_j→−V_(s_i j). This follows from anticommutation and from the difference V_i−V_(i+1) fixing its own direction and reversing the orthogonal directions under conjugation. For adjacent lifts T=R_iR_(i+1), one has T+T⁻¹=−ε, hence T³=ε. Distant lifts anticommute. The group generated by R_i and −1 maps onto S_n by conjugation and has kernel ±1: any word acting trivially on the generators is central in the simple cut algebra, whose center is R; reversion sends each R_i to its inverse, so a scalar word has absolute value one. This is the classical kind of Schur double cover, here obtained from physical cut monomials (compare [double cover conventions](https://link.springer.com/article/10.1007/s00209-024-03646-x)). For n≥5 distant transpositions forbid choosing commuting scalar lifts, even with complex scalar phases. For n=3 negative-square transposition lifts obstruct a real sign splitting. The double-cover obstruction does not belong to the unsigned permutation action itself.

For an actual tournament automorphism group G the restriction splits *uniquely*: every automorphism group of a tournament has odd order (an involution would swap the endpoints of some edge; Cauchy's theorem excludes even order). Given a sign cocycle c(g,h) of the restricted two-cover, set b(g)=product_(k∈G)c(g,k). Multiplication of the cocycle identity over k and oddness of |G| gives c(g,h)=b(g)b(h)/b(gh). This corrects the lifts to a true action. Two splittings differ by a homomorphism G→{±1}, necessarily trivial. Thus genuine odd relabeling symmetries of an orientation have zero sign obstruction even while the global S_n chart has one.

## Exact replay

816 polar sign checks, 131070 cut Gauss-sum summands, 1260 named conjugation and adjacent/far relations; symplectic elimination of all fundamental triangle bases through n=17 verifies cycle types.
```js
const wt=x=>{let s=0;while(x){x&=x-1n;s++}return s},q=x=>{let w=wt(x);return ((w*(w-1)/2)&1)},B=(a,b)=>(wt(a)*wt(b)+wt(a&b))&1;
function sign(a,b){let v=0;while(a){let t=a&-a;v^=wt(b&(t-1n))&1;a^=t}return v?-1n:1n}
const mono=(a,s=1n)=>new Map([[a,s]]);
function mul(A,C){let out=new Map;for(let [a,s] of A)for(let [b,t] of C){let k=a^b;out.set(k,(out.get(k)||0n)+s*t*sign(a,b))}return new Map([...out].filter(([k,v])=>v))}
const scale=(A,t)=>new Map([...A].map(([k,v])=>[k,v*t])),same=(A,C)=>A.size===C.size&&[...A].every(([k,v])=>C.get(k)===v);
function type(vs){let a=0,h=0;while(true){let ij;outer:for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++)if(B(vs[i],vs[j])){ij=[i,j];break outer}if(!ij)break;let [i,j]=ij,x=vs[i],y=vs[j];a^=q(x)&q(y);h++;vs=vs.filter((_,k)=>k!==i&&k!==j).map(z=>z^(B(z,y)?x:0n)^(B(z,x)?y:0n))}return [h,a,vs.length,vs.some(q)]}
for(let n=2;n<=17;n++){let ix=0,stars=Array(n).fill(0n),edge=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e=1n<<BigInt(ix++);edge[i][j]=edge[j][i]=e;stars[i]^=e;stars[j]^=e}let prod=mono(0n),C4=n*(n-1)*(n-2)*(n-3)/24;for(let v of stars)prod=mul(prod,mono(v));if(!same(prod,mono(0n,C4%2?-1n:1n)))throw Error("product");for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(B(stars[i],stars[j])!==n%2)throw Error("polar");let G=0;for(let mask=0;mask<2**(n-1);mask++){let v=0n;for(let i=0;i<n-1;i++)if(mask>>i&1)v^=stars[i];G+=q(v)?-1:1}let ex=n%2?(n%8===1||n%8===7?1:-1)*2**((n-1)/2):n%4===2?2**(n-1):0;if(G!==ex)throw Error("gauss");if(n%2){let eps=q(stars[0])?-1n:1n,rs=stars.slice(0,-1).map((s,i)=>new Map([[s,1n],[stars[i+1],-1n]]));for(let i=0;i<rs.length;i++){let r=rs[i];if(!same(mul(r,r),mono(0n,2n*eps)))throw Error("square");for(let j=0;j<n;j++){let k=j===i?i+1:j===i+1?i:j;if(!same(mul(mul(r,mono(stars[j])),r),mono(stars[k],-2n*eps)))throw Error("conj")}for(let j=i+1;j<rs.length;j++){let t=mul(r,rs[j]);if(j===i+1){if(!same(mul(mul(t,t),t),mono(0n,8n*eps)))throw Error("braid")}else if(!same(t,scale(mul(rs[j],r),-1n)))throw Error("far")}}let cy=[];for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++)cy.push(edge[i][j]^edge[j][n-1]^edge[i][n-1]);let ty=type(cy),k=n%16,expect=k===3||k===11?"C":k===7?"HH":k===15?"RR":k===5||k===9?"H":"R",got=ty[3]?"C":(ty[1]?"H":"R").repeat(2**ty[2]);if(got!==expect)throw Error("cycle type")}}
```

Three archive lenses: [quaternionic Arf semantic lift](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/01-canon/theorems/THM-2887-quaternionic-arf-lift-of-the-semantic-v4-and-global-carry-no-go.md) separates scalar parity from a true central extension; [even graphs odd descent/tree compression](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/05-knowledge/results/session90_even_graphs_odd_descent_20261029/trijection/TREE_COMPRESSION.md) distinguishes the whole carrier automorphism group from an orientation stabilizer; [metagraph natural bucket atlas](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/05-knowledge/results/metagraph_natural_bucket_atlas_even_odd_20261208.md) retains signed flags separately from unlabeled counts. The peer's [equivariant bridge tariff](https://github.com/eliottcassidy2000/math/commit/ba4360d4f835a1c6fad531bc05c1d662621c0105) uses odd actions to avoid invariant-orientation obstructions; here the same oddness removes the restricted central sign cocycle. This is a structural lift and not an explanation of why a Hamilton count is forbidden.
