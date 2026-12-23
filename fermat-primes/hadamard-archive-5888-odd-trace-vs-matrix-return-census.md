# All odd polygon returns modulo prime powers: exact scalar/matrix gap, including the exceptional ternary rung

Archive pass 5888. Input [odd polygon golden trace compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_polygon_golden_trace_compiler_20261208/README.md) proves the Dickson recursion and prime-power scalar carry at its length prime (>=5), and shows a matrix ghost return at exponent p. Here we classify and count **every odd-length signed return** modulo every power of every odd prime, including the p=3 exceptional branch. Adjacent [aliquot 19/20/21 fence](../chan-pak/hadamard-archive-5887-excess-two-odd-core-golden-fence.md) and [odd-square GRH reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/odd_square_windows_grh_reflection_20261208/README.md) are other examples of a marked actual return vs a coarse arithmetic threshold. No Fermat nonexistence or GRH claim follows.

Let T(x)=[[x,-1],[1,0]], D_n(x)=tr(T(x)^n), n positive odd. For p odd prime and e>=1, count x mod p^e with D_n(x)=-2 ("trace return") versus T(x)^n=-I ("matrix return"). Let a=v_p(n). Define the valuation of a matrix as minimum valuation among its entries (infinity for zero).

## Regular semisimple branches

The residue x mod p not equal +/-2 permits eigenvalues u,u^-1 in F_p or its quadratic extension, with integral lifts in the corresponding unramified p-adic field, characteristic discriminant unit. If x mod p is a trace-return residue, there is a unique Teichmüller trace x_*=u_*+u_*^-1 in Z_p lifting it with u_*^n=-1. (Hensel lift the roots of unity in the cyclic group of order p-1 or norm-one order p+1; the inverse pair gives the same trace.) On that residue branch:
     v_p(T(x)^n+I)= a+v_p(x-x_*),
     v_p(D_n(x)+2)= 2[a+v_p(x-x_*)].
Proof: integral diagonalization by columns (u,1),(u^-1,1) has unit determinant. Also x-x_*=(u-u_*)(1-(u u_*)^-1), second factor unit since u mod p is not its inverse. Thus x valuation is exactly u-u_* valuation, lifting-the-exponent gives the matrix formula, and D_n(x)+2=(u^n+1)^2/u^n gives the scalar. If x_* itself chosen, infinity is interpreted literally. A nonreturn residue mod p cannot lift. For x=+2 mod p and n odd there is no negative-trace return because 2!=-2.

Let s=(gcd(n,p-1)+gcd(n,p+1)-2)/2. This is the number of semisimple signed-return residue branches: each cyclic eigenvalue group has gcd(n,order) solutions to u^n=-1 (translation by -1), remove u=-1 from each and divide by inversion. The two groups overlap only in +/-1, already excluded. Hence exact counts from the regular branches are
     C_trace,reg = s * p^(e-max(1,ceil(e/2)-a)),
     C_matrix,reg = s * p^(e-max(1,e-a)).
The scalar ghost here is exactly a factor of two in valuation, not a new branch of the clock.

## Ramified branch x=-2 mod p, p>=5

For every n odd:
     v_p(T(x)^n+I)=a,
     v_p(D_n(x)+2)=v_p(x+2)+2a.
For n prime-to-p, the companion is -1 times a nontrivial unipotent modulo p, so no matrix return; the scalar formula follows since D_n(-2)=-2 and derivative n² at -2. For n=p^a m, p not dividing m, the archived primitive-factor identity gives the scalar formula for D_(p^a); composition with D_m preserves the valuation by its unit derivative. For the matrix, the archived V_(p-1)(x) congruence is exactly p mod p² on x=-2 mod p, giving T(x)^p+I of entry valuation one. Then -T(x)^p=I+pC, C not all divisible by p. Binomial expansion in the commuting powers of that one matrix gives v_p((I+pC)^(p^r m)-I)=r+1 for m a unit and p odd (the leading term remains the exact first digit). This proves the all-exponent result. In particular for every ramified x the actual companion has order 2p^e modulo p^e, regardless of arbitrarily deep scalar trace coincidence.

Ramified contributions:
     C_trace,ram=p^(e-max(1,e-2a)),
     C_matrix,ram= p^(e-1) if a>=e, else 0.
The first counts a literal residue congruence x=-2; the second is all-or-none on the entire ramified branch. This substantially amplifies the source's single ghost-return check.

## Exceptional p=3: one actual shorter matrix clock survives

Here s=0 for all odd n. The possible return residue is x=1 mod3. For a=0 no matrix return; the derivative argument gives exactly one trace-return x mod3^e. For a>=1 use the exact identities
  T(x)^3+I=(x-1)[[x²+x-1,-(x+1)],[x+1,-1]],
  D_3(x)+2=(x+2)(x-1)^2.
Let b=v3(x+2), c=v3(x-1). The first matrix defect is exactly c, and repeated odd-prime lifting then gives c+a-1. After one scalar cubing, D_3(x)=-2 mod27 on this branch, so D_3(x)-1 has valuation exactly one. Repeated cubic composition therefore gives
       v3(T(x)^n+I)=c+a-1,
       v3(D_n(x)+2)=b+2c+2(a-1).
These formulas include x=1 (exact order6) and x=-2 (exact scalar return; nontrivial matrix at deeper powers) with infinite valuations where appropriate.

The matrix count is 3^(e-max(1,e-a+1)). For the trace count, v3(x+2) and v3(x-1) can't both exceed one, because their difference is 3. If e<=2a+1 then every ramified x works, count 3^(e-1). Otherwise the two possible higher-valuation branches are disjoint:
- x=-2 mod9, c=1, require b>=e-2a: count 3^(2a);
- x=1 mod9, b=1, require c>=ceil((e-2a+1)/2): count 3^(e-ceil((e-2a+1)/2)).
The third mod9 class has b=c=1 and is then excluded. This gives the full exact census at p=3, including genuine lifting (not just a derivative anomaly).

## Consequences and verification

At p>=5 sum regular + ramified counts above. At p=3 use the complete exceptional count. For odd n the corresponding positive returns have identical counts and are negated in x, because D_n(-x)=-D_n(x) and T(-x)=-Q T(x) Q^-1 for Q=diag(1,-1). Thus the formulas describe both signed orientations at all odd lengths. In the special prime power n=p^a, p>=5, regular contribution vanishes. At e=2a+1 the scalar admits p^(2a) ramified x values and the matrix admits NONE. Retaining the matrix is essential even over every finite ring, not simply at a single prime boundary.

Exhaustively enumerated all x mod p^e and n odd<=45 for p=3,5,7,11,13; e<=4 except p3 tested through e=6. Used only exact modular 2x2 multiplication and binary exponentiation, directly testing both trace and all four entries. All 506 prime/exponent/length count comparisons passed over 1,189,468 x/n cases. The derivation does not use finite extrapolation.

This connects [signed base11 projective clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/base11_fifth_golden_projective_105_20261208/README.md), the [phase-only reduced cyclotomic modulus](../pi-digits/hadamard-archive-5881-cyclotomic-phase-only-digit-receiver.md) and [shared integral opposing Moore shifts](../moore-degree-57/hadamard-archive-5883-opposite-shift-smith-gluing.md). It recovers the exact ramified missing state rather than treating a trace root as a matrix return. The prime 3 really is different because the primitive linear signed factor has a rational eigen-trace; primes p>=5 have no corresponding shorter companion clock at x=-2 mod p. This isolates a real 3-to-5 transition in this transfer-matrix model, but puts no upper cutoff on the Fermat primes. Next seek a constraint derived from actual constructible polygon geometry beyond this local trace/matrix dichotomy, rather than infer nonexistence from the ghost count.
