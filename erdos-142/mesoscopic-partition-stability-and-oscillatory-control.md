# Erdős #142: simultaneous mesoscopic stability, and why it does not give an asymptotic

Fix k≥3, write r(N)=r_k(N), and let d_j=r(2^j)/2^j and F_j=−log d_j. Subadditivity from partitioning an interval gives d_{j+1}≤d_j. The classical Behrend construction (or [Elkin's improved version](https://arxiv.org/abs/0801.4310)) gives F_j=O(sqrt j) for every k≥3, since a 3-AP-free set is k-AP-free. This note makes a uniform many-cell version of the [dossier's scale-stability approach](https://github.com/0thernes/erdos-142-frontier-dossier/blob/main/lab/scale_stability/Stability.pdf), and supplies an abstract negative test for inference of its [stretched-exponential ansatz](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

## All partitions, all lengths in most dyadic shells

Take integers 2≤h<J/2, 1≤m, and 0<η≤1. At all but O(h sqrt J/η) indices j∈[J,2J), the following holds simultaneously for every integer 2^j≤N<2^(j+1), every AP-free A⊂[N] with |A|≥(1−δ)r(N), 0≤δ≤1/2, and every partition of [N] into s≤m arithmetic progressions P_i of arbitrary common differences and lengths:

    TV((|A∩P_i|/|A|)_i, (|P_i|/N)_i)
      ≤ min(1, e^η(1+2^(1−h))(1+m 2^−h)/(1−δ)−1).

Thus for h→∞ and h=o(sqrt J), one may allow up to 2^(h/2) progression cells and δ=o(1), with o(1) discrepancy outside o(J) entire shells. The discarded-shell bound applies to a single exceptional set independent of A, N within the shell, and the partition.

Proof. The sum of F_(j+h)−F_(j−h) over the stated indices is at most 2h F_(2J+h), because each positive increment occurs at most 2h times. Markov bounds the indices where this difference exceeds η. In any good shell, partition each progression into blocks of at most 2^(j−h) elements after affine pullback to an integer interval. Then |A∩P_i|≤d_(j−h)(|P_i|+2^(j−h)). Conversely partition [2^(j+h)] into blocks of length at most N. This gives r(N)≥N d_(j+h)/(1+2^(1−h)). With p_i=|A∩P_i|/|A| and q_i=|P_i|/N, obtain p_i≤C(q_i+2^−h), where C=e^η(1+2^(1−h))/(1−δ). Summing p_i−q_i only over positive coordinates gives TV≤C−1+Cm 2^−h. No union bound over the cells or the sets is used.

The same sandwich gives, on good shells, r(L)/L within a factor 1+O(η+2^(-h/2)) of r(N)/N uniformly for 2^(j−h/2)≤L≤2^(j+h/2), by comparing both to the outer dyadic scales. This is relative comparison of true maxima at nearby scales, not an explicit formula for them. Sparsity here is with respect to dyadic shells; it does not imply natural density one over N.

## An obstruction to deriving the ansatz from these scalar inequalities

Even strengthening local ratio control to all scales does not force the dossier's proposed asymptotic form from these inequalities. For t≥0 set G(t)=sqrt(1+t)[1+0.1 sin(log(1+t))]−1 and R(x)=x exp(−G(log x)) for x≥1. G is nonnegative increasing and concave, with G(0)=0 and 0<G'<1; its second derivative is (−1/4−(1/8)sin(log(1+t)))/(1+t)^(3/2). Hence R increases, R(x)/x decreases, R is subadditive on x,y≥1, and R(xy)≥R(x)R(y) by subadditivity of concave G. It has log deficit of order sqrt(log x), and R(xu)/(u R(x))→1 uniformly for |log u|=o(sqrt(log x)). Yet G(t)/sqrt t has liminf 0.9 and limsup 1.1. No C,β>0 and d,B∈R give R(x)~x(log x)^d exp(−C(log x)^β−B): the exponent must be β=1/2, where the oscillation rules out a limiting C. This is a real-valued scalar control, not a possible construction of actual extremizers or a disproof of the ansatz for r_k.

Consequently typical-shell regularity is provable, but eliminating exceptional shells alone would still not identify an asymptotic equivalent. For the dossier's specific 3-AP route, the signed power estimates (or an independent determination of the logarithmic deficit to additive o(1)) still need a genuinely progression-specific argument.