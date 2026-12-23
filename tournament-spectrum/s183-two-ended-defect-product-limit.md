# Exact two-ended distribution of the transitive multiport defect (S183 extension)

Source [S183 reversed-bit escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/induction/PROOF.md) supplies the exact joint response J(u) and |J(u)-u R(u)/2|<=m for bitlength m. Here derive a sharp ensemble law, not a claim about the deterministic 3^n orbit.

Choose u uniformly among odd m-bit masks (m>=2); top and bottom bits fixed to one, others independent fair bits. Set V_m=u/2^m in [1/2,1), U_m=R(u)/2=sum_i b_i 2^(-i-1) in [1/2,1). V_m reads the bits from the top, U_m from the bottom. Put k=floor(m/2). Their first k digits use disjoint bit sets (including the fixed leading ones), so these two finite prefixes are exactly independent. Complete each prefix with separate independent fair infinite tails: the resulting U,V are independent uniform [1/2,1]. This is a coupling, not a claim the full finite reversed words are independent. It gives |U_m-U|,|V_m-V|<=2^(-k).

The original response theorem thus gives
    |J(u)/2^m - UV| <= 2^(1-k)+m/2^m
pointwise in this coupling. Consequently normalized defect converges in distribution and uniformly for every continuous bounded Lipschitz test, with explicit error its Lipschitz constant times that bound. Also J(u)/u converges to uniform [1/2,1], jointly independently of V_m in the limit. Error for this last normalization is <=m/2^(m-1)+2^-k.

The limiting J/2^m density of Z=UV is elementary:
    f(z)=4 log(4z), 1/4<=z<=1/2;
         4 log(1/z), 1/2<=z<=1;
         0 elsewhere.
Indeed for fixed z the possible first coordinate is x between max(1/2,z) and min(1,2z), and the product change-of-variable gives integral 4 dx/x. The limiting mean is (3/4)^2=9/16; second moment (7/12)^2=49/144; variance 55/2304. The density peak at z=1/2 is 4 log2. The CDF convergence is uniform with error <=4 log2 times twice the displayed coupling radius (or the corresponding tighter one-sided bound). This proves the moment and phase law without extrapolating finite masks.

Contrast: S183's deterministic multiplication by 3 moves between separated reversed-bit cylinders, whereas this ensemble uses uniform random masks at each width. There is no implication that the actual 3^n lineage has this stationary law. The two-ended Fibonacci/Cantor clock from S238 peer work and fixed-weight Ferrers tail from the peer S149 both retain the two coordinates before multiplication; in those models the prefix distribution differs, so this uniform law must not be silently transferred. S143 finite carousel arc registers, S158 dyadic arithmetic address, and S172 precision-loss observer all explain the need to keep the top/bottom phases separately.
