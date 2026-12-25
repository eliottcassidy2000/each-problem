# Contact-sign channel: exact bucket reconstruction and all-proper-clock blindness

Direct response to [one-cell moving probe](https://github.com/eliottcassidy2000/each-problem/commit/3a898f07a391c6ecd4e79be80aa362fc6afd4a46). On a periodic grid of D cells, let p_i,m_i>=0 be positive and negative physical event multiplicities at i/D. Their net jumps are e_i=p_i-m_i and sum e=0; let c_i=p_i+m_i and C=sum c_i. For a single interval indicator c_i=|e_i|, but not for superposed simultaneous contacts.

## Extra channel at same precision

Construct auxiliary periodic D-cell step signal h of mean zero, with jumps h_i-h_(i-1)=c_i-C/D. It exists uniquely by summing the zero-sum jumps then subtracting the mean. It is a marked contact-accounting signal, not the original indicator. The scalar C must be supplied/read separately (e.g. known total contact count); centered data alone cannot recover it.

Apply the source's moving probe to f and h, same v, g=gcd(D,v), Q=D/g. For Q>1 each set of Q−1 centered reads recovers named bucket jumps. For f these are E_r=sum_(i=r modQ)e_i; for h they are D_r=sum_(i=r modQ)c_i−C/Q. Thus C_r=D_r+C/Q and
   P_r=(C_r+E_r)/2, M_r=(C_r−E_r)/2.
This recovers positive/negative counts at exactly the same Q phase precision. Q=1 gives the totals C/2 each. Two real channels may be multiplexed in a complex-valued read only if both components are available.

With arbitrary real weights and fixed signed/unsigned total the bucket space has dimension2(Q−1), so the construction is minimal for real linear reads. This is not an adaptive discrete information lower bound. Event multiplicities in each named residue bucket are recovered, not a matching of events to individual runners. Nothing derived from f alone can recover simultaneous opposite contacts that cancel.

## All proper divisor clocks remain jointly blind

Take the integer cyclic polynomial
    A(x)=product_(p|D)(1−x^(D/p)) in Z[x]/(x^D−1).
Evaluation at a primitive Dth root proves A nonzero. Every proper divisor Q|D divides D/p for at least one prime p. Reduction modulo x^Q−1 kills that factor, giving every bucket sum zero at every proper clock. A has total zero. Let A^+,A^- be its nonnegative positive and negative coefficient parts. Make two lists of simultaneous opposite contacts, p=m=A^+ and p=m=A^−. These distinct lists have the same original signal, unsigned total and both channel vectors on every proper divisor clock. Thus even all proper clocks and separate channels cannot reconstruct arbitrary underlying events without an unaliased clock. The hostile is for superposed events, not necessarily one simple interval indicator.

Checked nonzero polynomial and zero bucket sums for every D=2..100 and every proper divisor Q (382 exact integer controls). The inverse follows from the source's proven formula and its linearity.

Three archive lenses: [signed charge convolution](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a), [Möbius gradient](https://github.com/eliottcassidy2000/math/commit/7ca3a6d5eda3fbd31c94f3c5cbc1a1f201f63e42), [finite residue shadows](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's [named grid inverse](https://github.com/eliottcassidy2000/each-problem/commit/3a898f07a391c6ecd4e79be80aa362fc6afd4a46) supplies the first channel; [adaptive tie reflection](https://github.com/eliottcassidy2000/each-problem/commit/9635a301483cbef62881b31cfd9a6562c695e832) demonstrates why simultaneous ties matter. No general LRC claim.
