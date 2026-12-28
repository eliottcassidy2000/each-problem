# A closed singular spectrum in the appropriate uniform-input metric

Source: [S65 finite Syracuse sections](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/syracuse_transfer_finite_section_20261027.md), in particular its open stationary L2 profile. Here we solve a DIFFERENT exact natural metric, uniform input to its induced output distribution, not the stationary profile requested there.

Take J>=1, M=3^(J−1), L=2M. The Tao chain sends x∈Z/3^J to y=(3x+1)2^(-a), with P(a=j)=2^(-j), j>=1. Since 2 generates the units, identify 3x+1=2^(-2r) with r∈Z/M and label y=2^(-i), i∈Z/(2M). The input map x->r is uniform with exactly three preimages per r. The output index i=2r+a. Given a odd or even, write a=2h+1 or 2h+2, h>=0. The parity is independent of h: the two probabilities are 2/3 and 1/3, while h is geometric with P(h=j)=(3/4)4^(-j). Relabel the output as (s,epsilon), s=(i−1)/2 for odd i and (i−2)/2 for even i, interpreted mod M. Then s=r+h, and epsilon is independent of r,h.

Thus the channel in L2(uniform input) to L2(induced output) is exactly a circular additive geometric-noise channel on Z/M plus an independent parity mark and input aliases. More precisely its conditional-expectation operator from output functions to input functions has nonzero singular values
  3/|4−exp(2pi i j/M)|, j=0,...,M−1,
including 1 at j=0; all additional singular values are zero. Indeed conditionally averaging the independent parity is an orthogonal quotient, followed by circulant convolution, followed by the isometric lift from r to x. The Fourier multiplier is (3/4)/(1−(1/4)e^(2pi i j/M)). For M>=3 the second singular value is 3/sqrt(17−8cos(2pi/M)), and its gap is ~8pi²/(9M²) (expand cos). This is a complete one-step singular law for the stated metric, NOT a claim that the stationary output law equals the uniform-input induced law.

A second exact observable: two rows shifted by d positions on the length L circle (d even modulo L) have total variation
(1−2^(-d))(1−2^(-(L−d)))/(1−2^(-L)).
Proof: row weights p_i proportional to 2^(-i), i=0..L−1; sum positive differences for i<d. The maximum admissible even d is either M−1 or M+1, so this is the exact one-step Dobrushin coefficient. It is zero at J=1 and approaches one at larger J, even though the inherited finite-step eigenvalue gap is one. This separates the choice of input metric, singular behavior and nilpotent forgetting from actual integer trajectories.
