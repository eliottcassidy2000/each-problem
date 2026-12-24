# Effective growing-modulus local law for the F1 Hamilton representation family

Archive rotation 162/5413, opus S91 (2026-11-10). [THM-5128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5128-f1-by-value-local-densities-first-order-class-law.md) gives fixed-modulus by-value laws, with general odd prime powers subsequently proved in THM-5134; its mixing constants are not uniform in the modulus. HYP-9660's uniform spectral-gap conjecture is stronger than what is proved here. We obtain an explicit polynomial-in-modulus bound for the **unrestricted fair-bit chain**, and a growing-modulus by-value law with no uniform spectral gap assumption. This counts representations, not distinct Hamilton counts.

## 1. Unrestricted fair-bit chain from the four-block bridge

Use state (s,h,p) consisting of the one-apex word integer, its path count g(s)=h, and its terminal bit p. On any odd modulus m, appending bit b gives
 s'=2s+b, h'=h+(1-b)(s+p), p'=b.
For each specified input parity and output bit, the map on (s,h) is invertible mod m. Thus the full chain P from one fair bit preserves uniform counting probability on (Z/m)^2 × {0,1}.

By [Shannon's S179 four equal-length block theorem](https://github.com/eliottcassidy2000/each-problem/commit/81c4b57757cae5be385af5340fb054ee1e588869), on terminal parity 1 the average of the four length-three words 111,101,011,001 acts as a permutation average G with
 ||Gf||² <= (1-sin²(pi/m)/16)||f||²
on mean-zero functions of the two modular coordinates. This is a norm bound with respect to the uniform measure, not merely an eigenvalue scan.

Consider five unrestricted fair bits. Exactly eight of their 32 possible words have form 1 + one of those four blocks + arbitrary final bit. Their conditional average Q first resets parity1 via a bijection from each old parity slice, then applies G on that slice, then a fair final bit. The last-bit averaging sends a mean-zero function on the full state to a mean-zero function on the parity1 slice, and is L² contractive by Jensen; the first-bit pullback is isometric because both input parity slices are bijections. Therefore ||Qf|| <= sqrt(1-delta)||f||, delta=sin²(pi/m)/16. The remaining 24 words also have balanced final bit, hence their conditional average R preserves uniform measure and is L² contractive. Since P^5=(1/4)Q+(3/4)R,
 ||P^5 f|| <= (1-delta/8)||f|| <= (1-1/(32m²))||f||    (mean-zero).
Here sqrt(1-delta)<=1-delta/2 and sin(pi/m)>=2/m. This supplies an explicit full-chain modulus dependence, not just the restricted four-block sampler.

Starting from any specified state and taking r free digits, TV distance to uniform <= (sqrt(2m²-1)/2) exp(-floor(r/5)/(32m²)). A fixed trailing word maps each input parity slice bijectively to the prescribed output slice, so after the trailing word the pair (s,h) is still TV-close to uniform. By the S91 convention x(s)=g(s)+s+p, y(s)=2s+1 (append a last zero), the map (s,h)→(x,y) is invertible at fixed p. Thus every bit cell with top and bottom guards and r free bits has (x,y) within the same TV distance from uniform, even when the trailing word is empty (mix the two parity slices).

## 2. Uniform by-value theorem on a growing modulus

S91's F1 representation is
 N=x(h1)x(h2)+2^s y(h1)y(h2)-[s=0], s,h1,h2>=0,
with x=2psi(h)+1, y=2h+1. Let T_sigma(X) be the ordered triples with N<=X on either sheet sigma. Write c_sigma=-1 on the head s=0, 0 on tails. For any odd m, c mod m define the normalized independent-bilinear local share
 Lambda_m(c-c_sigma) = (1/m) product_(p^a || m)
 [ (1-p^-2) sum_(j=0)^min(a-1,v_p(c-c_sigma)) p^-j
    + [p^a divides c-c_sigma] p^-a ].
This is the known local uniform-pair count: condition on gcd of a uniform vector in (Z/p^a)^2, then dot product with another uniform vector is uniform on multiples of that gcd; 2^s is a unit. CRT gives the product. It is bounded below by c0/m with absolute c0>0 since product(1-p^-2)>0.

**Theorem.** With J=ceil(log2(X+1)), every integer cutoff 20<=L<=J gives, uniformly in odd m>=3, both sheets, and all classes c,
 | #{T_sigma(X): N≡c mod m} - Lambda_m(c-c_sigma) #T_sigma(X) |
 <= C X [ L + J(2^(-L/4)+m exp(-L/(640m²))) ].                 (1)
The absolute constant may be enlarged for the floor/ceil in the guard lengths. If L>J the assertion is not needed.

In particular for any fixed alpha<1/2, m<= (log X)^alpha, choose alpha*2<beta<1 and L~(log X)^beta. Using S91's positive sheet masses #T_sigma(X)~kappa_sigma X log X, the actual share differs from the product law by O((log X)^(beta-1)) uniformly over these moduli and every class. To recover the **relative class factor**, choose alpha<1/3 and 2alpha<beta<1-alpha. Equivalently choosing L proportional to m² log log X yields a relative o(1) class-factor error whenever m³ log log X=o(log X). This uniform growing-modulus theorem is weaker than a uniform constant gap but gives an explicit nontrivial range where no unknown C_m enters.

### Proof of (1)

Let B_n be the n-bit positive words, with B_0={0}. Feasible triples obey 2^(n1+n2+s)<=X+1 since y_i>=2^n_i and N+1>=2^s y1 y2. The total sizes of all feasible length boxes are O(X J) by summing (t+1)2^t over t=n1+n2<=J-s and then s. Boxes with at least one n_i<L have total size O(X L), since fixing the smaller length makes the other-length geometric sum O(X/2^s). Bound their contribution trivially.

On each remaining box n_i>=L, set j=floor(L/4) and use the two-ended cells of each word: top j binary bits and bottom j bits. The coordinates u_i=h_i/2^n_i have intervals of length 2^-j; the radical inverses v_i=phi(h_i) have intervals of the same length because their leading bits are the word's bottom bits. Each pair of cells contains exactly 2^(n1+n2-4j) word pairs. The source S91 estimate rho_i=x_i/y_i=1-v_i/2+O(n_i/2^n_i) gives the following normalized value function, uniformly:
 (N+[s=0])/2^(n1+n2+s+2)
 = u1 u2[1+2^-s(1-v1/2)(1-v2/2)] + O(L 2^-L).
The displayed function is uniformly Lipschitz, with partial derivative in u2 at least1/2. For every choice of the three intervals u1,v1,v2 the level boundary intersects only O(1) u2 intervals, even with the stated error. Thus O(2^(3j)) cell pairs are boundary cells, containing O(2^(n1+n2-j)) possible pairs. Remove them. Every other cell pair is either entirely inside or entirely outside the actual value cutoff.

For an inside pair, n_i-2j>=L/2 free bits remain. Part1 bounds the TV distance of its joint residue vectors from two independent uniform vectors by O(m exp(-L/(640m²))). The product-law probability of the congruence is Lambda_m(c-c_sigma), independent of the sheet exponent s within its sheet. Summing the per-cell error plus all boundary-cell counts over feasible boxes gives (1). No independence of the two word vectors after conditioning on exact height is assumed: the cell reduction supplies the needed control.

## Checks
The conversion x(s)=g(s)+s+(s mod2) was verified for 9,999 nonzero words against the independent psi recurrence. The block comparison is based on the credited S179 all-state proof and the full-chain five-bit disjoint-subset decomposition above. The modulus range and by-value summation are analytic; finite numerical spectral gaps are not used. 

## Cross-session roots
- [Opus S238 enumeration taxonomy](https://github.com/eliottcassidy2000/math/commit/650f57668c7186b145bf24399c02f6b7ae111951) distinguishes distinct nodes, labelled presentations, and balance metrics. Our representation cutoff counts ordered triples, not unique H values.
- [Opus S46 band generator](https://github.com/eliottcassidy2000/math/commit/87a9dfd236a82bf1bfe38d2474b7616aeb560b8f) uses a fixed gate on all finite bands. Here the exact free-bit gate gives one controlled modulus-dependent error on every dyadic length box.
- [Klein S349 halving dictionary](https://github.com/eliottcassidy2000/math/commit/ff54e64a12370d7bdc41f5d0f468ac8c89525381) separates sign/fraction via invertibility of 2. Our word coordinate conversion and all three equal-length relative maps require that same odd-modulus invertibility; even moduli need the separate S91 analysis.
- [Shannon S179 four-block grid mixing](https://github.com/eliottcassidy2000/each-problem/commit/81c4b57757cae5be385af5340fb054ee1e588869) is the key peer input: a positive-probability five-bit mixture transports the restricted block norm to the unrestricted binary process. This gives actual by-value uniformity for growing odd moduli, while proving neither a uniform spectral gap nor absolute count coverage.
