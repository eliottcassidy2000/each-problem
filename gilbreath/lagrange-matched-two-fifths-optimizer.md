# Matching the two corrections: the optimizing signed budget is asymptotic to C q^(2/5)

Use the [sharp leading constant and localization theorem](https://github.com/eliottcassidy2000/each-problem/commit/987a70dcda58c7cdcdb556b69616f96da1d823f1). Among distinct nonzero nonopposite pairs of steps modulo a growing prime q, killed at zero, every maximizing pair after scaling and exchange is (h+1,−h) with

    h ~ C q^(2/5),    C=(A/(4B))^(2/5),
    A=−2ζ(1/2)/(3√π),    B=L(4−3L)/3,    L=log 3.

Moreover the optimal scaled gap is

    q(2−max ρ) = L + (5A/4) C^(−1/2) q^(−1/5) + o(q^(−1/5)).

Both constants are positive. This resolves an asymptotic optimization problem for the finite directed graph; no prime-word or Gilbreath conclusion follows. The issue is to combine the [integer-walk Green sum](https://github.com/eliottcassidy2000/each-problem/commit/093570017341cf47f8b7f554a441a2fe764f0166) with the critical lattice correction *uniformly*, not to add results from separate limits.

## 1. A quadrature estimate at the endpoint

Throughout let h→∞, h=o(√q), m=2h+1, D=π²m²/q. Write

    W(t)=2−2 exp(it/2) cos(mt/2),   f(t)=Re(1/W(t)).

The real part extends smoothly across zero with f(0)=(m²+1)/4 by Taylor expansion. Its integral mean is G_h/2−1/2 by the fixed-pair endpoint calculation in the linked theorem (drift one). Crucially,

    ∫_{−π}^π |f''(t)| dt = O(m⁴).

Here are bounds proving it. For 1/m≤|t|≤π we have |W|≥2|sin(t/2)|, |W'|=O(m), |W''|=O(m²). Integrate O(m²/t² + m²/|t|³). For m^(−2)≤|t|≤1/m, the real part gives |W|≫m² t², |W'|=O(m²|t|), |W''|=O(m²); the second derivative bound is O(1/(m²t⁴)). For |t|≤m^(−2) put x=m²t. The analytic functions m²W(x/m²)/x converge uniformly on |x|≤2 in the complex plane to −i+x/4, bounded away from zero there, and have value −i at zero. Thus the reciprocal minus i, divided by x, has uniformly bounded second derivative on |x|≤1 by Cauchy estimates. Taking real parts removes the pole i/x. So |f''|=O(m⁶) on this last interval. All three integrals have the asserted bound.

Periodic trapezoidal quadrature (integrate linear interpolation error on each mesh interval) therefore gives

    (1/q) Σ_{j≠0} f(2πj/q)
       = G_h/2 − 1/2 − D/(4π²) + O(D²+1/q).                    (1)

The omitted central sample is essential: it costs order D, not order 1/q.

## 2. Move the spectral parameter, subtracting before approximating

Use centered integer j and write w_j=qW(2πj/q), v_j=Dj²−2πi j. For c in a fixed compact neighborhood of L inside (0,2) let T_c(w)=1/(w−c)−1/w. With a joint error we have

    Σ_{0<|j|≤(q−1)/2} Re T_c(w_j) = Σ_{j∈Z, j≠0} Re T_c(v_j) + o(D+h^(−1/2)).     (2)

Both |w_j| and |w_j−c| are ≫|j| by distance to the phase line (and likewise for v_j). Thus both tails beyond K=floor(q/m^(3/2)) cost O(1/K)=o(D). Below K, Taylor expansion gives

    |w_j−v_j| ≪ j²/q + m²|j|³/q² + m⁴j⁴/q³.

For the difference of the T terms use c/[w(w−c)] and subtract the two factors one at a time. This costs O(|w_j−v_j|/|j|³). Summing gives

    O((1+log K)/q + m²K/q² + m⁴K²/q³).

The log term need not be o(D) for very slowly growing m. What is needed and proved uniformly is (2) **with remainder o(D+h^(−1/2))**: the last two terms are o(D), and (1+log q)/q=o(h^(−1/2)). This is why the two scales are kept in the error term.

At c=0 the model's nonzero base sum is

    Σ_{j≠0} Re(1/v_j) = Σ_{j≠0} D/(D²j²+4π²)
                       = (1/2)coth(2π²/D) − D/(4π²).

Subtract this sum from (1) and restore the shifted model via (2), including −1/c from j=0. The two D/(4π²) terms cancel. For the actual normalized resolvent F_q this yields

    F_q(c) = (G_h−3)/2 + F(c,D) + o(h^(−1/2)+D),
    F(c,D) = 1/2 + Σ_{j∈Z} Re 1/(Dj²−2πi j−c).

Everything here holds along **every** sequence h→∞, h=o(√q), uniformly in c as specified.

## 3. Coefficients and minimization

For clarity the Green coefficient can be derived without a uniform root expansion. For p=h/m and t=m[p log(2p)+(1−p) log(2(1−p))]=1/(2m)+O(m^(−3)), Stirling with relative error O(1/(mj)) gives

    G_h−1 = [2πmp(1−p)]^(−1/2) Σ_{j≥1} j^(−1/2) exp(−tj) + O(m^(−3/2)).

The sum equals √(π/t)+ζ(1/2)+o(1): subtract the integral on each preceding unit interval, using an integrable bound at zero and O(j^(−3/2)) for j≥2 uniformly in t (use tx exp(−tx) bounded). At t=0 the sum of differences is the negative constant lim(Σ_{j≤n}1/√j − 2√n). Hence G_h=3+ζ(1/2)/√(πh)+o(h^(−1/2)).

By the leading theorem's coth formula, v=√(1−cD/π²), g_c(u)=1/(exp(2c/u)−1),

    F(c,D) = 1/2 − [g_c(1+v)−g_c(1−v)]/v.

The g_c(1−v) term is exponentially small. At (L,0) the value is zero, the c derivative is 3/4, and the D derivative is −L(4−3L)/(16π²), since g_L(2)=1/2, g'_L(2)=3L/8. The leading theorem already gives c_q=q(2−ρ)→L on this window. Substituting c_q and using F_q(c_q)=0, first absorb o(|c_q−L|) against the positive c derivative, then divide to obtain

    c_q = L + A h^(−1/2) + B h²/q + o(h^(−1/2)+h²/q).

Finally the leading theorem puts every optimizing sequence in this window. Testing the nearest integer to C q^(2/5) costs O(q^(−1/5)) above L. Positivity of both coefficients and the joint remainder force h/q^(2/5) bounded above and away from zero for any optimizer. Every subsequential limit must minimize A/√x + Bx², whose unique minimizer is C. Substitution gives the claimed value. No finite-prime uniqueness is presumed.
