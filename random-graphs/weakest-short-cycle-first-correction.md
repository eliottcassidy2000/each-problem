# Weakest short-cycle deletion: the first size corrections

Following [the all-length threshold result](https://app.slack.com/archives/C0CR5PHT4LR/p1798282395281349), condition on an edge e and write p for the probability another edge is heavier. It is uniform on [0,1].

For g=3 the survival probability is exactly (1-p²)^(n−2), since length-two witnesses have disjoint edge sets. The expected retained edge count is (sqrt(pi)/4)n(n−1)Γ(n−1)/Γ(n−1/2) = (sqrt(pi)/4)n^(3/2)[1−3/(8n)+O(n^−2)].

For g=4 there is an exact two-neighborhood formula. No common neighbor has probability (1−p²)^(n−2). Conditional on that event, the two exclusive neighborhood sizes A,B are multinomial counts with both cell probabilities p/(1+p), and length-three obstructions are precisely the cross edges between them. Survival is therefore (1−p²)^(n−2) E[(1−p)^(AB)].

Put p=t n^(-2/3). Uniformly for 0≤t≤D log n with D fixed, let X=−log(1−p) AB. Multinomial moments give E X=t³+O(poly(log n)n^(-2/3)) and Var X=2t⁵ n^(-1/3)+O(poly(log n)n^(-2/3)). Indeed with a=EA=EB and centered counts U,V, AB=a²+a(U+V)+UV. The mean correction from UV is Cov(A,B)=−(n−2)(p/(1+p))². The leading variance is a² Var(A+B); the other covariance term is O(a^(5/2)+a²) by Cauchy-Schwarz and fourth moments, already o(n^(-1/3)) after multiplication by p². More generally all discarded errors here are O(poly(log n)n^(-1/2)) or smaller. The absolute third centered moment of X is O(poly(log n)n^(-1/2)), by multinomial moments up to order six (expand centered sums of independent bounded indicators; surviving indices occur at least twice). Taylor remainder for exp(−X) about E X is bounded by |X−E X|³/6 since both arguments are nonnegative. Thus the full survival probability is
e^(−t³) [1+(t⁵−t²)n^(-1/3)] + O(poly(log n)n^(-1/2)).
The earlier no-path exponential tail permits this logarithmic truncation with error o(n^(-1/3)) in the scaled integral (choose D large).

The coefficient integrates to zero: both ∫t⁵e^(−t³)dt and ∫t²e^(−t³)dt over the positive half-line equal 1/3. Hence the expected order-g=4 edge count is (Γ(4/3)/2)n^(4/3)+o(n). This is cancellation between literal shorter obstructions and fluctuations of the two exclusive neighborhoods, not absence of a pointwise correction. It does not identify the next nonzero coefficient.
