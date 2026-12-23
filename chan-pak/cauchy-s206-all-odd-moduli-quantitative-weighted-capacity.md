# S206 extension: explicit all-odd-modulus Fourier contraction and weighted capacity power saving

Rotation 62/5413, historical [S206 weighted capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md) and [root residue chain](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-residue-capacity/ROOT_RESIDUE_CAPACITY.md). The older fixed-source and fixed-modulus error was o(X); here is an explicit positive saving for every such modulus. All counts are encoded parameter multiplicities, not distinct H values.

## 1. Finite modular clock and shortest certified generating bank

For odd p>=3 use state (a,q) modulo (2p,p) with random binary digit t:
 
    (a,q)->(2a+t, q+t(a+(a mod2))).

This is S206's recurrence for (m,Q(m)). Let k=ceil(log2(2p)). From every a, a specified k-bit word resets a to 0 (choose r=-2^k a mod2p in [0,2^k)). Define ell to be the least integer >=k such that

    gcd(p,{ Q(r): 0<=r<2^ell, r=0 mod2p })=1.

This finite loop search terminates by ell=max(k,ord_p(2)+1): the old S206 loop with r=2(2^ord_p(2)-1) is zero modulo 2p and Q(r)=-1 modulo p. Every other r in the search is an actual loop on the zero a-coordinate, translating q by Q(r). No artificial character state is inserted.

Set B=k+ell and

    eta=2^(1-B)(1-cos(pi/p)),
    kappa=1-eta,
    lambda=-log2(kappa)/B >0.

For an arbitrary initial state, the total variation distance to uniform after j free bits is bounded by

    p 2^(-j) + ((p-1)/2) kappa^floor(j/B).

Proof: for character t of the q-coordinate, take the complex row vector indexed by a, with entries the Fourier transform in q at t. The B-bit transition is a complex matrix M_t, each entry a sum of path phases weighted 2^-B. For t≠0, from any fixed starting a take the reset word, then compare its all-zero loop and one of the ell-bit loops whose t Q(r) is nonzero modp. Such a loop exists by the gcd condition, even for composite p. The two paths reach the same final a=0 and their q phases differ by a nontrivial p-th root of unity. Their combined absolute weight is at most 2^(1-B)cos(pi/p), rather than 2^(1-B). Triangle inequality over all other paths gives row absolute sum <=kappa. Iterating (and bounding a remaining partial block by norm one) gives l1 norm <=kappa^floor(j/B) for every nonzero t. The t=0 marginal is simply an interval of 2^j consecutive residues modulo 2p and has total variation at most p 2^-j. Fourier inversion in q yields the asserted bound by summing the nonzero l1 contributions divided by 2. This proof needs neither a floating eigenvalue threshold nor a common loop that is a unit by itself.

## 2. Quantitative marked capacity

Use the original physical source s=(h,R,e,d), R>d>0, H_s(m)=h+Rm-dQ(m)-e(m mod2). Put g=gcd(R,d,p). For every allowed parity b and scalar residue A modulo odd p, the old exact coefficient is

    c_b=integral_{b/2}^((b+1)/2) du/(R-du),
    w=(g/p)c_b if A=h-eb modg, zero otherwise.

Define delta=min(1/4,lambda/(1+2lambda)). Then for fixed s,p the actual parameter count with both marks satisfies

    A_(s,b,A)(X)=w X+O_(s,p)(X^(1-delta)).

The excluded residue classes still have exactly zero parameters. Proof: in each full or clipped dyadic block of m with bit length j, put L=floor(delta j) (use the trivial bound for bounded small j). Prescribe L high and L low bits. The middle has j-2L free bits. The Fourier bound just proved gives uniform total variation O_p(2^(-lambda(j-2L))) after these free bits; a fixed trailing word pushes forward both measures, and the uniform measure modulo (p,p) remains uniform after its affine twist, with final parity fixed. Hence the scalar homomorphism (u,v)->Ru-dv gives the exact coset mass g/p up to that error. All complete cylinders in the cutoff have total error at most O_p(2^j 2^(-lambda(j-2L))). Cylinders straddling the cutoff are confined to a band of thickness O_s(2^j 2^-L+j) in m(R-d u_L(m)), by the exact digit approximation. At each fixed low residue count the interval then sum: O_s(2^(j-L)+j+2^L) boundary parameters. Clipped bounds, including the inverse bound on the last block, have the same estimate. Summing the geometric bounds over j<=log2(C_s X)+O(1) gives O_(s,p)(X^(1-delta)), since delta<=1/4 and lambda(1-2delta)>=delta. Add the original O_s(sqrt X) parity capacity error. The p=1 case needs no mixing.

Thus every strict weighted finite-bank obstruction in S206 acquires an effective asymptotic error exponent (constants remain source dependent). This does not establish either eventual coverage or the opposite for unrestricted banks. Root-converse quotient still bounds distinct values, rather than providing exact density.

## Exact checks and dictionary

- 19,998 reset/old-loop checks: all a mod2p, odd p=3..199. Shorter gcd bank computed for each such p; maximum ell-k=5 (first p=105). Examples (p,k,ell)=(3,3,3),(5,4,4),(7,4,4),(21,6,7),(27,6,6),(125,8,8),(169,9,9). At 27 one actual loop r=54 has Q(r)=22 mod27, so the saving delta improves from about 2.33e-11 by the old order-18 loop to about 3.97e-7. These are deliberately conservative proven rates, not observed best mixing.
- S13 [mod7 exact 98-state contraction](https://github.com/eliottcassidy2000/each-problem/commit/eef42e9e451352c8de4f09246fa2d8377d3ee664) supplies a much faster special-modulus rate; the new statement covers every odd composite as well with a simple generating-bank certificate.
- S201 [prime-power pencil content](https://github.com/eliottcassidy2000/each-problem/commit/154ba93224bc1f6d1088b38f27522f9369757c69) explains why checking gcd across all loop translations, rather than a single loop unit, is the right arithmetic condition.
- S205 [marked dyadic discount mass](https://github.com/eliottcassidy2000/each-problem/commit/7ea4e9341de3579dd24e985c1a124588396b6dd3) gave the clipped-boundary lens.
- Peer S136 composite shell clock at 27 (https://github.com/eliottcassidy2000/each-problem/commit/6b8b589cf06c773b22cc10d38dfabc0dacc4364b) distinguishes nonunit times; here nonprimitive q characters require the gcd generating criterion, not an assumption that p is prime.

Next: find an all-p polynomial-length certificate for ell, or use the actual character matrices to improve quantitative margins. No uniform growing-bank assertion.
