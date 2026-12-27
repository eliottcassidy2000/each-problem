# Transfer 977 — exact audit of the implemented CD-inspired heads

Source [Kind-Pasteur March 21 S19b, seven deployed components](https://github.com/eliottcassidy2000/math/commit/bf723425d646c4f8767e577fd2844a6e2e959350), raw714/index713. Analyze the actual formulas in cd_tower_components.py and quaternion_attention_head.py, not the names of the modules. No training benchmark is claimed. The [Tay et al. ACL paper](https://aclanthology.org/P19-1145/) supplies a separate genuine quaternion attention precedent (its component-level attention is not the same as this scalar softmax).

## 1. The soft octonion coupling is an exact parameter gauge

For independently computed head outputs a,b in R^d, the archived coupling is

    (a,b) -> (a-c b, b+c a) = B(c)(a,b),
    B(c)=I+cJ, J=[[0,-I],[I,0]], J²=-I, J^T=-J.

It is NOT bilinear CD multiplication. It is an invertible linear map for every real c; B B^T=(1+c²)I. Immediately after concatenation the code applies an arbitrary learned real linear projection P. Thus the effective pair projection U=P B(c) is exactly arbitrary. Conversely for any U and any chosen c, P=U B(c)^(-1). The entire coupling can be absorbed into the final projection, independently on every pair. It adds one redundant scalar parameter per pair and no extra realizable functions, regardless of attention dropout before the coupling. A nonlinearity or input-dependent coupling before the unrestricted projection would change the problem.

### Exact induced regularizer (nontrivial surviving effect)

This redundancy does change ordinary Euclidean optimization. For fixed U with S=||U||_F², P's squared Frobenius norm is S/(1+c²). If we penalize ||P||²+lambda*c² with lambda>0, the EXACT induced penalty on U after minimizing over its entire gauge fiber is

    R_lambda(S) = S                      if S<=lambda,
                  2 sqrt(lambda S)-lambda if S>=lambda.

Indeed substitute y=c²>=0, minimize S/(1+y)+lambda y; the minimizer is y=max(0,sqrt(S/lambda)-1). Thus large effective blocks are charged linearly in their Frobenius norm, whereas small blocks are charged quadratically. If lambda=0 and U nonzero the infimum is zero, not attained, by sending |c| to infinity. Independent pair blocks add their penalties. The effect is group-type regularization, not octonionic expressivity.

For a differentiable loss L(U), let G=dL/dU, and train P,c by ordinary simultaneous Euclidean gradient *flow* with unit rates and no explicit penalties. Then

    dot U=-(1+c²)G - <G,PJ>_F PJ.

Chain rule: dot P=-G B^T and dot c=-<G,PJ>; differentiate U=P B. The effective metric is a scalar positive identity plus a rank-one operator on the vector space of pair projection matrices. Its eigenvalues are 1+c² (on the orthogonal complement of PJ) and 1+c²+||PJ||² along PJ when PJ!=0. This is an exact mechanistic explanation of possible learning differences despite identical function class; no assertion about discrete optimizer or end-to-end accuracy.

## 2. The formal rank head is an order-preserving clipped gradient with exact fibers

The archived formula applies sigmoid to (x_i-x_j)/T, converts to 2p-1, clamps to ±.999, then atanh and sums. For T>0 and real exact arithmetic let k=atanh(.999), B=2Tk. The identity atanh(tanh u)=u before clipping gives

    f(d)=clip(d/(2T),-k,k),  F_i(x)=sum_j f(x_i-x_j).

Without the clamp F_i=n(x_i-mean x)/(2T), exactly a centered rescaling. With the clamp, ranking is STILL exactly unchanged (including all ties): if x_i>x_j, then every difference f(x_i-x_l)-f(x_j-x_l) is nonnegative and the l=i,j terms contribute 2f(x_i-x_j)>0. T<0 reverses the ordering and T=0 is undefined by the formula. The archive uses a free trainable temperature, not an enforced positive one. The stated 100% top-1 agreement for positive T is a theorem, not evidence of a newly learned ranking.

Surprisingly the score vector still recovers the FULL clipped pair comparison matrix for inputs of this scalar-potential form. For any x,y,

    <x-y,F(x)-F(y)>
      = sum_(i<j) ((x_i-x_j)-(y_i-y_j))
                   [f(x_i-x_j)-f(y_i-y_j)] >=0.

Each summand is nonnegative. If F(x)=F(y), every summand is zero, so every clipped pair value is identical (either differences identical or both in the same flat plateau). The converse is immediate. This does NOT hold for arbitrary antisymmetric edge matrices; the scalar-potential condition is decisive.

Therefore the entire fiber of F is explicit. Put an edge ij whenever |x_i-x_j|<B. Each connected component consists of consecutive sites after sorting the input logits. Within each component the score fiber fixes all differences, since each unsaturated edge does, and connectivity propagates them. Components may independently translate, provided the ordered gaps between neighboring components remain >=B. All saturated cross-component pair values then remain the same, and saturated intracomponent values are already fixed. Conversely these are all possible changes. At a generic point off clipping thresholds the Jacobian is (1/(2T)) times the graph Laplacian of the unsaturated-edge graph, hence rank n-c where c is its component count. At exact threshold use the fiber characterization rather than a nonexistent two-sided derivative. In particular the map is injective modulo a common translation precisely when the graph is connected; otherwise relative positions of separated clusters are unbounded in the fiber. This is an exact compression/loss theorem, not evidence of robust improved classification.

Integer replay with clip(d,-2,2), all logits from -3 through3, n=2,3,4,5: 19,600 inputs, 4,308 distinct score vectors, 15,292 repeated keys. Every repeated key has identical full clipped pair matrix and all pairwise ordering signs agree. All results above are analytic, no floating approximation needed.

## 3. Accounting and remaining caveats in the seven-component source

- For a quaternion linear operator with real dimensions 4a by 4b the four a*b component arrays give 4ab real weights versus16ab, indeed quarter as many (not one sixteenth, contrary to the docstring's abbreviated count). The code correctly uses FOUR independent quaternion projections Q,K,V,O, NOT one quaternion whose components are the four distinct roles.
- At d_model=64,d_k=d_v=32, each standard full-output head has8192 weights and the corresponding quaternion head2048. The octonion wrapper's 8 heads, 4 scalars and 64-by-512 biased final projection have49220 parameters (uncoupled49216). Comparing against independent heads without this final projection is not the same interface. A real full-output bank with the same final projection has98368, so this comparison's savings is approximately50%, not an unconditional 75% saving for an entire Transformer.
- TournamentOutputHead's learned projection from three scalar features adds 3*vocab_size+1 trainable parameters beyond its ordinary output projection, and is not parameter-free. CartanLayerNorm simply normalizes two preassigned coordinate sets; it is not a decomposition of a general attention matrix into transpose-symmetric and skew components.
- The SRCP extractor's strict A_ij>A_ji threshold leaves a missing edge at a tie, not a completed tournament. tr(T³)/3 is exactly the triangle count for the resulting loopless oriented graph; not approximate. With no ties the triangle count and sample score variance are already algebraically redundant: c3=n(n²-1)/24-(n-1)*sampleVariance/2. This follows from subtracting transitive triples counted at their unique source, sum binom(score_i,2), from binom(n,3). For ties the complete-tournament identity cannot be applied. The code does not compute a full cycle-use profile or conflict density, and its no_grad decorator makes those features observational rather than a differentiable auxiliary loss.

## Cross-index and next tests

- [Archived rapidity thermodynamics](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/rapidity_thermo_s116c.py) uses an exact logarithmic coordinate. Here the deployed sigmoid and atanh cancel, and the plateau partition specifies the actual lost information.
- [Archived oracle's clipped rapidity](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/oracle.py) explicitly clips, so the clipped rather than unclipped fiber lemma is relevant when comparisons really come from scalar logits.
- [Napolitano gauge audit](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/03-artifacts/drafts/napolitano-gauge-theory-analysis-S12.md) warns against naming a gauge without a specified action. The exact invertible pair action here supplies one and its closed-form penalty.
- [Transfer 971 scalar-softmax identifiability](https://github.com/eliottcassidy2000/each-problem/commit/4522241192f625d0fdd052f77cfe72eb7c133d4e) and [Parmenides' dense rank-independent score orbit](https://github.com/eliottcassidy2000/each-problem/commit/3a1a29fa2b2c4b4c40ef19ab4810b1aae3929c4a) keep genuine head symmetry separate from redundant mixing. The new rank-one preconditioner gives a concrete effect to test if an empirical optimization advantage is claimed.

Cross-search abstract-structures (linear coupling), translations (formal rank), each-problem (octonion attention) returned no matching indexed files; numerology quaternion parameter query was rate-limited. No biological, NLP benchmark, or generalized CD architecture theorem beyond the actual implementation.
