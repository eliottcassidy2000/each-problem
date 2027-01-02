# S164b — sharp integral shadow turnover and the cross-count seventh sector

The [actual S164b handoff source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47357-L47369) and its [program](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_certificate_handoff_atlas_codex_s164.py) propose the zipper arrows O1–O6; O6 asks for a named harmonic residual rather than an anonymous F7 bucket. We read the [fixed-margin swap-chain paper, §5.3.1](https://arxiv.org/html/2606.22636#S5.SS3.SSS1), especially its lower-shadow definition and Johnson harmonic decomposition (Lemma 5.5). Here is an exact finite observer theorem for the 13 labelled danger bits. It does not define the source's unresolved physical F7 or claim that it is empty.

## 1. Integral shadow theorem

Let f be an integer-valued signed measure on the subsets of an n-element set E. Its t-shadow is the family of quantities S_f(T)=Σ_{A⊇T} f(A) for all |T|≤t, including T=∅. Suppose the shadow is zero but f is not. Then

    turnover(f) = Σ_{f(A)>0} f(A) ≥ 2^t,
    support(f) ≥ 2^(t+1).

Proof by induction on t. For t=0 the signed total is zero, so at least one positive and negative integer occur. For t≥1, choose a coordinate i distinguishing two nonzero support sets (possible by the t=0 condition). Restrict f to subsets excluding and including i, with i stripped from the latter. Both restrictions are nonzero. The second has all shadows through t−1 zero from testing T∪{i}; the first has them zero by subtracting the second from the original shadow. The induction hypothesis doubles both lower bounds. Turnover adds across the two disjoint subcubes, as does support. Equality is realized by signs (-1)^|A| on the Boolean cube of t+1 free bits, with all other bits fixed. Its empty-set coefficient is nonzero. This is an elementary integral version of a low-degree moment obstruction (the fixed-layer special case is a strength-t trade).

Consequently two distinct nonnegative integral histograms of the same size M<2^t cannot have matching shadows through t. At t=6, exact danger masks are determined by all degree≤6 marked intersection counts on any sample of fewer than 64 points. For primitive phases modulo q>2, reflection t→−t preserves all danger bits, so the normalized histogram of unordered reflection pairs has M=φ(q)/2. In particular every such finite phase sample with φ(q)<128 is injective under its *complete labelled* shadow through degree six. This recovers a histogram, not the time ordering or individual speed heights. It does not claim the archived scalar count moments are these labelled intersections.

## 2. The fixed-count sector has no seventh Johnson harmonic

On |A|=k, the shadow through min(k,n−k) determines f exactly. For k≤n/2 just test T=A of size k. Otherwise write the exact indicator of A as the condition that none of the n−k complementary bits occur, using inclusion-exclusion on the complementary sites; on the fixed layer, this excludes every subset other than A. Thus on any count layer of the 13-bit cube, degree≤6 is complete. The Johnson decomposition in the cited paper likewise has harmonic degree at most min(k,13−k)≤6.

The bound 2^t is sharp on a fixed k layer whenever t<min(k,n−k): choose t+1 disjoint pairs, a fixed core of size k−t−1 outside the pairs, and alternate the signs on all choices of one member from each pair. Any tested T of size at most t misses at least one free pair, so the signed sum cancels. This gives the same extremal integer turnover and support. At t≥min(k,n−k) the kernel is zero.

## 3. Separating the scalar count histogram from layerwise labelled shadows

One might try to keep the global count histogram (the count of masks in each layer), plus the unconditioned marked shadow through degree six. That does **not** determine the labelled mask histogram between layers. Here is a sharp example.

Take t free bits U and two additional distinct bits a,b outside U. Fix all other bits absent. For every B⊆U give weight (-1)^|B| to B∪{a} and its negative to B∪{b}. Each individual B contributes zero to its count bin, so the entire scalar count-sector histogram is zero. Every shadow through t vanishes: a test that uses neither a nor b cancels immediately; a test using both is identically zero; a test using exactly one of them can constrain at most t−1 of the t free bits, leaving a sign-cancelling free bit. Thus the signed measure is nonzero, with exactly the sharp 2^t positive mass and 2^(t+1) support. The first detected shadow is the t+1-site test U∪{a}.

On n=13 with t=6, this is a 128-mask, 64-per-side cross-count residual. A seventh-degree residual cannot live inside one Johnson layer here; it can nevertheless exist across layers after the scalar count histogram has been retained. This distinction prevents the O6 metaphor from collapsing into either a vacuous sector or an unmarked failure bucket. One can define an honest *observer* residual as the kernel of specified unconditioned shadow and scalar count reads. This is not yet a realizability map from physical speed packets or a tournament H=7 object. In particular the count histogram already keeps the zero-danger bin, so the count-balanced collision does not lose that bin; the free parity example in §1 does lose it when no count histogram is retained.

## 4. Replay

Exact subset-zeta checks of both sharp examples for t=0,…,11 on 13 bits, including the full layer counts, support and signed mass. No floating-point spectral comparisons.

```js
console.log((()=>{
const n=13,L=1<<n,pop=new Uint8Array(L);for(let s=1;s<L;s++)pop[s]=pop[s>>1]+(s&1);
function verify(f,r,balanced){let z=Int32Array.from(f),hist=new Int32Array(n+1),pos=0,neg=0;for(let m=0;m<L;m++){hist[pop[m]]+=f[m];if(f[m]>0)pos+=f[m];else neg-=f[m]}
for(let i=0;i<n;i++)for(let s=0;s<L;s++)if(!(s>>i&1))z[s]+=z[s|(1<<i)];
for(let s=0;s<L;s++)if(pop[s]<=r&&z[s])throw Error("marginal");if(balanced&&hist.some(x=>x))throw Error("hist");if(pos!==(1<<r)||neg!==pos)throw Error("mass");return {r,pos,negative:neg,support:f.filter(x=>x!==0).length,empty:f[0],hist:[...hist]}}
let rows=[];for(let r=0;r<=11;r++){let f=new Int32Array(L),g=new Int32Array(L);for(let s=0;s<(1<<r);s++){let sign=pop[s]%2?-1:1;f[s|(1<<r)]=sign;f[s|(1<<(r+1))]=-sign}
for(let s=0;s<(1<<(r+1));s++)g[s]=pop[s]%2?-1:1;
rows.push({balanced:verify(f,r,true),free:verify(g,r,false)})}return rows;
})())
```

This yields an exact residual test for finite marked phase banks. It neither proves that all physical rows lie in the source atlas nor closes the global LRC14 proof. Connect to the [exact cyclic turnover theorem](https://github.com/eliottcassidy2000/each-problem/commit/2126c889effa4f1336cd6de7cfce86c13d16359b): the two sharp exponential mass laws arise from different tensor structures (prime-coordinate zero-sum versus binary shadow cancellation).
