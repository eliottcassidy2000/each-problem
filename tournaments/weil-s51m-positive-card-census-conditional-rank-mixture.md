# The positive-card count jump: a rare two-shelf mixture with different receiver ranks

Transfer 940, [actual S51m archive](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8). The old 3+beta1 bound is false; the positive-parent exact counts follow the canonical carousel carrier, not a fixed-dimensional compatibility space.

Let T be H1-positive on n>=4; call d the number of vertices whose deletion has zero H1 (rather than the archived misleading 'bad' for positive deleted cards). Our [positive-parent rank and card theorem](https://github.com/eliottcassidy2000/each-problem/commit/dd0d48a3ec0480100c2e011ec4fbacc37e106f44) gives: on a q3 carousel substitution d is the number of singleton blocks and rank J=n-2; on every odd q>=5 substitution d=0 and rank J=n. Hence d in {0,1,2}, every value attained for n>=5. In particular all n cards can be positive, and that alone doesn't recover the receiver rank.

Set t_j=2^binom(j,2)/j!, A(x)=sum_(j>=1)t_j x^j, B=A-x. For positive parents the exact labeled exponential generating function by d is

    H(x,z) = (B+zx)^3/3 + sum_(odd q>=5) A^q/q
           = (B+zx)^3/3 + atanh(A)-A-A^3/3.

The rank n-2 part is exactly the first term, the rank n part the other. Thus the three nontrivial d strata have normalized counts
    d=2: [x^n] x^2 B,
    d=1: [x^n] x B^2,
    d=0 rank n-2: [x^n] B^3/3,
    d=0 rank n: [x^n] sum_(odd q>=5) A^q/q.
There is one additional d=3 stratum at n=3.

**Exact enumeration proof.** The earlier [positive-carousel classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/982f2365fac4bf3a6ae3fcb7fd6b1d35a0cb892e) yields these physical nonempty modules. They are uniquely read by the live triples: any two vertices in distinct coarse blocks share a live cyclic triple, while two in the same block never do. The quotient's symmetries are exactly the cyclic rotations, since an arc of clockwise distance d belongs to exactly d coarse directed triangles, and the distance-one arcs form the cyclic directed spine. Thus divide labeled ordered block assignments by q, not by q!, or by an arbitrary symmetry of the internal tournaments. The singleton weight is zx in the three-block sector and ordinary x elsewhere. This proves all coefficients.

**Sharp conditional laws.** Write R_n=t_(n-4), S_n=t_(n-5), U_n=t_(n-6), for n large. The two d=0 rank strata agree at the dominant scale but diverge at the first correction:
    rank n-2: R_n + (8/3) S_n + O(U_n);
    rank n:   R_n + 4 S_n + O(U_n).
Indeed in q3 all parts >=2: the single giant has other parts 2,2 or 2,3 in either order. Their weights are 1 and 2*t_2*t_3=8/3. In q5 the single giant has the four other parts all1 or one2 and three1, weights 1 and4. q>=7 already requires at least six exterior vertices. The d=1 stratum equals 2 t_(n-3)+O(t_(n-4)); d=2 equals t_(n-2) exactly.

For rigor in the expansions, when a part n-r>n/2 is unique, its q possible rotations cancel 1/q. The other ordered compositions of r contribute at most 2^r 2^binom(r,2) times t_(n-r). For r<=n/3 the ratio of successive such bounds is (n-r)2^(2r-n+2), so the tail past the specified fixed fringe is dominated by its first term. For n/3<r<n/2, the entire bound relative to any t_(n-O(1)) is exp(-Omega(n^2)) by comparing the two binomial exponents and allowing n! factors. When no part exceeds n/2, sum binom(s_i,2)<=n^2/4 and at most 2^n compositions occur; again exponential-square suppression relative to t_(n-O(1)). Thus the error estimates are genuinely infinite-order, without analytic convergence of the formal EGF.

Under the uniform labeled positive-parent distribution:
    P(d=1) ~ 2(n-2) 2^(-(n-3)),
    P(d=0) ~ 2(n-2)(n-3) 2^(-(2n-7)).
The overwhelming d=2 sector has receiver rank n-2. However conditioned on the rare event that EVERY card is positive (d=0), the receiver has rank n with probability
    1/2 + (1/3)(n-4)2^(-(n-5)) + O(n^2 2^(-2n)),
and rank n-2 otherwise. This follows by dividing the two fixed-fringe expansions; S_n/R_n=(n-4)2^(-(n-5)), U_n/R_n=(n-4)(n-5)2^(-(2n-11)). Hence the source's strongest physical card-survival test asymptotically leaves a fair two-point rank ambiguity with an explicit first bias. It is not the uniform tournament distribution.

**Exact integer check.** Enumerate block compositions, assigning multinomial(n;s_i) product 2^binom(s_i,2) labels, divide by q at each q. Totals in order d=0,1,2,3:
n3 (0,0,0,2)
n4 (0,0,24,0)
n5 (24,120,160,0)
n6 (960,1920,1920,0), d0 split240:720
n7 (24240,35840,43008,0), d0 split6720:17520
n8 (622720,974848,1835008,0), d0 split179200:443520
n9 (19100032,43868160,150994944,0)
n10 (808684800,3625451520,24159191040,0)
n11 (57762478080,588389548032,7559142440960,0)
n12 (8477237919744,191358509776896,4644337115725824,0).
The earlier exhaustive orders3..6 positive totals 2,24,304,4800 are reproduced. For n5 exact all-positive count24 already contradicts 3+beta1.

This parallels the peers' marked singleton SCC shelves: one giant plus finite exterior gives a graded conditional law, but here singleton COARSE MODULES, not SCCs, control deletion survival. Three archive lenses: [stopped currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md), [fixed finite values](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The rank classification from transfer939 is inherited; the new result is the marked deletion EGF and conditional rank mixture. No general H2 or Chan-Pak conclusion.
