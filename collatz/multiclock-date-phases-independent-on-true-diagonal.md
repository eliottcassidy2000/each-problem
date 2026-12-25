# Distinct Collatz date clocks have independent Haar phases on a common central window

Use [Plasma's conditional-start and clock-separation formulas](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex#L529-L623). For distinct coprime nonnegative pairs (a_i,b_i), use integers r_i,s_i with a_i r_i+b_i s_i=1. In standard unit-circle coordinates the i-th date phase advances by
```
alpha_i = (r_i-(log_2 3-1)s_i)/(b_i+a_i(log_2 3-1)).
```
Then 1,alpha_1,...,alpha_k are linearly independent over Q. Consequently along one and the same date index, even in any fixed residue class, the full phase vector tends to product Haar on any growing consecutive block, uniformly in the initial phases. For a bounded central window, the rescaled date and all these phases converge jointly to the product of the uniform time in that window and Haar phases; bounded continuous time weights can replace that uniform time by the corresponding weighted law.

## Rational functions and a distinct pole per clock

Set T=log_2 3-1. It is irrational by unique factorization. If it were algebraic irrational then the Gelfond–Schneider theorem applied to 2^T would contradict 2^T=3/2, so T is transcendental.

As a rational function of t, the advance for a>0 equals
```
-s/a + 1/[a(b+a*t)].
```
The pole -b/a is distinct for each of the positive-a coprime pairs and its residue is nonzero. The only pair with a=0 is (0,1); its function is r-t and therefore contributes a nonzero linear term. A rational linear relation including 1, after clearing denominators, would give a polynomial vanishing at T and thus a rational-function identity. Each pole forces its own coefficient to vanish; the linear term, then the constant, account for the rest. Weyl's criterion now applies, with geometric-series bounds independent of starting phase also on fixed progressions. First use indicator time intervals and then approximate continuous time tests to obtain the product with time. This is qualitative; transcendence does not supply an effective uniform discrepancy rate here.

## Consequence for clock cancellation

On a fixed compact central time interval I for a common center A, the source normalized signed date count is
```
S_X(N) = sum_i E_i(t_N) H_i(omega_i*N-v_0) + o(1),
  t_N=(N-A v_0)/sqrt(v_0).
```
The sum is over the distinct retained clocks with that center. Clocks with other centers are negligible by the source uniform asymptotic. Thus over dates in any fixed progression inside this window the whole empirical law tends to
```
sum_i E_i(T_I) H_i(P_i U_i),
```
where T_I is uniform on I and the U_i are independent uniform phases independent of T_I. In particular the conditional variance given T_I is the exact sum of E_i(T_I)^2 Var(H_i(P_i U_i)); nonconstant profiles are guaranteed by the source disjoint-branch lemma. Hence a nontrivial retained clock gives a nondegenerate limit on every such interval, strengthening the source's positive-proportion noncancellation with a full limiting law (not an effective finite-sample bound). Independence here refers to empirical phases across clocks, not independent first-visit events for a fixed integer.

The contrast with the [rapidity counting correction](https://github.com/eliottcassidy2000/each-problem/commit/13a92c06b86629921831c611bfab96fd9e9f4807) matters: these phases really are affine rotations in the date, unlike fractional logarithms of uniformly counted integers. There is no claim about selecting nonconsecutive sparse dates without any density control.
