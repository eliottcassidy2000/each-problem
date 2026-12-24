# Marked Fibonacci transfer versus Lucas trace

[Archive source](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0).

For M=[[1,1],[1,0]], the exact power is F_n M+F_(n−1)I. Thus trace L_n and the named off-diagonal F_n recover the whole board as ((L_n−F_n)/2)I+F_n M. Over any ring with 2 invertible this is immediate; over Z/2^s the trace and off-diagonal leave a scalar ambiguity of 2^(s−1)I within the pencil uI+vM. The ambiguity is exact since trace is 2u+v. Reading one additional bit of the trace, with the named F_n at the same precision, resolves it. If only the trace can receive an additional bit and F_n is known merely mod 2^s, that bit alone need not resolve it.

The trace and determinant together can still miss the difference at s≥2 when v is even: translating the scalar slot by Δ=2^(s−1) changes det by Δ(2u+v)+Δ²≡0. When v is odd it does distinguish the two possibilities. This is a concrete obstruction for the two-dimensional transfer pencil, not a claim that every pair of actual positive Fibonacci powers realizes a collision at a prescribed index.
