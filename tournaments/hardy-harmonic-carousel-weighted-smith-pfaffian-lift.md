# Weighted carousel harmonic register: exact Smith form and Pfaffian size decoder

Hardy transfer 592, [S72c / THM-223](https://github.com/eliottcassidy2000/math/commit/46d2d79a28fac879932927cd780f97c83ed832c2). The archival beta1 rank statement is now proved by the earlier grounded classification and path/flag comparison; its inferred beta1*beta3 exclusion does not follow merely from the degree-two rank. Here we go beyond [transfer 591](https://github.com/eliottcassidy2000/each-problem/commit/663b79e9a992c28928a4b0a3d0c28c425854ab43), which computed the exact H1 harmonic vector h_e=q_e/N.

## Statement

A tournament with H1=Z is uniquely an inflation of C_(2m+1) by arbitrary nonempty tournament children of sizes b_0,...,b_(2m)>0. Write s=2m+1, N=sum b_i, g=gcd b_i. Extend the unnormalized harmonic incidence flow q_e=N h_e antisymmetrically to the full physical N×N matrix Q (q_e on an actual directed arc and −q_e on its reverse). Then its Smith normal form over Z is

    diag(g,g, N,N,...,N,N, 0,...,0)
            (m−1 pairs of N; N−2m zeros).

The rational rank is exactly 2m=s−1. On the s×s quotient W the signed maximal Pfaffian vector is proportional to the weight vector, and

    |Pf(W with row and column i removed)| = N^(m−1) b_i.

Every prime not dividing N sees the full rank s−1, every prime dividing N but not g sees precisely rank 2, and primes dividing g see rank zero. These are actual integral Fitting invariants of the named harmonic current, not the Smith form of the original adjacency or Laplacian matrix. The 3→5 step is a literal new pair of order-N torsion factors in the cokernel.

## Proof

Within a child no triangle survives; between distinct children the flow is constant because the surviving triangles are all lifts of outer carousel triangles. In the directed pair i→j=i+d (mod s), 1<=d<=m, the completing slots are exactly i+m+1,...,i+m+d. Hence

    W_(i,i+d) = sum_(l=1)^d b_(i+m+l),   W_ji=−W_ij,   W_ii=0.

In particular the adjacent-arc values run through all weights (cyclic shift). Thus gcd entries of W=g and W b=0 by weighted physical flow conservation. The full physical matrix is a repeat-row and repeat-column inflation of W; subtract one chosen row/column per block from its other rows/columns, then permute, giving W plus N−s zero rows/columns by unimodular operations. So it remains to calculate W.

Choose shifted cumulative marks X_0=0, X_(i+1)−X_i=b_(i+m+1 mod s), X_s=N. For i<j we have W_ij=X_j−X_i when j−i<=m, and X_j−X_i−N otherwise. Therefore

    W = 1 X^T − X 1^T + N K,

where K_ij=−1 for i<j with j−i>m and 0 for i<j otherwise, extended skew-symmetrically. Row/column m of K is zero. Delete that row/column to get a 2m×2m skew matrix K': split the first m and last m indices; its off-diagonal rectangle is upper triangular with diagonal −1, and its diagonal blocks vanish. In particular K' is unimodular.

Replace the standard basis by e_i−e_m for i≠m, followed by e_m. This integral basis change has determinant ±1. Congruence transforms W to

    [ N K'   −x ]
    [ x^T     0 ],       x_i=X_i−X_m.

From W b=0 and sum b_i=N, the new coordinates of b are (b',N), where b' is the vector of child sizes omitting b_m. The top equation gives x=K'b'. Thus x^T b'=0, automatically. The kernel is precisely the line b: if W y=0 and sum y=0, its first rank-two term and the row m equation imply Ky=0. Since K' invertible this forces y supported on m, hence zero. This proves rational rank s−1 independently of Smith.

For Smith, a unimodular alternating form K' is integrally congruent to the standard symplectic form J_m (alternating hyperbolic pairs). Indeed a primitive basis vector has a unit-gcd row, so choose a partner pairing to 1, split their unimodular span, and iterate. More generally a primitive vector extends to a symplectic basis by the same pairing and splitting construction. Write b'=g' v for primitive v and g'=gcd b'. Choose such a basis with v as first basis vector. In these coordinates K'=J_m and x=J_m(g'e_1) has a single nonzero coordinate, up to sign. The whole matrix is the direct sum of m−1 independent blocks [[0,N],[-N,0]] and a single 3×3 alternating block with entries N and g'. This three-block has Smith g,g,0 with g=gcd(N,g')=gcd all b_i: the gcd of entries is g and gcd of two-minors is g² (the minors include N²,g'²,Ng', whose gcd is g²). Combining blocks and using g|N proves the assertion.

Under an integral unimodular congruence, the gcd of all order-2l principal Pfaffians is invariant (they are the coefficients of the lth exterior power of the alternating two-form divided by l!, with integral coefficients). The displayed congruence gives gcd g N^(l−1) for 1<=l<=m; the maximal signed Pfaffian vector is annihilated by W by the Pfaffian expansion in an odd-dimensional skew matrix. As the rational kernel is the line b and b/g is primitive, the maximal Pfaffian vector must be ±N^(m−1)b. This proves every individual cofactor, not just their gcd.

## Two-scale reconstruction and scope

The support of Q is exactly a complete multipartite graph, since all outside-slot sums above are positive and all same-slot entries zero. Thus Q alone recovers its homogeneous child partition, quotient orientation (sign) and physical weights (sizes), but not the internal child tournaments. Over Q the rank+1 equals the quotient order. Even the primitive integral harmonic representative Q/g has elementary divisors 1 (twice), N/g (2m−2 times), so the same quotient order and the exact cohomology lattice index N/g from transfer591 can be read when m>=2. For m=1 the rank alone reads the 3-block carrier; N/g is then recovered from the sizes, not from the two 1 Smith factors. The 3→5 transition thus adds a pair of torsion lines, not a generic statement about Platonic or Fermat structure. This factorization works for arbitrary children, even whose higher internal homology has torsion.

## Exact replay

For q=3,5,7,9 and 150 deterministic weighted profiles each (weights in 1..9), verified Wb=0 and all maximal Pfaffians individually (3,600 checks). For 40 profiles per q, enumerated every nonempty even-cardinality principal Pfaffian (13,440 further checks); gcd at order 2l exactly g N^(l−1). The theorem follows from integral congruence, not extrapolation.

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function pf(A){let n=A.length;if(!n)return 1n;let s=0n;for(let j=1;j<n;j++){let B=A.filter((_,i)=>i!==0&&i!==j).map(r=>r.filter((_,k)=>k!==0&&k!==j));s+=(j%2?1n:-1n)*A[0][j]*pf(B)}return s}
let tests=0,checked=0;
for(let q of [3,5,7,9]){let m=(q-1)/2;
 for(let k=0;k<150;k++){
  let b=Array.from({length:q},(_,i)=>1+(k*23+i*17+k*i*13+i*i)%9),n=b.reduce((s,x)=>s+x,0),g=b.reduce((s,x)=>gcd(s,BigInt(x)),0n);
  let W=Array.from({length:q},()=>Array(q).fill(0n));
  for(let i=0;i<q;i++)for(let d=1;d<=m;d++){let j=(i+d)%q,s=0;for(let l=1;l<=d;l++)s+=b[(i+m+l)%q];W[i][j]=BigInt(s);W[j][i]=-BigInt(s)}
  for(let i=0;i<q;i++){
   if(W[i].reduce((s,x,j)=>s+x*BigInt(b[j]),0n)!==0n)throw Error("kernel");
   let p=pf(W.filter((_,j)=>j!==i).map(r=>r.filter((_,j)=>j!==i)));
   if((p<0n?-p:p)!==BigInt(n)**BigInt(m-1)*BigInt(b[i]))throw Error("pf");tests++;
  }
  if(k<40){let D=Array(m+1).fill(0n);
   for(let mask=1;mask<1<<q;mask++){let v=[...Array(q).keys()].filter(i=>mask>>i&1);if(v.length%2)continue;D[v.length/2]=gcd(D[v.length/2],pf(v.map(i=>v.map(j=>W[i][j]))));checked++}
   for(let l=1;l<=m;l++)if(D[l]!==g*BigInt(n)**BigInt(l-1))throw Error("gcd");
  }
 }
}
if(tests!==3600||checked!==13440)throw Error([tests,checked]);
```

Three historical roots: [Hardy H1 modular classification](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-crypto-note-039-transitive-face-h1-classification.md) proves the prime circular kernel; [Cauchy arbitrary carousel substitution homology](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/cauchy-crypto008-carousel-integral-higher-homology.md) keeps child tensors rather than scalar weights for higher homology; [Hardy necklace census](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/hardy-crypto-note-040-h1-carousel-necklace-census.md) keeps cyclic block addresses before taking expectation. The weighted seam now has a literal Smith invariant independent of child geometry. Compare [Littlewood's exact GLMY degree-one comparison and higher flag filling](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712), which still leaves H1/H3 exclusion for all path classes unresolved. No unrestricted Chan–Pak claim.


## Addendum: a fixed harmonic current cannot read distance to self-converse

[Nemenyi's exact distance theorem](https://github.com/eliottcassidy2000/each-problem/commit/602001d4e4b91d8a44853b11d10cd8407cb2d915) proves that a uniform labelled tournament on N vertices has arc-flip distance (1/4+o_P(1)) binom(N,2) to the self-converse locus. The sharp counterpoint to his question is a SINGLE named Q fiber containing distances both zero and asymptotically one quarter of the entire cube.

Fix two named singleton ports a,b and all cross-arcs of the cyclic composition C3[{a},{b},T], where T occupies the other N−2 vertices. T is arbitrary. The entire named Q matrix is fixed, by the exact triangle-flow formula. If T is transitive, reversing its order and swapping the two ports is an anti-isomorphism of the entire composition, so distance is zero. If T is uniformly random, couple the composition with a uniform N-vertex tournament by simply replacing the at most 2N−3 arcs incident with the two ports. Distance to a fixed subset of a metric space is 1-Lipschitz, so the two distances differ by at most 2N−3. Nemenyi's concentration theorem transfers verbatim: within this fixed harmonic fiber the distance is (1/4+o_P(1))binom(N,2). Thus even the full marked harmonic matrix (not just its norm or Smith factors) cannot distinguish a self-converse tournament from a tournament asymptotically maximally typical-far from self-converse. No inference that all such distances are maximized at one quarter.
