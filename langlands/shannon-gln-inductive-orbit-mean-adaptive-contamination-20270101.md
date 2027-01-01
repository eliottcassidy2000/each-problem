# InductiveMean: adaptive orbit contamination and sharp averaging scale

Actual full source [CatInequalities/InductiveMean.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/HadamardValuedLattices/CatInequalities/InductiveMean.lean) read. Its final theorem sum_dist_orbitMean_sq_le bounds the mean squared distance of a uniform sequence of n orbit draws to the projection p onto the fixed set by r²/n, with r=d(y,p). The proof uses the barycenter of the uniform orbit and CAT(0) squared convexity. Here is a robust, nonuniform adaptive extension.

Let m_n be the equal-weight inductive mean, with step 1/n. Busemann convexity gives
 d(m_n(x),m_n(z)) <= (1/n) sum_i d(x_i,z_i).
This follows inductively from d(geo(a,b,t),geo(a',b',t)) <=(1−t)d(a,a')+t d(b,b'). All orbit points are distance r from p, so any two are at distance at most 2r. Thus replacing k named orbit draws changes the mean by at most 2rk/n.

Let an adaptive sequence of orbit labels G_i have conditional law given its own past at total-variation distance <=delta_i from uniform on the finite group, with deterministic 0<=delta_i<=1. At each step a maximal coupling to a fresh uniform label U_i is available given the entire coupled past (use the adaptive conditional law given G's past). The U_i are i.i.d. uniform; G_i marginal is unchanged and the conditional mismatch indicator has expectation <=delta_i. For the associated inductive means, d(m_n(G),p) <= d(m_n(U),p)+ (2r/n) K_n, K_n the number of mismatches. In particular
 E d(m_n(G),p) <= r/sqrt(n) + 2r (sum delta_i)/n.
This holds for any adaptive choices satisfying the conditional TV restriction, not just an independent biased law.

There is a concentration version. Altering one U_i changes the scalar d(m_n(U),p) by at most 2r/n. The bounded differences inequality gives its upper tail from its mean <= exp(−n t²/(2r²)) at deviation t. For the mismatch count, the exponential moment satisfies E exp(lambda K_n) <= product_i [1+delta_i(e^lambda−1)] by iterated conditioning, so standard Chernoff bounds for independent Bernoullis with means delta_i are valid without mismatch independence. In particular Azuma–Hoeffding on conditionally centered mismatch indicators gives P(K_n−sum delta_i>=u)<=exp(−2u²/n) by the conditional bounded-range mgf. Union bound yields
 P(d(m_n(G),p) > r/sqrt(n) + 2r sum(delta_i)/n + t + 2ru/n)
 <= exp(−n t²/(2r²))+exp(−2u²/n).
For r=0 all distances vanish.

Both scales are real. On the real line with group reflection and y=r, p=0, the inductive mean is arithmetic; uniform Rademacher draws have exact E m_n²=r²/n. Independent biased signs of mean 2delta (delta<=1/2) have expected mean 2r delta, and mean absolute distance >= this. So neither the sampling term nor the average-TV linear tariff can be discarded. No claim that a biased mean remains an orbit barycenter, or that fixed average error is enough to prove a global arithmetic theorem.

Archive: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [one common height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md). A fresh local uniform distribution is the hypothesis that must be transported; average label counts do not suffice. The actual module was read, no kernel replay.
