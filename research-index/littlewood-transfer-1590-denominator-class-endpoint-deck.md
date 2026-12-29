# Transfer 1590 — denominator-class endpoint deck and exact protector charges

Source [Codex S362](https://github.com/eliottcassidy2000/math/commit/03258a3e5af4c867d4d898abf64870be8128fb80), THM-358–360, initial-segment equality and finite incidence peeling. Companion to [prime-layer peeling](https://github.com/eliottcassidy2000/each-problem/commit/08bfa57fc6c81e77f674530f82e17d4db60485ea). The two cores differ: one is a geometric endpoint/interval core and the other a sufficient quotient-block elimination.

## 1. A scope correction for the geometric core

For any finite family of proper open circular arcs, the endpoint/interval core of THM-359 is either the entire family (when the union is the circle), or empty (when any point is uncovered). Indeed a nonempty surviving interval family has every boundary endpoint inside its own union. This union is therefore both open and closed: its boundary is contained in the union because the family is finite. Connectedness of the circle gives full coverage. If the original union is full every endpoint is protected from the outset, and no peeling occurs. If any point is uncovered there can be no nonempty surviving core. In particular a nonempty core cannot give a proper geometrically localized rather than global counterexample. This does not invalidate the peeling algorithm; it explains exactly what its terminal emptiness tests. The transient peel depth can still record nontrivial geometry.

For V={1,...,n−1}, the nested arcs centered at zero alone force at least n−1 synchronous removal rounds: each of the two endpoints of the radius 1/(nv) arc lies inside the previous larger radius 1/(n(v−1)) arc when v>1. As long as that larger arc remains, neither boundary endpoint can be dead. This lower bound coexists with the unit-skeleton empty-core result.

## 2. Compressed exact endpoint deck

Let V be a finite set of k speeds, n=k+1≥3. A forbidden endpoint has the form (n j+ε)/(n v), ε=±1. The numerator is coprime to n. On reducing the fraction it therefore has denominator n q with q|v and numerator r coprime to n q. Write a=r mod n, a unit. For each q dividing at least one speed and unit a define the class

E(q,a)={r/(nq):0≤r<nq, r≡a mod n, gcd(r,nq)=1}.

Every member has exactly the same **named signed owners**: v=q s∈V such that s a≡+1 or −1 modulo n (sign of the owner is determined by that residue). Thus a class appears in the actual endpoint deck iff this named owner set is nonempty. Its size is exactly

W(q)=q ∏_{p|q, p∤n}(1−1/p),

because r=a+nj, j mod q, is already a unit at any prime dividing n and sweeps all residue classes at the other primes. No lcm of all velocities is used. For a speed b divisible by q, strict protection of any member is equivalent to n q|b; in this case it protects every member, otherwise none. This is the exact higher-denominator analogue of THM-360. Speeds not divisible by q can have partial protection, so it is not a complete claim about arbitrary b.

For initial segment 1,...,n−1, any shared endpoint has exactly two signed owners corresponding to v and n−v, with gcd(v,n)=1, and lies at a unit fraction r/n. To prove it, equal endpoints of distinct speeds give v=q s,w=q t where s a and t a are ±1 modulo n. Since s,t<n and distinct, their signs are opposite and s+t=n. If q≥2, v+w=q n≥2n contradicts v,w≤n−1, so q=1. Conversely each unit a has the two complementary owners a^{-1}, n−a^{-1}; no other owner. Consequently the number of distinct endpoints of the initial segment is

**n(n−1)−φ(n)**.

The 2v endpoint count of an individual speed has no self-collision for n≥3. At n=2 the two signed endpoints of one interval coincide, and the same formula holds with that interpretation. This recovers the otherwise mysterious (n−1)² for prime n and explains the composite excess.

## 3. Exact protector charge from a divisor bank

For arbitrary speed b, let C_b(q,a) count members of E(q,a) with ||b r/(nq)||<1/n. Inclusion-exclusion on gcd(r,q) gives

C_b(q,a)=Σ_{d|q, gcd(d,n)=1} μ(d) g_d · #{integers w: −q<w<q, w≡ b r_d mod n d g_d},

where g_d=gcd(b,q/d) and r_d is any solution r_d≡a mod n, r_d≡0 mod d (unique modulo n d).

Proof: when d|r, allowed r run r_d+n d h, h modulo q/d. The residues b r modulo n q form a congruence class of step n d g_d, with each attained residue arising from g_d different h. The strict forbidden interval corresponds exactly to integer representatives −q<w<q. Since n≥3 these representatives are distinct modulo n q. Terms with gcd(d,n)>1 have no allowed r, as a is a unit. Summing with μ(d) retains exactly gcd(r,q)=1. Each count of w is a difference of two integer floors; this is a finite arithmetic read even for extremely large lcm(V). It also proves the q-divisible blocker condition in section 2 directly.

**Class-charge certificate.** For any class with at least one named owner, if Σ_{b∈V} C_b(q,a)<W(q), at least one endpoint is usable. For q=1 the formula reproduces the unit filter; for q>1 this can survive even when n divides an actual speed. This is just a rigorous union bound on a named finite class: it need not classify all safe sets and is distinct from prime-layer peeling.

## 4. Exact replay

The formula was compared against direct rational-residue enumeration for n=3..16, q=1..36, every unit a, b=1..40: 112,320 comparisons, no discrepancies.

On the same primitive increasing-speed boxes as Transfer 1589, we looked for an owner class with strict total charge<W, first applying the n-divisibility unit filter. The higher denominator certificate alone added the following sets **which were not already certified by that unit filter**.

| k | max speed | all sets | unit filter | additional q>1 | not certified by either |
|---:|---:|---:|---:|---:|---:|
|3|28|2818|1255|1355|208|
|4|24|10061|4601|4134|1326|
|5|22|25851|11572|8873|5406|
|6|18|18479|7979|8553|1947|
|7|16|11432|3432|4860|3140|

This certifies 56,614 of 68,641 sets by a divisor-class charge; 27,775 were additional to the unit test. Every added witness class was directly tested for at least one unprotected member, zero failures. These are not claims of novel small-instance resolutions, only a simple additional all-order certificate. Example V={1,2,4}, n=4, q=2,a=1: class weight2, total charge1, although speed4 protects all unit endpoints.

Minimal reproduction of the count check:
```python
from math import gcd
from sympy import mobius, divisors
for n in range(3,17):
  for q in range(1,37):
    for a in range(1,n):
      if gcd(a,n)!=1:continue
      for b in range(1,41):
        direct=sum(gcd(a+n*j,q)==1 and min(b*(a+n*j)%(n*q),-b*(a+n*j)%(n*q))<q for j in range(q))
        calc=0
        for d in divisors(q):
          if gcd(d,n)!=1:continue
          r0=next(a+n*u for u in range(d) if (a+n*u)%d==0)
          g=gcd(b,q//d); step=n*d*g; z=b*r0%step
          calc+=mobius(d)*g*((q-1-z)//step-(-q-z)//step)
        assert calc==direct
```

## Cross-archive links

The S362 [geometric protection-core theorem](https://github.com/eliottcassidy2000/math/commit/03258a3e5af4c867d4d898abf64870be8128fb80) must be kept separate from S361's p-adic quotient core. The [prior named endpoint CRT](https://github.com/eliottcassidy2000/each-problem/commit/8db8daf81608e6aa9ac6175f67eab33d9d68d918), [missing-unit margin](https://github.com/eliottcassidy2000/each-problem/commit/4c86ef84d02eb61358f7f895e8416542a39c1485), and [homometric LRC height obstruction](https://github.com/eliottcassidy2000/each-problem/commit/53ebb17de4346f09174bc0165a3ad5a7e924ccf3) warn that the full named joint cover is stronger than unmarked counts; the new charge uses the exact denominator and unit class to retain more names. Next test replace the sum by pair overlap counts in those same marked classes. Overall LRC remains open.