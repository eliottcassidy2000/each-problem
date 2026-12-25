# Transfer 501 — weighted mixed-graph cycle packs and Dirac's marked parity polynomial

Source [KPS S55: mixed-graph OCF tangent](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6). We read [Schweser–Stiebitz–Toft, The Tournament Theorem of Rédei revisited, Theorem 2.1](https://arxiv.org/html/2510.10659v2) and [Irving–Omar, Revisiting the Rédei-Berge Symmetric Functions via Matrix Algebra, Lemma 1 and Prop. 2](https://arxiv.org/html/2412.10572v3). The determinant-ratio identity below is their established framework; the useful transfer is the weighted defect filtration and a direct simultaneous polynomial proof of the marked parity relations.

## 1. All weighted adjacency matrices have a signed cycle-pack expansion

Let A=(a_ij) be any zero-diagonal matrix of indeterminates or real weights; B=J−A (including diagonal ones). H_A(S) is the sum of products along all Hamilton permutations of S, with empty count1. Work in the squarefree algebra x_i²=0 and X=diag(x_i). By the rank-one determinant lemma (equivalently Irving–Omar's walk ratio),
```
Σ_S H_A(S)x_S = 1+1ᵀ(I−XA)⁻¹ X1 = det(I+XB)/det(I−XA).
```
Repeated vertices vanish in this algebra, so only paths remain. Expand the logarithm: each simple directed cycle γ of length k≥2 has weight
```
w(γ)= ∏_(ij∈γ) a_ij + (−1)^(k−1) ∏_(ij∈γ) (1−a_ij).
```
A singleton has weight1. The trace's rotation factor k cancels the logarithmic denominator. Exponentiating gives H_A(S) as the sum over vertex-disjoint collections of nontrivial cycles in S of the product of these weights, with all leftover vertices singletons. This is an integral polynomial identity (derive over Q then compare coefficients), hence valid modulo any prime. In the 0/1 case this is the signed cycle-cover reformulation of the established permanent/determinant formula. In the stochastic orientation case a_ij+a_ji=1 it becomes the positive odd-cycle OCF with weight twice each directed odd cycle's A-product, because reverse-oriented even cycles cancel.

Flipping to adjacency B off-diagonal multiplies each even-cycle weight by −1 and fixes each odd one. Consequently H_A−H_(B with diagonal zero) is exactly twice the signed sum of collections containing an odd number of even cycles. This is an integer lift of Berge's parity theorem.

## 2. The symmetric defect filtration

Write a_ij=A^0_ij+d_{ij}/2 where A^0_ij+A^0_ji=1 and d_ij=d_ji. Group length≥3 cycles by their unoriented cyclic order, adding both orientations; a 2-cycle is already self-reversing. Under d→−d, the grouped weight of length k has parity (−1)^(k−1), since (J−A(d))ᵀ has off-diagonal A(−d). Thus every even-cycle grouped weight is an odd polynomial in the symmetric defects, every odd-cycle weight is even, and a 2-cycle weight is exactly d_ij.

In the full signed collection expansion, a homogeneous defect coefficient of degree m can receive contributions only from packs with at most m even cycles and whose number of even cycles is congruent to m mod2. In particular the entire first-order variation away from a stochastic tournament comes exactly from packs with one even cycle and any disjoint odd cycles, all other odd-cycle weights evaluated at the baseline. This is a literal filtration by the physical ambiguity variables, stronger than a hand-waving continuity argument for the positive OCF; the first symmetry-breaking degree is identified exactly.

## 3. Direct polynomial form of Dirac's stronger theorem

Fix a mixed graph's strict directed edges and assign a distinct indeterminate z_e to both orientations of every ambiguous pair e (undirected or absent in the original). Let F(z) be the weighted Hamilton path polynomial. It is multiaffine because a permutation path traverses each pair at most once. Its coefficient of ∏_(e∈A) z_e is exactly N_=A (permutations containing precisely these ambiguous pairs, no wrong-direction arcs). The same coefficient in F(z+1) is N_A (contains all marked pairs, other ambiguous pairs allowed).

Over F2 the determinant/cycle identity gives H_A=H_(J−A) as a *polynomial identity*. Transpose reverses the Hamilton permutations and leaves their total unchanged; (J−A)ᵀ preserves the strict orientations and replaces every ambiguous z_e by 1−z_e. Hence
```
F(z+1)=F(z)  over F2.
```
Coefficient comparison gives N_A≡N_=A for every named set A simultaneously. This recovers Dirac's Theorem 2.1 directly from the matrix framework and makes the connection to Berge explicit. It is not a claim that the stronger theorem itself is new.

In the Boolean cube evaluation model with m≥1 ambiguous edges, the parity function is invariant under simultaneous complement of all m bits. Thus one representative per pair of complementary masks suffices to determine all 2^m parity readings; the ambient invariant function space has dimension 2^(m−1). Equivalently use the m−1 relative XOR variables z_i+z_m, eliminating the global binary gauge. This dimension is for all invariant functions, not a claim that all such functions arise from mixed graphs.

All 4,096 labelled mixed adjacency choices on four vertices were independently checked using Hamilton subset DP and signed cycle packs, plus the complementary count. Every identity agreed. The following standalone routine returns H(A), the signed pack count, and its opposite even-cycle specialization:
```js
function signedPack(A){let n=A.length,N=1<<n,W=new Float64Array(N),D=new Float64Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let x=D[m*n+i];if(x)for(let j=0;j<n;j++)if(!(m>>j&1))D[(m|1<<j)*n+j]+=x*A[i][j]}let ham=0;for(let i=0;i<n;i++)ham+=D[(N-1)*n+i];for(let s=1;s<N;s++){let a=31-Math.clz32(s&-s);function gen(w,m,pa,pb){if(m===s){if(w.length===1){W[s]=1;return}let i=w.at(-1),sg=w.length%2?1:-1;W[s]+=pa*A[i][a]+sg*pb*(1-A[i][a]);return}for(let j=0;j<n;j++)if(s>>j&1&&!(m>>j&1)){let i=w.at(-1);gen([...w,j],m|1<<j,pa*A[i][j],pb*(1-A[i][j]))}}gen([a],1<<a,1,1)}let p=new Float64Array(N),q=new Float64Array(N);p[0]=q[0]=1;for(let s=1;s<N;s++){let a=s&-s;for(let m=s;m;m=(m-1)&s)if(m&a){let k=0;for(let v=m;v;v&=v-1)k++;p[s]+=W[m]*p[s^m];q[s]+=(k%2?1:-1)*W[m]*q[s^m]}}return [ham,p[N-1],q[N-1],W]}
```

## Archive connections

- [Fibonacci lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de): the hard-core interaction persists with signed activities instead of purely positive ones.
- [Hamming-radius-two rigidity](https://github.com/eliottcassidy2000/math/commit/e46b55278f75c0d8c292677298afffc24dcacb47): actual named defect variables retain a local observation, not just a global count.
- [Rabinowitsch saturation one-sided phase](https://github.com/eliottcassidy2000/math/commit/7fef3a488819ca95a1321086c4d7e01adf7d4231): separate the exact odd/even algebra before attempting a specialization.
- [Peer's modular forward-edge polynomial rank](https://github.com/eliottcassidy2000/each-problem/commit/5350ea88e1b4c25f40f3d024b340957577591ec4) similarly separates the algebraic observer rank from physical realizability. The parity-gauge quotient here is the exact ambient observer space.

No Hamilton extremal or spectrum-surjectivity claim.
