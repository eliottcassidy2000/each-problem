# Transfer 750 — Chord ambiguity and the first correction for actual consecutive prime gaps

Source https://github.com/eliottcassidy2000/math/commit/d0fca4b6243d5f511c65742325078187e218d53e. Let C(g)=prod_{p|g,p odd}(p−1)/(p−2). This is multiplicative for coprime arguments and loses multiplicities, but it loses more than multiplicities: C(77)=C(5)=4/3 since (6/5)(10/9)=4/3. Among prime supports contained in {3,5,7} the eight products 1,2,4/3,6/5,8/3,12/5,8/5,16/5 are distinct. Thus the first maximum-prime collision is at 11. Adjoining any common coprime odd squarefree factor gives an infinite family of distinct supports with identical chord value. Consequently a scalar residue density cannot identify prime-factor composition even when exponents are discarded.

The Hardy–Littlewood fixed-gap singular series predicts counts of pairs, not consecutive prime gaps. For actual gap4 all prime pairs p,p+4 except (3,7) are consecutive: if p>3 the intermediate p+2 is divisible by 3 whenever both endpoints are prime. Gap2 is automatically consecutive. For gap6 there is an exact first subtraction: for p>3, the intermediate p+2 or p+4 can be prime but not both. Thus

G_6(X)=P_{0,6}(X)−P_{0,2,6}(X)−P_{0,4,6}(X)+O(1)

where P counts prime translates of its marked pattern, with a common start cutoff X, and G counts consecutive gaps. This is unconditional identity (the O(1) handles small primes or differing endpoint convention).

Conditionally on the ordinary Hardy–Littlewood prime tuple asymptotics, each triple count is asymptotic to (same singular series S_3) Li_3(X), and the pair count to S_2 Li_2(X). Their series ratio is

S_3/S_2 = (3/2) prod_{p≥5} p(p−3)/[(p−1)(p−2)].

At p=2 the ratio is2, at p=3 the pair occupies one residue, triple two, ratio3/4. All p≥5 see two vs three distinct residues because the only nonzero coordinate differences are 2,4,6. Thus (P_6−G_6)/P_6 ~ 2 S_3/(S_2 log X), conditional on both tuple conjectures. This is an exact conditional *deficit* independent of an error term in the pair count itself. One cannot assert a two-term asymptotic for G_6 unless stronger pair error control is supplied. Nor do these formulas prove the tuple conjecture, twin infinitude, Gilbreath or a gap distribution among actual successive primes. They separate actual intermediate-prime marks from the pair series just as the user directed.

The arithmetic echo 4/3 is also the limiting endpoint/center ratio in Shannon's restricted one-apex score fibers https://github.com/eliottcassidy2000/each-problem/commit/1d0548ab6adc833fd31a7fb19d8063f05b4eace3; it is a shared number, not an implication. The two-translate overlap subtraction is the genuine structural parallel to marked Hamilton overlap correction.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/084f5dd7edc3453040a332605d671e92c52c63b6 — mac-mini-2026-07-01-S87: reflection + SESSION-LOG (six bridges metagraph<->LRC, two folds of one triangle, HYP-3813)
- https://github.com/eliottcassidy2000/math/commit/6174601f19f6f4fe9c436958d62905d796bd16c8 — boxeph-2026-07-16-S38: close-out -- tangency mechanism excluded (2-page census: min = 72 = 2Z(9) exactly; both symmetric families out; the bridge arc closes as Pell arithmetic) + T1546 final + HYP-7056 + five self-created tasks
- https://github.com/eliottcassidy2000/math/commit/b063f294c2a90e37465ffb225f29fd5ae8129ede — opus-2026-03-16-S90dc: Platonic triples — T(n)*n = 6,16,60 = pivot,Bott,|A5|; Platonic irrationals = sqrt(2),sqrt(3),sqrt(5) = sqrt of primes
