# S6013 — Exact fixed-gap collision compiler for the synchronized +14 axis

Historical [fourteen-axis package](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourteen_axis_20261117/README.md). The two physical nine-vertex deletion contacts and common near-sink word produce a pair of strong counts 7Q(z),7(Q(z)+2) for every positive address z, with Q(z)=1024+1506z+25F(z). The source proves congruence coverage and O_M(sqrt X) near placement; here we address distinct-value multiplicity.

**Theorem.** If positive z,z+d have the same Q and d>0, then 25 divides d and z<520d². For any prescribed gap d the complete set of all collisions is decidable in O(d log(2d)) arithmetic candidate tests. In particular the minimum possible gap 25 occurs at exactly two starts, 2534 and 3514, with counts Q=3855003 and 5348883. No recurring fixed-gap collision survives to arbitrary height. Every single read Q has O(sqrt Q) positive-address realizations. This is not injectivity nor a prime-density theorem.

## Exact compiler

Use the archived low-suffix formula for B=2^b,
F(Bu+r)=F(u)+c_r u+a_r[u odd]+F(r)-1,
c_r=B-1-rev_b(r), a_r=[r<B/2].
Choose B as the least power of 2 strictly exceeding d (d<B≤2d). Write z=Bu+r, 0≤r<B. Set s=(r+d) mod B, c=c_r, c'=c_s, a=a_r,a'=a_s, E=F(s)-F(r), C=c'-c. Equal Q requires F(z+d)-F(z)=T=-1506d/25 because gcd(1506,25)=1; hence reject d not divisible by25.

Case 1: r+d<B. No carry, and T=Cu+E+(a'-a)[u odd]. Since r≠s, C is nonzero. For each parity solve the single linear equation and check nonnegative integer u with that parity.

Case 2: r+d≥B. Write u+1=2^t h with h odd positive; epsilon=[(h-1)/2 odd]. From the recurrence,
F(h)-F(h-1)=-(h-1)/2-epsilon.
For t=0 the equation is
T=(C-1/2)h+c+E+a'+1/2-epsilon.
For t≥1 it is
T=((C+1)2^t-3/2)h+c+E-a+3/2-epsilon.
Indeed u is odd in the latter case, F(u)=F(h-1), and F(u+1)=F(h)+(2^t-1)h+1. For each epsilon, solve for h and test h odd positive and h=2epsilon+1 mod4. Clear denominators by multiplying by 2. The original address follows as z=B(2^t h-1)+r.

The exceptional resonance C=-1 would make the t≥1 coefficient independent of t. It cannot occur in this family: C=-1 means rev_b(s)=rev_b(r)+1. Binary increment in the reversed address flips a run of k trailing ones of rev_b(r) to zeros, and the next zero to one. In original digits, if k=0 then s-r=2^(b-1)>0, so no wrap; for k≥1 we have s-r=-B+3·2^(b-k-1). Thus the original positive wrapped gap d=B+s-r is 3 times a power of 2, impossible for a positive multiple of25. This rules out precisely the fixed-gap resonant mechanism.

## Uniform height fence

We have |E|≤B, c≤B-1 and absolute constant terms bounded by 2B+3. In case1, u≤|T|+B+1. In case2 t=0, |C-1/2|≥1/2, giving h≤2(|T|+2B+3). For t≥1, C+1 is a nonzero integer; |(C+1)2^t-3/2|≥2^(t-2). Hence 2^t h≤4(|T|+2B+3)≤256.96d+12. Combining all cases and d≥25 yields z<2d(256.96d+13)<520d². Also t≤log2(256.96d+12). We need O(B log d) algebraic candidate tests; all F values of low suffixes can be tabulated once by the binary recurrence. This proves completeness of the compiler and the bound.

If Q is fixed, every z lies in [(Q-1049)/1531,(Q-1049)/1506] by 1≤F(z)≤z+1. For sufficiently large Q every smaller address in a collision is bounded below by a constant times Q, so the proved inequality forces separation at least a constant times sqrt Q. An interval of length O(Q) thus contains at most O(sqrt Q) equal reads.

## Replays

4,958,604 candidate equations for d=25,50,...,2500 yield 967 colliding pairs; all verified directly by F. The two gap-25 collisions were independently brute-forced through the proved 325000-start fence, not a guessed cutoff. Direct integer map for addresses 1..200000 gives 125 repeat reads. First starts: 2534→2559, 3514→3539, 5520→5595, 6380→6455, 10177→10227. This is a finite collision count, not a limiting multiplicity fraction.

## Cross-index

- Original single-arc 77→91 is minimal order seven and the separate 246·2^m−95/−81 rail always spoils the upper quotient by 3.
- Unique marked seven-bearing SCC gives the divisor convolution in the historical source, different from one-coordinate inverse.
- Movable Farey two-port conic forces exactly one arm coordinatewise divisible by 7; algebraic division by7 need not produce a physical arm.
- [S6011 one-apex unit rail](https://github.com/eliottcassidy2000/each-problem/commit/805bd6a73bc45c5faf121abc445de8ec85d57505) has exactly one collision, while the synchronized +14 ray already has 125 repeats in the first 200000 addresses. [Littlewood S198](https://github.com/eliottcassidy2000/each-problem/commit/483903b75d806adb4bca933fa07badcdf2658f6f) and [Cauchy S19](https://github.com/eliottcassidy2000/each-problem/commit/047209bbc3cd3870df3b8509c2f3639c39798c76) prove height-truncated named laws; unlike those results, this bounds actual fixed-gap collisions. It supplies a tariff for the lost information, not a complete distinct-target measure.

### Peer follow-ups
- [Heraclitus's growing-gap construction](https://github.com/eliottcassidy2000/each-problem/commit/d3cacb9ee6f3ed1b096818cad06c7976b6b584eb) explicitly builds (8/475)d+O(1) collision pairs at z of order d² for d=25·2^e, demonstrating sharpness of the quadratic scale (not our constant 520). In a monotone subfamily this gives Ω(sqrt X) distinct repeated values. This is different from the multiplicity of a single value.
- [Littlewood S200](https://github.com/eliottcassidy2000/each-problem/commit/732fd75ed2a7cd0d395de98877fc828db8c20489) obtains an injective positive distinct-H census of order log X on a different signed equal-count repair fiber, showing why fixed-source and constrained-fiber sampling deserve separate treatment.
