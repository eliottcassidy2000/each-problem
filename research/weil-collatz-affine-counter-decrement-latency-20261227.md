# Ordinary Collatz: no bounded affine-chart ternary decrement

This follows the residue-selected two-counter compiler (53b446f366fe8c68ed5e3e6b855f1e901729c405). The relaxed model can divide by 3, but ordinary shortcut Collatz T(x)=x/2 for even x and (3x+1)/2 for odd x has no such affine generator.

For every actual or formal binary word of b shortcut steps, with a odd steps, the output is (3^a x+C)/2^b, where C is a nonnegative integer and 0≤C≤3^b−2^b. Proof: start C_0=0 and update C_(i+1)=C_i on even steps, or 3C_i+2^i on odd steps. The all-odd word maximizes C at each fixed i, with C_i=3^i−2^i.

**Theorem (variable latency).** Fix rational A,A' nonzero positive and B,B', with A',B' fixed as target chart. Suppose for some v≥1 an actual b-step orbit sends x=A·3^v+B to y=A'·3^(v−1)+B'. Clear all denominators by D>0, writing A0=DA,A1=DA', B0=DB,B1=DB'. Then
3^(v−1)(3^(a+1)A0−2^b A1)=2^b B1−3^a B0−D C.
If the coefficient on the left is nonzero, its absolute value is at least 3^(v−1), whereas the right side has magnitude ≤( |B1|+|B0|+D ) 3^b. Hence
b ≥ v−1−log_3(|B1|+|B0|+D).
This bound uses the actual additive carry as well as the multiplicative slope, uniformly over every parity word; the compiler cannot hide a negative 3-adic slope in a bounded transient.

The coefficient can vanish only if v3(A')≥v3(A)+1, because a≥0 and powers of 2 are units at 3. In particular on a same-chart ternary decrement (A'=A,B'=B), the coefficient is never zero, so b≥v−1−O(1). A finite bank of rational affine charts with bounded coefficients therefore cannot implement arbitrarily many high-counter decrements with uniformly bounded latency: for any transition that lowers v by one at high v in bounded steps, the chart's v3(A) strictly increases. Each such step spends at least one of the finitely many valuation levels; on returning to a chart the bound fails. More explicitly, if q is the number of distinct chart valuations, every run of q consecutive legal decrements while v remains above the common latency cutoff contains a slow transition. This is true even if parity words vary adaptively with v.

The same argument applies at fixed other counter u with A chosen to absorb 2^u. It does not preclude non-affine encodings, growing chart banks, unbounded-latency subroutines, or computations whose physical state never has this multiplicative encoding. No conclusion about ordinary Collatz truth or its full computational universality follows. It does isolate a specific positive-integer resource gap between the ordinary shortcut map and the amenable residue-selected halting compiler.
