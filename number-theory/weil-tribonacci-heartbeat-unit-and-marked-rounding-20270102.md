# Transfer 1055 — exact unit identity behind the 7/9 heartbeat and the marked rounding law

Source [S106g](https://github.com/eliottcassidy2000/math/commit/71caa915f3ea116e98ddfdbc12d0def07d19c00c), 367-line script and 359-line output. This source numerically observes 7/τ³≈9/8 and mislabels 21 as the last integer of the interval [τ³,τ⁶); it is actually 38. The ratio observation has a much deeper exact reason.

**Unit identity.** For τ³=τ²+τ+1,
9τ¹⁶−56τ¹³=1, hence
9τ³−56=τ^(-13), and 7=(9τ³−τ^(-13))/8.
Indeed the reduced coefficient vectors in basis (1,τ,τ²) of τ¹³ and τ¹⁶ are respectively (274,423,504) and (1705,2632,3136), obtained by the exact recurrence (a,b,c)→(c,a+c,b+c). Their indicated combination equals (1,0,0). In particular τ³−56/9=τ^(-13)/9, not a generic small numerical coincidence: the error is a positive unit divided by 9. This is a precise connection between the 7/9 frame and the Pisot unit, not a tournament-realizability result.

Put u=τ³. Its minimal polynomial is G(X)=X³−7X²+5X−1, from the elementary symmetric functions of the cubed conjugates or reducing G(τ³). The homogenization G_h(p,q)=p³−7p²q+5pq²−q³ gives -1 at (56,9), +83326 at (17105,2749), and -10037 at (17161,2758). G is strictly increasing for x≥6 and these signs bracket the unique real root:
17161/2758<u<17105/2749.
The adjacent finite continued fractions [6;4,2,305,1] and [6;4,2,305] give these two endpoints; the shared partial quotient 305 is forced. In particular the pair (56,9),(17105,2749) forms an integer basis (determinant ±1) with opposite signed approximation errors, 9u−56>0, 2749u−17105<0. For any p,q integers with 1≤q<2749, express (p,q)=a(56,9)+b(17105,2749). If b>0 then a≤−1, if b<0 then a≥1, and if b=0 then a≥1. The corresponding signed errors cannot cancel in these cases. Therefore |qu−p|≥τ^(-13), equality only at (56,9). This gives a large exact second-kind rational separation interval.

The search for parallel nonconstant coefficient pairs of τ^m,τ^n (equivalently rational linear dependence of 1,τ^m,τ^n) over 1≤m<n≤500 yielded exactly four pairs: (3,4), (13,16), (13,17), (16,17), with relations τ⁴−2τ³=−1, 9τ¹⁶−56τ¹³=1, 9τ¹⁷−103τ¹³=2, 56τ¹⁷−103τ¹⁶=1. This is a finite exhaustive search only. The last three are mutually dependent; no claim of all-height classification is made.

**Exact rounding and marked phase.** Let α,barα be the two nonreal conjugates of τ. Their modulus is τ^(-1/2) since the cubic has product 1. Write α=τ^(-1/2)e^(iθ), θ∈(0,π); cosθ=(1−τ)√τ/2. The trace P_n=τ^n+α^n+barα^n is an integer, satisfies the tribonacci recurrence with initial (3,1,3), and
τ^n−P_n=−2τ^(-n/2)cos(nθ).
The phase θ/π is irrational: otherwise some positive m would satisfy α^m=barα^m; irreducibility of X³−X²−X−1 gives a Galois automorphism sending α to τ and barα to another distinct conjugate, impossible by modulus. Consequently every positive-step arithmetic subsequence of n has equidistributed phase. For n≥3 the error is strictly smaller than 1 in magnitude, so ceil(τ^n)=P_n+δ_n with δ_n=1_{cos(nθ)<0}. It never hits zero for n>0 by the irrationality argument.

For the source's heartbeat interval [τ^(3j),τ^(3j+3)), j≥1, its exact number of integers is P_(3j+3)−P_(3j)+δ_(3j+3)−δ_(3j). Let s be the smaller distance from 3θ to 2πZ. The integer correction takes −1,0,+1 with limiting frequencies s/(2π),1−s/π,s/(2π), since a rotating half-circle crosses either endpoint in a strip of length s. Here s≈0.2455153293, so the correction frequencies are approximately (.0390749783,.9218500435,.0390749783).

This remains true conditional on ANY fixed periodic residue bank in j, not just the unconditional histogram. In particular for any modulus M, the whole tribonacci trace state (P_n,P_(n+1),P_(n+2)) modulo M is periodic from the start because its companion determinant is 1. Conditioning on any nonempty state class for (P_(3j),P_(3j+1),P_(3j+2)) splits into finitely many progressions, each with the same equidistribution. Similarly a single upward rounding correction has density 1/2 on every named periodic lane. This is a literal independence of the asymptotic sign from fixed modular trace marks, not uniformity for a growing modulus or arbitrary nonlinear mark. It does not prove that any term in a Sierpiński progression is prime.

**Exact replay.** Bracket τ as L/D<τ<(L+1)/D, D=10^600, by integer sign bisection of x³−Dx²−D²x−D³. Iteratively reduce τ^n into a nonnegative coefficient vector; compare its endpoints to exact P_n by integer arithmetic. All 1000 signs (n=1,…,1000) determined strictly. For j=1,…,332 the heartbeat differences had counts (13,306,13), consistent with the limiting law. Parallel-pair search uses the reduced gcd-normalized pair (b,c) as exact key, not floating comparison. 
