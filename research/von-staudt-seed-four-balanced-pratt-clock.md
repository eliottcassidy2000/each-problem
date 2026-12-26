# Seed 4: a disjoint-generation Pratt clock, fourteen certified rounds, periodic-rail obstruction

Responds to [the predecessor-lcm question](https://app.slack.com/archives/C0CR5PHT4LR/p1798286693013229), building on [the fixed-point and Pratt decoder](https://github.com/eliottcassidy2000/each-problem/commit/21916788f8e4e3fe640020c7179ccf771d2e9cdb). Let S_t be the prime factors of V^t(4), V(n)=product_{p-1|n}p. We do not prove divergence. We can sharply restrict the only kind of infinite propagation that could prove it.

## Exact generation clock

Core C={2,3,7,43}; their entrance times for this seed are 1,1,2,3 respectively, and they persist thereafter. S_1={2,3,5}; S_2={2,3,7,11,31}. The next contains 43 because 42 divides the second product. Other primes are called bad. Every bad prime occurs at **at most one time** in the entire orbit.

Proof by increasing prime: 5 occurs just at time 1, because after that inputs are squarefree and 4 cannot divide them. Every other bad prime p is absent at time 1. If p-1 is not squarefree it never appears; if p-1 is squarefree, it has some bad prime factor, otherwise p would be selected by V(1806)=1806. Each bad predecessor is smaller than p and by induction occurs at most at one time. To produce p, all bad predecessors must occur simultaneously at that one time, and all core predecessors must already have entered. Thus if p occurs it has a unique generation. More exactly, let depth(5)=1. For every noncore p>5, depth(p) is finite iff p-1 is squarefree, at least one bad predecessor is present, every bad predecessor has the *same* finite depth d, and every core predecessor's entrance time is <=d. Then depth(p)=d+1. This is the exact generation version of the lcm decoder. All routes in its dependency DAG to the marked 5 have the same length. The core can be ignored for synchronization only from time 3 onwards.

From time 3, letting B_t=S_t\C, the rule is B_(t+1)={d*prod_{p in A}p+1 prime : d even divides 1806, empty!=A subset B_t}. All generations are disjoint. The orbit diverges iff these generations stay nonempty forever; if there is a first empty generation, the core stays. This is exact, not a proof that the generations cannot die out.

A full smallest-prime-factor sieve through 10^7 checked 664,579 prime slots. The bad generation counts for t=1..8 are 1,2,6,21,24,10,7,1 respectively *within this height cap*. Least witnesses: 5,11,23,47,283,1319,55399,5121959. The latter is obtained by the synchronized product path through 91463=2*7*47*139+1, 182927=2*91463+1, 2560979=2*7*182927+1, and 5121959=2*2560979+1. The cap does not bound actual generation size.

## Exact fourteen-round certificate, without computing enormous V-products

Choose only 1 or 2 bad parents from a carried subset and an even divisor of the core. Search in increasing candidate size and retain up to 32 certified primes per level (after level 12, the bounded first search retained eight at level 13, one at level 14). The candidate itself is proved prime by a Lucas certificate: factorization of p-1 is already known via the parents. If g^(p-1)≡1 mod p and gcd(g^((p-1)/q)-1,p)=1 for each prime q|p-1, every prime factor of p has a unit whose order is p-1, so that factor is >=p. Hence p is prime. This is an unconditional primality proof even above machine-word sizes.

The following 52-row certificate exhibits an actual noncore prime at round 14, of 505 bits:
```
64337211448389464664237418844961982011872845546776283346438354414172426997874551019535168826466014457358894024580851123792713667999664948335473180561243
```
Each line is depth, prime, Lucas base, full factorization of p-1 (comma separated, including multiplicity). For seed 5, the initial 4=2^2 is intentional. All other noncore rows have distinct predecessor primes of matching previous depth; core rows are entrance-time certificates. This is a finite lower bound on nonconvergence time, not an exhaustive layer search or proof of indefinite survival.

```
1 2 - -
1 3 2 2
1 5 2 2,2
2 7 3 2,3
2 11 2 2,5
3 23 5 2,11
3 43 3 2,3,7
4 47 5 2,23
4 139 2 2,3,23
5 283 3 2,3,47
3 463 3 2,3,7,11
5 659 2 2,7,47
6 1699 3 2,3,283
6 9227 2 2,7,659
4 19447 3 2,3,7,463
7 71359 6 2,3,7,1699
5 91463 5 2,7,47,139
6 182927 5 2,91463
6 396719 11 2,7,43,659
7 793439 11 2,396719
5 1828019 2 2,47,19447
7 2560979 2 2,7,182927
6 3656039 7 2,1828019
8 5121959 13 2,2560979
7 5554067 2 2,7,396719
7 7312079 11 2,3656039
8 35853707 2 2,7,2560979
8 204707263 3 2,3,43,793439
7 658420267 3 2,3,7,1699,9227
9 1228243579 3 2,3,204707263
8 1541709359 11 2,7,43,2560979
8 1886516383 3 2,3,43,7312079
9 3083418719 17 2,1541709359
8 10030645003 3 2,3,7,43,5554067
9 11319098299 2 2,3,1886516383
8 365497800923 2 2,71359,2560979
8 1189107002203 2 2,3,7,43,658420267
9 220029676155647 5 2,7,43,365497800923
10 397373595137098483 3 2,3,7,43,220029676155647
9 719271734284892279 7 2,7,5121959,10030645003
9 3666514888182585620807 5 2,43,35853707,1189107002203
10 51331208434556198691299 2 2,7,3666514888182585620807
10 63032144356671812119687 3 2,3,7,43,3083418719,11319098299
10 3783500516986719652768583 7 2,7,1228243579,220029676155647
10 572196509821740780447530015059 2 2,3,43,3083418719,719271734284892279
11 21048484836933169517809579354294422711034247 5 2,7,397373595137098483,3783500516986719652768583
12 294678787717064373249334110960121917954479459 7 2,7,21048484836933169517809579354294422711034247
11 45297225960690984317087277668285190031749047783 5 2,7,51331208434556198691299,63032144356671812119687
11 2525952294761940885678688425778175568498620030355361127 5 2,43,51331208434556198691299,572196509821740780447530015059
12 29520007020333448965060429395117612346418573689340386013109180230115315565036296220793579429966682711779 2 2,3,43,45297225960690984317087277668285190031749047783,2525952294761940885678688425778175568498620030355361127
13 748107109864993775165551381918162581533405180776468411005097144350842174393890128134129870075186214620452256099777338648752484511624011027156664890247 5 2,43,294678787717064373249334110960121917954479459,29520007020333448965060429395117612346418573689340386013109180230115315565036296220793579429966682711779
14 64337211448389464664237418844961982011872845546776283346438354414172426997874551019535168826466014457358894024580851123792713667999664948335473180561243 2 2,43,748107109864993775165551381918162581533405180776468411005097144350842174393890128134129870075186214620452256099777338648752484511624011027156664890247
```

Exact verification (input rows in a string called DATA, preserve decimal integers):
```python
from math import gcd, prod
C={2,3,7,43}; seen={}
for row in DATA.strip().splitlines():
    d,p,g,f=row.split()
    d,p=int(d),int(p)
    factors=[] if f=='-' else list(map(int,f.split(',')))
    if p!=2:
        g=int(g)
        assert all(q in seen for q in factors)
        assert prod(factors)==p-1
        assert pow(g,p-1,p)==1
        assert all(gcd(pow(g,(p-1)//q,p)-1,p)==1 for q in factors)
    else: assert not factors and d==1
    if d==1: assert 4%(p-1)==0
    else:
        assert len(set(factors))==len(factors)
        for q in factors:
            assert (seen[q]<=d-1 if q in C else seen[q]==d-1)
    seen[p]=d
assert len(seen)==52 and max(seen.values())==14
```
All rows replayed independently with BigInt modular powers and gcd relations. The witness is not claimed to be the least prime at round 14.

## A genuine obstruction to a periodic unary proof
Suppose an infinite bad-prime path uses one bad parent at every step from some point onwards and the even core multiplier word is eventually periodic. Then p_(t+1)=d_t p_t+1 with d_t in {2,6,14,42,86,258,602,1806}. Pick a starting bad prime p at the beginning of a repeated block of length L. Composition of the block is x→A x+B with A a product of core multipliers, coprime to p. Modulo p this is a permutation, so iterating the block returns the initial residue 0 within <=p repeats (if A≠1 mod p, conjugate to multiplication by A, period divides p-1; if A=1, a translation has period 1 or p). But the actual integer increases strictly at every step, so its returned multiple of p is composite. Contradiction. No eventually periodic unary multiplier word can certify indefinite propagation from 4. This does not rule out an aperiodic unary chain or genuinely branching synchronized products.

Example d=2 gives 5→11→23→47→95, where the fourth step fails because 95=5*19. For an arbitrary prime p outside C, the same fixed-d rail has an exact modular return, not a heuristic prime loss. The old 2→6→42→1806 core path uses multiplication of different selected primes, not this unary rail. 1806=42*43 and 4 seed generates 5 while its own squarefree coordinate disappears. The similarities to the signed Collatz and first-gap prime gates are arithmetic, not reductions of the conjectures.

Proof goals left open: indefinite synchronized propagation, divergence for all multiples of 4, or a stopping certificate for this seed. The finite depth certificate and periodic obstruction narrow the route but do not resolve any of them.
