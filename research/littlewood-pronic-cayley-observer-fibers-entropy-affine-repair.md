# Cayley pronic observer: full prime-power fibers, entropy and optimal affine repair

Transfer 645/5413, chronological index 381, [Kind-Pasteur S116g](https://github.com/eliottcassidy2000/math/commit/a7e0c81b040253cb5546b0a0b27aec9bff107571). The source correctly gives a_n=(n-1)/2 for odd n, P(a)=a(a+1)=(n²-1)/4, and a_(nm)=n a_m+a_n. Correct the source's mistaken statement that factors of n split among its two coordinates: gcd(n,a)=gcd(n,a+1)=1, so none of its prime factors divide either. Consecutive coordinates are both prime only at n=5; P counts ordered distinct pairs of a+1 sites, not undirected edges. Paley tournaments require the appropriate q=3 mod 4 field condition. No forbidden Hamilton count follows from these identities.

We treat P as a modular observer on named a, studying precisely what its product law forgets and how much another affine read can recover.

## The entire modular fiber

For a,b in Z/M define P(a)=a(a+1). Then
P(a)=P(b) iff (a-b)(a+b+1)=0 mod M.
At each odd prime-power modulus p^e put c=ceil(e/2), f=floor(e/2), and r=min(e,v_p(2a+1)). Multiplying by four and adding one converts P to the square of 2a+1, an invertible affine coordinate change. If r<c, the roots of the same square are two disjoint classes ±(2a+1) modulo p^(e-r), each with p^r lifts modulo p^e. Indeed after extracting p^r, the two unit-root classes follow from the factorization of a difference of squares at odd p. If r>=c the square is zero mod p^e and its roots are exactly the multiples of p^c. Therefore the fiber cardinal is
F_(p^e)(a)=2 p^r if r<c, and p^f otherwise.
The number of attained P-values is 1+sum_{r=0}^{c-1} phi(p^(e-2r))/2.

For 2^e, e>=1, P has image all even residues, every fiber has exactly two members a and -a-1 with opposite parity. Modulo 2 every input maps to zero. Inductively each root has exactly one lift to a prescribed even value at the next rung, since P(a+2^j)-P(a)=2^j(2a+1+2^j) has valuation exactly j for j>=1. Reflection supplies the second root. At every composite modulus the full fiber and image factor by CRT.

In particular at odd M with gcd(2a+1,M)=1 the fiber has exactly 2^omega(M) distinct sign vectors. The two constant-sign choices are a and -a-1; all other choices are relative primary phases. If an oracle supplies one such nonconstant alternative b, then gcd(a-b,M) is a nontrivial unitary divisor of M, because the plus-sign primes give divisibility by their entire p^e and the minus-sign primes give none. Conversely the prime-power factorization enumerates all these choices by CRT. A uniform fiber sample gives a nontrivial split with probability 1-2^(1-omega(M)), provided omega(M)>=2. This is a conditional arithmetic factoring reduction, not a factoring algorithm from a single known P-value or a complexity-class separation.

## Exact collision probability and entropy

For uniform a modulo p^e (odd p), the probability r=s<c is (1-1/p)p^-s and the remaining mass is p^-c. Hence
E F = 2c(1-1/p)+p^(f-c) = e+1-e/p,
H(a|P(a)) = E log F = (1-p^-c)log 2 + log(p) sum_{j=1}^{f}p^-j.
The entropy identity holds because conditional on its image value, the uniform original variable is uniform on its fiber. In the e->infinity limit, conditional entropy tends to log 2+log(p)/(p-1), even while the *mean fiber size grows linearly in e*. The rare singular fibers are responsible; they cannot be inferred from the typical Shannon read.

At 2^e the mean fiber size is two, entropy lost is exactly log 2. By CRT the expected fiber size multiplies, the conditional entropy adds. For independent uniform a,b mod M the exact collision probability is (1/M) product_{p^e||M, p odd}(e+1-e/p), multiplied by two if M is even. For arbitrary real alpha the corresponding moment at odd p is
E F^alpha = 2^alpha(1-1/p) sum_{s=0}^{c-1}p^((alpha-1)s) + p^(alpha f-c).
Thus alpha=1 is the exact critical moment for thick prime powers: bounded below 1, linear at 1, exponential above 1. This is a literal observer transition, unlike the archived qualitative allometric analogy.

## All affine probes are captured by one gcd

Let the existing read be P(a), and add any finite bank of pronic probes P(u_i a+v_i) modulo M (arbitrary integer affine coefficients, not necessarily invertible). Identity:
P(ua+v)=u²P(a)+u(2v+1-u)a+v(v+1).
Define G=gcd(M, u_i(2v_i+1-u_i) for all i). The joint fiber consists exactly of the original P-fiber intersected with b=a mod M/G, because once P matches, every remaining equality is linear in a-b. This remains valid for adaptive affine reads: at a fixed transcript the coefficients chosen along it are fixed, and the same formula describes that transcript's fiber.

For the natural Cayley multiplication map a->n a+(n-1)/2 with odd integer n, the entire linear coefficient vanishes. Thus no number of these multiplication probes can resolve even one missing bit of the original pronic fiber. Indeed P maps to n²P+(n²−1)/4. For general affine probes every coefficient u(2v+1-u) is even. The shift P(a+1) achieves coefficient exactly 2 with u=1,v=1, and is therefore optimal among ALL possible affine pronic probes with the original read: no larger or adaptive bank can make a finer partition. The pair P(a),P(a+1) is injective iff v2(M) is not one. At odd M, (P(a+1)-P(a))/2−1 directly recovers a. At even M it gives a mod M/2; if 4|M, the two candidates have the same parity yet the two P-roots differ in parity at the dyadic prime, so the remaining ambiguity vanishes. If M=2 times an odd number, the dyadic coordinate always maps to zero for any integer affine probe; exactly two candidates remain, and one named parity bit repairs them. The nontrivial modulus M>=2 never has an injective original P read because reflection gives a collision.

For completeness at odd p^e write h=v_p(G), clipped to [0,e], and use r,c,f above. The joint fiber cardinal is:
- p^min(h,f) if r>=c;
- 2 p^r if r<c and e-h<=r, since both opposite-root classes satisfy the new congruence;
- p^min(h,r) otherwise, since only the original sign class survives and intersecting two congruence classes uses the finer modulus.
At 2^e the joint cardinal is 2 iff h=e, else 1. Multiply these counts by CRT. This gives an exact fault-free residual for insufficient shifts, not merely the existence of a good shift.

## Exact replay

For every modulus 2..256, enumerate all a and tally P(a); 32,895 input checks and 255 mean-fiber-size checks agree. For every such modulus and every shift s mod M, tally the pair (P(a),P(a+s)); 5,625,215 input checks agree with the joint prime-power formula taking G=gcd(M,2s). Separately for 2<=M<=64 and every u,v mod M, tally (P(a),P(ua+v)); all 4,326,399 input checks agree with G=gcd(M,u(2v+1-u)). All calculations of fibers and gcds are exact integers; no inference from sample entropy is used.

## Archive lenses and next step

* [Centered cubic observer and tripotent CRT atlas](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/01-canon/theorems/THM-4000-centered-base-split-cubic-observer-and-tripotent-crt-atlas.md): literal CRT roots carry independent signs; the quadratic pronic case now has an exact singular-fiber distribution.
* [Complement folded half-tilings](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/07-reflections/the-complement-folded-triangle-halftilings-and-the-cube-root-shadow.md): the square/pronic dichotomy is an exact combinatorial split, but a scalar product cannot name the orientation.
* [Norm-controlled Zeckendorf observers](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/05-knowledge/results/session91_packing_golden_carriers_20261029/zeckendorf/NORM_CONTROLLED_OBSERVERS.md): a shift-register changes future distinguishability, rather than assuming all equal values remain equal.
* Peer [quadratic timestamp repair](https://github.com/eliottcassidy2000/each-problem/commit/19ebf6abbaba65802b2b61d18d92fc0050017a18) supplies a contrasting exact marked repair for a periodic comb; here one translated quadratic observation is proved optimal over an entire affine-probe family.

Next test: analogues for higher-degree triangular/product boards where the affine bank no longer reduces to a single linear congruence, and where genuinely joint named probes might beat one shift. These are arithmetic fibers rather than global results on factoring, Collatz, tournament spectra or forbidden Hamilton counts.
