# Mixed binary–ternary tree parity: exact base-four fractal

Actual source read to EOF: math/04-computation/operad_23_deep.py at 7aa86d85a019c1b5744e217af7c38e608234b470. It prints T(n) mod2 and asks about periodicity. The generating series gives a complete digit criterion. The depressed cubic correction is q=x+11/27, not x+8/27, with discriminant singularities x=5/27 and x=−1. The actual growth 27/5 remains correct; the root-type limit is 1/3 ternary, not ternary dominance (see the preceding exact mixed-tree theorem).

Let Y(x)=Σ_{n≥1}T(n)x^n with Y=x+Y²+Y³. Reduce formally mod2:
   (1+Y)^3=1+x.
The principal formal cube root exists uniquely in F2[[x]] with constant 1 (3 is a unit mod2). The 2-adic integer 1/3 has binary digits
   bit0=1, all odd positions 1, all even positions≥2 zero,
since 1+2/(1−4)=1/3 in Z2. By the Frobenius identity (1+x)^(2^j)=1+x^(2^j) over F2, the principal root is exactly the convergent formal product
   1+Y(x)=(1+x)∏_{j≥0}(1+x^(2·4^j)).
Indeed cubing the product gives (1+x) since its exponent is 1/3 in Z2; this can also be checked modulo x^N by truncating at enough binary digits and using 3·exponent≡1 mod 2^J.

Every monomial arises in at most one way because the exponents are distinct binary powers. Thus for n≥1:
   T(n) odd iff the binary expansion of n has NO 1 at any even position ≥2.
Equivalently all base-four digits except the units digit must be 0 or2, and the units digit may be arbitrary. This is an exact deterministic finite-state digit read, not periodic parity.

For N≥1, among 0≤n<2^N there are precisely 2^(1+floor(N/2)) admissible integers including zero; hence the number of odd T(n) in 1≤n<2^N is 2^(1+floor(N/2))−1. The odd indices have natural density zero and counting exponent 1/2, giving a sharp sparse binary register. At n=4 (100₂) parity vanishes, n=3 (11₂) is odd, n=10 (1010₂) is odd, and all the surviving indices are decided by the stated named bit rule. This is much stronger than a short printed scan and uses the actual algebraic series, not a numerical coincidence with the number of Petersen vertices.

For arbitrary n, exact independent convolution recurrence mod2 can check the criterion: T(1)=1, T(n)=ΣT(i)T(n−i)+Σ_{i+j+k=n}T(i)T(j)T(k) mod2. Alternatively over F2, Y²=Y(x²); Y³=Y(x²)Y(x), so T(n)=1_{n=1}+1_{2|n}T(n/2)+Σ_{i≥1,2i<n}T(i)T(n−2i) mod2. The cube-root identity supplies the infinite proof, not the finite computation. This is a tree parity fractal, not the unresolved ordinary partition parity or Collatz problem.
