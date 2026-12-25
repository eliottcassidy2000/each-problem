# Transfer 351 — Exact modular context clock for a transitive tournament module

Source: [kind-pasteur S19](https://github.com/eliottcassidy2000/math/commit/8a360020a27c087359965d54e681906d962ec6d9), especially INV-051 (noncommuting deletion-contraction) and INV-064 (extracting invariants from the Rédei–Berge function). Instead of contracting a module to an unmarked vertex and discarding its run data, preserve the actual run slots and count their permutations. This continues the [ordered-cover recurrence and Chan–Pak 2-adic clock](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/gauss-chan-pak-odd-nested-all-dyadic-residues.md); the variable here is the size of ONE transitive module, not the number of wrapper iterations.

## The exact contextual equivalence

For an arbitrary finite tournament Q with a named vertex v, replace v by the transitive tournament on n≥1 vertices, uniformly inheriting v's incident directions. Let h_Q(n) count directed Hamilton paths of the result. Let p be prime and e≥1. Two sizes n,m give identical h_Q modulo p^e for **every** Q,v iff either n=m, or n,m≥e and n≡m mod P(p,e), where

    P(p,e) = (p−1)p^(e−1) for odd p,
    P(2,1)=P(2,2)=1, P(2,3)=2,
    P(2,e)=2^(e−3) for e≥4.

The same equivalence holds if all testing contexts are required to be strong. For p=2,e=1 the condition is vacuous, as expected. By CRT the general modulus has preperiod max prime exponent and period the lcm of these local periods (modulus 1 is trivial). This is a universal equivalence for the specified family of contexts, not arbitrary module types or actual attainment of all odd Hamilton counts.

## Run coefficient lemma

Let A_Q(r) count allowed words in the outside vertices, each used once, and r indistinguishable copies of symbol v, with no consecutive copies of v. Then

    h_Q(n)=Σ_{r≥1} A_Q(r) F_r(n), F_r(n)=r! S(n,r)=Σ_{j=0}^r (−1)^(r−j) binom(r,j) j^n.

Indeed each slot v represents a nonempty increasing run inside the transitive module. Assign its n named vertices surjectively to the ordered r slots; the internal order is forced. Furthermore (r−1)! divides A_Q(r). The r−1 interior excursions between successive v's have disjoint nonempty named supports. Permuting those excursions arbitrarily leaves every contact legal since their two interface arcs are incident with the same v; their initial and final external fragments are fixed. The action is free. Thus the factorial dividend is a physical permutation symmetry, not an approximation. This is the missing bit in the dyadic register.

For odd p, when n≥e, all nonunit j^n vanish mod p^e; unit powers are periodic with period φ(p^e). The inclusion-exclusion formula proves sufficiency. At p=2, e≥2, take shift λ(2^(e−1)) (Carmichael exponent, λ(2)=1, λ(4)=2, λ(2^k)=2^(k−2) for k≥3). Every F_r changes by a multiple of 2^(e−1). For r=1, F_1=1 is fixed; for r=2, F_2=2^n−2 is fixed modulo 2^e for n≥e. For r≥3, the even factorial A_Q(r) supplies the final bit. At e=1 every F_r with r≥2 is even and h_Q(n) is odd by Rédei's theorem (or simply A_Q(1)=H(Q), itself odd).

## Sharpness using strong nested apex contexts

Let f_T(q) count assignments of T's vertices to q ordered directed paths, permitting empty paths. For T transitive, f_T(q)=q^n. Wrap T by a→b→T→a, adding two vertices. Then f_new(q)=L f_T(q),

    Lf(q)=q f(q+1)+q² f(q)−q f(q−1).

Proof: if a,b occupy one slot consecutively as a→b, that slot is split into two old slots and there are q choices. If a,b occupy distinct slots then a ends its slot and b begins its slot: q(q−1) choices. If in the same slot with b before a, the intervening old path must be nonempty: q[f(q)−f(q−1)] choices. These are exhaustive. Write H_k(n)=(L^k q^n)|_{q=1}. Every k≥1 wrapper is strong. H_0=1, H_1=2^n+1, H_2=2·3^n+5·2^n−1.

For odd p, H_k(n) is an integer linear combination of j^n for 1≤j≤k+1, with coefficient k! on (k+1)^n: only successive +1 shifts reach the farthest argument, with product 1·2···k. It follows that H_0,...,H_{p−1} recover j^n mod p^e for j≤p, since each diagonal k! is a unit. If n≠m and min(n,m)<e then j=p distinguishes them. For n,m≥e a primitive root mod p among 1..p−1 forces p−1 | n−m, and j=p−1=-1+p forces p^(e−1)|n−m by the binomial/valuation formula; p odd. This establishes necessity. H_0 is constant, so the real witnesses all have k≥1.

At p=2, H_1 distinguishes any distinct sizes with min<e. Above that threshold H_2 differs by 2(3^n−3^m); the order of 3 mod 2^(e−1) is exactly λ(2^(e−1)) (for e≥2), by v₂(3^(2^j)−1)=j+2 for j≥1 and v₂(3−1)=1. Hence H_2 forces the claimed period. For e=1 all H are odd. This proves both exact period and exact nonperiodic initial segment.

## Replay

750 direct subset-DP Hamilton counts: 150 random marked founder boards with 1–5 outside vertices, each inflated to n=1..5. Enumerate all permutations of outside vertices and every nonempty subset of its k+1 gaps to place v; if all adjacent letters follow founder arcs, increment A_Q(r). Compare Σ A_Q(r)F_r(n) against the subset DP on the actual inflated matrix. All agreed. Test 600 factorial divisibilities and 7,200 modular period panels for p^e in {2,4,8,16,32,64,3,9,27,5,25,7}, n=e,...,e+3. All passed. These checks are illustrations; the all-order proof is above.

Reproduce F_r with F_0(0)=1, F_r(0)=0 (r>0), F_r(n+1)=r[F_r(n)+F_(r−1)(n)]. Direct Hamilton DP initializes dp({i},i)=1 and extends by every unused out-neighbor, summing over terminal vertices at full support.

## Connections and next test

- [S90 simplicial near-transitive binomial characteristic polynomial](https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039): the binomial coordinate is useful, but the physical run permutation adds a factorial unavailable in a scalar characteristic polynomial.
- [S208 endpoint-owner transfer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46178-L46190): retain the entire named interior excursion, not just the number of entries to a shore.
- [S355 sharp wall restricted measure](https://github.com/eliottcassidy2000/math/commit/0501e1800d24ea1af10a1f601dd04ae524fd8a54): prove a transport on the restricted carrier before restoring the unrestricted target. Here strong wrappers suffice to separate all actual equivalence classes.
- [Cauchy's reduced-denominator register](https://github.com/eliottcassidy2000/each-problem/commit/167247e7fe78d8af045aaddc829074a61ffbdd2d): both give a literal prime-slot equivalence, but our dyadic loss comes from excursion symmetry, not removing a gcd.
- [Peer's adaptive obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798215040250829): a first ambiguous read cannot be repaired under worst-case adversarial budget; similarly no number of further uniform-module contexts can recover the lost dyadic phase.

For Chan–Pak, modular search procedures using only this kind of module growth must work on this exact smaller state space. This neither rules out other constructors nor yields an unrestricted realization proof. A next test is whether a two-terminal nonuniform module with one exceptional contact retains the missing dyadic bit while preserving strong connectivity and near-minimal vertex cost.
