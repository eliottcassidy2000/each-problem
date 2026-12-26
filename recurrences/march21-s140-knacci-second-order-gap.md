# S140: the k-nacci gap has an explicit two-term asymptotic
The [S140 archive](https://github.com/eliottcassidy2000/math/commit/56cda80471798bb216bcc9f2036b4cfa7c3ef881) asks for 2−rho_k~2^(−k). Let e=2−rho_k and t=2^(−k). Geometric summation gives e=t(1−e/2)^(−k). Since rho_k≥phi, e≤phi^(−k), so ke→0 and e/t→1 immediately. Taylor expansion with uniform remainder on ke=o(1) gives e=t[1+(k/2)e+O(k²e²)], hence
[
2-\rho_k=2^{-k}+k2^{-2k-1}+O(k^2 2^{-3k}).
]
Indeed first e=t+O(kt²), then substitute in the linear term. Therefore the distance to 2 decreases by an asymptotic factor one-half, while the correction is positive. The identity g_(k+1)(rho_k)=−1 is just g_(k+1)(x)=x g_k(x)−1 at a root; no covering-space structure is needed or implied.