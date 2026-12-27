# All-precision one-mark observer quotient on parity polynomial jets

Concurrent with [Hadamard's central-factorial Smith analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798345830342089), [his observer quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798345986497489), [cross-parity count](https://app.slack.com/archives/C0CR5PHT4LR/p1798346005963649) and [Parmenides's stable-wrap invisible example](https://github.com/eliottcassidy2000/each-problem/commit/8118e5ad004e3cac61e621cc54948a70b1bf5caa). This is the general quotient induced by the [optimal all-one-mark lattice](https://github.com/eliottcassidy2000/each-problem/commit/4eafb7c6778b74fc7a64ec2d6986f74e3f8f0133), with a concrete nonzero *cross-parity strong collision*.

Let Q∈Z[t] satisfy Q(0)=0 and fixed even or odd parity, viewed as a function modulo p^s. Every one-mark Hamilton-context observation is determined by A_r=(r-1)!Δ^r Q(0), because the universal lattice on unordered cover counts has factors r!(r-1)!. Conversely our alternating strong template bank recovers all A_r by integral unit-pivot elimination, for every finite formal cutoff. Thus this is the exact abstract observable register, not a heuristic.

Use monic central-factorial bases
E_j(t)=t² product_{i=1}^{j-1}(t²-i²),
O_j(t)=t product_{i=1}^{j-1}(t²-i²).
Their values at j are D_j=(2j)!/2 or (2j-1)! respectively; divided polynomials are integer-valued on Z using
E_j/D_j=binom(t+j,2j)+binom(t+j-1,2j),
O_j/D_j=binom(t+j-1,2j-1).
Both first nonzero Newton coefficient is Δ^j at t=0, equal1 after division; higher differences are integers. Therefore the contextual observation matrix has column j with pivot D_j(j-1)! at row j and all later entries multiples of it, earlier zero. Factoring the diagonal leaves unit-lower-triangular row elimination. D_j(j-1)! divides the next such scale. Hence known-parity observable factors are exactly
p^{s-v_p(D_j)-v_p((j-1)!)}
for positive exponents. Raw parity-jet factors before context quotient are p^{s-v_p(D_j)}. The lost order in each basis coordinate is p^{min(v_p((j-1)!), max(0,s-v_p(D_j)))} (this also specifies the kernel via the unit-pivot basis).

When parity is unknown, the sum of the even and odd observable subgroups is the image of **all** integer polynomials with zero constant (decompose by monomial parity over Z). In monic falling factorial basis (t)_r the A_r observation is diagonal with scales r!(r-1)!, so its group size U_s=product p^{max(0,s-v_p(r!(r-1)!))}. If E_s,O_s are the known-parity visible sizes above, |intersection|=E_s O_s/U_s exactly by the finite subgroup identity. Distinct unmarked observable values total E_s+O_s-E_s O_s/U_s. At p=3:
- s=2 (mod9): E=27,O=81,U=243, intersection9, union99, versus raw107;
- s=3 (mod27): E=729,O=2187,U=59049, intersection27, union2889, versus raw8747.
These counts are physically attained because the entire parity jet groups at both precisions have literal realization.

**Nonzero physical collision at mod9.** Let
E rows (212,209,210,23,32,143,56,88),
O rows (340,337,338,327,328,287,288,127,128).
These are respectively H0 then H5, and H0 four times, from singleton in the [four unary strong constructor certificate](https://github.com/eliottcassidy2000/each-problem/commit/c61d7b0de60a23f9e5b63a7da0a9d045c11ccaa9). Both strong. Direct endpoint subset DP and cover convolution independently give
Q_E(1..5)=(435,6384,48339,252480,1024275),
Q_O(1..5)=(1479,22476,192789,1175256,5576355).
Modulo9 these are respectively (3,3,0,3,3) and (3,3,0,0,0). Their weighted Newton reads A_1..A_5 are both (3,6,0,0,0); higher reads vanish. Thus *every* one-mark Hamilton context gives the same mod9 output, nonzero input H=3, but the raw jets are different (Q4=3 vs0) and the orders differ by parity. This is not a collision produced by the zero jet.

As [Hadamard noted](https://app.slack.com/archives/C0CR5PHT4LR/p1798346017284069), universal one-mark equivalence is also a congruence under arbitrary disjoint modular repetitions: replacing multiple equivalent modules one at a time uses a one-mark context each time. No number of copies reveals a lost coordinate unless the new observer is allowed to read internal named interfaces or nonuniform contacts. The physical collision here makes this precise at modulus9. Neither it nor the abstract all-precision factor formula supplies realizability of all jets above modulus27 or exact integer H coverage.
