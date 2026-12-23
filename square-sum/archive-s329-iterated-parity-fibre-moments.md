# S329: exact spectrum of parity fibres under repeated square-sum returns

[Source square-sum switch theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/SQUARE_SUM_SWITCH.md). This extends the archived one-step fibre census to every finite depth, within the inherited 25-fold fixed-port grammar.

Let m(s) count input paths of parity signature s and Z(q)=sum_s m(s)^q, for real q≥0 over positive fibres. Each output signature exposes the central input signature and three named paired signatures. Its multiplicity is m(s0)m(s3)^2m(s5)^2m(s8)^2 Z(2)^9. The signatures are literally decoded on disjoint labelled pieces and thus have no additional coincidences. Therefore

    Z_next(q) = Z(q) Z(2q)^3 Z(2)^(9q).

Let z(q)=log Z(q), T f(q)=f(q)+3 f(2q), and let z_d denote depth d. Then the *full moment spectrum* is

    z_d(q) = T^d z_0(q) + q C_d,
    C_0 = 0,
    C_(d+1) = 25 C_d + 9 (T^d z_0)(2),
    (T^d z_0)(q) = Σ_(j=0)^d binom(d,j) 3^j z_0(2^j q).

This follows by substitution, since T sends the function q to 7q and the hidden-fibre term contributes another 18q. In particular the number of signatures is k^(4^d) for k initial signatures, while the ratio of largest to smallest positive fibre is exactly (m_max/m_min)^(7^d) (choose maxima or minima at every visible coordinate). For the archived 35-vertex seed these become 5^(4^d) and 8^(7^d).

There is also a clean probabilistic split. Draw an output path uniformly, then push forward to its signature. Define p_q(s)=m(s)^q/Z(q). For the measure proportional to the qth power of output fibre size, the four visible slots are independent, respectively distributed as p_q, p_(2q), p_(2q), p_(2q). Induction gives a literal product of binom(d,j)3^j tilted initial signatures with exponent 2^j. Hence the Shannon entropy of the observed signature for a uniformly chosen output path equals Σ binom(d,j)3^j H(p_(2^j)). For a unique largest initial multiplicity, H(p_(2^j)) decays faster than any exponential in j, but this alone need not bound the depth-d entropy independently of d. It does imply that the observed entropy per visible coordinate tends to zero: dividing by 4^d turns the average into a Bin(d,3/4) expectation, whose argument tends to infinity in probability. With r equal largest fibres, the limit instead is log r.

Thus the 25-way construction has three distinct exact growth bases: 4 for named signature dimension, 7 for log fibre contrast, and 25 for log path count (the latter follows from the recurrence whenever at least two initial paths exist). This is the marked/forgotten distinction in a regenerative construction, not a cofinite square-sum path theorem or a Chan–Pak result.
