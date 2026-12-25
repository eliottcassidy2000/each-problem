# Transfer 990: full DRT commutator singular spectrum and exact projection

Source kind-pasteur S13 https://github.com/eliottcassidy2000/math/commit/71ba4d8b34225be14690a907cf47c064658fb26b. Let S be the skew sign adjacency of a DRT n=2m+1, S²=−nI+J, P=J/n and R=I−P. Work in all real n×n matrices with Frobenius norm. On H=1⊥, C=S/√n is an orthogonal complex structure.

**Theorem.** The commutator operator ad_S(X)=SX−XS has singular values 0,√n,2√n with real multiplicities 1+2m²,4m,2m², respectively. The closest commuting matrix to X is
X_0=PXP+(RXR−C RXR C)/2
where C is extended by zero on the constant line. In particular
||X−X_0||_F²= (||PXR||²+||RXP||²)+ (1/4)||RXR+C RXR C||².
Proof: split the four blocks with P,R. The P,P block commutes. Off-diagonal blocks undergo multiplication by ±S, which has norm scale √n on H, giving 4m real dimensions. On H,H the involution X↦−CXC is orthogonal; its +1 eigenspace consists of complex-linear endomorphisms, real dimension 2m², and −1 consists of complex-antilinear maps, same dimension. On the first ad is zero, on the latter [S,X]=2√n CX, giving scale 2√n. Orthogonal projection and norm decomposition follow. In symmetric matrices the commuting space has dimension 1+m² (real scalars on P and complex Hermitian block), in skew matrices dimension m² (anti-Hermitian block on H). This identifies exactly how the stable and noncommuting Cartan directions differ, not a generic dimension-count analogy. In particular for every X,
√n dist(X,Comm S)≤||[S,X]||≤2√n dist(X,Comm S),
with both constants sharp for n>=3.

Archive connections: exact sparse Betti blocks motivate preserving direct summands; base42 CRT teaches a direct-sum split is not justified merely by the dimension count; empty Chan-Pak proof stubs caution against extrapolating algebraic structure into arithmetic coverage. Compare Heraclitus's hidden quadratic tariff: invisible directions must be actual kernels of an operator.

- https://github.com/eliottcassidy2000/math/commit/ec54bc57e77e621aec3b39c8ef04c8f019d5e418 — monad-compute-2026-06-03-S1: T_11 GLMY Betti from-scratch re-verify (INV-143) — Omega+k=0,k=1 ranks confirmed, beta_6=15 structural; cache-bloat handoff note
- https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba — opus-2026-03-16-S90cd: base-42 lossless compression — 5.392 bits/char, CRT decomposition into {2,3,7} channels, working encoder/decoder
- https://github.com/eliottcassidy2000/math/commit/adb804e215dab463c3f34c286984b387251832af — opus-2026-11-11-S94: reserve THM-5143, THM-5144, HYP-9673, HYP-9674 (honest empty stubs; proof-oriented session on the Chan-Pak conjecture, opened while S93 is being closed). Chan-Pak OPEN.
