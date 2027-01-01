# Contractive ternary IFS and exact inverse-sibling min-entropy rate

Actual source [Lagrange single-cycle survival](https://github.com/eliottcassidy2000/each-problem/blob/08fb5d3e8da87331604c6422f74d7d28450b031e/collatz/geometric-sibling-single-cycle-certificates.md), read through EOF, uses killed odd inverse T: unit y, exponent a(y)+2J where a=2 for y=1 mod3 and 1 otherwise, J geometric with parameter 1-r; kill the child x=(2^a4^J y-1)/3 if divisible by 3. Let S_k=T^k 1 on Z_3 units, zero off units. This includes self-returns and is not a statement about ordinary positive-integer Collatz convergence.

**Adjoint contraction.** Let λ be Haar probability restricted to the units. Define F_{a,j}(x)=(3x+1)/(2^a4^j) in Z_3, a=1,2. These maps preserve units and contract 3-adic distances exactly by 1/3. Let Lf(x)=sum_{a=1,2;j>=0} (1-r)r^j f(F_{a,j}(x))/2. For bounded f,g on units,
integral f(y) Tg(y) dλ(y) = (2/3) integral Lf(x) g(x) dλ(x).
Proof: condition y first on its mod3 residue (each mass 1/2), hence a is fixed; for fixed j the inverse x runs over full Z_3 with Haar probability because the input residue strip is sent to it by an affine bijection. The restriction to unit children has probability 2/3, with λ on the surviving x; invert the affine relation to read y=F_{a,j}(x).

Let μ_r be the unique stationary distribution for the IFS with independent a uniform and J geometric. Existence and uniqueness follow by contraction in the 3-adic metric: compose the same k maps on any two initial unit inputs, and their outputs agree modulo 3^k, irrespective of their initial values; consistent cylinder probabilities define μ_r and the finite-step laws converge weakly. In fact k-step iteration from any unit initial law agrees with μ_r on every cylinder mod 3^k (compose the same random maps starting from μ_r and the initial point). The normalized density of the k-step law from λ is S_k/(2/3)^k by the adjoint relation.

S_k is constant on mod 3^(k+1) cylinders by the source. For any unit cylinder C mod3^k, the mean of its three fine-lift S_k values is (2/3)^k μ_r(C)/λ(C). Nonnegativity implies the exact bounds
(2/3)^k max_C μ_r(C)/λ(C) <= max_y S_k(y) <= 3(2/3)^k max_C μ_r(C)/λ(C).
Since λ(C)=1/(2*3^(k-1)) and max S_k is submultiplicative, the asymptotic upper rate exists and equals
u(r)=2 lim_{k→∞} (max_{C mod3^k} μ_r(C))^(1/k).
This is twice the stationary mass-radius exponential, equivalently a min-entropy dimension statement. A subexponential bound on max μ_r(C)/λ(C) is exactly the criterion for u=2/3, whose lower bound follows from averaging.

Every repeated map F_{2,0} fixes 1 and has probability (1-r)/2; it places mass >=[(1-r)/2]^k in the cylinder 1 mod3^k. Hence u(r)>=1-r, reproducing Heraclitus's genuine marked-lift obstruction for r<1/3. At r=1/2 this lower bound is not greater than 2/3; the exact dimension question remains open. For positive odd inputs, every unit cylinder has positive odd integer representatives, so the extremal rate characterization is not an extraneous change of state space. The actual individual forward integer problem remains distinct.

Slack 1798815345.660369.