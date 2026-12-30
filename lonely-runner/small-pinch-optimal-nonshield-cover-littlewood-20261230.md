# Sharp collective small-pinch blocker count in the first fine denominator band (Codex S558)

Transfer 1858, [Codex S558](https://github.com/eliottcassidy2000/math/commit/253ee079750a7ddaa6b104e711c8c395b9596531). The archive's THM-396 characterizes one universal shield at n=14, but leaves the collective blocker-cover problem. Here is its exact solution in the entire first fine denominator band, as well as a general weighted count for a single blocker.

Let n≥3, pair a,b positive distinct, D=a+b=g s where g=gcd(a,b), s≤n. At pinch t=m/D the pair is safe at threshold1/n exactly when s∤m. Define a nonshield as positive c not divisible by D. For any c let q=D/gcd(c,D), h=gcd(s,q); q is its residue order. Write
b(q)=1+2floor((q−1)/n).
This is the number of phase residues mod q that are strictly dangerous for threshold1/n (including zero). The exact number of pair-safe residues m mod D blocked by c is
D b(q)/q − D h b(q/h)/(s q).
Indeed there are D b(q)/q total danger residues since c/gcd(c,D) is a unit mod q. Those divisible by s are distributed uniformly over residues mod q that are divisible by h, each occurring D/lcm(s,q) times. The unit multiplication preserves divisibility by h, and the dangerous residues divisible by h are exactly b(q/h) (scale by h). Subtract to get the formula. In particular the blocked fraction among the D(s−1)/s pair-safe residues is (s b(q)−h b(q/h))/((s−1)q). This counts the actual overlap of divisibility and danger, not just the separate marginal.

## Exact minimum collective nonshield cover for n<D≤2n

If D≤n, no bank of nonshield blockers can cover all pair-safe times: any unit m mod D gives every nonshield nonzero phase at denominator D and hence clearance≥1/n (and the pair is safe).

If n<D≤2n, the minimum number of distinct nonshield blockers capable of jointly blocking every pair-safe pinch is
**φ(D)/2 + ω(D) − 1[s is prime]**,
where ω(D) counts distinct prime factors. All arithmetic is modulo D; distinct positive representatives may be taken.

Proof. A blocker of order q proper divisor of D has q≤D/2≤n, so it blocks exactly the multiples of q. In particular it cannot hit any unit m mod D. A blocker of order D is a unit c, and because n<D≤2n, strict danger for its phase means residue 0 or ±1 (residue2 is allowed even at D=2n). Restricted to pair-safe residues m, 0 is excluded, so it blocks exactly the antipodal unit pair ±c^(-1) and no nonunit. Every unit m mod D is pair-safe, hence at least φ(D)/2 different unit blockers are necessary.

Now for each prime p|D with p≠s, time numerator m=p is pair-safe (s≥2 and s∤p) and nonunit. It cannot be blocked by a unit blocker. The only proper order q>1 dividing p is p itself, so at least one blocker of order p is forced. These distinct prime orders give ω(D) further blockers, except if s is prime, when m divisible by s is not pair-safe and that prime need not be included. There is no case D prime in this band with s≤n, because s≥2 divides D.

Conversely choose one unit blocker from each unit antipodal pair (via inverse) and one order-p blocker D/p for every p|D with p≠s. All unit m are covered. Every nonunit pair-safe m has some prime factor p shared with D; if s is prime that p cannot always be s because s∤m, and if s is composite no prime equals s. The corresponding order-p blocker covers m. The chosen unit blockers cannot equal a or b modulo D since g≥2, and the order-p blockers for p≠s cannot equal them because their residue order is s. Thus the construction meets the lower bound with exactly that many distinct additional speeds.

For the archive example a=3,b=12,n=14, D=15,s=5, this yields φ(15)/2+ω(15)−1=4+2−1=5. The original five blockers indeed consist of four unit antipodal types (enumerated via inversion) plus the necessary order3 type, no shield. Thus its example is genuinely minimal among collective nonshield covers, and the general band formula tells exactly which resource costs are forced.

Exact integer replay for n=3,...,30, D≤2n and all permissible s≥3: 43,222 blocker counts and 938 explicit sharp cover constructions, all passed.

For D>2n, unit blockers can hit more than one unit pair and proper denominator orders may themselves have nonzero dangerous phases; that band is not covered by this exact minimum. The archive's universal shield lemma at n14 and more general pair count remain useful there.

This is a literal set-cover law over modular multiplication-table residues, joining prime-fibre marks, inverse-pair grid counts and the distinction between one universal blocker and distributed joint coverage. It does not prove that every speed bank has a small clearing pinch or settle unrestricted LRC.
