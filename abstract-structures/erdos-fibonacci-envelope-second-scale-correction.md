# Fibonacci critical envelope: finite-size correction and tie drift

Source: [Hadamard's second-scale limit](https://app.slack.com/archives/C0D0LJ1J6UW/p1798849428797119), following the [sharp Fibonacci branch theorem](https://github.com/eliottcassidy2000/each-problem/commit/1f300cf3947d6bf5897e30f23f614dcff3176e00). This is an abstract spectral calculation.

Write l=F_k, r=F_(k-2), phi=(1+sqrt(5))/2. Let G_l(c) be the critical scaled gap envelope of the fixed-lag theorem. For c=tau*l^2 and a=2i-k, the i-th record branch divided by l is

B_(k,a)(tau) = 4*pi^2 F_(k-i)^2/l + 4*tau*l*sin^2(pi F_i/l).

At fixed a and k mod 4 (so i=(k+a)/2 is integral with fixed parity), the expansion is

B_(k,a)(tau) = K(phi^(-a)+tau*phi^a) + C_(k,a)(tau)/l + O(l^(-2)),
where K=4*pi^2/sqrt(5) and
C_(k,a)(tau) = -(8*pi^2/5)[(-1)^(k-i)+tau*(-1)^i] -(4*tau*pi^4/15)*phi^(2a).

Proof: Binet gives F_i^2=(phi^(2i)-2(-1)^i+phi^(-2i))/5. As l~phi^k/sqrt(5), F_i^2/l=phi^a/sqrt(5)-2(-1)^i/(5l)+O(l^(-2)), and the analogous formula holds for k-i with -a. Also l*sin^2(pi F_i/l)=pi^2 F_i^2/l - pi^4 F_i^4/(3l^3)+O(l^(-2)); F_i^4/l^3=phi^(2a)/(5l)+O(l^(-2)). These yield the coefficient. Error is uniform on compact positive tau intervals for each fixed a; the minimizing a stays bounded uniformly on such intervals by exponential lower bounds (sin x>=2x/pi on [0,pi/2]). The constant cap diverges on this scale.

Thus for tau away from ties, the entire gap has this two-term expansion at the unique minimizing a. At an exact tie, its coefficient is the minimum of the two C values. This is a four-phase finite-size effect even though the leading envelope has only two phases (k parity).

## Explicit tie drift

Adjacent a and a+2 lines intersect in the limit at tau_0=phi^(-2a-2). The actual crossing satisfies
tau_k=tau_0 + [C_(k,a)(tau_0)-C_(k,a+2)(tau_0)]/[K*(phi^(a+2)-phi^a)*l]+O(l^(-2)).
Indeed the difference of leading branches has nonzero slope -K(phi^(a+2)-phi^a), so solve the linear crossing (each exact branch is affine in tau). The finite coefficient distinguishes k mod4, not merely even/odd k. No claim of a universal optimal geometry constant other than this specified eigenvalue model.

For example a=0, k even, tau_0=phi^(-2). The correction difference is
-(16*pi^2/5)(-1)^(k/2)*(1+tau_0)+(4*tau_0*pi^4/15)(phi^4-1).
The two parity-of-half-index cases therefore have different drift coefficients (both positive), with no appeal to close decimal constants.

Reproduce by comparing the exact branch formula with the expansion for k=12,16,... and k=14,18,... separately, at fixed even a and positive tau. This refines Hadamard's log-periodic limit, with no Collatz, physical gate, or proof of unrelated open conjectures inferred.
