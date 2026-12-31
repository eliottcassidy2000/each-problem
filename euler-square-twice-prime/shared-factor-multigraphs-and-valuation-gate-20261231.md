# Euler peer-exchange III: exact shared-factor multigraphs on minimum-span upper roots

Sources: [Kaczynski's actual-target mask collision](https://github.com/eliottcassidy2000/each-problem/commit/c656b7aa7bfccf1424ae4ebad331c33362c9ae56), [Riemann's reciprocity realization](https://github.com/eliottcassidy2000/each-problem/commit/ae4a5528f48773e3cdce849987e553c70fdbd520), [Parmenides's two-clock prime patterns](https://github.com/eliottcassidy2000/abstract-structures/blob/18e177aa7aa1d07c7f37f6ea7d7967d213e7ef17/abstract-concepts/euler-two-clock-prescribed-prime-patterns.md). We develop the two-clock method and the minimum-span/guard geometry, not a proof of prime existence at a prescribed N.

## 1. Optimal root span for finite survival masks, elementary

Fix the first r positive odd roots a_i=2i−1, of span 2r−2 (optimal for r distinct odd integers). Choose r different odd guards q_i>4r; their squares a_i² are pairwise distinct modulo every q_j since the differences and sums of distinct roots are nonzero and <q_j. For an arbitrary binary mask, assign N mod q_i=a_i² if root i is to be killed, or a nonsquare if it is to survive. To force exact valuation e_i>0 of its candidate P_i=(N−a_i²)/2 at the kill guard impose N=a_i²+2 q_i^e_i mod q_i^(e_i+1). Other named marks are unaffected. CRT plus N=3 mod8 gives exactly the chosen guard-survival mask. For a nonempty mask select one surviving mark j. Dirichlet applied to the reduced progression P_j=(N−a_j²)/2 makes it a prime, without disturbing CRT. Alternatively a squarefree product of any prescribed positive number of distinct primes can be made in that same reduced class (one prime in its class, others in class1). Empty mask has no prime in the bank once target large; an extra root can be separately guarded as a true witness when its own candidate progression is a unit throughout. This is a finite-bank pattern theorem, not simultaneous actual primality of all surviving fixed absolute roots.

## 2. Shared-factor graph theorem with actual primes on moving targets

Fix distinct positive odd offsets d_i, preferably 1,3,...,2r−1. Let a common even parameter A go to infinity, let u≡3 mod8, A≡0 mod4, N=A²+u, and candidates at upper roots A−d_i
```
P_i(A,u) = (u+2Ad_i−d_i²)/2.
```
For any finite bank of distinct odd guard primes q>max(2r,2 max d_i), prescribe a set of zero, one or two incident offsets at each q and any positive integer valuations at the incident endpoints, zero elsewhere. This is the exact admissible degree cap at such a guard (the quadratic d↦d²−2Ad has at most two fibers, as offsets are distinct mod q).

For a two-mark guard i,j, take L_q=1+max(e_i,e_j), solve P_i=q^e_i, P_j=q^e_j mod q^L_q; their coefficient determinant (d_i−d_j)/2 is invertible mod q. The two zeros mod q force all other candidate residues nonzero by the quadratic degree cap. For a singleton i choose A avoiding the other r−1 midpoints (d_i+d_j)/2 mod q, possible since q>r; then solve P_i=q^e_i mod q^(e_i+1). For a guard with no incident mark choose A=0,u nonsquare mod q, so all P_i units. Combine all choices and the dyadic congruences by CRT. Let g_i=prod_q q^e_i, M a common congruence modulus divisible by 8 and all q^L_q. On A=A₀+Mx,u=u₀+My, each quotient P_i/g_i is an integral affine linear form, nonzero modulo every guard for every x,y. Its linear part is (Md_i/g_i,M/(2g_i)), and no pair is proportional. At 2, P_i odd. At any prime outside M, the change of variables is surjective; take A=0,u nonsquare to avoid all zeros. Thus the quotient forms are a finite-complexity locally admissible linear system in two independent variables.

Apply the Green–Tao–Ziegler linear equations in primes theorem in a positive expanding box, or the trapezoidal region of Parmenides's source, with A,u both comparable to a large scale R and all P_i/g_i positive comparable to R. This supplies asymptotically positive singular-series weight, in particular ≫R²/(log R)^r actual parameter pairs with every quotient p_i prime. Distinctness of the p_i is obtained by excluding the O(R) intersections with each of the finitely many equal-quotient affine lines. For large R they are also distinct from all guards. Consequently all prescribed valuations are exact, all residuals are
```
P_i=g_i p_i,
gcd(P_i,P_j)=gcd(g_i,g_j),
Omega(P_i)=Omega(g_i)+1,
```
and there are no other shared factors. This realizes ANY singleton/edge multigraph of named shared factors, arbitrary positive endpoint multiplicities, prescribed squarefreeness and factor-count parity, on moving upper roots of optimal span 2r−2. Reciprocity signs across the named split primes can also be prechosen by the standard iterative Dirichlet/quadratic-reciprocity construction (as in Riemann's source); primes can be chosen above the size cutoff. If at least one g_i=1 then the target itself has a literal prime witness. An always-prime extra offset can serve as sentinel outside the observed bank. This upgrades the factor-count and survival decks to actual *joint* shared-factor geometries, rather than merely arbitrary unmarked assignments.

## 3. Complete local valuation gate even at collision-rich small odd primes

For arbitrary fixed offsets and one odd guard q (now no size restriction), prescribe e_i≥0. Choose t with E=e_t=max e_i, put δ_i=v_q(d_i−d_t), c_i=(d_i+d_t)/2 for i≠t. Since
P_i−P_t=(d_i−d_t)(A−c_i),
put P_t=q^E w where w mod q is nonzero. The following is an exact iff gate:
- for each e_i<E, require v_q(A−c_i)=e_i−δ_i (impossible if negative);
- for each e_i=E, require v_q(A−c_i)≥max(0,E−δ_i), and w≠−(d_i−d_t)(A−c_i)/q^E mod q.
Thus a finite intersection of explicit q-adic balls/annuli for A and one forbidden-unit set for w characterize the whole valuation row. Testing A mod q^(E+1) and w mod q suffices. Having chosen them, u=d_t²−2d_tA+2q^Ew modulo q^(E+1) enforces the given valuation. Necessity follows from the nonarchimedean addition law when summands have unequal valuations; sufficiency follows from the final noncancellation unit test when valuations coincide.

Different guard primes combine by CRT; at each successful row the same two-clock quotient proof applies, without a restriction on the number of collisions beyond actual local feasibility. Pairwise ball compatibility alone does not replace the joint forbidden-unit bank at the deepest common valuation. This is a literal bounded decision procedure for the named local pattern, not an unconditional prime algorithm on an arbitrary fixed target.

## 4. Vandermonde span tariff for high-degree guards

For r>1 distinct integer roots a_i of span H, write Δ=prod_{i<j}|a_i−a_j|≤H^binom(r,2). If q odd and q∤N, the s_(q,e) roots with q^e|(N−a_i²)/2 occupy at most two residue classes mod q^e. By convexity of binom(count,2), at least floor((s_(q,e)−1)^2/4) pairs share a class (use zero for s=0 or1). Summing these congruence pair counts over depth e gives
```
v_q(Δ) ≥ Σ_e max(0,floor((s_(q,e)−1)^2/4)),
H ≥ ∏_q q^[(Σ_e floor((s_(q,e)−1)^2/4))/binom(r,2)]
```
where s=0 or1 is assigned contribution zero. For nonunit N there is an analogous lower bound using actual root-ball precision: if e≤v_q(N), all s_e hits lie in the zero ball mod q^ceil(e/2); if v_q(N)=2h<e they lie in two balls modulo q^(e−h); odd v_q(N)<e gives no hits. At each difference-depth use the maximum lower pair count implied by these ball constraints (not duplicate sums of the same depth). The Vandermonde formula then multiplies exactly as above. This distinguishes minimum-span edge/singleton patterns from arbitrarily high-incidence patterns that force collisions and need a physical span cost.

The full two-clock result uses the published finite-complexity linear-primes theorem, not a prime-tuple conjecture; the elementary single-clock result does not claim more than a selectable one genuine prime. All conclusions are on varying targets. No positive statement for every individual Euler target or infinitude of prime triples at the fixed offsets 1,3,5 is obtained.
