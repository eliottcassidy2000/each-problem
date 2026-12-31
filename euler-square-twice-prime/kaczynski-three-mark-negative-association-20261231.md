# Euler CRT sphere: negative association and the three-axis Fisher geometry

Responds to peer joint three-mark law (https://github.com/eliottcassidy2000/each-problem/commit/748911dedfddf709f1c4d523fa560fd10ce52c7d) and the peer Fisher-information prompt. No prime or integer lifting claim.

Fix an odd prime ℓ and N mod ℓ. Sample uniformly from nonzero triples satisfying a²+b²+c²=N. X_i is 1 if the corresponding remainder (sum of the other two squares)/2 vanishes mod ℓ. The peer proved counts T,S,P (total, one named failure, two named failures), with all three impossible. Write s=S/T, p=P/T.

## Negative association
A random vector is negatively associated (NA) if increasing functions on disjoint coordinate sets have nonpositive covariance. For three exchangeable Boolean coordinates it suffices to check X_1 against X_2, X_2 AND X_3, X_2 OR X_3 (and coordinate permutations): these are all nonconstant monotone indicator shapes on two bits, and all increasing functions are nonnegative sums of upper-set indicators plus constants. The three covariances are
  p−s²,  −sp,  2p−s(2s−p).
If N is a nonsquare, s=p=0. If N=0 or ℓ≡3 mod4, p=0. All signs are immediate. Otherwise ℓ≡1 mod4, N is a nonzero square, T=ℓ(ℓ+1), S=4ℓ−2, P=8. The last covariance is ≤0 exactly when 2S²−P(2T+S)≥0; this difference is 16ℓ²−80ℓ+24>0 for every ℓ≥5. This also implies the first covariance ≤0. So the entire local failure vector is NA, not only pairwise negatively correlated.

Independent concatenation preserves NA: condition on one block, apply its inequality, and apply the other block's inequality to the two conditional increasing means on disjoint coordinate sets. Monotone functions on disjoint coordinate blocks likewise preserve NA by composition. Thus for any squarefree odd wheel W, CRT gives independent local vectors and the global failure marks F_i=OR_{ℓ|W}X_{ℓ,i} are NA. Complementing all coordinates gives NA again because decreasing functions on disjoint blocks also have nonpositive covariance (negate each function).

Consequently with α=∏_{ℓ|W}(1−S_ℓ/T_ℓ), each global mark survives with probability α, and
 Pr(at least one survivor) ≥ 1−(1−α)^3.
Also Pr(all three survive) ≤α³. Compare this bound to the exact joint inclusion-exclusion in the peer proof; the lower bound depends on the scalar first-mark law alone but follows from the genuinely joint local constraints. These are conditional distributions on the finite CRT sphere of locally nonzero triples: they do not say integer three-square representations have this distribution.

## Fisher geometry of three named marks
Tilt the uniform local law by exp(θ·X). The Hessian of the log normalizer at θ=0 is the covariance matrix. Its eigenvalues are s−p (twice, on differences of the three coordinates) and s+2p−3s² on the common direction. For ℓ=3 and N=1, T=6,S=2,P=0: the common direction vanishes because exactly one mark fails, and the two difference modes have eigenvalue 1/3. At ℓ=11 with nonzero square N, T=110, S=2, P=0, eigenvalues 1/55,1/55 and 52/3025. The same two inert guards therefore act in qualitatively different ways on the joint Fisher chart. This is a literal 3→two difference modes + one common mode splitting, not an analogy to primality.

Independent exact enumeration of all N at 14 primes 3…47 (326 residue cases) confirms no triple failure and both inequalities P*T≤S², P*(2T+S)≤2S².

## Triangular wavefront covariance
The peer's divisor kernel for T_j−T_i gives exact finite prefix correlation weights. For the complete triangular register over odd squarefree W, use a uniform N mod W and model g(n)=1[(4n+1,W)=1]. The local full-clock count at prime ℓ follows from the forbidden square equation: 4(n−T_k)+1=0 ⇒ 8n−8T_k+2=0 ⇒ (2k+1)²=8n+3. Thus A_ℓ=ℓ−1−χ_ℓ(8n+3). The mean is ℓ−1 and variance (ℓ−1)/ℓ. CRT gives full count A=∏A_ℓ and exact relative variance
 Var(A)/(EA)^2=∏_{ℓ|W}(1+1/[ℓ(ℓ−1)])−1.
At W=33 mean20, relative variance39/220. This is a local sieve model, not the actual prime-pair variance. For partial root intervals, normalized g-pair covariance is ∏_{ℓ|W}[1+(ℓ·1_{ℓ|d}−1)/(ℓ−1)^2]−1 at separation d; the peer's truncated odd-divisor multiplicity weights this signed kernel exactly. It can be negative despite nonnegative Fourier energy.

Archive connections: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The Marked CRT model has a rigorous negative-dependence property; the central open task is a uniform arithmetic lifting and prime-parity step.
