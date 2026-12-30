# Three marked local obstructions: Sierpiński cover towers, reflection medians, and characteristic-two categorical cochains

Research pass, 30 December 2026. Requested sources: [categorical-local-langlands-conjecture](https://github.com/TPColor/categorical-local-langlands-conjecture/tree/a101ce83fad1e895832c267b08b0d7f8a6397c01), [fermat-weber-five-sites](https://github.com/Asctoneriko/fermat-weber-five-sites). The three results below are scoped proofs, not a proof of unrestricted local Langlands, the general Fermat–Weber degree classification, or the Sierpiński minimum.

## 1. Sierpiński: a forced THIRD digit, with a much larger exact covering tariff

Selfridge's k=78557 is an upper bound: the seven covering rows (prime; exponent class) are (3; 0 mod 2), (5; 1 mod 4), (7; 1 mod 3), (13; 11 mod 12), (19; 15 mod 18), (37; 27 mod 36), (73; 3 mod 9). All residues mod 36 are covered and these divisors are proper at every positive exponent. The [PrimeGrid project](https://primegrid.com/forum_thread.php?id=9684) still has five smaller unresolved ordinary multipliers: 21181, 22699, 24737, 55459, 67607. A positive-exponent prime for each, not a negative-exponent prime or a covering obstruction, is needed for minimality. See the [existing docket](https://github.com/eliottcassidy2000/each-problem/tree/main/sierpinski-78557).

We sharpen the [prior CRT-digit bound](https://github.com/eliottcassidy2000/math/commit/21b262a0053e41e80279020b25b5c207f1c2d7af) and [prime-size bound](https://github.com/eliottcassidy2000/math/commit/579691da2a72380244a897e318653e9a87490904) for 21181 by pricing entire layers instead of isolated neighbors.

**Theorem.** Every finite prime covering certificate for k=21181 must contain at least **36,018,457,166,718,593,450** distinct primes q satisfying q≡1 mod 2·9587737³. In particular its largest prime is at least **63,489,723,994,753,447,101,759,101,179,351,259,955,701**. These statements are necessary conditions, not existence assertions.

**Proof.** Set k=21181, r=28, P=k+2^r=268456637, l=9587737. Both P and l are prime by exact trial division; P−1=28l and 2^28≠1 mod P, so l divides ord_P(2).

Let a finite prime cover have common period L (LCM of orders of 2) and A=v_l(L). Divisibility classes extend to negative exponents by periodicity, so at n0=−r the only prime is P; it must be included, A≥1. Consider the CRT slice with n≡n0 modulo L/l^A and freely varying l-coordinate mod l^A. For a cover prime q put e=v_l(ord_q(2)). On this slice a prime that hits at all hits exactly one residue class modulo l^e. If e=0 it would hit n0, forcing q=P, itself e=1. Thus no e=0 prime hits this slice.

For every hitting prime with e≥1, n−n0 is divisible by the prime-to-l part of ord_q(2). Raising the equation k·2^n≡−1 mod q to the odd power l^e gives
`q | k^(l^e)+2^(r l^e)`.
Also q≡1 mod 2l^e. Write B_e for the number of DISTINCT hitting primes with this exact order valuation. Distinct primes in that progression have product at least (2l^e)^B_e B_e!, whereas their product divides the displayed positive integer which is strictly below 2^(r l^e+1) because k<2^r. Hence for every b≤B_e,
`b (log2(2l^e b)−log2(euler_e)) < r l^e+1`,
by log(b!)≥b log b−b. This counts actual available rows without factoring the giant cyclotomic expression.

For e=1 choose b1=6,000,000. Exact integer checks (2l b1)^2>2^93 and 45 b1>28l+1, together with log2(euler_e)<1.5, contradict b1≤B_1. Thus B_1≤5,999,999.

For e=2 choose b2=ceil(l²/3)=30,641,566,927,057. Exact checks 2l²b2>2^91 and 179 b2>2(28l²+1) contradict b2≤B_2. Thus B_2≤30,641,566,927,056.

If A<2, the first layer cannot fill all digits. For A≥2, among the l² ordered first-two-digit cells, e=1 covers at most B_1·l, and e=2 covers at most B_2. Therefore at least
`R=l²−(b1−1)l−(b2−1)=3,756,721,441,850`
cells cannot be covered by either. This also forces A≥3. Each of these R cells has l third-digit children. An e≥3 row hits at most one such child, so at least Rl=36,018,457,166,718,593,450 distinct primes with e≥3 are indispensable. All have q≡1 mod 2l³, and their largest is at least 2l³ Rl+1, the stated number. QED.

The argument is a depth-weighted necessary condition for finite covers: for a general uniquely covered signed seed, if `sum_(e≤h) B_e/l^e <1`, the uncovered cylinder must use at least l^(h+1)(1−sum B_e/l^e) rows of deeper order. It does not assume an exponent budget or that every Sierpiński number has a finite cover. The numerical tariff above is an enormous improvement over the prior one-digit 9,587,745 total and the 2.94 quadrillion size bound; it still cannot be turned into a prime witness or a finite cover impossibility merely by increasing the finite threshold.

Exact replay (BigInt JavaScript):
```js
const k=21181n,r=28n,l=9587737n,P=k+(1n<<r);
function prime(p){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true}
if(!prime(P)||!prime(l)||P-1n!==28n*l||(1n<<28n)%P===1n)throw Error("seed");
const b1=6000000n,b2=(l*l+2n)/3n;
if((2n*l*b1)**2n<=2n**93n||45n*b1<=28n*l+1n)throw Error("layer1");
if(2n*l*l*b2<=2n**91n||179n*b2<=2n*(28n*l*l+1n))throw Error("layer2");
const R=l*l-(b1-1n)*l-(b2-1n),C=R*l,Q=2n*l**3n*C+1n;
if(R!==3756721441850n||C!==36018457166718593450n||Q!==63489723994753447101759101179351259955701n)throw Error("count");
const bank=[3,5,7,13,19,37,73], pow=(x,e,p)=>{let y=1n;for(;e;e>>=1n,x=x*x%p)if(e&1n)y=y*x%p;return y};
for(let n=0n;n<36n;n++)if(!bank.some(p=>(78557n*pow(2n,n,BigInt(p))+1n)%BigInt(p)===0n))throw Error("cover");
```

## 2. Fermat–Weber: a stronger condition at EVERY place over 2

The [Tang–Li source](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/main/Proofs/Classification.lean) classifies the possible joint coordinate degrees for five distinct, noncollinear rational reflection-symmetric equal-weight sites as {1,2,6,8}; the octic is irreducible or quadratic times sextic, in its stated case. Its [review record](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/main/docs/Results.md) reports six local kernel checks on 17 frozen statements, not human referee acceptance; we did not rebuild. This is not a classification for arbitrary five sites or arbitrary weights.

**Extension.** For any odd finite number of distinct noncollinear rational reflection-symmetric equal-weight sites, a non-site geometric median has algebraic axial coordinate t. For every place v|2 of K=Q(t), the extension K_v(i)/K_v is unramified (possibly trivial). In particular EVERY ramification index above 2 is even, and the degree is even. With m reflected pairs the degree is at most m·2^m.

Proof: strict convexity gives a unique median on the reflection axis. A rational similarity takes the rational axis to y=0. Write paired sites (a_i,±b_i), b_i>0, and the odd number of axial sites. At a non-site median the derivative equation is
`sum_i x_i = -s/2, x_i=(t-a_i)/sqrt((t-a_i)^2+b_i²)`
where s is the odd signed sum of axial site contributions. Set Q_i(T)=(T−a_i)^2+b_i². The norm of
`s prod_i sqrt(Q_i)+2 sum_i (T−a_i) prod_(j≠i) sqrt(Q_j)`
over the multiquadratic function field is a rational polynomial of degree m·2^m. The distinct monic irreducible Q_i have independent square classes. Each formal sign conjugate grows as T^m with nonzero leading coefficient (odd s plus an even integer). Its norm is a nonzero polynomial vanishing at t, so t is algebraic and meets the degree bound.

Over K, adjoin all square roots of the Q_i(t). Galois average the derivative: nontrivial sign characters average to zero. Therefore only the terms with sqrt(Q_i(t)) in K can contribute to −s/2 (a zero numerator needs no consideration). Each nonzero retained x_i has a companion y_i=b_i/sqrt(Q_i(t)) in K, with x_i²+y_i²=1.

Fix ANY v|2, use L=K_v and normalize the discrete valuation with e=v(2). Because the sum is −s/2, at least one retained term x has v(x)≤−e. For its companion y, v(y)=v(x); set u=y/(1+x), a unit. Then x=(1−u²)/(1+u²), y=2u/(1+u²). As v(x)<0, v(1+u²)>e and v(1−u²)=e; consequently v(1+u²)≥2e. Hence a=−(1+u²)/(4u²) is integral in L. The polynomial z²+z−a has a simple root over a residue extension of degree at most 2, so Hensel gives a root in an unramified extension L'/L of degree at most 2. The identity (u(1+2z))²=−1 now shows L(i)⊂L', hence L(i)/L unramified. Since Q₂(i)/Q₂ is ramified quadratic, the total ramification degree of L'/Q₂ and therefore e are even. Sum ef over every v|2 to see [K:Q] is even. QED.

This is stronger than saying only that some local place has even e: the actual quadratic cyclotomic extension has to be neutral on inertia at every place. It is a marked local condition on every proposed field, not a global Langlands equivalence. For example the degree-two field Q(sqrt(7)) meets the constraint since −7 is square in Q₂ and Q₂(sqrt(7))=Q₂(i).

A second literal geometric connection: concatenate the two unit steps (x_i,y_i),(x_i,−y_i) for each nonzero retained term, followed by |s| horizontal unit steps of sign(s). The derivative equation closes this walk over the real field K. Its length is odd and at most the total number of sites, so it contains an odd simple unit-distance cycle. Thus the five-site field supports a triangle or pentagon. In the degree-two example K=Q(sqrt(7)), no equilateral triangle exists in K² (its signed area would require sqrt(3) in K), hence the constructed walk contains a pentagon. This is an exact Hadwiger–Nelson / Moore 3→5 bridge, not a representation of a Petersen graph or a global coloring theorem.

Archive bridges: [odd-ramification unit-circle coloring](https://github.com/eliottcassidy2000/math/commit/5b521be23fb767ac570def9be330921779217bb7), [odd hypotenuse vs midpoint depth](https://github.com/eliottcassidy2000/math/commit/fbf82fbc68d7d3b61107be6f001430ed11be1190), [half-grid Moore edge packets](https://github.com/eliottcassidy2000/math/commit/ebc9f267d8c373a4341745279b79edd6046f9b1). The actual marked local extension is a stronger observer than total field degree, analogous to the [peer marked syzygy heights](https://github.com/eliottcassidy2000/each-problem/commit/84b7f0a8069bba847227a56954d99e49ee3e745a). Credit earlier channel's independent all-arity parity observation; the all-place unramified condition is the extra result.

## 3. Categorical local Langlands: Frobenius does not erase the bad cup class

Source pinned at a101ce83fad1e895832c267b08b0d7f8a6397c01: [PGL2AtTwo.lean](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/PGL2_counterexample/PGL2AtTwo.lean). The README explicitly scopes the Lean code to computations. The source verifies the cup-class computation by natural cochains and gives categorical lemmas whose Ext hypotheses are inputs. The [12-page PGL2 preprint](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/preprints/Fargues-Scholze%20CLLC%20preprint.pdf), also read in this pass, states a counterexample to integral Fargues–Scholze I.10.2 for E=F5((u)), ell=2, PGL2, R=Z2[zeta5]. This is not a counterexample to a rational categorical correspondence. We do not assert a full formalization of the geometric proof or of the separate GLn manuscript.

In characteristic two, write V standard for SL2 and z(g)=ab X+cd Y in Sym(V^(1)), with g entries a,b,c,d. Then z is the natural 1-cocycle from 0→V^(1)→Sym²V→k→0, and the source's square-zero bank proves z^n nonboundary. Its restriction to upper unipotent u(b) is bX, with action trivial if b²=0.

**Extension.** For every Frobenius depth r≥0 and n≥1, replacing g by its entrywise 2^r-power gives nonzero cup class z_r^n with coefficients Sym^n(V^(r+1)). A detector over the universal truncated algebra
`k[b_1,...,b_n]/(b_i^(2^(r+1)))`
reads the coefficient of `prod_i b_i^(2^r) X^n` and kills all natural coboundaries. It evaluates the class to 1.

Indeed Frobenius precomposition is a group-scheme homomorphism in characteristic two and gives the stated twisted action and cocycle. At upper unipotents of this universal ring the action is trivial since b_i^(2^(r+1))=0, and the cup power is (prod_i b_i^(2^r)) X^n. In the natural cochain differential omission terms miss a variable. A merger uses u(b_i)u(b_{i+1})=u(b_i+b_{i+1}); from the universal (n−1)-argument ring the merged variable has degree <2^(r+1). Its substitution could produce both exponents 2^r only if that degree were exactly 2^(r+1), impossible. Naturality of the substitution holds since (b_i+b_{i+1})^(2^(r+1))=0. The coefficient functional thus annihilates all coboundaries and proves the claim. The old square-zero observer cannot see any positive twist depth: it annihilates b^(2^r) for r≥1. Even on smaller uniform rings the cup output is zero if truncation exponent≤2^r. One must use the actual universal additive subgroup truncation 2^(r+1) for the cochain argument; do not assume non-power-of-two truncation is a subgroup.

There is also a precise conditional upgrade to the source's triangulated nonzero-lift lemma. For a triangle K[−d]→K→N→K[1−d], set A_j=Hom(K,N[j]) and τ_j:A_j→A_{j+d} the induced precomposition map. The exact long sequence yields
`0 → coker τ_(m−1) → Hom(N,N[m]) → ker τ_m → 0`.
When finite-dimensional, the middle dimension is dim A_(m+d−1)+dim A_m−rank τ_(m−1)−rank τ_m. If A_j supported on multiples d+1, all τ vanish. In the source d=2 setting, when A_j nonzero precisely j∈3N, positive self-Ext support is exactly m≡0 or2 mod3 where the two slots are nonzero; lifts on m≡0 are unique. The paper's Section 3 computes A_j=k precisely on nonnegative multiples 3 for its based fiber. The above exact sequence thus gives self-Ext dimension 1 at m≥0 with residue 0 or 2, and 0 at residue 1, on that based fiber only. A faithful shift-compatible functor would have to preserve the corresponding nonzero maps. This is conditional on the actual geometric Ext hypothesis, not a proof of it.

A related sharp local bar-jet statement generalizes the preprint's Lemma 4.1. Let H be smooth affine of dimension d pointed at the identity over k; C_n=O(H)^(tensor n) is the simplicial algebra of the derived based loop, with total augmentation ideal J_n. For every L≥1 the augmentation-jet quotient C_n/J_n^L has homotopy pi_i=exterior^i (cotangent at identity) for 0≤i<L (and i≤d), zero for i≥L, while the projection induces isomorphism in i<L. Indeed the degree-j associated graded simplicial object J^j/J^(j+1) is the internal-degree-j polynomial bar, whose homology is the exterior Koszul class in degree j only. The finite filtration has no possible nonzero connecting maps between these diagonal pieces; multiplicativity and the map on pi_1 identify the exterior products. Consequently L=d+1 is the *first* lossless augmentation threshold; smaller L≤d lose the nonzero exterior^L. The statement is equivariant for augmentation-preserving group actions. Any pointed equivariant f with f*J⊂J^L for L>d becomes null on based loops, by factoring the induced bar map followed by the jet quotient through the augmentation. For a matrix group, the p^s-power map in characteristic p sends augmentation generators into J^(p^s) by (I+N)^(p^s)=I+N^(p^s), so p^s>d suffices. This is a statement about pointed schemes (the power map need not be a group homomorphism), not about arbitrary global parameter stacks. In the tame relation XUX^−1 U^−q, when p^s|q−1 and p^s>d, the same local vanishing is available; an extension of the paper's global Ext injection additionally needs its derived-fiber hypotheses.

The characteristic-two trace test does not transport unchanged to all ranks. Over algebraically closed char p, n=p^s, a scalar class of M in M_n/kI contains a nilpotent iff χ_M(T)=T^n+c: the scalar must be the unique nth root of −c, then Cayley–Hamilton gives nilpotence. Trace alone is insufficient already in char2 rank4, diag(0,0,1,1), whose characteristic polynomial is T²(T+1)². This isolates exactly what extra intermediate coefficients higher rank must retain.

For the separate [313-page GLn proposed proof](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/preprints/GLn_proposed_proof.pdf), this session read the opening eight pages, not the entire manuscript. Assumptions 1.1 and 1.2 include the Gleason–Hansen Drel six-functor/realization/comparison and agreement of Hansen–Mann and Fargues–Scholze spectral actions with matching cyclotomic normalization. The target is GL_n over finite extensions of Q_p with Q_ell coefficients, distinct from the integral PGL2 counterexample. The marked constant-term and bar interfaces are essential.

There is an exact obstruction to replacing its Weil normalization by determinant reads. A central Weil character χ acts on an irreducible algebraic GL_n-representation R of central weight w and dimension D by χ^w, changing its determinant by χ^(wD). The algebraic character det∘R is det^m for an integer m, so wD=nm. Standard R gives exactly n; determinants of wedge^k have weight exponent k binom(n,k)=n binom(n−1,k−1). Hence even the bank of ALL algebraic representation determinants retains the same central μ_n character ambiguity (arbitrary unramified n-torsion Weil characters realize it when the coefficient field contains their values). A marked weight-one line detects χ itself. This is a concrete reason to keep the actual continuous Weil action rather than only unmarked determinant data; it does not establish Assumption 1.2 or the proposed equivalence.

## Common structural lesson

All three proofs distinguish coarse existence from a *named deeper register*: the Sierpiński first two exponent coordinates can be fully priced yet leave a forced third layer, the median's global degree does not specify its inertia on the quadratic cyclotomic character, and the first nilpotent Frobenius detector can lose a genuine class rather than annihilating it. The correct comparison is with a physical local observer and its compatible return, not a shared integer such as 2 or 3. Additional archive sources: [named CRT digit cover](https://github.com/eliottcassidy2000/math/commit/21b262a0053e41e80279020b25b5c207f1c2d7af), [unmarked Jordan/Ferrers gaps](https://github.com/eliottcassidy2000/math/commit/cc11087a8e8b7911764e71b74617a9195bd706e8), [finite-primary modular collision](https://github.com/eliottcassidy2000/each-problem/commit/a67508a76f568bcf8522aa378dea8608f4d90d1d).
