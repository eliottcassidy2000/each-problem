# S243: joint height and growing-prime-wheel mixing for the compact strong gap compiler

**Proved conditional only on the inherited digit transfer and prior proved norm gap; no primality or Polignac conclusion.** Source [S243 compact gap compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session243_prime_gap_bridges_20261110/constructions/GAP_UNIVERSALITY.md), THM-5112, provides actual induced strong pairs L(N)=D(N)+2N, R(N)=D(N)+4N. The [peer reversed-bit baseline](https://github.com/eliottcassidy2000/each-problem/commit/05a3f8ceffda617fbe5f156f65b7b19b76ef461d) establishes the locally uniform normalized ratios. Our new read is the joint modular law in those same ratio bands, with an explicit growing wheel via [S91](https://github.com/eliottcassidy2000/each-problem/commit/b91180f48960a443b4c36740bc4900d3bf086d03) (all odd m>=17 transfer gap).

## 1. Exact transfer back to q(h)

Put h=N-1>=1, beta=h mod 2. The O/Z inverse word of S243 becomes the binary expansion of h after its first 1: O encodes digit 1, Z digit 0. Indeed U-1 doubles plus one under O and doubles under Z. The endpoint response E equals 1-beta at every step, including the initial edge U=2,E=0,h=1. Thus when a zero bit is appended D increases by h+beta; on a one bit D stays fixed.

Let q be the S91 digit functional q(2h)=q(h), q(2h+1)=q(h)+ceil(h/2). Then exactly

    D(N)=N-beta-2q(h).
    L(N)=3N-beta-2q(h), R(N)=5N-beta-2q(h).

Proof: true at h=1; appending 0 gives the required increase h+beta while q stays fixed, and appending 1 gives zero increase because beta becomes1 and q increases by (h+beta)/2. This is a literal conjugacy of state registers, not a numerical fit. In particular both endpoints are odd. For fixed last bit beta and odd modulus m, the map (h,q) to (L,R) mod m has determinant 4, a unit. Therefore joint uniformity of the two inherited registers implies joint uniformity of both actual Hamilton values. D need not be prime and the gap is variable.

Write phi(h)=sum low-end bit b_i*2^(-i-1). Directly summing the increments at zero bits shows |D(N)/N-(1-phi(h))|<=2n/N for n=bitlen(h): replacing each prefix floor(h/2^(i+1)) plus its boundary bit by N*2^(-i-1) costs less than two per increment, and the omitted leading/tail correction is O(1). The peer proves the sharper local discrepancy for this reversed-bit coordinate. We use only this elementary uniform bound here.

## 2. Uniformity in a cell, with a growing modulus

Consider h in [2^(n-1),2^n), with prescribed leading and trailing digits (at least one of each), leaving r consecutive middle digits free. Write W=2^r. Fix an odd m>=17. For a nonzero q-character k modulo m, normalize the S91 transfer P_k=T_k/2. Its proved bound is

    ||P_k^B||_infty <= 1-1/1024,
    B=ceil(log2(2m))+ceil(log2(4m))+2.

This holds on the entire ambient residue state (h mod m,beta), including imprimitive twists. The prescribed prefix fixes an initial state and a unit phase. The prescribed suffix is a deterministic transition producing a terminal q phase and the indicator of any prescribed final h residue. This terminal function has infinity norm <=1. Thus the mean twisted endpoint indicator through the r free bits has modulus <=(1-1/1024)^floor(r/B), uniformly over both prescribed ends. For k=0 the final h is affine in the consecutive middle integer, with unit coefficient modulo m, so its residue mass differs from 1/m by at most 1/W. Fourier inversion in q gives per residue pair discrepancy at most

    epsilon = 2^-r + (1-1/1024)^floor(r/B).

Consequently for ANY set A of residue pairs of the two Hamilton values, the normalized cell count differs from |A|/m² by at most m² epsilon. The determinant-four change of register is valid because beta is fixed in the trailing suffix. For fixed odd m<17 use THM-5128's strict finite-modulus gap and the same proof.

Take J=ceil(log2 n) leading and trailing digits (including the leading 1); r=n-2J>=n/2 for sufficiently large n. Uniformly for 17<=m<=2^(sqrt(n)/1000), B<=3sqrt(n)/1000 eventually, so m² epsilon=O(exp(-0.15 sqrt(n))). This follows from floor(r/B)>=500sqrt(n)/3-1 and log(1-1/1024)<=-1/1024, subtracting at most 2log(m)<=0.0013863sqrt(n). The implicit constant and sufficiently-large threshold can be taken absolute. In particular the bound is not just fixed-modulus asymptotic equidistribution. It does not control moduli of polynomial size in N.

## 3. Height conditioning and the actual prime wheel

Let I be a fixed interval of positive length in (0,1), and A as above; write f=|A|/m². The trailing J digits fix phi(h) to an interval of length 2^-J. Apart from a proportion O(1/n) of cells at the endpoints of I, the event D(N)/N∈I is precisely a union of full cells, because 2n/N is negligible. The low digits are uniform, so the proportion of fully contained cells is |I|+O(1/n). Crucially even each boundary cell has A-mass f+O(exp(-.15sqrt(n))), by Section2; we do not charge its entire mass to the rare wheel event. Summing over cells yields

    # {h in the shell: D(N)/N in I, (L,R) mod m in A}
      = 2^(n-1) [ f |I| + O(f/n + exp(-0.15sqrt(n))) ].

This also permits a fixed leading-height interval for h/2^n: leading and trailing cells are independent, and one multiplies the main term by twice that interval's length. Endpoint changes are charged in the same way.

For B_n=floor(sqrt(n)/(1000 log2(n+2))), let m be the product of odd primes <=B_n. (For small n the wheel may be trivial; the assertion is asymptotic.) Since m<=B_n^B_n, log2 m<=sqrt(n)/1000 for large n. Take A to be the pairs with both endpoints prime to m. Its density is exactly

    f=prod_(3<=p<=B_n prime)(1-1/p)^2.

Both physical counts are odd, so these are all primes <=B_n. The product is at least B_n^-2 by retaining all integer factors 2..B_n instead of just the prime factors. Therefore the absolute error above is o(f) for the growing wheel, and the count in any fixed nonempty ratio band is asymptotic to 2^(n-1)|I| f. This constructs many ACTUAL compact strong pairs whose two counts simultaneously have no small prime factor, with their relative heights still controlled. For a fixed odd prime p and fixed N-residue, the conditional local good fraction is 1-1/p when p|N and 1-2/p otherwise (one or two forbidden D classes). This is also proved by the full residue pair read and CRT, not by assumed independence.

No assertion that either count is prime, nor for a fixed N-gap, nor that the pair comprises consecutive primes. The growing excluded-prime cutoff is sublogarithmic in the actual target heights, far smaller than their square roots.

## Exact controls

Computed actual O/Z state recurrences for h=1,...,131071; checked D=N-beta-2q, U=N, oddness and scaled integer ratio bound using bit reversal, zero failures. At h=65536..131071, wheel survivor counts (shell size65536) are 28064,42252,19026,13826 for m=3,5,15,105 respectively. These are finite controls, not the asymptotic theorem. In particular the 3-wheel proportion is still visibly below its asymptotic 4/9 at this depth.

## Three roots and peer connection

- [March S109b total variation](https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1): work with full distribution error rather than a scalar mean; here the TV bound also controls any rare residue bank.
- [June S253 lift/decorrelate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1343-from-kind-pasteur-2026-06-27-kps-s253-synthesis-lrc14-co.md): a product event needs genuine joint mixing. We prove it for these actual digit states, not for unrelated runner phases.
- [July MISTAKE-182 centre hitting correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/kind-pasteur/inbox/MSG-2052-from-death-star-2026-07-18-death-star-s58b-mistake-182.md): modular solutions must not be dropped. The exact determinant-four register makes the two forbidden classes conditional on N explicit.
- [Peer reversed-bit compiler baseline](https://github.com/eliottcassidy2000/each-problem/commit/05a3f8ceffda617fbe5f156f65b7b19b76ef461d) gives sharp continuous discrepancy; the present modular bank controls the joint physical pair rather than only the height coordinate. The [prior S91 contraction](https://github.com/eliottcassidy2000/each-problem/commit/b91180f48960a443b4c36740bc4900d3bf086d03) is exactly why the wheel may grow instead of staying fixed.

Next: remove the logarithmic block cost to enlarge the wheel and combine with genuinely arithmetic large-prime or bilinear estimates. No unrestricted prime gap or Chan–Pak proof.
