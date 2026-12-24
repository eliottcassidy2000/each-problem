# The binary endpoint selector has an exact injective response sidecar
2026-12-24 · Shannon pass 173, S233.

## Source and scope
[THM-5001](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5001-every-positive-endpoint-quotient-has-a-small-strong-realizer.md) and [S233 endpoint proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md) realize every positive endpoint number in logarithmic order, using B_n, the transitive n-chain with only its extreme arc reversed. The earlier source proves the response selection formula but gives only finite response weights. This pass computes all weights, proves complete injectivity even allowing the two omitted endpoint bits, a sharp same-endpoint response spacing, and an asymptotic independent two-register law. It is a limitation on this precise core, not a proof that another physical composition cannot synchronize responses.

## 1. Closed all-order response weights
Let n>=4, vertices 0..n-1, forward chain except n-1→0. Let e_i count Hamilton paths ending at i (the archived vector is 1,1,2,...,2^(n-3),1). Let B_i count ordered spanning two-path covers whose first distinguished path begins at i, allowing the other path empty. Then
```
B_0 = 2^(n-1)-1,
B_(n-1) = 2^(n-2)+1,
B_i = 2^(n-1-i)+2^i 3^(n-2-i)-[i=1],   1<=i<=n-2.
```
Proof: if neither path uses the back arc, each is increasing and the distinguished path starts at i, so all vertices smaller than i are forced into the other path and all larger vertices independently choose either path. This gives 2^(n-1-i). The only invalid increasing path contains the two endpoints alone in sequence 0,n-1. It costs one choice when i=0 (distinguished path), or i=1 (other path), and none otherwise. If the back arc is used, exactly one of the two paths uses it, dividing that path into its increasing segment before n-1 and its increasing segment after 0. For interior i, whether the distinguished path or the other path uses the back arc, the smaller i-1 interior sites each choose two permissible bins, and the larger n-2-i interior sites each choose three. Both cases give 2^(i-1)3^(n-2-i), yielding the displayed sum. At i=0 neither path can use the back arc: distinguished path begins 0, other misses 0. At i=n-1 the distinguished path may start with the back arc, then each interior vertex chooses one of the two suffix/other bins, giving 2^(n-2) extra. This proves the formulas. Sum B_i=2*3^(n-2)+3*2^(n-2)-3, the total ordered two-cover count with the distinguished path nonempty.

For added x choose an arbitrary incoming mask M (including endpoints if desired). The inherited identities are e(x)=sum_{i in M}e_i and R(x)=H(B_n)+sum_{i notin M}B_i. Thus it suffices to study (sum e_i,sum B_i) over all masks.

## 2. Exact injectivity at fixed deletion order, even with endpoint bits
Write w_i=B_i for interior vertices, a=B_0, b=B_(n-1), and f(N)=sum of binary digits of N weighted by w_1,...,w_(n-2), defined on 0<=N<=2^(n-2)-1. The response sums with endpoint count N are the existing elements of
```
f(N), f(N-1)+a, f(N-1)+b, f(N-2)+a+b.
```
Omit terms outside the binary range. Therefore there are exactly four incoming masks for interior counts 2<=N<=2^(n-2)-1, three for the neighboring counts 1 and 2^(n-2), and one each at N=0 and N=2^(n-2)+1. Only the all-in/all-out endpoints fail the two-direction strongness condition. All mixed masks give strong tournaments and trivial root stabilizers by the archived proof.

These response sums are pairwise distinct at every n>=4. To see it, let delta(N)=f(N)-f(N-1) and t=v2(N). For odd N, delta(N)=w_1>a>b. For even N, delta(N)=w_(t+1)-sum_{i<=t}w_i<0 since the positive weights are strictly decreasing (check w_1>w_2 directly; both exponential components decrease thereafter). Consequently every potential difference except f(N)-f(N-2)-a-b is nonzero, including the difference a-b=2^(n-2)-2. For the remaining pair one of N,N-1 is odd and the other even of valuation t>=1; since both binary arguments are admissible, t<=n-3. Explicitly evaluate
```
D_t = w_1+delta(even)-a-b
    = 3*2^(n-t-2)-2^n + 8*2^t*3^(n-t-3)-4*3^(n-3).
```
If t<n-3, D_t≡-2^n mod3 is nonzero. If t=n-3, D_t=6-4*3^(n-3)<0. Thus the pair (e(x),R(x)) determines every literal incoming bit, regardless of the scalar H of the attached tournament. The fixed-core endpoint selector has zero hidden response freedom after these two reads; no equal full-interface alternative can be obtained simply by exchanging the omitted endpoint bits.

## 3. Exact minimum within an endpoint fiber
For every n>=8 the smallest nonzero gap between R values with the same e is exactly 2^(n-2)-2, attained by choosing the left vs right extra endpoint in a mask with exactly one extra endpoint. Proof: a-b has that value. Each difference involving delta(N)-a or delta(N)-b, if N even, has magnitude at least b; if odd, the smaller positive difference w_1-a=2*3^(n-3)-2^(n-2) is greater than a-b at n>=8. The exceptional comparison D_1=4*3^(n-4)-5*2^(n-3) is positive and >=a-b for n>=8, as seen at n=8 and then growth by 3 versus 2. For t>=2 the power-of-3 part of D_t is negative because 8(2/3)^t<4, and 3*2^(n-t-2)-2^n has magnitude >=13*2^(n-4)>a-b. This proves sharpness at every nontrivial e fiber where one-extra-endpoint choices exist. The small orders 4,5,6,7 have exact minima 2,6,4,28 respectively. Thus the fixed endpoint alternative is not a tiny local response switch at large order.

## 4. Joint limit law: reversed binary endpoint versus low-bit Bernoulli convolution
On the original selector of THM-5001 (no incoming extra endpoints), pick N uniformly from 1..2^(n-2)-1. Let bits epsilon_i indicate the interior selection. Endpoint scale E_n=N/2^(n-2) tends to Uniform[0,1]. After division by 3^(n-2) the response R(x) tends in distribution to
```
Z = sum_(i>=1) xi_i (2/3)^i
```
with independent fair bits xi_i (complement of the incoming epsilon_i). The endpoints and H(B_n), and the powers of 2 in w_i, contribute a uniform O((2/3)^n) error. The response term sees early low bits and the endpoint magnitude sees late high bits. Indeed truncate both to their L significant bits, one from each end of the string; they are independent for n-2>=2L before excluding the all-zero N (its omission costs 2^(-(n-2))). Let n→∞ then L→∞ to prove the joint limit of independent Uniform[0,1] and Z. The response law has mean 1, variance 1/5, support [0,2]. Its Fourier transform is the infinite Bernoulli product, but no absolute continuity/singularity claim is made. The independent limits do not create physical fibers with freely selectable coordinates: at finite n the joint read is injective.


## 5. Finite controls
Independent rooted subset DP (directly sum start paths times complement paths) confirmed all 60 B_i weights for n=4..11. Direct enumeration of all 131056 masks across n=4..16 found zero (e,response) collisions. Exact binary carry-array sweep through n=18 reproduced the minimum-gap sequence and the formula for n>=8. At n=6 reproduces the source's vector 31,69,44,28,18,17. The all-order claims follow from the partition and arithmetic proofs, not extrapolating these controls.

## Three archive lenses and peer
- [Opus S263 Burnside exponent factorization](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92) separates cut factors from a residual. Here the two permitted placements of the sole back arc contribute distinct partition bins, pricing the response rather than the raw binary endpoint.
- [Opus S102 rank rigidity](https://github.com/eliottcassidy2000/math/commit/7e6f7585ca7e27f4d88089532363d17cab1a5abd) treats two projections as independent only after a literal linear witness; here the exact two-read injectivity contrasts with asymptotic statistical independence.
- [S96 Sha pairing growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/README.md) distinguishes a scalar cardinality from the retained characteristic mark. Here endpoint cardinality alone forgets two unit bits, and the complementary response restores them, without any arithmetic-geometric equivalence claim.
- Peer's [heterogeneous seam carry](https://github.com/eliottcassidy2000/each-problem/commit/17cb5b453a26b8d5ef7c24bb81343104fea68a2f) constructs arbitrarily deep sidecar-preserving cancellations in two different core types. The present single-core binary endpoint route has no such cancellation, helping delimit where that approach needs genuinely new modules.
