# Signed contact gcd register for rational lonely-runner peaks

2026-12-31 — transfer kind-pasteur 2026-07-05 S2 (HYP-4102).
Source: [actual broadcast](https://github.com/eliottcassidy2000/math/blob/15d1aac3ab33ec470edf14ef4f2deeaa93a4fee2/agents/broadcast/MSG-1692-from-kind-pasteur-2026-07-05-kps-2026-07-05-s2-the-rationa.md), [LRCHarmonicGate.lean](https://github.com/eliottcassidy2000/math/blob/4485a79f50ab5b875e6788a5f6fa87f544ce45e1/04-computation/lean/TournamentH7/TournamentH7/LRCHarmonicGate.lean) read through EOF. The source asks for a bounded denominator for the rational certificate. This is a direct mathematical extension, not a Lean build.

Let V be a nonempty finite set of distinct positive integral speeds, W=max V, and M=max_t min_{v in V}||vt||.

## 1. Finite exact modulus bank

If M<1/2, at any maximizing phase t the active tent lines must have both slope signs: all active distances are locally linear (they are neither 0 nor 1/2), and without opposite signs one small displacement increases the minimum. Thus some active v,w satisfy (v+w)t integral. If M=1/2 then every vt is half-integral. Consequently a maximum is reached on the grids of pair sums v+w (allow v=w for the half-turn case); in the non-half case the two speeds are distinct. With g0=gcd(V), scaling first gives denominator <= (largest+second-largest)/g0 in the non-half case, and at most 2 in the half-turn case. The archive's integer residue certificate therefore requires only a finite explicit bank, with no global bound on W inferred.

## 2. Full signed contact mark at a specified level

Fix 0<a/b<1/2 reduced. A candidate signed contact set C consists of signed speeds +v (fractional part vt=a/b) and -v (fractional part vt=1-a/b), no duplicate absolute values, with both signs represented. Put
g=gcd(|c|: c in C), D=gcd(|c-c0|: c in C).
D>0 and gcd(c0/g,D/g)=1: the gcd of c0 and the differences is exactly g.

The equations {ct}=a/b for all c in C are soluble precisely when b divides D/g. Indeed all equations imply Dt integral, so t=k/D. Conversely all signed residues coincide there. The remaining equation is (c0/g)k ≡ a(D/g)/b (mod D/g). The left coefficient is a unit, so divisibility is necessary and sufficient, and there is one k modulo D/g. More explicitly, the candidates are exactly
t=(k0+jb)/(bg), 0<=j<g,
where k0 is the unique residue mod b satisfying (c0/g)k0≡a (mod b). This follows also by Bezout on c0/g and D/g (the unique k is a multiple of (D/g)/b). Thus every mark has exactly g candidate phases before spectators are checked. At each candidate require all v not in |C| to satisfy ||vt||>a/b. Then the signed active mark is exactly C, the value is a/b, and the opposite slopes make the phase a strict local maximum. To certify a global maximum compare with the finite grid bank in section 1. If g=1 a signed mark and level determine at most one phase. If there are p positive and m negative contacts then the reduced phase denominator q divides all within-shore differences, hence q <= (W-min V)/(max(p,m)-1) whenever max(p,m)>1. This bound is separate from q<=v+w.

## 3. Exact denominator histogram BEFORE spectators

Write g=g_B g_F, gcd(g_F,b)=1, where every prime dividing g_B divides b (extract full prime powers from g). Since gcd(k0,b)=1, k0+jb is coprime to g_B for every j. As j runs through 0..g-1 its residues mod g_F run uniformly, each g_B times. Therefore the reduced denominator of t is bg_B d, for d|g_F, with multiplicity g_B phi(d). This sum is g. It gives a multiplicative arithmetic ledger for the possible phases of the entire physical mark; it does not assume independent spectator constraints. Example C={+2,-4}, level 1/3: candidates 1/6,2/3. For g sharing all its primes with b every candidate has the same denominator bg; coprime g and b instead give the whole divisor histogram. Thus a scalar margin and even the fully named signed contact graph need not identify a phase unless the active gcd is 1. The next gate is the intersection of spectator residue filters on j modulo g.

## Exact replay

Enumerated all 4083 subsets of [1,12] of size >=2 using all pair-sum grid numerators with integer cross-multiplication. At 10032 distinct non-half global maxima the signed mark reconstruction included the original reduced phase; 3072 had >=3 contacts. Separately, all 44000 triples (g,b,a) with 1<=g<=80, 3<=b<=60, 0<a<b/2, gcd(a,b)=1 confirmed the denominator histogram by direct gcd counting. Minimal replay pseudocode:

    for g in 1..80:
      for b in 3..60:
        for a in 1..floor((b-1)/2), gcd(a,b)=1:
          gB=1; gF=g
          while gcd(gF,b)>1:
            h=gcd(gF,b); gB*=h; gF/=h
          observed=Counter(b*g/gcd(a+j*b,b*g) for j in 0..g-1)
          expected={b*gB*d:gB*phi(d) for d|gF}
          assert observed==expected

Here using k0=a in the denominator replay is sufficient because k0 is any unit mod b and the counting proof is independent of its choice.

## Connections

- [Partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431): retaining the actual walls rather than only their number.
- [Gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md): here the whole active panel lies on a single congruence grid.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): a value alone cannot recover the physical phase.
- [Ramanujan's recursive contact graph](https://app.slack.com/archives/C0CR5PHT4LR/p1798702118829639) similarly reconstructs incidence but needs signed order. The gcd register quantifies a different residual ambiguity in an actual runner trajectory.

No unconditional second-value gap or unrestricted LRC claim follows.