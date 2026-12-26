# Plasma L85 / Hadamard: sharp partial CRT lift below all principal-unit thresholds

Follow-up to [L85 period-norm law](https://github.com/eliottcassidy2000/each-problem/commit/06469d326b35ebf305769cf3e9cc73b786c19cee) and Hadamard's principal-unit lift. We keep full target residue distributions, not just the zero spike, and allow some prime exponents below the proposed simultaneous base threshold.

Let M=∏p_i^{a_i}, p_i not in {2,3}; choose any divisor m=∏p_i^{b_i} on the same support with 1<=b_i<=a_i. Let T_i=ord_{p_i}(2), e_i=v_{p_i}(2^{T_i}-1), c_i=max_{j≠i} v_{p_i}(T_j) (zero for one prime). Define the *effective intermediate depth*
B_i=min(a_i,max(b_i,e_i+c_i)), m*=∏p_i^{B_i}.
Then

**ord_M(2)/ord_m(2)=M/m*, and ord_{m*}(2)=ord_m(2).**
Moreover the kernel of reduction of the cyclic doubling group from M to m is exactly the full set of units ≡1 mod m* inside (Z/M)^×.

Proof: LTE gives ord_{p_i^a}(2)=T_i p_i^{max(a-e_i,0)}. The p_i-adic exponent in the global lcm is max(c_i,a_i-e_i) (since T_i is prime to p_i). Taking the difference between a and b gives a_i-B_i exactly: if a_i<=e_i+c_i it is zero; if b_i>=e_i+c_i it is a_i-b_i; otherwise it is a_i-e_i-c_i. All lcm factors outside the support are unchanged. The identity for m* follows by the same computation. Consequently every element of the reduction kernel is 1 mod m*: its exponent is a multiple of ord_m=ord_{m*}. The kernel has cardinality ord_M/ord_m=M/m*, exactly the cardinality of full principal units 1 mod m*. Equality follows. This is true simultaneously even when the base periods share prime factors.

Now define S_k(M;z) as the anchored cumulative-exponent residues in the (k-1)-dimensional torus modulo ord_M(2) on which the L85 staircase numerator equals z modulo M. Take k>=2. Conditional on the cumulative residues modulo ord_m, the individual multiplicative values are independent and range over the complete additive cosets of their value mod m*, with step m*. Thus the numerator's value mod m* is fixed, and every further lift is equally frequent, since one free coefficient 3^j is a unit. It follows for **every** target z:
|S_k(M;z)|=(M/m*)^{k-2}|S_k(m*;z mod m*)|.
In distributional terms the numerator conditional on its effective base value is exactly uniform among the physical lifts. One may set m=rad(M), so all valuation levels above e_i+c_i are fully free; below them the actual coupled finite residue torus must be kept. This sharpens the sufficient depth condition: it also gives the exact gain for mixed shallow/deep partial lifts, rather than declaring the whole multi-prime bank outside scope.

The smallest intermediate modulus above m which can have that full kernel is exactly m*: a smaller exponent at any prime would give a strictly larger principal-unit kernel, impossible by cardinality. The conclusion uses only unit coefficients and independent cumulative torus coordinates; positive window gap restrictions destroy that independence and are outside this result. No physical cycle exclusion or global Collatz proof.
