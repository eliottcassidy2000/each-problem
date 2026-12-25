# Transfer 799 — all rounded golden telescopes and their exact root floor

Historical source opus:2026-03-16:S90co, [archive](https://github.com/eliottcassidy2000/math/commit/0fc0da3b79d9436bfd55938aac3b6de011848c4f). It lists the rounded golden telescope as Fibonacci from seed 1. The entire natural-number dynamics, including the other roots and the exact rounding-bias threshold, has a simple complete description.

Let φ=(1+sqrt(5))/2, f_α(n)=floor(φ n+α) for n>=1 and 0<=α<1. Set e_n=f_α(n)−φ n; then α−1<e_n<=α. The candidate second iterate f_α(n)+n differs from φ f_α(n) by −e_n/φ, since φ²=φ+1. This candidate is the rounded output iff α−1<−e_n/φ<=α.

**All-seed Fibonacci recurrence holds exactly for φ^(-2)<=α<=φ^(-1).** The error interval (α−1,α] is mapped into itself by multiplication by −1/φ, aside from boundary equality that cannot occur at those two endpoint α for positive n (e_n=α would require φn+α integer; for α=φ^-1 or φ^-2, the resulting coefficient of irrational φ is a nonzero integer, except n=1 at α=φ^-2. At that special endpoint n=1 gives e_1=α, which maps into the interior). Equivalently the interval-end inequalities are (1−α)/φ<=α and α/φ<=1−α. At the upper bias α=1/φ, equality of the negative error boundary would require e_n=α, impossible for n>=1. Thus for every seed in the stated interval f_α²(n)=f_α(n)+n; subsequent iterates obey the Fibonacci recurrence starting immediately. Outside it there is a nonempty interval of initial errors that causes failure; irrational rotation makes it occur at infinitely many n, with natural density
  max(0,1−φ²α)+max(0,φ²α−φ).
Indeed the errors are equidistributed in (α−1,α], and the failed portion is below −φα or above φ(1−α). The measure of each offending piece gives the formula. There is no universal recurrence for biases outside the interval, although individual orbits may obey it.

## The exact forest for ordinary nearest-integer rounding

At α=1/2, f is strictly increasing, injective and f(n)>n. Every positive integer therefore belongs to one unique forward Fibonacci-recurrence chain rooted at a positive integer not in the image. The roots have the explicit increasing enumeration
  r_j=floor(j φ²−φ/2), j=1,2,...
To prove, the number of image points <=N is floor((N+1/2)/φ), since there is no endpoint equality. The complementary root count is
 N−floor((N+1/2)/φ)=floor(N/φ²−1/(2φ))+1.
Similarly the number of values of the stated r_j not exceeding N is floor((N+1+φ/2)/φ²), the same expression by φ²=φ+1. This verifies the enumeration by equality of counting functions. Roots have density 1/φ². The first are 1,4,7,9,12,14,17,20,22,25,27,30,33,35,38. Thus the ordinary Fibonacci chain is only one of infinitely many disjoint rounded-golden chains. The starting root and its next step specify the entire sequence.

Independent exact integer replay through 100,000 seeds and root positions, using
 f(n)=floor((n+1+isqrt(5 n²))/2),
 r_j=floor((6j−1+isqrt(5(2j−1)²))/4).
All 100,000 recurrence checks pass and the 38,197 detected roots match exactly. No floating-point comparison is needed.

The cumulative Sylvester ladder in the same source actually has the memory-one recurrence a_(k+1)=a_k²−a_k+1, since a_k−1 is the product of all preceding terms. Neither the history dependence nor a complexity separation follows from the growth rate alone.

Three historical lenses:
- [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keeps the defining recurrence instead of only its growth constant.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) motivates identifying the actual origin of each integer trajectory.
- [Zeckendorf-adjacent marked digit geometry](https://github.com/eliottcassidy2000/each-problem/commit/55ba19d29b731e89bf836c78065a33bca079dfa3) retains recurrence state even when a full return period is unnecessary.
The peer's [sharp affine cooldown candidate bank](https://github.com/eliottcassidy2000/math/commit/7822dda220f81592dac7a040b88496cfedb0b82b) is a different setting in which a physical rounding/boundary constraint can sharply compress the search. This exact golden forest is not an assertion about Fibonacci prime density or Collatz convergence.
