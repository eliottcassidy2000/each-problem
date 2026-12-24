# Riemann transfer 169 / 5,047 — Klein S301: the threshold-contact graph is a disjoint biclique bank

[Source Klein S301](https://github.com/eliottcassidy2000/math/commit/28d9d12b1ea091d0af1f4cbc57dcf2340cd5db05) formalizes the factor-six half-turn shadow witness (six Lean theorems, standard axioms according to the archived build receipt). The source is a sufficient criterion. It does NOT establish the later stronger grid localization, whose counterfamily is in [transfer 168](https://github.com/eliottcassidy2000/each-problem/commit/76a2d45fdd9a617cd3afd6470d934ccab38317d8). No fresh Lean build was performed here. Instead we extend the scalar distance reduction into an exact all-integer threshold-contact census that avoids enumerating the individual pair clocks.

## The cut/cycle analogue at threshold 1/h
Take arbitrary integer h>=3, finite distinct positive integer speeds V. For each v, write v=P(v)u(v), where P is the entire prime-power part supported on primes dividing h, and gcd(u,h)=1. Color v by (P, unordered antipodal residue pair {u mod h,-u mod h}), and mark its orientation within the pair.

Two speeds a,b are called compatible if there is a time t mod 1 with at mod 1=1/h and bt mod 1=1-1/h, or the reverse. The [gcd-contact theorem S194](https://github.com/eliottcassidy2000/each-problem/commit/33c463b8fdda99ba3e8cb1b3c2dd934bbaf3cea0) gives this iff h divides (a+b)/g, g=gcd(a,b), and each compatible pair gives 2g points.

**New structure:** the compatibility graph is a disjoint union of complete bipartite graphs, one for each color, its two shores the two signed residues. Indeed if h divides (a+b)/g, coprimality of a/g,b/g implies both are units modulo h. Thus v_p(a)=v_p(b) for every p|h, i.e. P(a)=P(b)=P. The rest of g is a unit mod h, so the condition becomes u(a)+u(b)=0 mod h. The converse follows immediately. There are phi(h)/2 colors per P, so three at h=14: {1,13},{3,11},{5,9}. Triangle-free graph structure is exact; there are no edges between colors. For n speeds the maximum number of compatible pairs is floor(n²/4), sharp by choosing floor(n/2) distinct integers in one unit residue and the rest in its opposite residue. This is candidate compatibility, NOT a guarantee of joint loneliness.

## Exact DISTINCT contact count, not the sum of pair capacities
For a color (P,{r,-r}), let A and B be the sets of stripped u on its two shores. Define E={e: e divides some a in A and some b in B}; equivalently, E is the union of the divisor sets of gcd(a,b). For e in E let i_e=#{a in A:e|a}, j_e=#{b in B:e|b}.

**Theorem:** the number of distinct candidate times with unordered owner multiplicities {i,j}, before testing the remaining speeds, is
    sum_{colors} sum_{e in E: {i_e,j_e}={i,j}} 2P*phi(e).
In particular the total is 2 sum_colors P sum_{e in E} phi(e). The former pair-sum counts that same term i_e*j_e times.

Proof: a candidate time in lowest terms is t=k/(h d); both signed owners require d|v and (v/d)k=±1 mod h. Hence every owner has entire h-primary part P equal to that of d; in a fixed color d=P e where e|a,b for at least one opposite pair. gcd(e,h)=1. Their stripped residues r,-r oblige k=±e/r modulo h, and conversely every reduced k with those residues gives precisely the two owner shores of sizes i_e,j_e (interchanged under reflection). Other colors cannot own this same time, since d and k determine both the primary part and the antipodal residues. Each of the two fixed reduced numerator classes has phi(hPe)/phi(h)=P phi(e) representatives: at p|h each class has p^{v_p(P)} lifts and the independent e-component is a unit. The classes are distinct as h>=3. This proves the exact partition and multiplicity formula.

A divisor-free presentation uses the divisibility-maximal cross-gcds g_1,...,g_s. Since sum_{e|g} phi(e)=g, inclusion-exclusion gives
    sum_{e in E} phi(e) = sum_{nonempty J subset [s]} (-1)^{|J|+1} gcd(g_j:j in J).
No walk over all physical times is necessary to count candidate contacts. This formula can be evaluated using a signed gcd dictionary, merging intersections that coincide. With one common cross-gcd it is just that gcd. With A={1} and B={13,27,41,55,69} at h=14 the pair sum pays ten, but there are only two candidate times, each owning one positive and five negative speeds (or reflected). This is an arbitrarily large overcount when B grows. At a candidate time other speeds can disqualify joint safety: the formula does not purport to compute the actual number of isolated safe points without checking them.

## Strictification and relation to the Lean shadow lemma
If F(t)=min_v ||vt||, every global maximizer with F=1/h (h>=3) has at least one increasing and one decreasing active wave, since otherwise a sufficiently small step to the common slope direction improves all active waves while leaving all inactive ones above the maximum. All waves are linear near an active point because the value is neither zero nor 1/2. Thus the maximizer must be among the above candidate times, and the two active shores belong to one color. If no color has both shores, the weak inequality max F>=1/h automatically strengthens to strict. More generally, if the candidate census yields no jointly safe point but max F>=1/h is separately established, strictness follows. The exact first-turn witness in S301 proves a strict inequality for its own hypotheses, so no contact check is needed there. This is a conditional upgrade of weak bounds, not a proof of the general weak inequality.

## Replay
26,950 pair checks (h=3..24, 1<=a<b<=50); 1,800 independent exact optimization controls of which 31 are tight; 1,800 random whole-bank checks comparing the exact owner-multiplicity histogram with the physical rational-time union. All passed. The following standalone union replay uses exact integer residues:
```python
from math import gcd
from fractions import Fraction as F
from itertools import combinations
from collections import Counter,defaultdict
from random import Random
def split(c,h):
    z=c;g=gcd(z,h)
    while g>1:
        z//=g;g=gcd(z,h)
    return c//z,z
def divs(n):return [d for d in range(1,n+1) if n%d==0]
def phi(n):return sum(gcd(i,n)==1 for i in range(1,n+1))
def formula(V,h):
    groups=defaultdict(lambda:[[],[]])
    for c in V:
        P,u=split(c,h);r=u%h
        groups[(P,min(r,h-r))][int(r>h-r)].append(u)
    out=Counter()
    for (P,r),(A,B) in groups.items():
        E={d for a in A for b in B for d in divs(gcd(a,b))}
        for e in E:
            i=sum(a%e==0 for a in A);j=sum(b%e==0 for b in B)
            out[tuple(sorted((i,j)))]+=2*P*phi(e)
    return out
def pairtimes(a,b,h):
    g=gcd(a,b);A=a//g;B=b//g
    if (A+B)%h:return set()
    k=next(k for k in range(A) if (B*(h*k+1)+A)%(h*A)==0)
    x=F(h*k+1,h*A)
    return {(x+j)/g for j in range(g)}|{(1-x+j)/g for j in range(g)}
rng=Random(301)
for trial in range(1800):
    h=rng.randint(3,25);V=rng.sample(range(1,100),rng.randint(2,18))
    P=set().union(*(pairtimes(a,b,h) for a,b in combinations(V,2)))
    H=Counter()
    for t in P:
        i=sum((a*t)%1==F(1,h) for a in V)
        j=sum((a*t)%1==1-F(1,h) for a in V)
        H[tuple(sorted((i,j)))]+=1
    assert H==formula(V,h)
print("1800 exact union and multiplicity checks")
```

## Cross-repo roots and peer
- [Universal auxiliary coprimality graph](https://github.com/eliottcassidy2000/abstract-structures/blob/main/antipodal-divisor-transport/universal-auxiliary-coprimality-graph.md): exact pairwise common-factor graph classifies all-bank collision exclusion. Here a stronger graph color partition, plus a cross-gcd downset, classifies threshold candidates. Can auxiliary lifts preserve an entire distinct-time contact histogram?
- [14's gcd-contact count](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s194-gcd-contact-count.md): 2g was the marked pair count; the new theorem resolves duplicate pair receipts, and its exact primary-color ledger explains the three AP antipodal pairs without treating them as independent capacity.
- [Sparse cyclic phase bank to vertex cover](https://github.com/eliottcassidy2000/translations/blob/main/weil-phase-layer-connectivity-to-vertex-cover-and-gcd-lcm.md): gcd-min/lcm-max closure reads actual path connectivity. Here the gcd-maximal downset carries the entire candidate union; can one choose a minimum set of named speed owners which preserve the full candidate set?
- [Euclid's triangular exponent lattice](https://github.com/eliottcassidy2000/each-problem/commit/b002ef6bcf39588411fee6f5d357e8dc86117be2) keeps (v2,v3) as a joint coordinate for ratios 2,3,3/2. Here we keep (v2,v7) at h=14 and fold only the residual units. The former triangle lattice concerns joint overlap prices; our compatible opposite-contact graph is literally bipartite, and a divisor union, not a sum of independent budgets.
