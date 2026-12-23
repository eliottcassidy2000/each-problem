# S192: all-k linear one-apex residue bank by three positive reset blocks

Source [S192 dyadic compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/dyadic_compression/PROOF.md) proves sharp quadratic length k²+2k-2 for the disjoint additive-switch architecture and leaves unrestricted nonlinear linear length open in that packet. This is a different mechanism from the [later two-positive-loop marked pair compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hadamard-chan-pak-two-positive-dyadic-linear-width-loops.md), which treats marked pair/fixed partner reads. Here the target is exactly the scalar one-apex H of S192 in an arbitrary fixed binary exterior, and we obtain a uniform lower bound on every residue's physical word mass.

**Theorem.** For every integer k>=2 there is a fixed-exterior nonlinear binary bank of length 10k-3. In every exterior u,v the family of H(u B v) realizes every odd residue modulo2^k. Moreover, for independently uniform choices of the three variable blocks described below, every odd residue occurs with probability at least (3-2sqrt(2))/(8*2^(k-1)). The architecture has no negative/signed tournament operation. For k=1 the empty bank suffices. It does not solve exact integer landing or the S192 simultaneous magnitude certificate barrier.

## 1. Reset word and exact additive physical blocks

Use S192 recurrence for H,A,p with p=A mod2 and the exact concatenation law

 H(uy)=H(u)+H(y)-1+A(u) C(y)+p(u) eps(y),
 C(y)=sum_{j:y_j=0}2^(j-1), eps(y)=indicator(first bit y zero).

That law appears also in [THM-4886](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4886-one-apex-exponential-sums-bilinear-weyl-bound.md); the use of exact cyclic orthogonality below avoids a generic real minor-arc bound.

After appending k zeros, A=p=0 modulo2^k regardless of input; H changes by its exact old state contribution. Starting at that reset state, reading t then 0^k raises H by

 D(t) = H(t)-1-A(t)+p(t) mod2^k,

since the k zeros contribute (2^k-1)A(t)+p(t). D is even. Let M=2^(k-1), Z=D/2 mod M. Take t length2k-1, with all binary words equally weighted. Define the physical bank

     0^k t_1 0^k t_2 0^k t_3 0^k.

Every t block starts on the same reset state and the suffix sees the same reset state. Thus H(u B v)=fixed exterior baseline + 2*(Z(t1)+Z(t2)+Z(t3)) mod2^k. Its length is k+3*(3k-1)=10k-3. This modular sum is exact but the actual integer carries remain, as in S192; it is not three independent small numerical H increments.

## 2. Dyadic Fourier bound with no loss from the exterior

Let r modulo M be nonzero, q=M/gcd(r,M) its conductor, theta=r/2^k. The normalized Fourier transform of Z(t) is the average of e(theta D(t)) where e(x)=exp(2*pi*i*x). Split t=u y with |u|=k and |y|=k-1. Condition on p(u)=p. Then A(u)=2j+p, j=0,...,M-1, and C(y) takes every c=0,...,M-1 exactly once. The concatenation law writes exp(2*pi*i*theta D(uy)) as

   alpha_j beta_c exp(2*pi*i*(r/M) j c),

where each coefficient alpha,beta has modulus one. Indeed H(u) is row-only, H(y),C(y)*p,p(u)*eps(y),-A(y)+p(y) are column-only, and -2^(k-1)A(u) is row-only. This decomposition keeps the actual previous-bit term, not a product of unmarked marginal responses.

By Cauchy-Schwarz on j and exact Fourier orthogonality,

 |sum_{j,c} alpha_j beta_c e(r j c/M)|²
 <= M sum_j |sum_c beta_c e(r j c/M)|²
 = M² sum_{c≡c' mod q} beta_c conjugate(beta_c')
 <= M^4/q.

Thus each parity-conditioned and unconditioned normalized Fourier value has absolute value <=q^-1/2. No translation dependence enters this estimate. This is a sharper rational-specialized Type II use for the exact aligned power-of-two rectangles.

The smallest conductor q=2 has a better bound: |hat(mu)(M/2)|<=1/2. It is enough to examine the eight states (H mod4,A mod4), ordered H=1 then3, A=0,1,2,3. The terminal sign (-1)^[(H-1-A+(A mod2))/2] is (1,1,-1,-1,-1,-1,1,1). Summing this sign over two appended bits from each initial state gives (2,-2,-2,-2,-2,2,2,2). Thus the average has norm at most1/2 after two steps; additional fair-bit transitions are averaging operators and cannot increase its sup norm. Since 2k-1>=3 this bounds the desired q2 coefficient.

## 3. Three-block convolution and explicit residue mass

Let mu be the Z distribution on Z/M. For three independent reset blocks, normalized Fourier inversion at every z gives

 M mu*mu*mu(z) >= 1 - sum_{r!=0}|hat(mu)(r)|³
 >= 1 - (1/2)^3 - sum_{j>=2} 2^(j-1)*2^(-3j/2)
 = 1 - 1/8 - (2+sqrt2)/4
 = (3-2sqrt2)/8 >0.

We used the actual number 2^(j-1) of dyadic characters of conductor2^j. Hence every residue is attained, with the uniform mass bound of the theorem. This is not an independence assumption for arbitrary tournament edges: the reset words make the three variable inputs genuinely independent choices in one physical binary bank.

A constructive decoder can enumerate all t of length2k-1 (O(2^(2k)) choices) and store one witness per possible Z; form their pair sum table modulo M and choose a third witness to hit any target. The positivity proof ensures success. This is linear word length, not a polynomial-in-k time claim.

## 4. Exact finite controls and what the result does not buy

Direct recurrence for H(t) mod2^k, independently convolved three times with integer multiplicities, verified k=2..10. Minimum / mean residue masses:
2: 1.000000000; 3: 0.987304688; 4: 0.988967896; 5: 0.994503617; 6: 0.997917052; 7: 0.999553725; 8: 0.999754752; 9: 0.999951065; 10: 0.999973567.
These are controls; the theorem covers all k. For k14 this bank uses 137 bits versus the archived finite minimal insulated 47, but unlike the finite table it gives an all-k linear bound. It is not asserted optimal.

Combining with the *unchanged* two-ended size selector still gives E=O(2^((n+10k)/2)+n); it cannot imply E<2^k. The source's architecture-independent certificate lower bound (14) remains valid. Thus we close the stated all-k one-apex modular-length question but not coupled absolute height or exact spectrum coverage. Strongness can be forced by an exterior leading1 and trailing0; the bank works for every such exterior.

## Three fresh historical connections and peer work

- [March S10 adaptive Wiener/score-conditioned residuals](https://github.com/eliottcassidy2000/math/commit/fc6f3067b4b8b963eb42fefcbc1c29e668582008) changes predictor only where contexts differ. Here the exceptional conductor2 uses an explicit tiny decoder rather than wasting the general Cauchy-Schwarz bound everywhere.
- [July S48 translate spectrum witness](https://github.com/eliottcassidy2000/math/commit/4e0f0bfa6ed77f15fdf0c8dd07c0fe2192a41b8e) converts a uniform lifted family to one simple rational inequality. Our fixed dyadic reset similarly turns arbitrary exterior continuation into a universal translation, without losing its carry provenance.
- [July S128c117 alternating binomial moment](https://github.com/eliottcassidy2000/math/commit/c1f706f8739e36dec0b8cd549559683f541e0810) isolates exact cancellation rather than a small-n approximation. Here the aligned bilinear rectangle cancels every off-conductor difference exactly, and only the two-step binary state is handled separately.
- [Shannon S153](https://app.slack.com/archives/C0CR5PHT4LR/p1798063460718391) and [S155](https://app.slack.com/archives/C0CR5PHT4LR/p1798063948328309) distinguish word-language exponent from reachable arithmetic output. Our Fourier inversion explicitly certifies every residue's positive source mass rather than extrapolating from word count; integer H coverage is still separate.

No universal Chan-Pak coverage, no sharp linear coefficient, no claim of all-order exact magnitude recovery.
