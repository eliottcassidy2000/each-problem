# S285 — the global Airy lift has a skew period obstruction

Archive [S285 local stress law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/stress/PROOF.md) and [global stress periods](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/bridges/PERIOD_FIBERS.md). New question: among the locally aligned harmonic-trace stresses, which admit a GLOBAL single-valued real Airy potential? This is a mathematically stronger condition than globally single-valued stress, not a statement about displacement or prescribed traction.

Let h be the fixed nonvanishing holomorphic net phase on a connected plane domain. Put
    A(z)=h(z)(az+conj(b)), B(z)=h(z)(bz+c),
so q=bar(z)A+B and p=d-2 Re integral A. Here a,c,d are real, b=u+iv. Locally the Airy potential F satisfies
    sigma_xx=F_yy, sigma_yy=F_xx, sigma_xy=-F_xy,
    p=4 partial_z partial_bar F, q=-4 partial_z^2 F.
Choose Goursat functions phi,chi with phi''=-A/2, chi''=-B/2 and real part of phi' at the basepoint d/4. Then F=Re(bar(z)phi(z)+chi(z)) yields exactly these stresses by differentiation. Every local potential for those stresses differs by an affine real function, so its monodromy cannot be changed by choosing a different affine gauge.

For a loop gamma write
    r=(1/(2 pi i)) integral_gamma h dz,
    s=(1/(2 pi i)) integral_gamma z h dz,
    t=(1/(2 pi i)) integral_gamma z^2 h dz.
Analytic continuation changes phi by -1/2(z integral A - integral z A), and chi by the analogous B expression, as follows directly by integrating the kernel z-w twice along the path. Therefore F changes by
    -1/2 Re( |z|^2 I_A - bar(z) J_A + z I_B - J_B ),
where I and J are zeroth and first periods of A,B. Vanishing on an open patch is equivalent to
    Re I_A=0, I_B=conj(J_A), Re J_B=0.
The first is exactly the old pressure/stress period condition. The two additional orders are necessary and sufficient for the global Airy potential: all primitives can be defined on the universal cover; the vanishing monodromy makes the real potential descend.

Substitute the moment periods. The four homogeneous real equations on (a,u,v,c) can be row-permuted and signed into the **skew-symmetric** matrix

    K_gamma =
       [ 0,      Im t,   Re t,    Im s ]
       [ -Im t,  0,      2 Re s,  Im r ]
       [ -Re t, -2 Re s, 0,      -Re r ]
       [ -Im s, -Im r,   Re r,    0    ].

Indeed the complex equation becomes a conj(t)+2 b Re(s)+c r=0; its real and imaginary components together with the two scalar imaginary-part period equations give the matrix. The pressure anchor d is free (its potential is a global quadratic). Thus the dimension of the aligned stress fields admitting a global Airy potential is
    5 - rank_R(stack_gamma K_gamma).
This is the dimension of STRESSES, not of potentials with their additional affine gauge.

**One independent loop.** K_gamma has rank 0,2,4; its Pfaffian is
    2 Re(s) Im(s) - Re(r) Im(t) - Im(r) Re(t)
      = Im(s^2-r t).
Thus the global Airy dimension is 5 if all three complex periods vanish, 1 if this Pfaffian is nonzero, and 3 otherwise. Dimension 4, or rank-one obstruction, is impossible even on arbitrarily many holes: each nonzero skew matrix has rank at least two. With multiple loops stacked rank3 is possible. This is a literal Pfaffian/period bridge: the first moment s is the bridge between zeroth and second moments, not an analogy by numeral.

**All allowed dimensions attained with rational isothermal f.** At all examples delete poles and zeros of f', so the direction net is regular; zeros add no residues. Local coordinates need not be globally injective.
- Dimension 5: f=z on any punctured region, h=1.
- Dimension 3: f=z-1/z, h=(1+z^-2)^2. At zero (r,s,t)=(0,2,0); this kills b, not a or c. The old stress period rank is ZERO: five global stresses, only three admitting global Airy.
- Dimension 1: f=z-(1+i)/z. At zero (0,2+2i,0) gives Pfaffian8, full rank4. Pressure anchor survives.
- Dimension 2: f=z-1/z-1/(z-1). Exact Laurent moments at 0 are (4,4,0), at1 (-4,0,4). Both kill v; the real constraints 8u+4c=0 and 4a-4c=0 are independent. Hence stacked rank3 and dimension2. The pressure-only obstruction kills v alone in this example, so it allows four global stresses.

These rank statements can be checked directly by residues: if g=f'=1+sum c_j/(z-j)^2 then r_j=2c_j D_j, s_j=j r_j+2c_j G_j, t_j=j^2 r_j+4j c_j G_j, where G_j and D_j are the constant and linear parts of the remaining Laurent terms. The missing cubic Laurent term of g^2 is why the last identity is exact.

Roots: S285 pressure-anchor shear, old rooted-four Pfaffian parity packet, and the integral staircase augmentation split. The fixed-loop rank is even just as a skew tournament matrix rank is even; but stacking multiple loops can make odd rank3, so the local skew property is not a global even-rank guarantee. This complements the current marked incidence/period read work without identifying any tournament object with an elastic field.
