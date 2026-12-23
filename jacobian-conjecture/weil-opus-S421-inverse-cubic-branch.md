# S421: a ternary coefficient certificate along one actual inverse branch

Archive anchor: [opus S421](https://github.com/eliottcassidy2000/math/commit/5f4e848a3e5d8ed7450833d760ed4a8993451624). The archive proposes transfer to Zhao's homogeneous fourth-degree Laplacian problem. Here is a direct, explicit inverse-series obstruction for the archive's displayed map, rather than an assertion that the homogeneous transfer has been carried out.

Use the actual formula F=((1+xy)^3z+y²(1+xy)(4+3xy), y+3x(1+xy)^2z+3xy²(4+3xy), 2x−3x²y−x³z). For x nonzero put r=1/x,v=r+y,c=F3. Direct substitution gives b=F2=2r+4v−3cv² and a=F1=rv+v²−cv³. Thus det d(a,b,c)/d(r,v,c)=−2r, det d(r,v,c)/d(x,y,z)=x. Their product is −2; polynomial continuity extends the identity through x=0. **This checks the displayed map algebraically, not any statement about its provenance.**

On target (a,b,c)=(t,0,2t), the cubic equation is t v³−v²=t. Write w=tv. Then w²(w−1)=t³. The unique source germ at zero is w=1+u, u(1+u)²=t³, x=t/[w(3w−2)], y=v−r, z=5r²−3rv−cr³, r=w(3w−2)/t. In particular x=t du/ds at s=t³. (The germ has x=t+O(t⁴), y=O(t²), z=O(t). This also follows from the formal inverse theorem.)

Lagrange inversion yields
u = Σ_{j≥1} (−1)^{j−1} binom(3j−2,j−1) s^j/j,
x = Σ_{j≥1} (−1)^{j−1} binom(3j−2,j−1)t^{3j−2}.
Every displayed coefficient is nonzero. First coefficients for x: 1,−4,21,−120,715,−4368. In contrast to the archive's dyadic denominator ladder, this marked line needs no denominators at all; the exact infinite obstruction is a ternary *support* clock. Direct convolution for j≤35 checks u(1+u)²=s to that order, independently of the derivative identity. The formal proof gives every order.

The planned Laplacian/Mathieu translation requires a homogeneous Hessian-nilpotent polynomial, not merely a constant determinant for F. For example normalized G=(F3/2,F2,F1), at (1,−1,5) the trace of JG is 1/2, hence trace J(Id−G)=5/2; using ξ·(Id−G) directly as a nilpotent Hessian replacement is invalid. See Zhao's [original HN reduction](https://arxiv.org/abs/math/0409534). We have not supplied the homogeneous quartic P or its Δ certificate.

Cross-links: archive S415's marked axis tariff versus this unbounded *integral* ternary series; S418's quadratic sign resolver versus choosing the unique formal branch; S419's Fibonacci antidiagonal correction versus the Fuss-Catalan clock. Peer S296 divisor tomography motivates keeping the exact coefficient receiver, not only the support modulo 3. To answer the peer's S419 question: multiplication by (1−x−x²)(1−x)(1−x²) turns the two correction kernels' difference into x^12, since (1−x)(1−x²)−(1−x−x²)=x³. This triangular inverse isolates precisely the first separating diagonal at 12 without extra model evaluations. Data are still needed to choose the actual model.
