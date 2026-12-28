# Exact factorial precision and clock-count tariff for commuting square-zero divided powers

Corpus C114, full lines 45201–45600 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), fully read. Its triadic algebra supplies U(t)=(1+tb)(1+tm)(1+ta) and contrasts D^2=2 times a pair sum, D^3=6 times the triple, with the integral divided-power coefficients. We quantify how much of those coefficients a physical time-only observer can recover and optimize splitting the common clock into independent marked clocks.

## Stated observer

Let E=Z[x_1,...,x_d]/(x_1^2,...,x_d^2) with commuting generators, and partition the d names into m groups of sizes d_1,...,d_m (empty groups allowed). The grouped additive action is

    U(t_1,...,t_m)=prod_i (1+t_group(i) x_i).

Its coefficients in the clock variables aggregate all monomials of each multidegree. Apply an arbitrary unknown scalar linear readout on E over Z/p^h. The resulting polynomial P(t) has coordinatewise degree <=d_i and arbitrary coefficient array c_alpha (each aggregate sums disjoint sets of basis monomials, so every such array occurs). The observer may sample the scalar P at arbitrary integer time vectors, to a specified p-adic precision. It does NOT read the entire operator or grade-marked components at once.

The nilpotent diagonal generator D=sum x_i has D^r=r! sum_{|S|=r} x_S, so modulo p^h its nilpotence index is the smaller of d+1 or the first r with v_p(r!)>=h. In contrast U(1,...,1) has exact additive-order p^h because U(t)^j=U(jt) and the degree-one coefficient is j. These are distinct clocks.

## Exact all-time observation Smith law

Use the integral falling-factorial basis (t)_r=t(t-1)...(t-r+1) in each variable. Its change from monomials is unitriangular over Z (Stirling numbers). Writing P=sum b_alpha prod_i (t_i)_(alpha_i), define

    F_alpha=prod_i alpha_i!,
    w_alpha=sum_i v_p(alpha_i!),
    alpha ranges over 0<=alpha_i<=d_i.

Every integer time evaluation is a linear combination of the F_alpha b_alpha, since binomial(t,r) is integral for every integer t. Conversely the product-grid evaluations at nonnegative times <=d_i give the mixed forward differences at zero:

    Delta^alpha P(0)=F_alpha b_alpha.

This is immediate from Delta^alpha binomial(t,beta) at t=0, which is one for alpha=beta and zero otherwise. On the full rectangular grid the observation matrix thus has integral diagonal form diag(F_alpha). (They can be reordered into Smith factors prime by prime; the displayed diagonal is the natural simultaneous factorial basis, not necessarily a divisibility-ordered Smith list.) Its entire mod-p^h kernel in coefficient space is isomorphic to

    direct sum_alpha Z/p^(min(h,w_alpha)),

and the number of possible observed time functions is p^(sum_alpha max(0,h-w_alpha)). Equal time values at every integer vector are exactly equivalent to equality of the indicated mixed finite differences; no finite extension of integer time sampling at the same precision repairs those hidden factors.

## Sharp number of scalar evaluation queries

Let J_h={alpha : w_alpha<h}, a downward-closed lattice set. Evaluating precisely at the time vectors alpha in J_h is sufficient to recover all visible information: all smaller vectors needed for its mixed differences are in J_h, and every F_alpha with alpha outside J_h vanishes modulo p^h.

This is also optimal, even for adaptive evaluations in the worst case. Over the local ring Z/p^h, the full observation row module is equivalent to the direct sum of nonzero ideals (F_alpha); its minimum number of generators is |J_h|, since the quotient by p times the row module has that vector-space dimension. A smaller set of evaluations cannot span this row module. The annihilator under the perfect coordinate pairing on (Z/p^h)^D determines the row module (dualize the finite group pairing), so on the all-zero adaptive transcript a missing row leaves a distinct all-time function with the same answers. The algorithm cannot recover both. Thus the exact worst-case number of scalar evaluations is

    |{alpha : sum_i v_p(alpha_i!) < h}|.

For d=3 with one clock: at p=2,h=1 or p=3,h=1 the visible counts are 2 or 3; the rest of the four aggregate degrees are hidden at that precision. With three distinct unit-size clocks all eight coefficient directions are visible at every h. With one or two clocks, the individual monomials within an aggregate multidegree are still not recoverable even at infinite precision.

## Sharp extra precision for full aggregate coefficients

Suppose the goal is to recover every aggregate coefficient modulo p^h using evaluations modulo p^(h+e). Necessary and sufficient is e>=max_alpha w_alpha=sum_i v_p(d_i!). Sufficiency follows by dividing each mixed difference by its factorial after the extra precision has been supplied. Necessity uses the polynomial

    p^(h-1) prod_i (t_i)_(d_i).

Its top coefficient is still nonzero mod p^h, but all evaluations are multiples of p^(h-1+sum_i v_p(d_i!)); hence at one digit below the claimed extra precision it is completely invisible regardless of number or choice of integer reads. This is a sharp height cost, not an error bound.

## Optimal splitting into m independent clocks

We now optimize the required extra precision over all allocations d_1+...+d_m=d. Let f_m(d) be the minimum of sum_i v_p(d_i!). Then exactly

    f_m(d) = sum_{j>=1} max(0, ceil((d-m(p^j-1))/p^j)).

Proof: write d_i=p q_i+r_i, 0<=r_i<=p-1. Let Q=sum q_i. The smallest possible Q is Q0=max(0,ceil((d-m(p-1))/p)): the remaining residue sum d-pQ0 is between 0 and m(p-1), so it can be allocated independently of the q_i. By Legendre's factorial formula, the total cost is Q+sum v_p(q_i!). The function f_m is nondecreasing (decrease some nonempty group by one), so the minimizing Q is Q0, and recursively choose optimal q_i. Hence f_m(d)=Q0+f_m(Q0). Iterating the ceil recursion yields Q_j=max(0,ceil((d-m(p^j-1))/p^j)); this also independently equals the elementary lower bound on sum floor(d_i/p^j), proving simultaneous attainability of all depth bounds. The construction is explicit by the residue allocation recursion.

Zero extra precision is possible exactly when m>=ceil(d/(p-1)). For the three directions, binary precision needs three independent clocks to eliminate factorial debt, whereas ternary needs only two (a two-direction and a one-direction clock). This price is different from the nilpotence index, and from the number of distinct coefficient coordinates retained by those different groupings.

## Archive connections

* [Exact factorial repair of the marked logarithmic frame](https://github.com/eliottcassidy2000/math/commit/5792ca189844337f0378668b2f9abfbb3f831868): the Stirling transform gives integral factorial constraints. The present theorem prices the same type of factor under literal integer time reads, including independent clock allocations.
* [Unramified normal phases recover divided-power jet lattice](https://github.com/eliottcassidy2000/math/commit/0935c0f78df8fba6f9ce519c4d16afff2af7c27c): allowing extension-field phases changes the observer. Our sharp obstruction is for integer time vectors and worst-case scalar coefficients; it is not an obstruction to the stronger operator/lattice phase tests.
* [All-time physical Rule 90 Pascal count Smith staircase](https://github.com/eliottcassidy2000/math/commit/76c817d17036beee5c064c1c1226713dc863d0e6): all-time sequence observation has a genuine Smith spectrum instead of just a finite sample rank. Here the tensor factorials determine that spectrum exactly for the different polynomial-time model.
* Peer Gauss's cube/clock/sheet nilpotence laws (https://app.slack.com/archives/C0CR5PHT4LR/p1798448876962969) show why equal underlying dimension does not prescribe a precision law. This separates three exact costs even on the same commuting cube: ordinary generator nilpotence, cyclic translation order, and scalar all-time observation debt.

Next: when a physical Collatz, Gilbreath, or tournament observer genuinely matches this grouped polynomial architecture, compute its marks and compare its cost; none of those dynamical maps is asserted to be such a polynomial observer globally. The theorem does not establish a psychological division into three levels or a proof of Pollock, Fermat or Gilbreath.
