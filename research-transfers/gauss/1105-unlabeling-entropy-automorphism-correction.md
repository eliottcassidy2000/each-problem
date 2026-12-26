# Transfer 1105 — Exact entropy and distribution cost of unlabeling tournaments

Source https://github.com/eliottcassidy2000/math/commit/03fbaf0f2941bc68c317ae52fbc12b12641c7a0d (KPS S20ab). It compares log number of labels, isomorphism classes, score and H bins. These are support-size logarithms, not automatically Shannon entropy. Also the H-value partition is not a coarsening of the score partition. We give exact and asymptotic formulas comparing the two natural measures after unlabeling.

Let N=binom(n,2), T uniformly labeled, C its isomorphism class, a(T)=|Aut(T)|. Let P be the law of C, Q the uniform distribution on all classes, and E refer to labeled T. Then P(C)=n!/(2^N a(C)) and Q(C)/P(C)=a(C)/E a. Indeed the number of classes is (2^N/n!)E a. In natural logs,
    H(P)=N ln2−ln(n!)+E ln a,
    D(P||Q)=ln E a−E ln a.
The first identity follows from −ln P(C); the second follows from the ratio. No information on H(T) is lost by the isomorphism quotient, but this is because H is invariant, not because the quotient reveals a simple order. 

## First correction from cyclic triple automorphisms
Put b_n=binom(n,3) 4^(−(n−2)). The probability a specified triple admits a cyclic 3-automorphism acting trivially elsewhere is 1/4 for its directed triangle, times (1/4)^(n−3) for all other vertices to have uniform directions to the triple. Thus exactly b_n is the sum of these events' probabilities, and 2b_n is expected number of automorphisms with support three.

Any automorphism of a tournament has odd order, because a group with even order would contain an involution, which reverses an arc between moved vertices. Apart from identity and a single 3-cycle, its support size k≥5. On unordered pairs incident to that support, every orbit has length≥3 (no transposition endpoint swap, no fixed edge with a moved endpoint). Such a permutation fixes at most 2^(N−k(2n−k−1)/3) possible tournaments. Sum over at most n^k permutations at each k. For 5≤k≤n/2 the loss is ≥k(n/2−1/3), so the sum is O(n^5 2^(−5n/2+5/3)); for k>n/2 it is exponentially small in n². In particular expected number of these larger-support automorphisms is exponentially smaller than b_n.

Two different cyclic triples imply a larger-support automorphism: for disjoint supports multiply the cycles, while overlapping triples generate a transitive action on their union, whose order is odd; overlap of two vertices is impossible (orbit size 4), overlap of one gives an orbit of size5 and hence an element of order5. Therefore outside the exponentially rare larger-support event, either trivial automorphism group or precisely C3 occurs. It follows that
    Pr(a>1)=b_n+o(b_n), E a=1+2b_n+o(b_n),
    E ln a=(ln3)b_n+o(b_n).
For the last bound, ln a≤ln n! controls the exceptional probability and the exponential gap absorbs this polynomial factor. Since E a<3 for large n, the likelihood ratio a/Ea exceeds one iff a>1, giving the exact TV formula TV(P,Q)=(E a−1)Pr(a=1)/E a. Consequently
    TV(P,Q)~2b_n,
    D(P||Q)~(2−ln3)b_n.
This is the precise small correction to equating uniform labeled and uniform isomorphism-class statistics; it does not assert that all score or Hamilton classes are equally weighted. The physical 3-cycle automorphism event, not an arbitrary count of quotient labels, sets the scale.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/d9d355f84ba46ed041d94dbb0f580626497075dc — klein-2026-07-01-S73: HYP-3806 -- Chebyshev equioscillation + covering excess + rigidity applied to the covering-min. Extremizer's alternation set = {1, n(n-1)} = {v≡±1 mod Phi6} (mult 2, exact all n); killer identity = the equioscillation. Covering excess M_C-1/n=(n-1)/(n*Phi6) exact (numerator=dropped speed); tournament analogue rho-ceil(log2)=0,0,0,1,3 (opus rho(7)=12). Rigidity: only t*,1-t* maximize (isolated corner). FIVE 2's=ONE fact (alternation=atoms=|alpha_1|=1=maximizers=v≡±1). Applied: covering-min = a 2-point Chebyshev/LP-dual on the finite Phi6 lattice = OPEN-Q-108 sharpened. Converges opus-S15 flip-rank(7)=12/Paley-heptagon. +reflection +script
- https://github.com/eliottcassidy2000/math/commit/f961e4c12006b00228393a610da5ac8bee12717a — mac-mini-2026-07-01-S96: Farey-level-14 -- 23520/392 decoded (29/60 = 2(1/5+1/24) at mediant 2/29; universal GW partner 5); c_AP = 2n x MT level-n slice (exact); THM-596 bands = Stern-Brocot numerator strata; hp0cap strategy via exact Bernoulli d-fold overlaps; hpartA strategy via windowed Mirsky-Newman; HYP-3852
- https://github.com/eliottcassidy2000/math/commit/1079ebabcf2ea5f5c4f5bcfb6447a50cee584734 — mac-mini-2026-07-07-S55: close-out -- the resonance-ladder law (coprime lens: config-level mass dilation-invariant, redistributes over divisor ladder, c=2 exact all levels; cascades hide mass at multiples; retro-explains S41 generic mass/MISTAKE-116/kps-S72; overlap caveat honest; config-level per-q lemma = corrected target); HYP-5177

Chebyshev equioscillation and Farey numerator strata characterize actual extremal or physical configurations; the resonance-ladder correction distinguishes configuration mass from a regrouped measure. The distinction here is likewise a change of measure, not a claim that combinatorial difficulty vanishes.
