# S6346 — Shifted-square product coverage for every square shift at inert primes

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_unit23_shifted_squares_20261129). Exact result in the stated carrier.

Let p≡3 mod4 be prime and Q the nonzero squares. For every a,b∈Q, (a+Q)(b+Q)=F_p^× when p≥11. At p=7 the image misses exactly one element, −2ab. The previous result used p≡11 mod12 and shifts 1,3; both remove by rescaling.

Proof: a+Q=a(1+Q), b+Q=b(1+Q). It suffices to take a=b=1. With ℓ=(p−1)/2, neither 1+Q nor v/(1+Q) contains zero. If v is missing their disjoint union is the whole unit group. For ℓ>2 the first two power sums of 1+Q are ℓ,ℓ. The polynomial ∏_{q∈Q}(z+q)=z^ℓ+1 (ℓ odd), so logarithmic derivatives at 1 give ∑1/(1+q)=ℓ/2 and ∑1/(1+q)^2=ℓ(2−ℓ)/4. The first unit-group moment forces v=−2. The second implies ℓ+v²ℓ(2−ℓ)/4=ℓ(3−ℓ)=0 mod p. But ℓ=(p−1)/2, so this requires p=7. At p=7, Q={1,2,4}, (1+Q)={2,3,5}; their product set is {1,2,3,4,6}, exactly the claimed exception. At p=3 the image is a singleton, so the exception p=7 is specific to the ℓ≥3 regime. This proves an all-square-shift selector, but translating it into a two-growing-chain tournament requires the actual shifts and logarithm generator in that family. No absolute height implication.
