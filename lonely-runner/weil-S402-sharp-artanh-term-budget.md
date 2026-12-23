# S402: a minimal exact artanh budget, not a transcendence assertion

Source [Klein S402](https://github.com/eliottcassidy2000/math/commit/5500f1e599a41dd7edb4b19f2cbb11e7910640dc) speculated about a Baker connection; later [S404](https://github.com/eliottcassidy2000/math/commit/f4baaa356e77708ab1fea9e718bc0e568248a266) retracted that and recovered X=(2457/6592)log(8847357/2974400)−log(1285/896). The identification of the originating inequality remains unverified. [Bedert](https://arxiv.org/html/2511.16636v1) uses Riesz products for LRC but this expression alone gives no bridge to ML.

Put A=389/2181, B=5872957/11821757, c=2457/6592. For 0<t<1, define L_j(t)=2Σ_(i=0..j-1)t^(2i+1)/(2i+1) and U_j=L_j+2t^(2j+1)/((2j+1)(1−t²)); j=0 allowed. Since the remaining denominators are at least 2j+1, L_j≤2atanh(t)≤U_j. The exact certificate for X>1/25 uses just L_2(B) and U_1(A):
 
c L_2(B)−U_1(A)−1/25 =
21866772510652138904889827659 / 124461245225820784012014942086400 >0.

Three retained odd-series terms suffice and are minimal **within this particular positive-term/tail sandwich**. If B uses at most one term, even subtracting just L_1(A) gives a negative margin −544208505769/20626601613600. With B using two terms and A zero, the margin is −145291922151288952895996977/19022045732205530186766764800; with B using three and A zero, it is −8311694240414799562689406000330437198193/2658405810678248279379944555195689613075200. Hence even the alternative 3+0 allocation fails. Exactly the 2+1 allocation succeeds among total ≤3. No claim of optimality over rational approximation algorithms or Padé.

This is a small marked data-budget example akin to the historical S165 diagonal aperture and S115 Hasse receiver. The side with larger amplitude consumes the extra retained term; a symmetric 3+3 rule wastes three terms. No claim of LRC proof.
