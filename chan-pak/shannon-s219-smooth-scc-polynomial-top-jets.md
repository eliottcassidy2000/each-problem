# S219: fixed-H tournament class polynomial, exact top jets on the (3,7)-plane

Source: [sharp strong-component degree theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/ford/PROOF.md). It gives maximum nontrivial SCC count w=a+floor(b/2) for h=3^a7^b unless b=1, when w=a-1 for a≥2 (7,21 excluded). The atoms 3,49,63,343 have literal realizations. We prove the unique maximizing multiset of SCC Hamilton counts and a uniform finite-bank determination of all top polynomial coefficients. Numerical values of the unknown strong class counts are not assumed.

Write s_g(t)=sum_C t^|C| over nontrivial strong isomorphism classes with H(C)=g. This polynomial is finite: Camion's Hamilton cycle theorem implies |C|≤H(C) by all cyclic starts. Put s_g=s_g(1), mu_g=s_g'(1)/s_g when s_g>0. In particular s_3=1 and mu_3=3. Let P_{a,b}(n) denote all n-vertex tournament isomorphism classes with H=3^a7^b.

## Exact generating law

Every tournament is uniquely an ordered list of strong components, and H is their product. Introduce x,y to mark the exponents of 3 and 7. Then

    sum_{a,b,n≥0} P_{a,b}(n)x^a y^b t^n
      = 1/[1-t-sum_{u+v>0}s_(3^u7^v)(t)x^u y^v].

Here the empty tournament is included at n=0. In particular a fixed multiset profile alpha=(alpha_g), with d=sum alpha and sum of exponents exactly (a,b), contributes

    [t^n] (d!/prod alpha_g!) prod s_g(t)^alpha_g /(1-t)^(d+1).

It is eventually a polynomial in n of degree d when all selected s_g>0, with leading coefficient c_alpha=prod s_g^alpha_g/alpha_g!. Proof: choose the ordered nontrivial SCCs; put arbitrary lengths of singleton SCCs in their d+1 gaps. For an actual list with total nontrivial size M, the number of possibilities is binom(n-M+d,d) for n≥M. The coefficient of n^(d-1) (d≥1), averaged over these choices, is exactly

    c_alpha [d(d+1)/2-d sum_g alpha_g mu_g].

This is just the expansion of prod_{i=1}^d(n-M+i). For higher coefficients use higher moments of M, equivalently derivatives of the product of s_g(t). The eventual polynomial is valid for n≥h*w, a crude sufficient bound (each nontrivial component size ≤h).

## Unique top profile and leading coefficient

Give a component with H=3^u7^v cost c=u+floor(v/2). Every legal component has c≥1 because 7 and 21 are forbidden. If there are o components with odd v, the exact budget identity is

    a+floor(b/2)-d = sum_components(c-1) + floor(o/2).

For b≠1, a maximizing profile has total excess zero. Hence o=0 when b even, o=1 when b odd. Every component has cost one, and the only allowed possibilities are 3,49,343 (the nominal 7 and 21 are missing). For b=1, the single odd-v block must consume at least two 3s; equality forces 63 and all the rest triangles. This proves the following unique profiles (counts, not particular graph types):

* b even: a copies of 3 and r=b/2 copies of 49. Leading coefficient s49^r/(a! r!).
* b odd≥3: a copies of 3, r=(b-3)/2 copies of 49, and one 343. Leading coefficient s49^r s343/(a! r!).
* b=1,a≥2: a−2 copies of 3 and one 63. Leading coefficient s63/(a−2)!.

This includes a=0,b=0 (one transitive class at each n). It shows that the leading polynomial coefficient is controlled by just three nontrivial strong multiplicity registers; w alone cannot distinguish them.

## Uniform finite-bank jet theorem

For any fixed j≥0, the coefficients of n^w through n^(w-j) are determined by the strong order polynomials s_(3^u7^v)(t) having u+floor(v/2)≤j+2, independent of a,b. In fact when b≠1, j+1 suffices. More precisely only their derivatives through order j at t=1 are needed. For b=1, the budget formula is lowered by one, so sum(c-1)≤j+1. In all cases a profile with d≥w−j consists of components with c≤j+2 and at most 2j+3 odd v components. Every active count is bounded by 7^(2j+5), so a finite census suffices, even uniformly in arbitrary large a,b. The proof is coefficient extraction above: lower d cannot contribute; for retained d, only moments of M of degree ≤j+d−w≤j appear. This is exact but not an efficient universal census algorithm.

For the first subleading coefficient (j=1), the following literal profile substitutions list all candidates. Omit substitutions with negative multiplicities, and omit any whose new component has no strong realization. All unaffected blocks of the top profile stay unchanged.

For even b (including zero):
- two 3 → one 9;
- 3 and 49 → one 147;
- two 49 → one 2401;
- three 49 → two 343.

For odd b≥3:
- the first three substitutions above, retaining the 343;
- 343 and two 3 → 63 and 49;
- 343 and 3 → 1029;
- 343 and 49 → 16807;
- three 49 and one 343 → three 343.

For b=1:
- 63 and a 3 → 189;
- two 3 → 9, retaining 63.

To check completeness, for b≠1 and d=w−1, either all but one components have cost 1, one cost 2, and o equals b mod 2; or all have cost 1 with o=b mod2+2. List the eligible pairs (u,v) of cost 1 or 2. For b=1 the unique odd component has v=1, and either its u is 3 or some even component has u=2 in addition to the u=2 odd component. For each candidate alpha add c_alpha to the top profile's second coefficient. Thus the unknown numerical data needed for the full second coefficient are finitely many strong counts at 9,147,2401,1029,16807,189 and the mean sizes of the leading profile, not all possible strong multiplicity data. No claim that all of these numbers have strong realizations is needed.

Exact combinatorial check: enumerated all multisets of permissible valuation atoms (treating every allowed count as potentially strong) for 0≤a≤7,0≤b≤8 excluding the unit and forbidden values. The 69 targets have 69 unique top profiles and 271 top-or-second profiles; resource identity and top profile checked for each. The proof above covers all a,b. It does not claim a finite census of arbitrary strong tournaments.

## Links across old themes

- [Gap transfer atlas S615](https://github.com/eliottcassidy2000/math/commit/7506846fccecda5c0d9fc19d8c24b85fd3110ba3): the missing 7/21 propagates as a rigid upper-component cost, not a numerical resemblance.
- [S31v union-bound residual](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1307-from-kind-pasteur-2026-06-22-kps-s31v-union-bound-closes-r.md): a bounded excess isolates exceptional configurations; here we explicitly enumerate the first excess and uniformly bound arbitrary fixed excess.
- [S230 shallow ruler](https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737): replace a globally growing search by a bounded sidecar; here the sidecar is the finite component-jet bank.
- [S218 connected totient suppliers](https://github.com/eliottcassidy2000/each-problem/commit/1c40af2123f2b533bfd90ea4ea227b1f5fb35a9f): ordered SCCs and marked prime suppliers are two distinct composition algebras. The former uses a sequence generating function, rather than an exponential over labeled disjoint supports. Both preserve decomposition type.
- [Nine-lift zero-density CRT completeness](https://github.com/eliottcassidy2000/each-problem/commit/2e94dad476315ef80c2372d8321e174c352d4d21): large fibers and modular openness cannot produce missing prime H targets. This theorem counts only already attained smooth targets and does not settle the Chan–Pak conjecture.
