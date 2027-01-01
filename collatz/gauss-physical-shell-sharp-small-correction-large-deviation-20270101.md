# Sharp physical dyadic-shell small-correction law

2027-01-01 Gauss. **Unconditional finite-horizon asymptotic**, complement to Heraclitus's Principia valuation bank, Euclid's shared affine budget, Hadamard's departure deadlines and Parmenides's physical meet-in-middle count. Derived from the shortcut recurrence, not a new Lean replay or universal Collatz descent.

Let T(n)=n/2 on even n and (3n+1)/2 on odd n. For L steps, I_h in {0,1} are parity bits indexed 1,...,L; K_h=sum_(i<=h) I_i. Set X_h=h log 2-K_h log 3 and
B_L=(1/2) sum_(h odd-departure) exp(X_h).
The exact affine identity is T^L(n)=(3^K_L/2^L)(n+B_L); the total odd log correction C_L=log(1+B_L/n). On the physical shell n in [2^L,2^(L+1)), the parity map is an exact bijection to all L-bit words (standard induction using the odd multiplier modulo 2^L). Thus all uniform-word calculations below are actual shell counts; no stochastic assumption on a fixed infinite orbit.

## Sharp rare-event density

Put alpha_c=(log_2 3)/2. Fix alpha_c<alpha<1, p=alpha/log_2 3 and beta=(1-alpha)log 2>0. Then for uniform n in the shell,
Pr{C_L(n)<= log(1+2^(-alpha L))} = Theta_alpha(L^(-1/2) exp(-L D(p||1/2))),
where D(p||1/2)=p log(2p)+(1-p)log(2(1-p)). Constants depend on the fixed alpha. In particular the exponent cannot be improved by a different parity/departure certificate working on this same event. This is not a statement about L much longer than the log-height clock.

The event contains every word with B_L<=exp(beta L) and is contained in B_L<=2 exp(beta L). We prove the same sharp order at either word cutoff, more generally B_L<=c exp(beta L) for fixed c>0.

### Upper bound: last odd plus exponential tilt

If the last odd occurs at h, B_L >= exp(X_h)/2, so X_h <= beta L+log(2c) = v. Pay probability 2^(-(L-h)) for trailing zeros. Let s=log(p/(1-p))/log 3>0 and q_s=(1+3^s)/2^(1+s)>1/2. Under Bernoulli(p) at h, the likelihood ratio to fair bits is q_s^h exp(s X_h). Hence
Pr_fair(X_h<=v) <= q_s^h exp(sv) min(1,C_s,p /sqrt(h)).
Indeed after extracting exp(sv), the remaining tilted sum over lattice X_h<=v is bounded by the maximum Bin(h,p) atom O_p(h^(-1/2)) times a convergent geometric series with ratio 3^(-s). The trivial 1 bound also holds.

Summing over last odd h (drop the condition I_h=1 for an upper bound) and adding 2^-L for the all-even word yields the claimed upper estimate. To see it explicitly, for h>=L/2 sum (1/(2q_s))^(L-h) with the L^-1/2 factor; h<L/2 has an exponentially small geometric tail without that factor. Since exp(s beta) q_s=exp(-D(p||1/2)), the rate and polynomial factor are as stated.

A useful simpler all-L bound for any s>0, q_s>1/2 and K>0 is
Pr(B_L<=K) <= 2^-L + K^s [3^s/(2q_s-1)] q_s^L.
This follows from E[B_L^-s; at least one odd] <= 3^s q_s^L/(2q_s-1), by summing last-odd conditional probabilities exactly.

### Lower bound: physical reversed bridge

Choose a=ceil(pL)+J, with J a sufficiently large fixed nonnegative integer. On the uniform bank of words with a odd letters, X_L<= beta L-J log 3. Let R_j=X_L-X_(L-j) be the reversed sums. Since beta>0, choose 0<u<=1 small so 2^-u(1-p+p3^u)<1. For large L the same expression at a/L is <= some eta<1. Under the fixed-count bank the reverse letters are sampled without replacement. Maclaurin's elementary symmetric mean inequality, applied to the list of L positive numbers 2^-u or (3/2)^u, gives E exp(-u R_j) <= eta^j. (For completeness, the symmetric means bound follows by averaging unequal coordinates in the positive list: the elementary symmetric sum of order j increases at fixed total, as the coordinate product increases while all other terms stay fixed.) Thus
E[(sum_(j=0)^(L-1) exp(-R_j))^u] <= 1/(1-eta)
by subadditivity of u-th powers. A fixed constant M=M_alpha with sufficiently large M^u gives probability at least 1/2 that this sum is <=M. On these actual words B_L<=exp(X_L) M/2. Choose J so 3^(-J) M/2<=c. The choice of u, eta can be made using p first; increasing J by any fixed amount does not affect the eventual uniform bound for large L. At least half the words on this exact weight level therefore meet our cutoff. Stirling at a=pL+O(1) gives binom(L,a)/2^L=Theta_alpha(L^-1/2 exp(-LD(p||1/2))). This matches the upper bound, without a spurious 1/L loss from counting just one rotated representative.

## Typical regime and critical window

At fair p=1/2, X_L has positive drift. The same reversed-sum fractional moment argument now uses independent bits, giving the upper bound log B_L-X_L=O_p(1). The last odd gives the matching lower bound, since the trailing-even run has geometric tail; the all-even atom tends to zero. Consequently log B_L=X_L+O_p(1), and on the physical shell log n=L log2+O(1), B_L/n→0 in probability. As log(1+B_L/n) is asymptotic to B_L/n there, we get
log C_L= -K_L log3+O_p(1).
Interpret log 0 as -infinity on the vanishing all-even atom. The binomial CLT yields
(log C_L + L log3/2)/(sqrt(L) log3/2) -> N(0,1).
Hence for alpha<alpha_c the small-correction event above has probability approaching one; at alpha_c+z/sqrt(L) its probability approaches Phi(-2 z/log_2 3). No independence between the start height and parity bits is asserted; log n's difference from L log2 is bounded deterministically.

## The 7/4 clock

On the heptagon ratio four odd bits per seven steps, p=4/7, alpha=(4/7)log_2 3=0.9056928575549463 and D=0.010239075859473645. Thus at that exact correction scale the physical shell fraction is Theta(L^-1/2 * 2^(-0.01477186396574853 L)). The fraction tends to zero, but its exponent is small: even this sharp result does not pay a fixed exceptional seed or imply delta_1=1. It concerns initial horizon L on size 2^L, not arbitrary stopping time and not the rooted component.

## Archive lenses
- [Pseudo-doubling logarithmic bridge](https://github.com/eliottcassidy2000/math/blob/7fc2217dfcb5061613828b00701f63039d3ef879/05-knowledge/results/pseudo_doubling_s141.out) motivates passing from the affine multiplier to the marked sum, not dropping its carry.
- [Perspective source slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md) distinguishes the exact observer slice from an uncontrolled complement; here the last departure is an exact slice.
- [Exact progression folds](https://github.com/eliottcassidy2000/math/blob/0baba769757cec940c861d932f0c8b1ac1954012/research/gilbreath-exact-extreme-folds-linear-residue-piece-budget.md) keeps physical pieces/progressions rather than filling holes; the full dyadic shell is necessary for exact parity-word counting.
- [Same-address budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) keeps physical residues and bounded horizon together.
