# S277 — finite skew moment recovery for transitive-inflation aggregates

Source [S277 family compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/families/PROOF.md). The aggregate is multinomial-weighted over named transitive module assignments, not A000568 or the set of individual path counts.

Let A be the adjacency of a q-vertex tournament, S=A-A^T, and e the all-ones column. The source rational run series is R(u)=1+u e^T(I-uA)^(-1)e; the aggregate EGF is R(exp(t)-1).

**Exact skew compression.** Set t=u/(2+u), z=t^2, and
G(z)=e^T(I+z S^TS)^(-1)e. Then

    F(u) = e^T(I-uA)^(-1)e
         = (1-t) G(t^2)/(1-t G(t^2)).

Proof: A=(ee^T-I+S)/2. Factor I-uA=(1+u/2)(I-tS-t ee^T), and apply the rank-one inverse formula. Skew symmetry makes e^T(I-tS)^(-1)e=e^T(I-t^2 S^2)^(-1)e: the odd part vanishes. The identity is rational and holds as a formal series at zero. Conversely G=F/(1-t+tF) with u=2t/(1-t). Thus aggregate equality is equivalent to equality of the positive spectral measure of S^TS at e. The raw adjacency eigenvalues alone are not used.

**Finite read budget.** Write G(z)=sum_{x>=0} w_x/(1+xz), where w_x=||P_x e||^2>0 and x ranges only over visible eigenvalues. Nonzero eigenvalues of S^TS occur in real two-dimensional skew pairs. For q=2m, S is invertible: modulo 2 it is J-I, invertible in even dimension. Thus the visible measure has at most m nonzero atoms. For q=2m+1 its rank is exactly q-1 (same mod-2 argument on any principal even minor, and odd skew determinant zero). The kernel has a primitive integral vector with all coordinates odd (mod-2 kernel is spanned by e); its dot product with e is odd, so the zero atom is present. At most m positive atoms are visible. Two such measures therefore have combined support at most q, even in odd dimension because zero is shared. Equality of the first q moments (orders 0 through q-1) forces equality of measures by the ordinary Vandermonde determinant on their union. The skew moments are recovered from F using the inverse formula, up to degree 2q-2 in t. Since R=1+uF, the aggregate coefficients B_0,...,B_(2q-1) determine them (substitute u=exp(t)-1 or invert that formal change of variable). Consequently at a fixed order, equality of aggregate coefficients through 2q-1 implies equality forever. This is a sufficient finite test, not a claim of optimality on physical tournaments.

**Real regularity gap, not a coefficientwise claim.** For 0<u<2/(q-1) (q>1), t q<1 and all inverses above are valid since rho(A)<= (q-1)/2: for a real nonnegative Perron vector v, v^TAv=((e^Tv)^2-||v||^2)/2 <= (q-1)||v||^2/2. Let D=||Se||^2=sum_i(2d_i-q+1)^2. The difference between the formal regular comparator F_reg=q/(1-u(q-1)/2) and F is exactly

    F_reg-F = (1-t)(q-G)/( (1-tq)(1-tG) ),
    q-G=sum_x w_x t^2 x/(1+t^2 x).

Hence F<=F_reg with equality precisely when Se=0, i.e. regularity. If q odd, regular tournaments attain the envelope; otherwise the envelope is formal and strict. The computable bounds

    t^2 D/(1+t^2 q(q-1)/2) <= q-G <= q t^2(D/q)/(1+t^2 D/q)

follow from ||S||_F^2=q(q-1), pairing of nonzero singular values, and Jensen for x/(1+t^2x). These bounds use only the degree variance. Higher moments refine the same Stieltjes measure, not a guessed signed exponential correction. No inference about individual coefficientwise domination or optimal Chan–Pak witness order is made.

Old roots: S197 path-polynomial Stieltjes vacua, S270 marked-spine Newton matrix, and the arithmetic tensor-geometry det/permanent distinction. The new point for S277 is the exact positive spectral measure and 2q-1 aggregate equality fence: arbitrary rational transfer matrices would not give this finite physical port interpretation. It complements the recent orthogonal-skew conjugacy test of adjacency spectra but the measure here is only the e-visible compression and does not determine a tournament.
