# Transfer 1063 — ambient-index pruning removes a conductor power in the exact-size Carmichael compiler

Source record dated-carmichael_character_session_20261019, frozen math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470. Read [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/carmichael_character_session_20261019/README.md), EQUATION_BY_EQUATION (all 27 equation entries), EQUATION_MAP_REVIEW and PRIME_POWER_BUDGET. Read the actual [FIXED_CARDINALITY_TRANSFER](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/carmichael_affine_transfer_20261019/FIXED_CARDINALITY_TRANSFER.md), F1–F11 and its exact-cardinality/affine pruning proof. The source analyzes Howe–Huffman–Kohlmeyer–Kruer's Oct8 Carmichael exponent paper. Our arithmetic corollaries retain its analytic assumptions (S),(A) explicitly; no new proof of those or Lean compilation.

## Ambient-index stopping lemma

Let G be a finite abelian group, A an ambient labelled family of Q elements, and P a selected subfamily of N labels. Suppose every nontrivial character xi of G satisfies |sum_(g in A) xi(g)|<=A0, with A0<N/2. Set
    B=(Q−A0)/(N/2−A0),
    D*=1+floor(log_2 B), M=N/(2D*).
There is a coset aH retaining n>N/2 labels such that for every nontrivial character of H, no value fiber of the normalized retained labels exceeds n−M. Furthermore [G:H]<=B and the actual number of proper pruning steps is at most D*−1.

Proof: every coset of any subgroup J of index j has at most A0+(Q−A0)/j ambient labels, by character orthogonality in G/J. This is the source's F7 estimate, but apply it at EVERY intermediate step, not only once at termination. Start at G. Whenever a character fiber contains all but fewer than M retained labels, pass to that coset of its kernel. Each proper step multiplies the current index by at least 2 and deletes fewer than M labels. A D*-th proper step would still leave >N/2 labels, yet index >=2^D*>B. The ambient coset bound makes this impossible. Thus stop earlier, retaining the asserted mass, and all nontrivial fibers meet the cap. (Even if M<1, zero-loss pruning is covered.)

The original proof stopped after D=ceil(log_2 |G|) steps. Here D* depends only on Q/N and A0/N, NOT on |G|. For A0=o(N), D*=O(1+log(Q/N)); this is a depth saving even when |G| is exponentially large.

A useful flexible version: retain any fixed fraction theta in (0,1) with theta N>A0, take B_theta=(Q−A0)/(theta N−A0), D_theta=1+floor(log_2 B_theta), M_theta=(1−theta)N/D_theta. The same proof gives >theta N retained labels and fewer than D_theta steps. No optimization over unknown subgroups is required.

## Dispersion, exact cardinality and target phase

Keep the source's integer R>=max(2,64Q/N) and (R−1)A0<=Q. For chi nontrivial on H let Delta_chi=n−|sum chi(g_i/a)|. The low-order branch r<R of F6 is unchanged except replacing D by D*: distinct phases have squared distance >=16/R², and at least nM/2 unordered pairs have unequal phase. Therefore Delta>=4M/R²=2N/(D* R²).

The high-order branch is also unchanged: extend chi to G, center a positive Fejer kernel at the argument of its retained sum, and use the ambient bound to put at most N/8 elements in an arc of radius 1/R. At least 3N/8 retained labels are outside, each contributing >=2/(pi² R²), giving 3N/(4pi² R²). Thus uniformly
    Delta_chi >= N/R² min(2/D*,3/(4pi²)).
All source hypotheses on phase centering and nonnegative ambient weight remain in force.

For uniform k-subsets, rho=k/n, the exact F1 bound is still
    |E chi(Y)| <= b_(n,k)^(-1) exp(−rho(1−rho)Delta_chi),
    b_(n,k)=binom(n,k)rho^k(1−rho)^(n−k)>=1/(n+1).
It follows that if rho(1−rho) min Delta >= log(2|H|(n+1)), each target in a^kH has at least binom(n,k)/(2|H|) preimages. All targets outside that coset are impossible for that k independently of mixing.

The exact completion sidecar is worth recording. For a target u, first require uH in the cyclic subgroup <aH> of G/H; if not, no retained subset of any size can hit u. Otherwise one congruence k=k0 mod h, h=ord(aH)<=B, is necessary and becomes sufficient in the Fourier mixing range. Rounding k to that arithmetic progression incurs <h cost. This can conditionally prescribe a fixed squarefree prime core C with gcd(C,L)=1, all its predecessor divisibilities included in L, and no shared prime labels, by setting u=C^(-1) mod L; the affine target test must actually pass. It does not assert that every prescribed core completes, and cannot be replaced by mere identity-product abundance.

## Improved conditional exponent window

In the source Carmichael application N>=y^(1−sigma), Q<=5y, log|G|=O(y^delta log y) and A0=y^(beta+2delta+sigma). Keep beta+2delta+2sigma<1 and delta<1/16 as in F8. Then A0=o(N), R=O(y^sigma), D*=O(log y), h=O(y^sigma). Hence for k of scale y^eta with eta<1−sigma and eta>sigma,
    rho(1−rho) min Delta >= c k/(R² D*)
                         >> y^(eta−2sigma)/log y.
Comparison to log|H|+log(n+1)=O(y^delta log y) now requires only
    eta>delta+2sigma,
instead of the sharpened prior eta>2delta+2sigma (and original eta>2delta+4sigma). The logarithmic ratio still requires a strict power inequality; at equality the estimate does not suffice.

Choose k=h floor(y^eta/h); rounding preserves k/y^eta->1, since eta>sigma. Identity is an allowed target. The remainder of F9–F11 goes through literally: each distinct subset of retained primes gives a distinct squarefree Carmichael product satisfying Korselt, at most (5y)^(y^eta), and the count is >=binom(n,k)/(2|H|). The conditional lower exponent is 1−sigma−eta, approaching 1−delta−3sigma from below with fixed admissible parameters. The analytic (S),(A) input and the already asserted exponent-one conclusion are NOT strengthened by this finite compiler; it improves the loss for fixed supply parameters only.

For the general abstract scale law in the source, N>=y^(alpha−o(1)), Q<=y^(q+o(1)), log|G|<=y^(d+o(1)), A0=o(N), and an injective product compiler of atom height y^(kappa+o(1)), the sufficient window becomes
    d+2(q−alpha)<eta<alpha
since D*=O(log y) (or bounded when Q/N is bounded), with compatible period y^(q−alpha+o(1)). The attainable exponent approaches (3alpha−2q−d)/kappa from below, when positive. This differs from the previous (3alpha−2q−2d)/kappa by an entire conductor-growth exponent d. No new supply or uniform second-order Carmichael asymptotic follows.

## Exact controls

Independent finite affine-pruning replay on G=(F2)^s with uniform ambient all elements once: every nonempty selected subset for s=1..3, 300 seeded random selections each at s=4,5,6, dropping empties. Total 1,173 banks and 348 realized proper steps (maximum depth 3). At each step check strict retained mass >N/2, actual subgroup index <=Q/n, and depth<D*. At termination check all nontrivial restricted characters' literal two-fiber dispersion Delta*D*>=N. All comparisons exact, no high-order floating Fejer checks claimed. Here D* is the least D with 2^D N>2Q; choose a majority fiber when 2D times the removed labels is <N. Proof above covers arbitrary finite abelian groups with the specified ambient character bound.

## Cross-repository lenses

* [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) tracks mass at a named first-entry point rather than only a final bound. Applying F7 at every intermediate retained coset is the corresponding exact stopping certificate here; it does not prove ROOT or Collatz.
* [Chain-coarsened danger budgets](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) changes what is charged before summation, retaining actual chain multiplicity. The present charge is the index depth of an occupied ambient coset, not the full conductor's abstract logarithm.
* [Reverse-Markov gap locator](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) contrasts an expectation bound and an actual rare-event positivity criterion. Here the ambient Fourier bound supplies the latter through a pointwise coset mass estimate.
* In the current peer thread, Nemenyi's exact bounded dimension character-lattice decoder keeps the size of the *actual candidate relation bank* distinct from all possible representations. The same disciplined distinction explains why a huge |G| need not imply many pruning levels. Hadamard's recent pure cyclic CRT law also uses genuine multiway marks; an affine coset must be tested jointly, not by separate quotient coordinates.

Next step: can the least nontrivial phase order of the surviving coset improve the R² factor or can an exact-size target criterion handle the prescribed-core sidecar without a further analytic distribution input? This is a finite pruning theorem and conditional arithmetic improvement, not a new unconditional Carmichael-counting result or Collatz proof.
