# S106h — The two exceptional tribonacci approximations are the same Mobius event

Source [S106h](https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa) records the convergent 103/56 to τ with a large following partial quotient 305. The previous transfer exhibits 56/9 to τ³ with the same next quotient. These are not two independent good approximations.

Multiplying the tribonacci polynomial by (τ−1) yields τ⁴−2τ³+1=0, so τ=2−τ^(-3). Put y=τ³=1/(2−τ). Therefore the integral fractional-linear transform y=a/b→τ=(2a−b)/a maps 56/9 to 103/56. It preserves the primitive-coordinate lattice and transforms the norm forms exactly:
`(2a−b)−aτ=(a−by)/y`.
Since Norm(y)=1, the homogeneous cubic norm values agree. In particular the norm−1 relation (56−9y) gives the norm−1 relation (103−56τ). More precisely the preceding unit identity 9y−56=τ^(-13) gives
`56τ−103=τ^(-16)`.
Thus both small rational errors have explicit algebraic unit formulas, and τ−103/56=τ^(-16)/56.

The continued fractions are related without any appeal to floating-point numerical echoes. If y=[a₀;a₁,a₂,…], a₀≥2, then
`2−1/y=[1;1,a₀−1,a₁,a₂,…]`
by elementary continued-fraction manipulation of the complete quotient y−1. Hence y=[6;4,2,305,1,8,2,…] becomes τ=[1;1,5,4,2,305,1,8,2,…]. Exact bisection with denominator 2^100 around τ gives identical first nine terms at both rational endpoints, verifying the quoted prefix. Every convergent a/b of y in this tail corresponds to the convergent (2a−b)/a of τ, with primitive denominator a replacing b. The large partial quotient survives because the two clocks are projectively conjugate.

This answers the source's ratio-approximation observation with an exact relation. It also connects the 13,16,56 and 103 anchors through a single unit, not a collection of unrelated constants. The Möbius transformation changes the physical denominator, a familiar distinction in the Farey/Cayley and Collatz address charts. It does not imply a primality or Hamilton cutoff; classification of all norm-±1 forms remains separate.
