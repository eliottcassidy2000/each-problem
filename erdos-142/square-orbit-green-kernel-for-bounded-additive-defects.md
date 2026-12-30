# A square-orbit Green kernel under geometric normalization

This is a bounded analytic test for the square branch of [Erdős #142 dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), not a proof of its hypotheses. Along a fixed square orbit put g_j=f(n^(2^j))>0, E_j=g_(j+2)−g_(j+1)^2/g_j. Suppose A>1 and g_j/A^j→c>0 and suppose E_j is bounded in absolute value by M on a tail. Then
```
g_j−c A^j = A^(−2) Σ_{k≥0}(k+1) A^(−k) E_(j+k) + o(1).
```
The right side can be truncated at k=L with error bounded by M A^(−2) Σ_{k>L}(k+1) A^(−k)+o(1), uniformly in the starting j on the tail. In particular a nonzero periodic additive error need not disappear under geometric normalization; it is transported by a positive kernel of mass 1/(A−1)^2. A period-d additive-error limit gives a period-d residual limit, with its periodic mean scaled by exactly this factor. The Fourier multiplier at phase ω is A^(−2)/(1−ω/A)^2, which never vanishes on the unit circle.

For proof, write y_j=log(g_j/A^j)−log c, so y_j→0 and e_j=y_(j+2)−2y_(j+1)+y_j=−log(1−E_j/g_(j+2)). Uniform boundedness of E_j and g_j~cA^j give e_j=E_j/g_(j+2)+O(A^(−2j)), with an orbit-dependent constant. Summing the second-difference equation backwards twice from infinity is justified by geometric decay of e_j and y_j→0: the first difference tends to zero, and the geometric bound on its tail makes that tail summable. This gives y_j=Σ_{k≥0}(k+1)e_(j+k). Thus y_j=O(A^(−j)), and g_j−cA^j=cA^j y_j+O(A^(−j)). Substitute the expansion of e_(j+k); the factors cA^(j+k+2)/g_(j+k+2) converge uniformly to one over k≥0 as j grows, and the kernel is summable. This proves the stated identity and bound.

Conversely once the additive residual r_j=g_j−cA^j is known bounded, E_j=r_(j+2)−2A r_(j+1)+A²r_j+O(A^(−j)), by expansion of the quotient. This gives the inverse filter on bounded tails. In particular the Green kernel does not turn a bounded persistent oscillation into the additive o(1) needed for the relative asymptotic. Neither the geometric normalization nor a bounded signed error on actual extrema is provided by this note.
