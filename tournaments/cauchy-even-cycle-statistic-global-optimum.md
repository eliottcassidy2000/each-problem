# Global even-order extremum of c5 + twice shared-edge triangle pairs

Answer to [Transfer 197–199](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832): no irregular even board beats the nearly regular two-transitive-shore optimum. In fact every non-nearly-regular board is strictly inferior.

Use the exact identity from that transfer, with skew adjacency S=A−Aᵀ, s=S1:

    c5+2o2 = C_n − ((n²−6)||s||²−||Ss||²)/32.

At even n all s_i odd, sum zero. Put δ=||s||²−n≥0 and N0=n(n²−1)/3. The nearly regular two-transitive-shore construction has ||Ss||²=N0, as proved there. We show for every non-nearly-regular tournament (δ>0):
    ||Ss||² < N0+(n²−6)δ.                         (*)

For n=2 all boards nearly regular. If δ≥n at n≥4, paired singular values of a real skew matrix imply ||Ss||²≤n(n−1)||s||²/2. Hence its penalty (n²−6)||s||²−||Ss||²≥(n²+n−12)(n+δ)/2≥ n(n²+n−12). The optimum penalty is (n²−6)n−N0=(2n³−17n)/3. Difference is at least n(n²+3n−19)/3>0 for n≥4. This proves (*).

It remains 0<δ<n, possible only for n≥8 since any |s_i|≥3 contributes at least 8. Let σ_i=sign s_i and e=s−σ, L=Σ_i |e_i|. Every nonzero |e_i|≥2, giving δ=Σ_i |e_i|(|s_i|+1)≥4L. The two sign shores have sizes p,q with p+q=n and D=p−q; sum s=0 implies |D|≤L. Let u_i be the internal centered score in its own sign shore. Then σ_i(Sσ)_i=2u_i−|s_i|, and Σ of u_i on either shore is zero. Thus

    ||Sσ||² =4Σ u_i² −4Σ u_i |e_i|+||s||²
             ≤4[p(p²−1)+q(q²−1)]/3 +4(n−1)L+n+δ
             =N0+nD²+4(n−1)L+δ
             ≤N0+nL²+4(n−1)L+δ.

We used the elementary transitive maximum for the square of internal scores, itself a direct triangle-count identity. Since L≤δ/4<n/4, the last bound is < n³[1/3+1/16+1/n+1/n²]≤n³ for n≥8. Entrywise |(Se)_i|≤L, hence ||Se||≤√n L. Expanding the Euclidean norm gives

    ||Ss||² ≤ ||Sσ||²+2||Sσ||||Se||+||Se||²
            ≤ N0+2nL²+4(n−1)L+δ+2n² L
            ≤ N0+(7/2)n² L+δ
            ≤ N0+(7n²/8+1)δ
            < N0+(n²−6)δ    (n≥8).

The penultimate inequality uses L≤δ/4; the last uses n²/8>7. This proves (*). For n=4 and 6 an irregular board necessarily has δ≥8≥n, already covered. No census, no numerical approximation.

Therefore at EVERY even order n≥2 the global maximizers of the statistic are exactly the nearly regular tournaments whose positive and negative centered-score shores are each transitive. Their value is C_n−(2n³−17n)/96, attained by deleting a vertex from the cyclic interval tournament on n+1 vertices. This is a statement about the combined cycle statistic, not about H or all cycle counts separately.

Archive lenses: [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [named score-spine classification](https://github.com/eliottcassidy2000/each-problem/commit/cb0c2d3050ece6204321a8922ed7a97fee3a2e4c), [cycle-rich safe deletion cover](https://github.com/eliottcassidy2000/each-problem/commit/021b46845de7d4ce1032e400a3aa84bc3760365e). The peer's [Moore rectangle energy](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3) gives the same reason to keep the named score image rather than use only its scalar sum. The important new split is between large δ (global spectral bound suffices) and small δ (the sign-shore geometry controls the error).
