# Logarithmic frequency escape and a subexponential normalized-residue bank for confined Collatz orbits

2026-12-25. Extends [the growing modular bank](https://github.com/eliottcassidy2000/each-problem/commit/11cb20e84777086d6d72691396a0bf2c52012fa0), [canonical adelic occupation](https://github.com/eliottcassidy2000/each-problem/commit/abf3a1a21363313c5ad8140c5c2de6355776482f), and complements [Euler's one-mark CRT converse](https://app.slack.com/archives/C0CR5PHT4LR/p1798163783424819).

**Theorem.** Fix 3<C<9. The mixing macroblock length for the uniform legal-word residue transport modulo m coprime to 6 improves from O_C(m^2 log m) to O_C(log^2(2m)). This holds for every modulus, not merely primes, and every starting phase/residue.

Consequently the total-variation physical window bound in the earlier note sharpens to
    #bad <= O_(C,B)(L m) 2^(E L+O_(C,B)(R_beta(L))+K m)
                            exp(-c_(C,B,eps) L/log^2(2m)).
Here B is a fixed K-label finite phase/height/local-parity record, E the exact population exponent, L=floor(log_2 X), and R_beta(L) the greedy convergent-block discrepancy count. In particular in the small-deficit polylog regime a near-maximal actual path must be simultaneously uniform in joint total variation for all coprime moduli m<=L^(1-eps), for any fixed eps>0.

If only INTERVAL discrepancy of the normalized residue y mod m (still conditional on the fixed bins B) is required, the factor 2^(Km) is replaced by O_B(m^2). The resulting bound permits simultaneous interval uniformity for *subexponentially larger moduli*, up to exp(L^(1/3-eps)) in that same small-deficit regime. This does not give total variation at these huge moduli, or independence across the full product of the bank.

## 1. Track the exact phase of the swap character through neighboring runs

The unit-portal proof chooses one two-step actual parity swap 01 versus 10 inside each complete flexible run, with all other sheet bits zero. Let its position (first original step) be j_i, and K_i the cumulative baseline odd count through the end of that two-step pair. Consecutive chosen positions have positive gaps
    1<=d_i=j_(i+1)-j_i<=D_C,
because flexible runs and forced stretches between them are uniformly bounded. Also
    1<=k_i=K_(i+1)-K_i<=d_i:
the pairs do not overlap, and the second pair contains one base odd step. These bounds are uniform under the tiny actual width enlargement used for window counting.

Fix ANY nonzero character index xi mod m on the OUTPUT of a chain of complete run blocks. All blocks have fixed total slope 3^k/2^l regardless of the legal word in that block. Thus the characteristic product has one factor for each independent block. Track the character argument associated with the difference between the chosen two legal alternatives in block i, including the deterministic slope of every later block. Up to sign it is
    w_i = xi * 3^(K_total-K_i) * 2^(j_i-L_total)  (mod m).
Indeed the pair's affine output difference is 1/4 in magnitude; multiplying by the deterministic suffix slope gives exactly that expression. It follows that the nonzero arguments satisfy
    3^k_i w_(i+1) = 2^d_i w_i  (mod m).
This is not an independent walk on character states. The exponent k_i grows by at least one at each portal, and d_i,k_i are BOUNDED. The sign of each portal difference is irrelevant because only the absolute Fourier factor is used.

## 2. Elementary integer escape from a small character band

Write r_i for the centered representative of w_i in [-m/2,m/2]. Choose
    c0 = 1/[4(2^D_C+3^D_C)].
Suppose a stretch of consecutive arguments all satisfies |r_i|<=c0 m. For any two neighboring positions in the stretch, the exact congruence above lifts to an equality of ordinary signed integers:
    3^k_i r_(i+1) = 2^d_i r_i.
Both sides together have difference of magnitude <m by the choice of c0, so there is no modular wrap. Iterating over s transitions gives
    3^(sum k_i) r_end = 2^(sum d_i) r_start.
Since 2 and 3 are coprime, 3^s divides the nonzero integer r_start. But |r_start|<=c0 m<m. Therefore s<log_3 m. In every stretch of at most ceil(log_3 m)+2 chosen portals, some argument lies outside the small character band.

At such a portal the two particular block alternatives each have probability >=p_C and their character arguments differ in angle by 2pi r_i/m. The modulus of that factor is at most
    lambda_* = 1-2p_C(1-cos(pi c0)) < 1,
a fixed constant independent of m. The other factors cost at most one. Thus after s complete run blocks every nonzero output Fourier coefficient is bounded by
    lambda_*^floor(s/(ceil(log_3 m)+2)).
The complete-run count is proportional to chronological time uniformly at fixed C because the run gaps are bounded. This proves a uniform total-variation mixing bound
    TV <= (m-1)/2 * exp(-c_C s/log(2m))
up to a fixed multiplicative constant. After O_C(log^2(2m)) complete blocks it is <=1/8. This is the claimed mixing macroblock length. The proof does not depend on the multiplicative order of 2 or 3, or on the modulus being prime. A nonprimitive character still has nonzero argument because all multipliers are units.

## 3. Quantitative physical consequence

Repeat the bounded-increment macroblock argument of the previous note with R=ceil(A_C log^2(2m)). Every macroblock transition contracts residue distributions in TV by at most 1/4; its total bounded reward is O_C(R). The conditional expectation of a reward in a later macroblock decays geometrically when its incoming residue is changed. The Doob martingale of the whole reward thus has squared increment sum O_C(L R) and, for every fixed eps>0,
    Pr(deviation >= eps L) <= 2 exp(-c_C,eps L/log^2(2m))
as long as the macroblock length is sufficiently small compared with L. Fixed bounded local pattern and phase-bin records cost constants as before, and the mean of a centered residue-vs-uniform reward differs by O(R) from zero under an arbitrary initial residue. The same raw physical word upper bound 2^(E L+O_C(R_beta(L))) applies: it is independent of m and already accounts for the widened chart, all O(L) wall cells and actual parity cylinder representatives.

For total variation on B x Z/m, use all subsets S and centered test 1[(b,r) in S]-|S_b|/m. There are 2^(K m) subsets, m initial residues, and O(L) phase cells. The indicated physical count follows.

For interval discrepancy, for each b in B and each contiguous interval J in Z/m use
    1[b_j=b] * (1[r_j in J] - |J|/m).
There are at most K*m*(m+1) such tests (including wraparound intervals at constant extra factor). This family measures the strongest discrepancy of each named local height/parity bin against every residue interval, not merely fixed Fourier frequencies. Union bound now replaces 2^(K m) by O_B(m^2). The same centered-reward proof handles it because uniform modulo m makes the conditional reward mean zero exactly.

## 4. Simultaneous growing banks on a single actual path

Let H be its duration and D_X=max(0,E L-log_2 H). For a maximum modulus M(X), near-maximal occupancy implies simultaneous total-variation independence for all m<=M coprime to 6 under
    (D_X+R_beta(L)+M+log L) log^2(2M) = o(L).
Indeed the union over the at most M moduli and physical phase cells costs only logarithmic additional factors, and bad window counts divided by H tend to zero. Average overlapping windows as in the former proof.

For the INTERVAL discrepancy instead the quantitative condition is
    (D_X+R_beta(L)+log M+log L) log^2(2M)=o(L).
This gives simultaneous interval uniformity of the residues (relative to the discrete uniform law and the observed local-bin marginal), over all m<=M, on every fixed macroscopic subwindow. In the small-deficit regime D_X+R_beta(L)=O(log^A L) for fixed A, total variation allows M=L^(1-eps) and interval discrepancy allows M=exp(L^(1/3-eps)), for any fixed positive eps in the respective ranges. These are conditional quantitative consequences, not claims that actual near-maximal H always has that small a deficit.

Euler's CRT converse permits any ONE marked target residue even for moduli much larger than this bank, at a cost of log_2 m steps. That does not conflict: our result concerns simultaneous typical occupancy over a whole single near-maximal physical orbit, and the entropy loss for deviating from it. Neither result establishes a contradiction or a new universal duration exponent yet.

Three archive lenses:
- [Rigidity threshold and residue versus actual value](https://github.com/eliottcassidy2000/math/commit/9b21f8bfe6520468156e31df5d59b6940031008c) suggests using the finite budget where a residue relation becomes an integer rigidity; here a too-small character band must lift to equality.
- [Coordinate resurrection sheaf](https://github.com/eliottcassidy2000/math/commit/9890d851b1552ca917bf58dc1fc55644d40b00fb) keeps the named missing coordinate; the character argument is advanced by a literal suffix multiplier rather than averaged out.
- [Prime/composite tight-locus split](https://github.com/eliottcassidy2000/math/commit/7ac7f3f232f19ff2f7654ead778eab09eb249387) distinguishes unit and nonunit issues; using nonzero signed integer lifts avoids any assumption that all nonzero character indices are units.

Ordinary Collatz remains open.
