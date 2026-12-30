# Almost-sure affine joining on the sparse minus rail, with infinite expected time

**Theorem (Haar/cylinder model).** For the simultaneous shortcut dynamics
\(T(x)=x/2\) for even x and \(T(x)=(3x-1)/2\) for odd x on \(\mathbb Z_2\), let X be Haar-uniform in a parity cylinder and Y=3^d X+c with nonnegative integer d and integer c. Then the two affine formulae coalesce almost surely. In particular this holds for the odd sparse seed pair \(x_m=(3^m+1)/4, x_{m+2}=9x_m-2\) in the inverse-limit distribution of odd exponent residues. For that pair the expected time to exact affine coalescence is infinite. This is not a statement about every positive integer exponent, nor about convergence to an ordinary Collatz cycle.

## 1. Clock and normalized offset

The [relation walk and exact finite-cylinder census](https://github.com/eliottcassidy2000/each-problem/commit/ff6a1237988279060a52fb6585848809e18f4482) gives the following transitions at each fair unread parity bit:
- c even: (d,c/2) or (d,(3c+3^d-1)/2).
- c odd and d>0: (d+1,(3c-1)/2) or (d-1,(c+3^(d-1))/2).
- c odd and d=0: (1,(3c-1)/2) or (1,(-3c-1)/2), the latter after swapping labels.

The state (0,0) is absorbing. Once the initial parity is exhausted, the currently chosen X is Haar-uniform conditional on the observed itinerary, because division on a parity cylinder and swaps are odd-affine bijections. Thus all subsequently read bits are independent fair bits. At a mismatch (c odd), the embedded d-clock moves as simple symmetric random walk away from zero, and from zero its next mismatch moves to 1. At fixed d>0 each mismatch occurs almost surely, as also proved below.

Put u=c/3^d, V=|u|^s for fixed 0<s<1, a=2^(-s), b=(3/2)^s, lambda=(a+b)/2<1, B=2^(-s). Every ordinary step satisfies V' <= A V+B, with A=a or b equiprobably (at zero the swapped branch may be bounded by a instead). Specifically at d>0 the mismatch-up uses A=a and mismatch-down uses A=b; at d=0 both mismatch branches use a. This follows from subadditivity of the s-power and normalized additive terms of absolute value at most 1/2.

## 2. Uniform bound BEFORE an embedded step, regardless of gap

Let v=v2(3^d-1) for d>0. In the waiting phase c even, if v2(c)<v, each branch reduces v2(c) by exactly one, so the remaining length is then deterministic and the expected V at its end is at most the current V+B/(1-lambda). If v2(c)>=v (including c=0), one branch certainly exits the high-valuation region in the next step: the even branch at equality, and the odd branch above equality. Thus the high phase has expected length <=2. The multiplicative products of A are nonnegative supermartingales; optional stopping (first stop truncated, then Fatou) gives expected product <=1 for the exit time from any high state. Expanding the affine inequality, each B inserted at a step has conditional expected remaining product <=1 by the same argument, since the exit criterion is a stopping time. Sum the inserted contributions by Tonelli: their expected total is at most 2B. Consequently **at the first mismatch, E[V_wait | initial state] <= V+K**, where K=2B+B/(1-lambda) uniformly in d and c. The lower phase length is finite; no high-phase stopping time is conditioned to have a particular length.

At d=0 and c nonzero even, the waiting length is exactly v2(c), with no additive terms. Its expected V at mismatch is <=V. A zero state is already absorbed. The direction coin at the mismatch is independent of the pre-mismatch history; future mismatch-direction coins are also independent. Thus the bound above remains valid when conditioning on the entire finite direction itinerary of an excursion. Given a direction, one embedded step from positive gap obeys E[V_next] <= A V+C where C=bK+B. From zero the first embedded step obeys E[V_next] <= aV+B.

## 3. Return-time drift: the killed-walk Green function is the missing budget

From d=1 let L be the number of mismatch steps to first hit 0. It is almost surely finite. A path of length L has one more down step than up. Hence its multiplicative factor, including the initial 0->1 step, is (ab)^((L+1)/2) <= ab<1. The factor from d=1 alone is <=b.

We must also control additive charges, which cannot be done by multiplying a bound by E[L] (infinite). For every k>=1, sum the product of A over the final k steps of this killed simple walk, counting zero if L<k. A specific admissible suffix of length k from h>=1 to 0 has probability
\[
G(1,h)2^{-k}=2\,2^{-k}.
\]
Here G is the expected number of visits to h before absorption starting at 1. Indeed P_1(hit h)=1/h, and starting at h the expected number of visits including the current one is 2h: the chance to be absorbed before returning after departure is 1/(2h). Both facts follow from gambler's ruin and recurrence. Summing over all admissible suffixes, and bounding by all binary up/down strings of length k, gives
\[
E[1_{L\ge k}\prod_{i=L-k+1}^L A_i] \le 2((a+b)/2)^k=2\lambda^k.
\]
This step keeps the actual terminal path mark. It is valid despite the infinite mean return length. For k=0 the bound is 1.

At successive arrivals at d=0, the stopped offset chain therefore satisfies
\[
 E[V_{r+1}\mid V_r]\le ab V_r + b B+C(1+2\lambda/(1-\lambda)) .
\]
Absorption may be continued as the zero state. The derivation conditions on direction paths, bounds the pre-mismatch offset by section 2, and then sums suffix products using the Green function. It does not infer stopping-time tightness from deterministic-time tightness.

## 4. Accessibility and absorption

Let D denote the finite additive constant in the displayed drift. Choose R so (1-ab)R-D>=1. Outside the finite integer set F={c: |c|^s<=R} at d=0, the drift of V is <=-1. The usual stopped supermartingale, or summing this inequality to the first visit truncated at r, proves finite expected number of returns until hitting F from any finite starting offset. On nonabsorption, visits to F thus recur almost surely by the strong Markov property.

Every integer offset at d=0 has a finite prescribed parity itinerary to (0,0). For even c, choose the even branch until it is odd or zero. For odd c with |c|>3, choose mismatch-up, then choose the even branch at d=1 until c1=(3c-1)/2 (possibly divided by powers of two) is odd; choose mismatch-down. The resulting offset has magnitude <=(3|c|+3)/4<|c|. For c=1 choose the swapped branch giving c1=-2; for c=-1 choose the unswapped branch giving -2. Halve to -1 and descend to 0. For c=3, choose unswapped up to 4; for c=-3, choose swapped up to 4; halve twice to 1, descend to 1, and apply the preceding recipe. Thus every state in F has a positive chance of absorption within a common finite number of physical steps. Equivalently choose a common number of embedded returns and a positive minimum success probability. Iterating this trial at visits to F, separated by the common trial duration, proves eventual absorption almost surely.

An arbitrary initial positive d hits zero in finitely many mismatch steps almost surely, each physical waiting time finite almost surely. Then the drift and accessibility argument applies. Conditioning on an initial parity cylinder (or revealing its finitely many fixed bits) does not alter the subsequent result.

## 5. Sharp distinction from bounded-time proof

For the sparse odd exponent pair the first forced step is (2,-2)->(2,1). Hitting (0,0) requires at least as many physical steps as the first zero of a simple symmetric walk beginning at gap 2, counting mismatch steps. Its survival after n mismatch steps is P(-1<=S_n<=2), by reflection, asymptotic to 2 sqrt(2/(pi n)). Therefore mean physical joining time is infinite, even though joining is almost sure. The finite-cylinder tail lower bound and the a.s. result coexist. The density of positive odd exponents whose adjacent seeds have an affine join tends to 1 in the iterated finite-prefix sense (first fix length, then take exponent density, then increase length). Exceptional integer exponents are not excluded; coalescing adjacent paths does not show that their common orbit reaches 1.

## Historical lenses

- [First-return localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): isolate a primitive return before mixing composite contributions.
- [Four-run width correction](https://github.com/eliottcassidy2000/math/commit/72471131f903cd65990b0627f6200804a2aff513): do not extrapolate an ordinary length formula across the equal-valuation boundary.
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): retain endpoint data rather than use a scalar marginal. Here the endpoint-aware Green function turns the divergent raw occupation time into a convergent weighted seam.
