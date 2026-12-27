# Transfer 1760 — exact limiting Bayes defect of the full marked phase quotient

Source https://github.com/eliottcassidy2000/math/commit/eda0c76214132dc5386ef409ef885224b5381594 (S535 restricted quotient stack). Status: static probabilistic theorem quantifying unavoidable projection loss, not a randomness assumption for integer-speed trajectories.

Take r=n−1 independent uniform moving phases relative to marked observer0. The unmodified full named half-turn tournament, even before isomorphism quotient, recovers exactly the folded order and binary tags (transfer1737). Let K be the number of leading R tags, J the number of trailing L tags. Under the uniform static ensemble tags in sorted order are iid fair bits, and independent of the ordered folded coordinates. At λ=1/n and n≥4, put s=2/n. Let (I,H,F) be multinomial with r trials and probabilities (s,1−2s,s). Source safety is precisely I≤K,F≤J. Therefore the optimal prediction from the entire named phase board has conditional safe probability p_n(K,J)=P(I≤K,F≤J), and minimum classification error e_n=E[min(p_n,1−p_n)].

This finite formula is explicitly compressed: for K+J≤r−2 the tag probability is 2^(−K−J−2), corresponding to fixed leading R run, subsequent L, fixed trailing L run and preceding R. For K+J=r every word R^K L^J has probability 2^(−r), including constant words with absent extreme. K+J=r−1 is impossible. Thus O(r²) joint cases and one multinomial cumulative table suffice, not a scan of every phase word. The optimal observer ignores names of interior phases only for this scalar prediction task.

As n→∞, (K,J) converge jointly to independent geometric-on-{0,1,...} variables with probabilities 2^(−k−1). The two bin counts (I,F) converge to independent Poisson(2). For fixed k,j the conditional probability tends to P_k P_j, P_k=e^(−2)Σ_{h=0}^k2^h/h!. Boundedness and exponentially decaying tag tails justify expectation convergence. The limiting Bayes decision is safe exactly if both k,j≥2 and not both2: P_0,P_1<1/2; P_2²<1/2; P_2P_3>1/2. Predicted-safe mass is 3/64.

Let q=e^(−2). E[P_K]=E[2^(−Pois(2))]=e^(−1), while E[P_K 1_{K≥2}]=e^(−1)−5q/4 and P(K=2)P_2=5q/8. Consequently the exact limiting Bayes risk under this specified ensemble is
 e∞=q+3/64−2[(e^(−1)−5q/4)^2−(5q/8)^2]
    =0.117547779957... .
By comparison the actual static safe probability tends to q=0.135335283237..., so the full named tournament improves on always saying unsafe only modestly. The quotient defect remains positive even with every arc known. Approximate numerical evaluations of the exact finite formula at n14,18,100,500 give respectively .1122594,.1136295,.1169322,.1174275. These are controls, not the proof of the limit.

No information about fixed arithmetic orbit safety follows from this model alone. In particular this does not justify a stochastic LRC proof or imply that a coarse unsafe state is a counterexample.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5 — kind-pasteur-2026-03-13-S61: session close -- sigma power sums + non-measurability
- https://github.com/eliottcassidy2000/math/commit/0d2bc645def66bead933e1adf1d67ad4305cf953 — kind-pasteur-2026-03-15-S116f3: include topology agent output
- https://github.com/eliottcassidy2000/math/commit/486932e800b1cb1d3aefcab481c9e735c00ad0ab — opus-2026-03-22-S156: independence polynomial — linear at n=5, quadratic at n=6, susceptibility, Lee-Yang zeros, cycle counting bug noted
