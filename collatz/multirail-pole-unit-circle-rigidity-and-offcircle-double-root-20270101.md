# Multi-rail weighted characteristic polynomial: exact unit-circle rigidity and off-circle obstruction

Motivation: [Riemann's two-rail source-level entropy discriminant](https://github.com/eliottcassidy2000/each-problem/commit/e2f7ff39ca517f4ff08d4a2dadc8fd94e180f766), and its question whether a third weighted rail retains this analytic structure. Consider the polynomial
[
P(z)=z^a-\sum_{j=1}^r \lambda_j A_j z^{b_j}
]
with distinct nonnegative integer b_j, all lambda_j>0, sum lambda_j=1, |A_j|=1, and at least two different exponents. Set d_j=b_j-a. The conclusions below apply to the literal characteristic polynomial, not actual Collatz closure.

**Unit-circle collision law, all r.** If z0 has modulus one, then P(z0)=0 iff A_j z0^(d_j)=1 for every j: equality in the triangle inequality for a convex sum of unit phasors whose sum is 1 forces every phasor equal to 1. At such a root, use local log coordinate z=z0 exp(w). Dividing away z^a gives
Q(w)=1-\sum_j lambda_j exp(d_j w).
Thus Q'(0)=-Σ lambda_j d_j. The unit-circle root is multiple iff a=Σ lambda_j b_j. In that critical case Q''(0)=-Σ lambda_j d_j²<0, so its multiplicity is exactly two, never higher. The phase matching is a second independent register. If all d_j are not zero (zeros impose A_j=1), let g=gcd of the absolute nonzero d_j. If one solution exists, precisely g unit solutions exist, obtained by multiplying by μ_g. Phase consistency is equivalent to the character j↦A_j^(-1) annihilating every integer relation Σ e_j d_j=0; Bézout and the gth-root lift give a direct proof. 

**Off-circle radial gap without a Vandermonde assumption.** For R=|z|>0 a root must satisfy 1<=Σ lambda_j R^d_j by the triangle inequality. Write H(t)=Σ lambda_j exp(d_j t). It is strictly convex, H(0)=1, H'(0)=Σ lambda_j d_j. Any open interval where H(t)<1 is therefore a phase-independent root-free annulus. If positive and negative d_j occur and the weighted mean is nonzero, there is exactly one other root of H(t)=1, on the side opposite H'(0), and the intervening annulus is forbidden; at the critical mean this annulus collapses. Equality at either boundary again forces simultaneous phase alignment. This provides a multi-rail radial fence, without asserting a scalar discriminant formula for all complex roots.

**Third rail destroys global two-rail collision rigidity.** Take a=1, b=(0,2,3), lambda=(3/8,13/24,1/12), and A=(1,1,-1). All weights strictly positive, unit phases, sum weights one. Then
[
24P(z)=2z³-13z²+24z-9=(z-3)²(2z-1).
]
There is a double root at z=3, far off the unit circle, even though the weighted exponent is 4/3 rather than a=1 (13/12+1/4=4/3). Thus the global analog of the cited two-rail 'only critical common unit collision' fails already for three rails. The exact unit-circle critical-mean and phase conditions survive, but an entropy discriminant for arbitrary complex collisions must additionally account for cancellation among multiple derivative terms. This is an explicit obstruction and an exact restricted theorem; no claim about full physical Collatz convergence.
