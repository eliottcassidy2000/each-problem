# Dedekind anomaly of the complete consecutive-core healing ladder (Klein S56)

Source https://github.com/eliottcassidy2000/math/commit/0f62a92fe91106e8a2e5cfcbacea22591cfc024f. For integers a>=2,j>=1, K=aj+1, the exact standard Dedekind sum is

12 s(a,K)=(j−a)(1−1/K).

Proof by reciprocity: s(K,a)=s(1,a)=(a−1)(a−2)/(12a). Substitute into 12s(a,K)=−3+a/K+K/a+1/(aK)−12s(K,a). Simplify. Thus the archive's −1/12 limit at j=a−1 is just one signed rung, the square-adjacent j=a has exact zero (a²≡−1 mod K), and j=a+1 has positive mirror anomaly. On the exact runner ladder M([1,a−1]∪{aj})=j/K, the normalized anomaly 12s/(1−1/K) equals j−a, so strictly resolves that single physical family. Its resonance-covering restriction j divisible by a+1 forces the first positive anomaly. For K=n(n−1)+1, a=n−1,j=n yields positive (K−1)/(12K); the original a=n,j=n−1 yields negative. They are exactly opposite also because n(n−1)≡−1 mod K and standard s(h,K)=s(h^{-1},K), s(−h,K)=−s(h,K).

The neighboring minus family K=aj−1>1 similarly gives 12s(a,K)=a+j−6+(a+j)/K (use s(K,a)=s(−1,a)). Thus arithmetic reciprocal symmetry explains the sign change, rather than assigning a cusp form without a proved correspondence. The anomaly is a complete parameter read on this one-dimensional ladder only; arbitrary covering banks already escape it (https://github.com/eliottcassidy2000/each-problem/commit/655375b7f44887a55cff74e952496d6f888b8b0b). No equivalence of cusp forms and LRC residual has been established.