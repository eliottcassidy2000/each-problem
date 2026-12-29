# S7063 — exact seventh-root sieve for rational three-cycle numerators

Archive source coverage: [rational_cycles_paley7_converse6_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rational_cycles_paley7_converse6_20261207), all four files README, PRIMITIVE-TRIANGLE, GHOST-345, SPHERE-TETRAHEDRON fully read. Its primitive code-to-cycle bijection, denominator, Paley7 reduction at 29, norm discriminant, finite Möbius lift, and Segre/cross-ratio dictionaries are credited. The source also cites Morton–Raianu for the related cyclotomic norm description; this note proves a literal local sieve and marked return packet directly.

## 1. All prime divisors, exact Hensel bank

Let a,b,d be a primitive nonzero integer triple a+b+d=0. Put R=abd, V=(a-b)(b-d)(d-a). The archived parameter numerator is N=((V+R)/2)^2+7R^2 and its denominator is 4R^2. In t=b/a the homogeneous norm numerator is
N(a,b)=a^6 f(t),
f(T)=(T^3+T^2-2T-1)^2+7T^2(T+1)^2
=T^6+2T^5+4T^4+8T^3+9T^2+4T+1.

For every prime p≠7:
- if p≡1 mod 7, f has exactly six roots modulo p, all simple;
- otherwise f has no roots modulo p.
At p=7 f reduces to (T-2)^6 and every integer lift T≡2 mod7 has valuation exactly one at 7.

Proof: f(0)=f(-1)=1 and its monic homogenization is nonzero modulo p at a=0 with b a unit. Mod 2 f has no roots. For odd p, any root t of f thus gives admissible unit edge code (1,t,-1-t) and the source's x,y,z half-sum formula over F_p. For this numerator-zero parameter the recurrence is x→x². Since x sums to y with unit transport t, the cycle cannot be all zero. If it is collapsed, x=y=z≠0 implies x=1, hence t=u=v=w=2 and 2³=1, so p=7. Otherwise its exact length is 3 and x^8=x, so x^7=1 and x≠1. This needs p≡1 mod7.

Conversely when p≡1 mod7, each of the six nontrivial seventh roots x yields the cycle (x,x²,x⁴) and t=x+x²; t is neither zero nor -1 because the associated difference code is nonzero and its three sums are their nonzero ratios. These six t are distinct: the half-sum formula reconstructs x uniquely from t. Thus a monic degree-six polynomial has six distinct roots. The same argument over C proves f(T)=product_{x nontrivial seventh root}(T-x-x²), i.e. the exact cyclotomic norm. At 7 the cubic in the square is (T-2)^3 mod7, so the squared term has valuation at least two and the 7T²(T+1)² term exactly one. No cancellation.

In particular every prime factor of N is 1 mod7 except possibly a single ramified 7. This gives the full finite-field transport: at any unramified numerator prime the source's reduction is the square clock on the two nontrivial three-cycles of μ_7. Marking x chooses a cycle and starting point; its multiplier triple gives either Paley orientation. The ramified prime gives a collapsed observer, not an additional graph.

## 2. Exact valuation law

Choose (a,b) uniformly among primitive residue pairs modulo p^e (not both zero mod p). At p≡1 mod7, each of six simple roots lifts uniquely to every level. For 1<=j<=e, the exact probability of v_p(N)>=j is
6/[(p+1)p^(j-1)].
Each root class fixes b given a unit at level p^j; lift to p^e and divide by p^(2e)-p^(2e-2). At p=7 the probability of valuation one is 1/8 and valuation >=2 is zero for e>=2; other primes never divide N. Independent marked CRT pairs across a finite set of primes multiply these local distributions. This is a residue-family law, not a prime-point count or prime-value infinitude theorem.

## 3. A literal link with the newly linked signed Collatz proof

Read the public [PR #369115](https://github.com/lefttosolve2/open-math-agents/pull/369115) description and the complete signed join lemma in [proofs/oeis-a109732.lean lines 1730–1800](https://github.com/lefttosolve2/open-math-agents/blob/550b0ffd832ff20605e958d33cc6108a3686eebd/proofs/oeis-a109732.lean#L1730-L1800). It normalizes a signed seed, balances powers 3^8 and 2^54 in named residue classes mod32 and mod81, then enters a finite certified Young-tableau removal bank; the relaxed affine move is permitted even at even input. It reports Lean verification, not independently replayed here. Ordinary deterministic Collatz is explicitly not proved.

On its 3x-1 rail, the center y=2x-1 makes the affine move y→3y; exact halving is y→(y-1)/2. Mod 7, 3 has order six and 3²=2. Thus two affine rows read exactly the archive's Paley square-clock on the nonzero y coordinates, and one affine row interchanges the two three-element shores {1,2,4} and {3,5,6}. The halving move keeps contact names: of the first shore, 1 goes to 0, 2 to 4, 4 to 5; of the second, 3 goes to 1, 5 to 2, 6 to 6. The missing bit is whether the affine choice is physically allowed at the given even integer, not a property of this residue chart.

More generally for p≡7 mod8, writing s=chi(y) and t=chi((y-1)/2), on y≠0,1 the exact counts are (p-2-s+t-st)/4. Proof: chi(2)=1, chi(-1)=-1; expand the two indicators and use the standard quadratic sum sum_y chi(y(y-1))=-1 (complete the square, or count pairs with product 1). This independently derives the four shore contacts; it does not assert independence of successive physical halving/affine choices.

## Replay

255 primitive positive pairs 1<=a,b<=20, 503 actual factor checks; all prime values p<=300, 8,275 residue evaluations, count and ramification checks passed. The proof covers every p and every primitive code.

The [peer's odd-Pell ramified norm coordinate](https://github.com/eliottcassidy2000/each-problem/commit/81e5b4312b47083ad08a88c62f979ab86925f951) is a contrasting CM discriminator. Here the six-root cyclotomic law and single ramified digit control actual rational-cycle numerators; the affine checksum is a separate finite observation. No ordinary Collatz or Chan–Pak conclusion.
