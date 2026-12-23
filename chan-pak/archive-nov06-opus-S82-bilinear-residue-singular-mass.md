# Nov 6 opus S82: residue-resolved leading mass of the two-one-apex join

Source [THM-4885 representation mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4885-one-apex-join-representation-mass-pi2-over-12.md), [dated 2^35 run](https://github.com/eliottcassidy2000/math/commit/c940db05a44f878337083945e0a9433b6a21fcf5), and [quantitative residue capacity](https://github.com/eliottcassidy2000/each-problem/commit/ccf0f6f4d7ee022fd3dddb9ca934fa18f1636f27).

H(u,v)=(1+u)(1+v)+g(u)g(v)−e(u)e(v), with g(0)=1, g(2w+1)=g(w), g(2w)=g(w)+w+(w mod2), e(u)=1−(u mod2), is the inherited physical one-arc join count. We count representations u≤v, not distinct values. The old total main coefficient is π²/24. This note gives its decomposition into every fixed odd-modulus residue, with a nondecaying singular class bias.

## 1. Exact local factor

For uniform independent vectors A,B in (Z/M)^2, let K_M(c)=P(A·B=c mod M). For M=p^a let v=min(v_p(c),a), with v=a at zero. Then

    K_(p^a)(c)=p^(-a)(1−p^(-2)) Σ_(j=0)^(min(v,a−1)) p^(-j)
                 + [v=a] p^(-2a).

Proof: condition on j=min(v_p(A1),v_p(A2),a). The map B↦A·B has uniform image the multiples of p^j. At j<a that stratum has probability p^(-2j)(1−p^(-2)); hit probability is p^(j−a) if p^j|c. The all-zero vector costs p^(-2a). CRT multiplies these factors. In particular for an odd prime K_p(c)=1/p−1/p³+[c=0]/p².

## 2. Residue representation theorem

For fixed odd M, put R_c(X)=#{0≤u≤v:H(u,v)≤X,H(u,v)≡c mod M}. Define

    I=∫_0^1∫_0^1 (1+xy)^(-1) dx dy = π²/12,
    J=∫_(1/2)^1∫_(1/2)^1 (1+xy)^(-1) dx dy.

Then

    R_c(X) = (X ln X)/2 [(I−J) K_M(c) + J K_M(c+1)] + O_M(X).

For an odd prime p, the limiting proportion is exactly

    1/p−1/p³ + (1−J/I)[c=0]/p² + (J/I)[c=−1]/p².

Thus there are two different exceptional residue classes; the other p−2 classes have equal asymptotic weight. This is not a bias among distinct represented integers or a statement about primes.

### Joint digit law
Writing p0(u)=u mod2 and Q as in the S13 tail identity, g(u)=1+u−p0(u)−Q(u): g and Q accumulate complementary binary-position contributions floor(u/2^(j+1))+bit_(j+1)(u), whose total is u−p0(u). The effective cylinder result therefore gives independent uniform (1+u,g(u)) modulo M after a sufficiently long unprescribed middle in any fixed endpoint cylinder. The parity e(u) is fixed by its last bit. Also

    t_u=g(u)/(1+u)=1−reverse_fraction(u)+O(log(2+u)/(1+u)).

Hence t_u lies asymptotically uniformly in J_1=[1/2,1] when e=1 and J_0=[0,1/2] when e=0, independently of the joint residues. More precisely for any fixed bounded Lipschitz weight in t, each residue pair/e condition has sum over u≤Y equal to Y times the uniform-residue, half-interval weighted integral plus O_M(Y^(1−δ)) for some δ>0. Partition by leading/trailing lengths proportional to log Y, approximate t by trailing bits, keep complete cylinders wholly within Y, charge the endpoint boundary O(Y2^(-L)+2^L), and apply the previous quantitative middle mixing. The O(log u/(1+u)) term sums O(log²Y). Constants depend on the Lipschitz norm; below all weights have uniformly bounded norms.

### Hyperbola argument with a uniform inner estimate
Put x=1+u. Every pair u≤v has x≤sqrt(X+1) since H≥(1+u)(1+v)−1. First count v≥0, dropping v<u at total O(X) cost. Let Y=X/x. The cutoff is

    1+v+t_u g(v)−(e(u)/x)e(v) ≤ Y.

Ratios t_u and e(u)/x lie in [0,1]. For each e(v)=b the slope is 1+t_u t_v. Since it is bounded away from zero uniformly, the same fixed-endpoint cylinder and cutoff-boundary proof gives inner main term

    Y ∫_(J_b) (1+t_u z)^(-1) dz · P_B(A_u·B=c+e(u)b),

with A_u=(1+u,g(u)) mod M, B uniform in (Z/M)^2. The error is O_M(Y^(1−δ)) for some fixed δ>0 independent of u and A_u: linearization of g(v)/(1+v) by low bits contributes O(log Y+Y2^(-L)) to height, and slope≥1; complete cylinders use the uniform joint residue law. Summing over x≤sqrt(X+1) bounds total error by O_M(X^(1−δ/2)).

Now average the u factor with harmonic weight 1/x. The above quantitative joint digit law and partial summation give, for every parity/residue condition and its bounded Lipschitz weight, a harmonic sum through sqrt X equal to the uniform-residue/half-interval integral times (ln X)/2 plus O_M(1): the sum of error O(Y^(1−δ)) divided by Y² is convergent. Average over A_u and B: dot-product probability is K_M(c+e(u)e(v)). The real integral over the even-even rectangle is J and the complementary union is I−J. This proves the formula with O_M(X) error including the removed lower hyperbola boundary. The modulus remains fixed.

## 3. Controls and mod-3/7 predictions

The alternating series J=Σ_(j≥1) (-1)^(j−1)(1−2^(-j))²/j² gives J≈0.1615389173 and I≈0.8224670334. Limiting mod3 representation proportions are .38558432 at0, .29629630 at1, .31811938 at2. For mod7 they are .15634153 at0, .14395001 at6, .13994169 at each of residues1..5. These are finite-mass predictions, not Poisson collision assumptions.

Independent direct scalar enumeration through X=2^22 gives25,301,482 unordered representations and mod3 counts (10,256,920;7,146,019;7,898,543); mod7 counts (4,082,109;3,596,745;3,481,231;3,443,844;3,563,423;3,409,970;3,724,160). Earlier X=2^16,2^18,2^20 were also tallied. Finite differences remain compatible with O(1/log X) relative corrections but are not proof of the leading law. Reproduce using the exact recurrence g and loops u≤v, (u+1)(v+1)≤X+1, count only H≤X.

## Crosswalk
- [Context-adaptive Golomb-Rice (March25 S31)](https://github.com/eliottcassidy2000/math/commit/ca2504b29812f3d8f001503dbd8c0c2c6211eee4): condition on the actual parity half and local residue vector instead of imposing one uniform marginal. The half-rectangle J is the exact context weight.
- [Equidistribution band and Farey bridge (July1 S9)](https://github.com/eliottcassidy2000/math/commit/b263221ee37bc63f50761e0148e3530ab7095157): couple geometric integrals with modular distribution, here an exact positive hyperbola integral and modular digit mixing.
- [Kendall–Wei joint tower (July16 S32)](https://github.com/eliottcassidy2000/math/commit/5cfc913a8d76f843e2384bc1e43960138fb892fa): joint invariants resolve degeneracies invisible to individual marginals. The singular zero vector in the dot-product kernel is essential.
- [Gauss square-sum four-cycle asymptotic](https://app.slack.com/archives/C0CR5PHT4LR/p1798067265862299): both integrals gain a logarithmic scale and exact parity-sector weights from a multiplicative seam. Our I and J are physical join mass, not square-sum cycles.

Next: quantify the second-order residue constant, and use this exact local kernel as the baseline for collision/coverage statistics instead of treating all residues as identical. No unconditional Chan–Pak threshold is established.
