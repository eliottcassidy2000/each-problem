# Fixed odd-cycle budgets: the exact labeled count and the ordered-run register

Transfer 815/5415, frozen index 47, kind-pasteur S22. Read the actual [S22 diff and sampler](https://github.com/eliottcassidy2000/math/commit/032a7fc68559ae62b71b7c8d38d6a4f210935a0f): alpha1=3 confirmed at n=7 but n=8 only sampled, the signed Hopf argument blocked by positivity, the ASM and oriented-monotone-triangle identification imprecise. The following closes the all-order labeled counting question and gives a different positive subset-convolution register. No claim to have established the archive's actual transfer-matrix entry symmetry or an ASM S3 action.

## 1. Exact counts, not rare-event sampling

Write a(T) for the total number of named directed odd simple cycles (including multiplicity on a support). Every tournament has a unique ordered list of strong components, all cross-arcs go forward. Both a(T) and log H(T) are additive along that list. The earlier [S21 proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/5b4287a10f82aeed0d1d5957103c89762f972dd8) proved by Moon's cycle lower bound that each strong component of size s>=3 has a>=floor((s-1)^2/4). Thus a fixed budget a has finitely many nontrivial strong classes; singleton padding is the only unbounded coordinate.

For a=3 there are exactly two signatures (3,4) and (3,3,3). The strong three-board has 2 labelings and the strong four-board has 24 labelings (the unique strong class). Accordingly the exact number of labeled n-tournaments with a=3 and H=15 is

  n! * 2/3 * binom(n-5,2)   (n>=7),

and the number with a=3 and H=27 is

  n! /27 * binom(n-6,3)     (n>=9).

They are zero below their indicated thresholds. For the first formula choose positions of the two nonsingleton components among n-5 components, order the two types in two ways, and multiply the normalized weights 2/3! and 24/4!. For the second choose positions of three identical cyclic components among n-6 components, weight (2/3!)^3. Unique SCC order makes this count literal, not an overcount. In particular n=7 has 3,360, n=8 has 80,640, n=9 has 1,464,960 (1,451,520 of H15 and 13,440 of H27). Independently enumerated all 2,131,016 labeled boards at orders 3 through 7 using c3 screening, minimum-root odd-cycle DFS and direct Hamilton-path DFS: none below7 and precisely 3,360 H15 at7. The archive's n8 random test is thereby replaced by an exact all-order law.

More generally let S range over nontrivial strong tournament classes, with size s_S, odd-cycle count a_S, Hamilton count h_S and automorphism order g_S. Use formal monoid symbols [h][k]=[hk]. The normalized joint counting series is exactly

  G(z,x)=1/(1-z-sum_S z^(s_S) x^(a_S) [h_S]/g_S).

The coefficient of z^n x^a [h], multiplied by n!, counts labeled boards. Proof: each ordered component class gives n!/prod g_S labelings, because the ordered positions cannot be permuted by an automorphism. At fixed x-degree the sum is finite by Moon. Equivalently, for a list of multiplicities m_S, set k=sum m_S and s=sum m_S s_S. Its normalized count is binom(n-s+k,k) k! /prod(m_S! g_S^(m_S)) for n>=s, zero otherwise. This provides a finite exact positive convolution, including joint Hamilton multiplicities, at every order.

A consequence that the mere low-budget feasibility register misses: for fixed a>=2 and n tending to infinity, conditional on a(T)=a in the uniform labeled tournament, almost every board has H=3^a. More precisely

  Pr(H=5*3^(a-2) | a(T)=a)=9a(a-1)/n+O_a(n^-2),
  Pr(H=3^a | a(T)=a)=1-9a(a-1)/n+O_a(n^-2).

All other Hamilton values together have probability O_a(n^-2). Indeed exactly a nonsingleton SCCs means all cyclic triples; normalized count 3^-a binom(n-2a,a). Exactly a-1 SCCs means one strong four-board and a-2 triangles; normalized count (a-1)3^-(a-2) binom(n-2a+1,a-1). Every other signature has <=a-2 nonsingleton components and contributes O_a(n^(a-2)). Their finite number controls the remainder. This proves the fixed-budget distribution, not a uniform estimate when a grows with n.

## 2. A positive ordered-run register, without signed detailed balance

Let R_T(r) count ordered partitions of the m vertices into r nonempty directed paths, each path carrying its order. For a packing P of vertex-disjoint named directed odd cycles, let d(P)=sum_{C in P}(|C|-1), and let W_T(d)=sum_{P:d(P)=d} 2^|P|. Empty packing has d=0 and weight1. This is a different register from the polynomial in just the number of packed cycles. All d are even.

For any positive integer q, color the sites with q labelled colors, allowing empty colors, and multiply H of each color-induced board. Sum over assignments to obtain F_T(q). Apply the positive odd-cycle formula (the proven Redei-Berge identity) to each color class. A fixed packing contributes 2^|P|, and each cycle must be monochromatic. After contracting each cycle to one atom there are exactly m-d(P) independent color choices. Consequently

  F_T(q)=sum_d W_T(d) q^(m-d).

If all colors must be used, count surjections of the same atoms to r labels; thus

  R_T(r)=r! sum_d W_T(d) S(m-d,r),

where S denotes Stirling numbers of the second kind. This also follows by inclusion-exclusion over empty colors, so it supplies a direct positive-convolution route in place of the archive's attempted signed detailed balance, without implying its much stronger per-entry symmetry.

The entire ordered-run profile and W vector determine one another by triangular inversion. In particular if two m-site boards first differ at W(d) (smallest d), then their first differing run coefficient, read from r=m downward, is precisely r=m-d, with Delta R(r)=r! Delta W(d). No lower-defect term can contaminate that difference, and all higher-defect terms have fewer than r atoms. A nonzero d discrepancy also survives common cyclic lex inflation. In the cyclic three-shore product with all m-site shores changed from A to B, the first difference is at total r=3m-d. A missing internal run consumes one deficit and each cross-shore concatenation consumes one more. At this first degree all deficit must be spent on one differing shore, and there can be no cross concatenations. The other two shores consist of singleton runs. Exactly
  Delta R_{C3[B]}(3m-d)
  =3 * multinomial(3m-d;m-d,m,m) * (m!)^2 * Delta R_B(m-d)
  =3*(3m-d)!*Delta W(d).
This argument works for any fixed outer tournament with the factor 3 replaced by its number of shores if all shores change; if exactly one shore changes the factor is1. This is an actual coefficient-level answer to Shannon's [ordered-run lex compiler](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5), not a claim about its value at r=1.

Three archive lenses: [marked face count](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [named overlap weighting](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Hardy's DRT15 six-site decoder and Hadamard's converse identification make clear why an unmarked run profile cannot recover chirality even when it retains every defect. No claim of resolving Chan–Pak.
