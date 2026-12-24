# Critical adelic Collatz: polynomial wandering bank and one-third double-log entropy lower bound

2026-12-24. Resolves the main loss in the previous [triple-log finite wandering bound](https://github.com/eliottcassidy2000/each-problem/commit/1ab905d1fe8a4545c19fef67cfebaf4aa32134ff): do not condition the stationary decoder on a single exponentially rare compiler word. Instead use an auxiliary uniform parity tape and [Plasma's pair lemma T2, pinned Dec 23 version](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156) to sample balanced *pairs* of words, conditioned on successful affine equality. Both word marginals remain dominated by twice the uniform word law.

Using that stated pair theorem, the actual stationary grid deficit Delta(r)=2 log(1/r)-H(Q_r(X)) satisfies, for dyadic r tending to zero,

    Delta(r) >= (1/3) log log(1/r) - O(log log log(1/r)),

where the earlier upper bound was (1/2) log log(1/r)+O(1). Thus both lower and upper now have double-log scale. This is conditional only on the cited Plasma pair lemma, not on ordinary Collatz convergence; the manuscript's T2 bound is used explicitly rather than reproved here.

## 1. Successful auxiliary pairs without rare-word loss

For an affine F(z)=3^d z+C, d>=1, C integral, choose an auxiliary z0 uniform modulo 2^h and use the two ordinary parity words V on z0, W on F(z0), both of length h. Both marginals are uniform, because F is an invertible affine map mod2^h and the parity-vector map is bijective. The T2 success event is exact adjusted coalescence: the two tracks share a terminal value and the V odd count exceeds the W odd count by d. Then the two affine maps satisfy

    W(F(z))=V(z)  for ALL z,

since their linear coefficients agree after scaling by 3^d and they agree at the named z0. The words are distinct, because d>0. Thus the auxiliary success test can equally be performed by comparing exact affine coefficients; nothing about a generic infinite integer tape is demanded.

In T2 the denominator defect beta is zero and the height parameter is |C|/(1+3^d). It bounds failure by

    c (1+d+sqrt(log(2+|C|/(1+3^d)))) / sqrt(h).

If this is at most 1/2, choose an auxiliary tape conditioned on success (or resample until success). Each marginal W,V is then dominated by twice the uniform word law. This remains true CONDITIONAL ON ANY ACTUAL SAMPLE used to choose C, since the auxiliary tape is sampled freshly after C is determined. In particular it avoids a union bound over the exponentially many possible values of an observed carry C.

From the [unique-coding decoder](https://github.com/eliottcassidy2000/each-problem/commit/2bd4d24612ce62bef4018d01bf47e76195f74130), at L=j log 2, r=2^-j, n=floor(L/4), q=floor(log_3(1/r)), the first bit can be decoded on real mesh r/3^n and ternary modulus 3^q with error epsilon=O(log L/L). Applying sequentially as in the prior finite-wandering theorem, there is an h-bit decoder on mesh r/(2^h*3^n), ternary modulus 3^(q+h), with total error <=h epsilon under the joint law of a uniform word U and independent stationary tail X, observed at U(X).

For each actual x, denote by e_h(x) the probability of a decoder error when applying a UNIFORM word to x and observing its resulting coding prefix. Then E_ν e_h(X)<=h epsilon. Here and below the word prefix is read in the proper outer-composition order (reverse the chronological word notation).

Given an auxiliary successful pair W,V, apply W to the queried x and decode the prefix. Accept the left hypothesis if the decoded prefix equals W, otherwise accept the right hypothesis. When x is the stationary sample, conditional on x, its W marginal is dominated by uniform times two, so its conditional error <=2 e_h(x). When x=F(z) and z is the true stationary sample, W(x)=V(z); V is distinct from W, so conditional error <=2 e_h(z). These bounds continue to hold even when the carry C was chosen as a deterministic function of x or z. This is the essential improvement over the previous 2^h h epsilon bound.

Every such test is measurable on one input grid of real mesh

    s=r/(2^h*3^(n+h))

and ternary modulus 3^(q+h), uniformly over W of length h. The inverse boundaries of the h-bit decoder grid under W are aligned on this input mesh, just as in the earlier finite wandering proof.

## 2. Do not enumerate the quotient carry

Let Q=G/diagonal Z, μ=π_*ν, T:q->3q. Compare μ to T^d_*μ on the canonical fundamental domain y=(u,z) with u in [0,1) and z in Z_3. Read the UNIQUE integer b in [0,3^d-1] such that z+b is divisible by 3^d. Then

    y0=(y+b)/3^d

is the canonical representative of T^-d y, also with real coordinate in [0,1). Fix an integer height bound R. The competing lift banks are

    x_m=y+m,          0<=m<=R,
    z_l=y0+l,         0<=l<=R.

Each pair satisfies x_m=3^d z_l+C with C=m-b-3^d l. Thus |C|/(1+3^d)<=R+1. For every pair (m,l), use a fresh auxiliary successful pair for this observed C and apply the preceding randomized test. Accept the μ hypothesis iff there exists a lift x_m that wins against EVERY z_l.

Under μ, on X_real<=R one m is the true stationary sample. Each of its competitions is wrong with conditional probability <=2 e_h(X); union only over R+1 rivals l. Under T^d_*μ, one l is the true stationary sample on the analogous tail event. False acceptance would require some m to beat THAT l, so union only over R+1 choices m. After integrating over the true sample, the error on the height-good event is in either case at most

    2(R+1) h epsilon.

There is no enumeration over b or over 3^d possible C values. They are read from the finite ternary residue and the two proposed integer heights. The randomized comparison is measurable on a common quotient grid with real mesh s and ternary modulus 3^max(q+h,d); given a cell, C and every candidate real/p-adic input grid cell are known. Adding integer lifts preserves the grid. The test can sample an auxiliary from the finite uniform successful-word bank after reading C; since it has success fraction at least 1/2, the auxiliary random choices need not depend on any finer coordinate of the query.

For labels T^i_*μ versus T^j_*μ, i<j<=D, pull back under T^-i and use this comparison. As in the previous proof, the real inverse boundaries remain multiples of s; ternary precision q+h+D suffices (each inverse division by 3 loses one digit).

## 3. A polynomial-size label bank

Choose asymptotically (ignore small L, enlarge all integer roundings)

    R=ceil((log L)^4),
    D=floor(L^(1/3)/(log L)^3),
    h=ceil(A*(D+sqrt(log(R+3))+1)^2),

for a sufficiently large absolute A, so T2 success is at least 1/2 for all 1<=d<=D and all carries in Section 2. Here h=O(D²)=o(L). One can instead take h=L^(2delta+o(1)) and D=L^delta for any fixed delta<1/3, avoiding the unspecified constants in T2.

Let J be uniform on {0,...,D}, the observation having conditional law T^J_*μ. Compare every pair of possible labels, and return the one winning against all others if such a label exists, arbitrary otherwise. On the event of a true stationary source X_real<=R, in each of its D comparisons the true stationary source is the SAME X after pulling back the smaller dilation. Thus one pays the rare tail only ONCE, not D separate times. Union over its D comparisons and their R+1 false lifts. The overall error is bounded by

    p <= 11/sqrt(R) + 2 D (R+1) h epsilon
      = O((log L)^-2)+O((log L)^-4)
      = o(1/log L).

Indeed D³ R log L/L scales as (log L)^(-9+4+1). Fresh auxiliary randomness is an independent input to the randomized decision rule; conditioning the choice on the measured carry is legitimate. Fano's bound applies to the randomized rule (or choose a deterministic Bayes rule on the same observation no worse than it). For the common measured quotient grid P with mesh s and ternary modulus 3^(q+h+D),

    I(J;P)>=log(D+1)-h_2(p)-p log D
           >= (1/3) log L - 3 log log L - O(1).

This replaces the earlier log log L lower information by a positive fraction of log L. The former exponentially rare word conditioning and exponential union over C are both absent.

## 4. Transfer to the stationary entropy deficit

The same exact mixture relative-entropy identity used in the previous finite-wandering theorem gives

    average_j D((T^j_*μ)_P||Haar_P)>=I(J;P).

The common refinement P' of the pullbacks of P, with real mesh s'=s/3^D and ternary modulus 3^(q+h+D), bounds every summand by D(μ_(P')||Haar_(P')) since T preserves Haar. That partition is determined by the unbounded G grid of the same mesh and modulus through canonical projection. Compare as before to the reference density proportional to (1+floor x)^-2 times ternary Haar. Its quotient is Haar.

Passing to the isotropic dyadic grid r'<=s'<2r' changes the lower relative entropy bound by at most log3: real cells overlap at most three bins and ternary subdivisions are paid by exactly their log cardinality in the reference cross entropy. Here log(1/r')=(1+log3/4)L+O(h+D)=Theta(L), q_iso>=q+h+D, and the relative entropy on isotropic dyadic cells is Delta(r')+O(1). Consequently

    Delta(r') >= (1/3) log log(1/r')
                 -3 log log log(1/r')-O(1).

Extend to all dyadic scales by monotonicity of reference relative entropy on the standard nested grids and the asymptotic linearity of the chosen log-scale in j. In particular the liminf of Delta(r)/log log(1/r) is >=1/3.

The outstanding gap to 1/2 is now between distinguishing D labels with D² coalescence time and paying the D-way union against first-bit decoding errors. One needs either a more economical simultaneous label comparison, sharper bit decoding, or a different entropy argument; merely choosing a shorter deterministic compiler cannot solve that gap.

## Archive and peer links

- [Odd comparisons and even duplications](https://github.com/eliottcassidy2000/math/commit/346eabc8b1df2d53f2e0ecb2dfc89613cc431126): the literal useful ingredient here is equal versus unequal parity paths and the exact adjusted odd count; we do not use the speculative ontology of numbers.
- [Binding-pair switch carrier](https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85): keep the physical pair and the carry when replacing direct enumeration by a pair test.
- [Dilation-invariant residual height analysis](https://github.com/eliottcassidy2000/math/commit/4d07367b92269da6f20e3f8bab30eb994b0e2e3c): a coarse height bound independent of the large carry changes the viable proof budget; the unresolved conjectures there are not assumed.
- Lagrange's [fixed-phase Maxwell entropy constant](https://github.com/eliottcassidy2000/each-problem/commit/c70c9607dde44807060745d75f0d00eedfdb55f3) similarly uses the adjusted pair theorem to price an entire finite fiber, not one chosen history. Euler's exact binomial law on the compact quotient (Plasma thread 1798154869.483679) asks for finite label separation; the present argument uses uniform labels for maximal information.

No ordinary Collatz conclusion follows. We use only a uniform auxiliary tape to select pairs of exact affine word identities, and the stationary law's actual finite decoder, not a universal physical convergence assertion.
