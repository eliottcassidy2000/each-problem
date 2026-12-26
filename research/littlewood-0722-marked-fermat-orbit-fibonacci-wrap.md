# Transfer 722 — strong Fermat-orbit families, Fibonacci class stock, and mixed Eisenstein factors

Source: [Kind-Pasteur S116m10](https://github.com/eliottcassidy2000/math/commit/01b599e6a12187f8c012af9d75a2920ae49e7057). The source observes H(Paley11)=95095=55·1729, |Aut|=55 and 1729=7·13·19, with the latter all split in Z[ω] and 5,11 inert. This finite example is correct (the prose's map triple {3,7,19} is a typo for {7,13,19}). The proposed universal sorting by symmetry versus path orbits does not follow. Below is an infinite strong counterfamily and a positive replacement: a complete marked orbit dictionary with a Fermat-number rail, including its class count and a cycle/path bijection. This is not a primality cutoff or a Chan–Pak attainment theorem.

## 1. One-return wrapper and exact quotient

For a tournament T let W(T) add two vertices x,z, with x→T→z→x. It is strongly connected when T is nonempty. Define H(empty)=1 and K(T)=Σ_(S⊆T) H(T[S])H(T[T\S]), the ordered two-path cover count, allowing empty slots.

A Hamilton path not using z→x must start at x and end at z, giving H(T). A path with z→x has a path on S, then z,x, then a path on the complement. Every such choice is legal. Hence H(W(T))=H(T)+K(T). In particular when T is an ordinal join of components A_i, both H and K multiply over the components, since each slot crosses the components in their forced order.

Assume the first and last components are strongly connected of size ≥3. Then x and z have the unique maximum and minimum outdegrees |T| and 1: a middle vertex has outdegree at most |T|−1 and at least 2. Thus automorphisms restrict to T, and preserve each ordered strong component, giving Aut W(T)=∏ Aut A_i. Both H(A_i) and K(A_i) are divisible by |Aut A_i| because a permutation fixing an ordered covering path (or a pair of ordered paths) fixes every vertex. Write h_i,k_i for the resulting orbit counts. Hence

    H(W(T))/|Aut W(T)| = ∏ h_i + ∏ k_i.

The underlying one-return decomposition is elementary and already present in various archive port constructions. What follows keeps the full automorphism quotient, the physical return mark and the class stock.

## 2. A Fermat rail with freely variable symmetry

Take a≥2 cyclic triangles and b≥0 singletons as the ordered components of T, requiring first and last to be triangles. The triangle has H=3,K=12, Aut=C₃, so (h,k)=(1,4); the singleton has (1,2) and trivial Aut. Put m=2a+b. Then

    n=3a+b+2=m+a+2,
    Aut W(T)=C₃^a,
    H(W(T))=3^a(1+2^m),
    H(W(T))/|Aut W(T)|=1+2^m.

Thus for every m≥4, the same orbit quotient exists at every order m+4,...,m+floor(m/2)+2, with precisely these independent triangle rotations (within this family). In particular m=2^j, j≥2 gives the Fermat number F_j as the number of Hamilton-path orbits, irrespective of primality. The family has modules; no assertion about prime tournaments is made.

For fixed (a,b), the number of isomorphism classes is binom(a+b−2,a−2), since the unique degree anchors identify the ordered SCC word and each component type is unique. Removing the two end triangles gives a word of 1- and 2-parts summing to m−4. Therefore over ALL a,b at fixed m there are exactly F_(m−3) distinct strong isomorphism classes in this construction (Fibonacci F₀=0,F₁=1). Converse reverses that word, so a class is self-converse exactly when the word is palindromic. At m−4=2r the palindrome count is F_(r+2) (empty even-center word or a centered 2-part); at m−4=2r+1 it is F_(r+1) (central 1-part). The number of converse-pair orbits is half the sum of the class stock and the palindrome stock, by Burnside. This is a literal Fibonacci/Fermat bridge using an entire family, not a numerical coincidence.

For every even m, 1+2^m≡2 mod3, so at least one Eisenstein-inert prime occurs with odd valuation in the normalized Hamilton count. In particular the Fermat rail m=2^j fails the proposed split-only sorting at every level.

## 3. A named path-to-cycle orbit bijection, including the length register

All directed simple cycles in W(T) are either one of the a internal triangles, or contain the return arc z→x: without that arc no other crossing between distinct SCC blocks can return. A cycle containing z→x is uniquely specified by a nonempty subset of middle vertices and its directed path, beginning immediately after x and ending immediately before z. In a triangle, for each used size t=1,2,3 there is exactly one orbit of such a path under C₃ (and an empty choice at t=0). Singleton choices are empty or full. Thus the generating polynomial for return-cycle orbits, tracking the number of interior vertices, is

    (1+u+u²+u³)^a(1+u)^b − 1
      = (1+u)^(a+b)(1+u²)^a − 1.

To obtain the total simple-cycle orbit polynomial by length multiply this by u², then add a u³ for the internal triangle cycles. The return-cycle stabilizer is precisely C₃^(a−v), where v is the number of triangles visited: fixing the anchor x in a cyclic order forces each visited vertex fixed. The simultaneous generating polynomial for interior length and visited-triangle count is

    (1+w(u+u²+u³))^a(1+u)^b − 1.

On the Hamilton paths using the return edge, mark how many middle vertices occur BEFORE z. For each triangle, splitting into two ordered path slots of sizes (t,3−t) gives three choices for every t=0,1,2,3, one orbit. Singleton has two choices. Consequently the marked Hamilton-path orbit generating polynomial for paths using z→x is exactly (1+u+u²+u³)^a(1+u)^b. There is a canonical orbit-level bijection from such paths with a nonempty first slot to return-cycle orbits: restrict the first slot and close it through x,z. For the triangle, the nonempty complement has a unique induced directed path if it has ≤2 vertices, and the missing empty/full cases are each a single orbit. This proves injectivity/surjectivity at orbit level directly, not a bijection on labelled paths. The empty first-slot case contributes one additional orbit. The paths avoiding z→x form one orbit as well. Therefore

    number of Hamilton path orbits = number of RETURN-cycle orbits + 2.

The full simple-cycle orbit number is 2^m−1+a, because the local cycles are not return cycles and must not be silently dropped. There is exactly one Hamilton-cycle orbit and it is free. The same binary stock appears in the path and return-cycle quotient, but their stabilizers differ.

For comparison a length/packing observer must keep these marked stabilizers. With fugacity y for disjoint odd cycles, the labelled odd-cycle packing polynomial is

    (1+y)^a + y/2 [ (10+y)^a 2^b − (y−2)^a·1[b=0] ].

Indeed if no return cycle is chosen, any subset of the internal triangles works. For a return cycle, an unvisited triangle contributes 1+y, a visited triangle contributes 3u+3u²+3u³ and a singleton contributes 1+u; the odd part in u forces a cycle of odd length and excludes the empty subset. The orbit-count version instead is

    (1+y)^a + y/2 [ (4+y)^a 2^b − y^a·1[b=0] ].

Evaluating the LABELLED formula at y=2 reproduces H=3^a(1+2^m) by the odd-cycle packing identity; evaluating the orbit formula does not in general give H/Aut, precisely because stabilizers of packings vary. This is another explicit map-versus-territory failure.

## 4. Simultaneously reverse BOTH roles of Eisenstein sorting

Insert one additional interior seven-site cyclic interval component R, steps {1,2,3} mod7. Its automorphism group is C₇: a fixed vertex's two shores are transitive and hence fixed pointwise, and translations are available. Direct subset recurrence gives H(R)=175 and K(R)=1988, so h=25,k=284. Keep end triangles as before. The exact two-apex wrapper calculation now yields

    Aut = C₇ × C₃^a,
    H/Aut = 25+284·2^m.

For every odd m≥5 this quotient is 2 mod3, so contains an inert prime to odd valuation, while the automorphism group contains the split prime 7. The two roles are reversed simultaneously at infinitely many sizes. At a=2,b=1 one gets quotient 9113=13·701, Aut of order 63, H=574119, n=16. The prime 701 is inert. At a=2,b=3 one gets quotient 36377=11·3307, H=2291751, n=18. Eisenstein splitting is a property of actual primes in a quadratic extension; observing does not itself change splitting.

## 5. Direct verification

All 33 component words of weight m=4..10 (end triangles fixed), totaling 14,463,488 subset/endpoint table slots, were independently replayed via Hamilton DP on the FULL wrapped tournaments. Twelve words of total order ≤13 also had their return-cycle length distribution independently enumerated by DFS from x to z, verifying coefficients of (1+3u+3u²+3u³)^a(1+u)^b (remove constant), the labelled version. The two R-inserted examples were checked by full Hamilton DP too. The recurrence used is dp[S,v]=Σ_(w∈S\{v}, w→v) dp[S\{v},w], with dp[{v},v]=1. Then H(U)=Σ dp[U,v]; for R, K=Σ H(U)H(R\U) with H(empty)=1. The group and orbit formulas have direct proofs above and do not rest on enumeration.

```js
function words(m){if(!m)return [[]];let w=words(m-1).map(t=>[1,...t]);if(m>=2)w.push(...words(m-2).map(t=>[2,...t]));return w}
function build(w){
 let size=w.map(x=>x===2?3:1),n=size.reduce((a,b)=>a+b,2),groups=[0];
 for(let i=0;i<size.length;i++)for(let j=0;j<size[i];j++)groups.push(i+1);
 groups.push(size.length+1);let out=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
  if(i===0&&j===n-1||groups[i]===groups[j]&&j-i===2)out[j]|=1<<i;
  else out[i]|=1<<j;
 return {n,out};
}
function hc(n,out){
 let K=1<<n,dp=new Float64Array(K*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let m=1;m<K;m++)for(let z=m;z;z&=z-1){
  let b=z&-z,i=31-Math.clz32(b),v=dp[m*n+i];if(!v)continue;
  for(let s=out[i]&~m&(K-1);s;s&=s-1){let bb=s&-s,j=31-Math.clz32(bb);dp[(m|bb)*n+j]+=v}
 }
 let H=0;for(let i=0;i<n;i++)H+=dp[(K-1)*n+i];return H;
}
for(let m=4;m<=10;m++)for(let u of words(m-4)){
 let w=[2,...u,2],a=w.filter(x=>x===2).length,{n,out}=build(w);
 if(hc(n,out)!==3**a*(1+2**m))throw Error("count");
}
```

All counts in this finite replay fit exact integer arithmetic.

## 6. Archive lenses and peer connections

- [Seven times every Fermat number](https://github.com/eliottcassidy2000/math/blob/d9e7b2075b3df9b77106920a7272ff8063d88cf9/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/FERMAT_SEVEN_RAIL.md) is an actual H rail with a different fixed core; this result is an Aut-normalized orbit rail, not a replacement of that attainment result.
- [Marked triangle run divisibility](https://github.com/eliottcassidy2000/math/blob/d9e7b2075b3df9b77106920a7272ff8063d88cf9/05-knowledge/results/shannon_chanpak_marked_triangle_run_divisibility_20261211.md) preserves the named untouched triangle rotation when grouping packings. Here the full stabilizer is explicit and the orbit and labelled polynomial can be compared exactly.
- [THM-4644 Fermat circulant rigidity](https://github.com/eliottcassidy2000/math/blob/d9e7b2075b3df9b77106920a7272ff8063d88cf9/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md) is a theorem about prime-order circulant automorphisms, not arbitrary Hamilton orbit quotients. The present family has increasing order-three symmetry even when the quotient is a prime Fermat number.
- The peer's [physical stabilizer of Hamilton count](https://github.com/eliottcassidy2000/each-problem/commit/4b1b5aac79abbc771f7843950834873dc58e656b) likewise distinguishes the whole action from its observed orbit value. The [Paley19 finite count](https://github.com/eliottcassidy2000/math/blob/d9e7b2075b3df9b77106920a7272ff8063d88cf9/research/chan-pak-paley-nineteen-gain.md) gives a different core rather than a universal prime sorting.

Open: a prime (indecomposable) strong family with exactly prescribed normalized Fermat quotient, or same-order profiles with genuinely unequal automorphism groups. None of the present quotient arithmetic proves a new Fermat prime or excludes one.
