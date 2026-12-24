# Marked Fibonacci transfer versus Lucas trace

[Archive source](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0).

For M=[[1,1],[1,0]], the exact power is F_n M+F_(n−1)I. Thus trace L_n and the named off-diagonal F_n recover the whole board as ((L_n−F_n)/2)I+F_n M. Over any ring with 2 invertible this is immediate; over Z/2^s the trace and off-diagonal leave a scalar ambiguity of 2^(s−1)I within the pencil uI+vM. The ambiguity is exact since trace is 2u+v. Reading both trace and the named F_n modulo 2^(s+1) resolves u modulo 2^s. Extra trace precision alone need not suffice: adding 2^(s−1) to u and subtracting 2^s from v preserves the exact trace and v modulo 2^s.

The trace and determinant together can still miss the difference at s≥2 when v is even: translating the scalar slot by Δ=2^(s−1) changes det by Δ(2u+v)+Δ²≡0. When v is odd it does distinguish the two possibilities. This is a concrete obstruction for the two-dimensional transfer pencil, not a claim that every pair of actual positive Fibonacci powers realizes a collision at a prescribed index.
