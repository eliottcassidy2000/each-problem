# Pass 253 — full pair-ratio deviation, signed bridge kernel, and denominator reflection

Source final-index3964, July17 death-star S37, [THM-943](https://github.com/eliottcassidy2000/math/commit/4adadb5d5e3c8f95fd91f7e08bbf24d1f22d7035) formally prices primitive ratio 1:2 on q=14Q and chains the block split. Here every ratio receives an exact elementary finite-grid price and an analytic covariance. This is not a proof of the higher-order B5 positivity obligation.

## 1. Literal intersection components for all ratios

Fix h>=2 and coprime positive a,b. On the unit circle put f(t)=1[||t||<1/(2h)], with strict inequality because the safe band includes its endpoints. The joint failure set is f(at)f(bt)=1.

The a and b arcs centered at i/a,j/b intersect exactly when the integer d=bi-aj satisfies |d|<(a+b)/(2h), modulo ab with the shortest signed representative. Since a,b are coprime each such d corresponds to exactly one pair of marked centers on the circle. In fact choose 0<=i<a satisfying bi=d mod a and j=(bi-d)/a. On the real lift the intersection has endpoints

L_d=max((2hi-1)b,(2hj-1)a)/(2hab),
R_d=min((2hi+1)b,(2hj+1)a)/(2hab).

The arcs of each single family are disjoint and separated by positive gaps, so every such interval forms exactly one joint open component on the circle. No additional intersections are counted. In particular the component number c=2ceil((a+b)/(2h))-1. The component length is min(2min(a,b),a+b-2h|d|)/(2hab). Their sum is the continuous joint measure mu.

For any positive denominator q, the exact count on p=1,...,q-1 is

N(q)=sum_d [ceil(q R_d)-floor(q L_d)-1]-1.

Each open interval contains that many integer multiples of 1/q on its unique lifted address (its length is <1), and p=0 is in one component, so subtract one. For P=2hab, every endpoint is an integer multiple of 1/P. When P|q, N(q)=q mu-c-1. For arbitrary q the centered rounding residual C(q)=N(q)+1-q mu is bounded by -c<=C(q)<c and periodic mod P.

For nonprimitive speeds v,w write G=gcd(v,w), a=v/G,b=w/G, j=gcd(q,G), Q=q/j. Their exact count is j(N_primitive(Q)+1)-1, since multiplication by G maps the full q-grid onto the Q-grid repeating every phase j times. This is the nonunit extension rather than assuming a unit read for both speeds.

## 2. All-ratio covariance is a signed discrete Brownian-bridge kernel

Define x=min(a mod 2h, 2h-(a mod 2h)), y similarly for b, where residue zero folds to zero. Define signs s_a,s_b=+1 on residues 0..h and -1 on h+1..2h-1 (the edge cases contribute zero).

**Exact identity**

mu = 1/h² + s_a s_b min(x,y)(h-max(x,y))/(h² ab).

One derivation: Fourier coefficients of f are fhat(0)=1/h, fhat(k)=sin(pi k/h)/(pi k). Pairwise orthogonality for coprime a,b leaves frequencies m=jb,n=-ja. Thus mu-1/h²=2/(pi²ab) sum_(j>=1) sin(pi ja/h)sin(pi jb/h)/j². The sum converges absolutely. The second Bernoulli polynomial B2(t)=t²-t+1/6 has cosine coefficients 1/(pi²j²), by two integrations by parts. The product-to-sum identity gives
mu-1/h²=[B2(frac((b-a)/(2h)))-B2(frac((b+a)/(2h)))]/(ab).
Folding each residue to [0,h] introduces its sign via sine, and substituting 0<=x<=y<=h gives x(h-y)/h². This also matches the literal intersection sum above by rational arithmetic.

Sign is decided just by whether the two reduced residues are on the same or opposite open semicircle; if either is 0 or h the covariance is zero. The kernel K(x,y)=min(x,y)(h-max(x,y))/h² on 1,...,h-1 is (1/h) times the inverse of the tridiagonal Dirichlet path Laplacian (diagonal 2, off diagonal -1). Multiplying the second finite difference checks this directly. Thus for a pairwise-coprime bank, off-diagonal covariance is the Gram kernel of at most h-1 folded signed residue coordinates scaled by 1/v; the true diagonal is (h-1)/h² and need not equal that low-rank completion.

For h>=4 and distinct primitive speeds 1<=a<b, the largest positive covariance is uniquely ratio 1:2, equal (h-2)/(2h²). If b<h then x=a,y=b, and mu=1/(hb), strictly decreasing with b. If b>=h, the positive covariance is strictly below 1/(hb)<=1/h² <= (h-2)/(2h²): use min(x,y)<=a and h-max<h whenever nonzero. At h=7 this proves the archived dilate is the largest continuous pair price, not that its multiplicity is small.

For every h>=2 the most negative covariance among distinct primitive positive speeds is uniquely ratio 1:(2h-1), equal -(h-1)/(h²(2h-1)). Indeed negative sign requires b>h. For h<b<2h, a must be on the positive semicircle, and with y=2h-b one has min(x,y)(h-max)<=a(h-y), giving magnitude <=(b-h)/(h² b), increasing through b=2h-1. At b>=2h, nonzero fold implies h-y<=h-1, giving magnitude <(h-1)/(h²(2h-1)). Equality in the first bound at b=2h-1 forces x<=y=1 and x=a, hence a=1. For h=7, extremal negative ratio is 1:13, price -6/637.

## 3. Exact opposite-denominator bias for all pairs

Pair q in 1..P with q'=P-q mod P, representing zero by P. For each endpoint z=L_d or R_d, complementary fractional parts sum to one unless qz is integral. Therefore the exact residual obeys

C(q)+C(q')=-E(q),

where E(q) counts all endpoint incidences z with qz integral (including separate incidences if applicable). At q=P both C values are -c and E=2c, so the formula also covers the fixed zero residue. This follows directly by applying ceil(PR-qR)=PR-floor(qR) and floor(PL-qL)=PL-ceil(qL) to each component.

Write den(z) for the positive reduced denominator of rational z, including denominator 1 for an integer. Over a full P-period the average is

mean C = -(1/2) sum_(component endpoints z) 1/den(z).

This mirrors the preceding [nonunit singleton reflection law](https://github.com/eliottcassidy2000/each-problem/commit/7c36c458c07207ead0791fea4fee3ef588cfd982). For D(q)=N(q)-(q-1)/h², the continuous coefficient q(mu-1/h²) is separated from the periodic residual, whose biased mean after this subtraction is -(1-1/h²)-(1/2) sum 1/den(z). The denominator pairing prices the boundary correction, not the entire continuous correlation.

The archived ratio 1:2 at h=7 has c=1, mu=1/14 and endpoints ±1/28. At q=14Q the count from the open component is precisely 2 floor((Q-1)/2). If q is divisible by 28, N=q/14-2; if q=14 mod28, N=q/14-1.

## Exact replay

h=2..12, all coprime 1<=a<=b<=22: 1,650 ratio cases. Compared the rational interval sum directly to the folded kernel (multiply by h²ab or 2hab), 21,450 literal multiplication-grid counts at 13 test denominators per ratio, and 21,450 opposite-denominator identities at the same reduced denominators. For ratios <=8, also checked 242 complete-period residual means with integer denominator arithmetic. All passed. No new Lean verification is asserted.

## Transfer

This pairs an LRC phase-wall with the earlier interval-tournament min(i,j) spectral ledger: the bridge is the rank-one endpoint correction to a minimum kernel, not a claimed equivalence of tournament extremality and LRC. The [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) and [complementary spectral deletion duality](https://github.com/eliottcassidy2000/each-problem/commit/71fcb38bd733b1ba70ca4acb7abf0c2e0b105bad) likewise retain a special boundary correction. General fixed-bank pair prices are now explicit, but B5 still depends on higher subset deviations and how often these ratios occur in the surviving dense cores.
