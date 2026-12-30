# Reflection spectrum of the sharp Gaussian Catalan family

## Theorem

For dimension n>=1, let a sharp quadratic Gaussian spectrum mean an unordered nonzero simple eigenvalue multiset modulo common complex scaling whose first 2n moments vanish but moment 2n+1 does not. The [previous complete quadratic theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/60c70afdcfbca3103f461651301844060d6647f2) and [literal plane-tree correspondence](https://github.com/eliottcassidy2000/each-problem/commit/4df52bfd8ecf014e58ee2ff603612e2b32496283) give Catalan C_n classes.

The number of those projective spectra invariant under complex conjugation is exactly
\[
 R_n=\binom n{\lfloor n/2\rfloor}.
\]
More precisely use the unique scale normalization sum_i 1/lambda_i=1, known to exist at every sharp spectrum. The number of conjugation-invariant spectra with exactly k real eigenvalues is zero unless 0<=k<=n and n-k is even, and otherwise equals
\[
 R_{n,k}=[z^{(n-k)/2}]C(z)^{k+1}
 =\frac{k+1}{n+1}\binom{n+1}{(n-k)/2}
 =\binom n{(n-k)/2}-\binom n{(n-k)/2-1}.
\]
Here C(z) is the ordinary Catalan series. In particular there is exactly one all-real-rooted class, confirming the independent real quadrature argument; for even n the number of real spectra with NO real roots is C_(n/2). This is projective spectral reality, not a classification of real-coefficient quadratics with real linear terms.

## 1. The conjugation involution is literally tree reflection

In the sharp-spectrum differential dictionary, the usual complex-analytic residues of omega=2(log F)'(t)dt are (n,-1,...,-1), with unique zero at 0 and positive-residue double pole at infinity. The primary [Gendron–Tahar paper, Section 2.1 and Definitions 3.6–3.9, Lemma 3.10](https://arxiv.org/pdf/2007.14872) instead normalizes residue as a loop integral; this differs by 2pi i. For its real horizontal-trajectory chart use eta=omega/(2pi i). Thus when algebraic conjugation acts on omega, the corresponding flat-coordinate transformation for eta is z->-conjugate(z) (up to translations). It is reflection in a vertical axis, not reflection in the horizontal axis. In particular it preserves upper/lower domains and the directions of the decorated full edges (which depend on the real residue signs), reverses the circular order, and transports the unoriented half-edges. The real loop-residue convention is important for the sign.

By the cited reconstruction from decorated trees, this reflection acts on the associated rooted ordered plane tree by reversing the ordered child list recursively at every vertex. The root remains the designated positive-residue vertex; the root corner and the uniquely determined two half-edges at every other vertex are reflected. No cyclic rotation is introduced, because the positive-residue root's marked corner and every nonroot parent edge fix the origins of child order.

The reciprocal-trace normalization in the previous theorem has a nonzero denominator. After it, conjugation-fixed classes have exactly conjugation-fixed multisets (not merely equality after a nontrivial complex rescaling). The reflection isomorphism on rooted ordered trees, when it exists, sends the i-th child to the reversed-position child recursively, hence is unique and has order two. With pole labels present, the same geometry transports each nonroot vertex to the conjugate pole; therefore the number of fixed nonroot vertices equals the number of real poles, equivalently real nonzero eigenvalues. No possible label permutation can produce extra fixed vertices: rooted ordered tree automorphisms preserving child order and root are trivial.

## 2. Counting an exact fixed spine

In a reflection-fixed rooted plane tree, the child subtrees occur in paired mirror positions, with at most one central child whose entire subtree is itself reflection-fixed. The fixed vertices are exactly the chain obtained by repeatedly choosing that central child until no central child exists. If there are k fixed nonroot vertices, the fixed spine has k edges and k+1 vertices including the root.

At each of these k+1 vertices, an arbitrary ordered list of off-spine subtrees on the left determines its mirror list on the right. If x marks each edge, the generating function for one such list is
\[
 (1-x^2 C(x^2))^{-1}=C(x^2).
\]
Every paired subtree contributes twice its edge count plus two connecting edges. The k spine edges contribute x^k, giving x^k C(x²)^(k+1). Extraction by Lagrange inversion for C=1+zC² gives the coefficient in the theorem. The final binomial-difference form telescopes on k of the same parity as n to R_n. This also directly explains all-real uniqueness: k=n leaves no paired subtrees, only the rooted path. The even case k=0 instead permits arbitrary mirrored side-list at the root and gives C_(n/2).

For example n=3 has three conjugation-fixed spectra out of five, two with one real root and one with three; n=5 has ten out of forty-two, with counts 5,4,1 for k=1,3,5 respectively. The latter is an exact 42-to-10-to-1 filtration, not a numerical identification with a different object.

## 3. Sharp distribution inside the real-projective locus

Let k0 be feasible (same parity as n). Under the uniform distribution on conjugation-fixed spectra,
\[
 \Pr(K\ge k_0)=\frac{\binom n{(n-k_0)/2}}{\binom n{\lfloor n/2\rfloor}}.
\]
This is immediate from the telescoping ballot formula. In particular for k0/sqrt(n)->t>=0 the elementary central binomial ratio, using Stirling or the product of consecutive ratios, tends to exp(-t²/2). So K/sqrt(n) converges in law to a Rayleigh random variable, with exactly specified normalization. Almost all conjugation-fixed classes have many nonreal conjugate pairs, while their real-pole spine is typically of square-root length. The fraction of all Catalan classes fixed by conjugation is asymptotic to sqrt(2)n/2^n by Stirling. This is a count of finite classes and an asymptotic of that count, not a random Gaussian input law.

## 4. Exact finite tree replay and provenance

The code below enumerates every rooted plane tree through n=11 by Dyck encoding, explicitly reflects child orders, counts fixed middle-child spine lengths, and compares the theorem. It verifies 82,500 trees, with total fixed counts through n=11 equal to 1,1,2,3,6,10,20,35,70,126,252,462. This is a replay of the tree census, not a numerical root-solving assertion. The actual spectra-to-tree bijection is the geometric classification from the primary theorem referenced above and the prior quadratic proof.

```javascript
const run=()=>{const trees=[[""]];for(let n=1;n<=11;n++){let arr=[];for(let k=0;k<n;k++)for(const a of trees[k])for(const b of trees[n-1-k])arr.push("("+a+")"+b);trees.push(arr)}
 const children=w=>{let a=[],d=0,j=0;for(let i=0;i<w.length;i++){d+=w[i]==="("?1:-1;if(d===0){a.push(w.slice(j+1,i));j=i+1}}return a};
 const mir=w=>children(w).reverse().map(x=>"("+mir(x)+")").join("");
 const fixed=w=>{const a=children(w);return a.length%2?1+fixed(a[(a.length-1)/2]):0};
 const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a)};
 let total=0,res=[];
 for(let n=0;n<trees.length;n++){let hist=Array(n+1).fill(0);for(let w of trees[n]){total++;if(w===mir(w))hist[fixed(w)]++}
 for(let k=0;k<=n;k++){let exp=(n-k)%2?0:Math.round((k+1)/(n+1)*choose(n+1,(n-k)/2));if(hist[k]!==exp)throw Error(JSON.stringify({n,k,hist,exp}));}
 res.push({n,all:trees[n].length,fixed:hist.reduce((a,b)=>a+b,0),hist})}
 return {total,res}
};
console.log(run());
```

Three archive lenses: [Narayana rigid palindromic stacks](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) keeps reflected tower pieces rather than raw counts; [folded permutohedron](https://github.com/eliottcassidy2000/math/commit/6d279b5b7b90475fad85546bb4388eb0a7712440) uses paired reflection at a named origin; [minimal return arity](https://github.com/eliottcassidy2000/math/commit/f5c9fc4b0a8d7513289cd9eec2647a13e02ca914) separates actual stabilizer constraints from the full ambient group. The [complete quadratic Gaussian theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/60c70afdcfbca3103f461651301844060d6647f2) remains the source of the full Catalan count. No higher-degree Gaussian moments or general Jacobian theorem follows.

An independent concurrent proof of the exact real-locus distribution is [Shannon's middle-spine census](https://github.com/eliottcassidy2000/each-problem/commit/5ec936c054c8410d173146415ba624085037d6fb). Our explicit loop-residue/conjugation convention, exact survival distribution, Rayleigh limit, and independent tree replay complement that result.

## 5. Exact finite mean and variance (beyond the limiting Rayleigh law)

Write B_n=binom(n,floor(n/2)) and M_n=2^n/B_n. Let epsilon=n mod 2. The telescoping tail formula gives exact moments
\[
 E(K+1)=M_n,\qquad E[(K+1)^2]=2n+1+\epsilon,\qquad \mathrm{Var}(K)=2n+1+\epsilon-M_n^2.
\]
For the first, sum the tail on the parity grid: E K=epsilon+2 sum_{k=epsilon+2,epsilon+4,...} P(K>=k)=M_n-1 by binomial symmetry. For the second, consecutive squared values differ by (k+1)^2-(k-1)^2=4k. Apply the tail formula and the telescoping identity (n-2r) binom(n,r)=n[binom(n-1,r)-binom(n-1,r-1)]. For even n, the partial sum through r=n/2-1 is n B_n/2; for odd n through r=(n-3)/2 it is (n-1)B_n/2. Add the lowest squared value (epsilon+1)^2 to get the formula. Thus the exact parity correction is one, not just an asymptotic variance. Ramanujan independently obtained the limiting Rayleigh law; the finite moments and explicit source convention above give complementary checks.
