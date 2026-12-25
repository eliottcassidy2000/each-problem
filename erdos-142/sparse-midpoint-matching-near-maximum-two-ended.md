# Erdős #142: sparse shared-owner matching survives relative near-maximality at both ends

This combines the peer's [exact sparse shared-owner gadget](https://github.com/eliottcassidy2000/each-problem/commit/ef88c54c4352ba11b4009284e08cd61bfa72cab1) with a two-ended extension of the [one-bank transplant](https://github.com/eliottcassidy2000/each-problem/commit/1961add810d22c95b97edb4f81215217491be781). In particular the local no-gain inequalities together with relative near-maximality still do not force a dense midpoint graph.

Let N tend to infinity through even values and H be an even integer of order N^(1/4). For any integer m≥1 with m³=o(H) there is a finite N-dependent core F and two AP-free banks X⊂[−2H,−H), Y⊂[N+H,N+2H), each of size m, as in the peer's construction. One can extend F to a set A⊂[0,N) preserving the entire AP hypergraph on named sites (no extra 3-APs even when X∪Y is included), with
```
r_3(N+4H)−|A| <= 5H + O(m r_3(N) r_3(H)/H + m²).
```
In particular one can take m→∞ with the right side o(r_3(N+4H)). After deleting the m shared owners, the two-shore midpoint graph is still a perfect matching and has density 1/m. Every feasible named insertion batch still pays at least one old deletion per new site, for every deletion subset of the enlarged A.

## Put the independent gadgets in sublinear exterior strips

Use the peer's six forms z,a,b,x=2z−a,y=2b−z,w=(x+y)/2 with independent parameters for each gadget. Start from even z_0 within two of N/3, choose an even u within two of 3H/2, and set a_0=2z_0+u, b_0=(N+u+z_0)/2. Thus x starts at −u, y at N+u, and w at N/2. Perturb z,a,b independently by 2j for j=0,…,L−1, L=floor(H/100). The named sites stay in their respective regions because extrema of the perturbations are O(H/10), and the old sites are a fixed positive fraction of N away from the ends. Parity makes w integral. The only forced APs are the three named per gadget by the peer's linear-form check. There are O(m³) unwanted affine coincidences; each is false for all parameters or excludes at most 1/L of the parameter grid. Thus m³=o(H) permits the simultaneous choice.

## Two-ended transplant by a signed translation ledger

Put Z=F∪X∪Y and take an extremizer E⊂[0,N−H). Translate E by t=0,…,H−1. Delete any padding point coinciding with a named one. For progressions containing two distinct named sites, their possible third sites form a fixed bank of size O(m²) (each unordered pair gives at most three integer completions), and deleting these sites costs O(m²).

For progressions with exactly one named z and two padding points x+t,y+t, the possible relations are y=2x+t−z, x=2y+t−z, and y=2z−2t−x. In each case, fix the chosen first padding variable (x for the first and third, y for the second). The other runs through an affine image of H consecutive integers as t varies, with step 1 or −2. Its hits in E are themselves AP-free in the t coordinate, so there are at most r_3(H) hits. Summing and averaging gives a translate with O(|Z||E|r_3(H)/H) such witnesses. Delete one padding site per witness. Progressions with no named site are impossible in E+t; deletion creates none. The exact named gadget therefore remains unchanged, with every padding site isolated from every AP involving the bank. In particular no padding site adds a midpoint edge or destroys the old per-gadget necessary deletion costs.

Finally |E|≥r_3(N)−H and r_3(N+4H)≤r_3(N)+4H by truncation. Since r_3(H)/H→0 by Roth's theorem, take m to be the integer part of min(H^(1/4),sqrt(H/r_3(H))). Then m→∞, m³=o(H), and m r_3(H)/H→0. The elementary ternary 0/1 digit construction gives r_3(N)≫N^(log_3 2), so H and m² are negligible against r_3(N). This compares A to the *whole enlarged interval*, not merely the old core interval, while keeping all named no-gain constraints exact.

Three archive lenses: [the exact live-count penalty identity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19353-L19369) suggests separating witness deletions from the retained core; [two interlocking recursions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L40816-L40828) motivates distinguishing the unit-step translation from the reflected step-two midpoint; [marked parity lanes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57387-L57400) keeps the owner labels when changing the surrounding carrier.

No construction here is an actual maximum or within bounded additive deficit. It rules out a proof based on only relative near-maximality and the named exchange inequalities. Neither signed mean nor the fixed-length asymptotic follows.
