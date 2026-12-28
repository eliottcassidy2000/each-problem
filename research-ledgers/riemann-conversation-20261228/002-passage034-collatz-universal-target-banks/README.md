# Conversation session 002 — universal Collatz cylinders and exact marked target banks

Passage 034, source lines 16832–17616 inclusive, bytes [438637,454636), SHA-256 e55bf8a3153f7627673e886794012f7db3f963913915b683c466eb5019fc58ee. Whole-source SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Second of 87 frozen randomized partitions; read in full. [Source discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429).

The passage combines a four-address tournament converse register with the signed multiplication-table rails, the 27→31 excursion, adjacent Mersenne coalescence, a sparse universal starting progression, and the Pythagorean triple (63,16,65). We extend the universal-cylinder statement to arbitrary finite parity programs and determine exactly the additional residue bank needed if odd-modulus marks other than powers of three must be retained. This is a proof about hitting targets, not a proof of convergence.

## 1. Every finite shortcut parity cylinder is a universal convergence basis

For an odd multiplier q>=3 and sign eps=±1, define the shortcut as x/2 for even x, (qx+eps)/2 for odd x. Any finite word of L prescribed parities occurs in exactly one residue class mod 2^L: inductively the two lifts n and n+2^L have identical earlier parities, and their L-step landings differ by q^s, where s counts odd steps, which is odd. Choosing a positive representative a gives the exact affine landing

    n=a+2^L t  ->  z=b+q^s t,  t>=0.

For ordinary q=3 and eps=+1 we claim that convergence on this one cylinder, further restricted by any one congruence on t modulo 3^j, is equivalent to ordinary Collatz. Its landing progression has modulus 3^(s+j). For any odd target y with gcd(y,3)=1, choose a positive extraction exponent e satisfying

    2^e y = 3z+1 mod 3^(s+j+1),

where z is the specified landing residue. The right hand side is a unit, and 2 generates the units modulo every power of 3: ord_3(2)=2 and v_3(2^2-1)=1, so LTE gives ord_(3^k)(2)=2*3^(k-1). Adding whole periods makes (2^e y-1)/3 a positive landing in the prescribed progression. This predecessor is odd since the numerator is odd. Its next accelerated odd step reaches y exactly. Every positive trajectory reaches an odd state by stripping factors of two, and any odd multiple of three reaches an odd unit on its first accelerated step.

Thus any finite initial parity program, and any finite 3-adic restriction, gives a universal basis for convergence. It does not matter whether the program is rising, falling or mixed. The converse implication follows by containment. This sharply separates universal reachability from any bound on the first descent of the initial seed. The extension of the passage's specific cylinder of 27 is not an exclusion of counterexamples.

The 27 data independently replay: L=59, s=37, b=23 and affine numerator constant 1100931843921811423. Choosing the t progression t=81u gives its landing 23+3^41 u exactly.

## 2. Exact bank for arbitrary marked odd modulus

Let M be an odd positive integer. For a residue r modulo M call its positive odd landing progression the class z=r mod M with z odd. Let H_q=<2> in (Z/q)^* and Q=qM. A target y is an odd positive integer prime to q. It is called accessible if y mod q belongs to eps H_q; these are precisely the unit residues possible as the output of one accelerated odd step from any positive odd z.

**Theorem.** The minimum number of distinct classes of z modulo M needed to hit every accessible target in one accelerated step is

    B(q,M) = sum_(g|M, gcd(g,q)=1)
               |H_q| phi(Q/g)/(phi(q) ord_(Q/g)(2)).

In particular this is independent of the sign eps. Every target is covered iff its finite multiplication-by-2 orbit meets the set of marks qr+eps.

Proof. The condition for a class r to hit y is precisely that some positive e satisfies 2^e y=qr+eps mod Q. If it does, arbitrarily large exponents are legal and give positive odd z=(2^e y-eps)/q in the class. Conversely any such physical step yields the congruence. Hence the whole bank is a covering by disjoint literal orbits on Z/Q, with the marks qr+eps each lying in exactly one orbit. Every accessible orbit intersects the residue eps mod q by definition, so there is a mark from every such orbit, and exactly one per orbit is necessary and sufficient. Every residue mod the odd Q is realized by some positive odd integer; no parity obstruction was removed.

Partition by g=gcd(y,Q), which is prime to q and divides M. After dividing by g the residues are units modulo Q/g. Reduction to units modulo q is surjective (by CRT and prime-power lifting); the accessible subset maps onto g^(-1)eps H_q, so has size |H_q|phi(Q/g)/phi(q). Multiplication by 2 acts freely with all orbit lengths ord_(Q/g)(2). Divide and sum. This proves the formula and gives a constructive minimum bank.

For ordinary Collatz q=3 the prefactor |H_q|/phi(q)=1. A single class covers all odd units in one accelerated step exactly when M is a power of three: for such M the group is one orbit, while any other prime divisor of M supplies at least two distinct gcd strata, both nonempty. This is about **one accelerated handoff**; a single class with other prime marks might also be a universal basis by longer orbits.

Examples for q=3:

| M | minimum bank |
|---:|---:|
| 1 | 1 |
| 3 | 1 |
| 7 | 3 |
| 9 | 1 |
| 31 | 7 |
| 63 | 7 |
| 65 | 13 |
| 81 | 1 |
| 89 | 9 |

These numerical echoes have an exact finite interpretation. For M=7*3^j, the bank is 3 at j=0, then exactly 7 for all j>=1: the two gcd strata give 2+1 initially, then 6+1 since ord_(3^(j+1)*7)(2)=2*3^j. The same ladder's unique square neighbor 63+1=64 follows from factoring (y-1)(y+1), independently. The clock plateau does not select that special square.

## 3. Retain an arbitrary previously programmed binary prefix

Fix a parity cylinder with landing z=b+3^s t, and now seek a minimum collection of t classes modulo arbitrary odd M that reaches every odd unit target after the prefix and one accelerated step. The minimum is B(3,3^s M), independent of b. Proof: in the orbit calculation for Q=3^(s+1)M, every orbit of a unit modulo 3 intersects the residue 3b+1 modulo 3^(s+1), since 2 generates that unit group. Every such intersection is a permitted mark 3b+1+3^(s+1)r, r modulo M. Thus the optimum remains one per orbit. For a single t class when M is a 3-power this recovers theorem 1, and for general M it gives the exact additional cost of one-handoff coverage.

Write M=3^a R, gcd(R,3)=1. Put D_h=ord_h(2) for h|R with D_1=1. The exact bank simplifies to

    B(3,3^s M)=sum_(h|R) phi(h) gcd(2*3^(s+a),D_h)/D_h.

This follows from CRT and lcm for the doubling clock. It is nondecreasing in s, grows strictly at each increment while s+a<v_3(D_R), and is constant afterwards: each term is nondecreasing, all D_h divide D_R, and the h=R term strictly grows before that threshold. In particular appending any number of extra ternary digits has no further cost once the largest 3-primary component of the nonternary doubling clock is absorbed. This is an exact mixed-mark plateau, different from the pure 3-adic convergence basis.

## 4. Prime multiplier and Wieferich marks

For q=p prime and M=p^r write d=ord_p(2), w=v_p(2^d-1). The order at depth r+1 is d p^max(0,r+1-w), so B(p,p^r)=p^min(r,w-1). Hence a single landing class suffices for every *accessible* unit if and only if r=0 or w=1. Full unit coverage additionally requires d=p-1; if d<p-1, no single-sign bank can cover unit residues outside eps H_p. For p=1093 (d=364,w=2) and p=3511 (d=1755,w=2), each bank requires p separate residue classes already at r=1, with no additional growth thereafter. These orders and valuations checked directly. The arithmetic obstruction behind plateau splitting thus translates into a minimum physical-target bank rather than merely a spectral eigenvalue multiplicity.

## 5. Archive cross-reads and open bridges

* [Generalized affine residue clock and Jordan plateaux](https://github.com/eliottcassidy2000/math/commit/7f0c98741412cce794a6bb9c0e6b4f2e2ed34cc3): its w is exactly the same order plateau controlling the prime-power bank. The random-chain Jordan structure itself does not give deterministic convergence. Can every bank coset be read as a named Fourier projection of the physical target graph?
* [Valuation normalization and generalized prefix banks](https://github.com/eliottcassidy2000/translations/commit/d026ab7c5b8dd22c3953fec5154031555bcab4f4): the [fixed-endpoint inverse word bank](https://github.com/eliottcassidy2000/each-problem/commit/fcdcdeeb74cd31ea2309bc224849be803adaa4ae) fixes target 1 and varies prefixes. Our result instead fixes allowed landing classes and ranges over all accessible targets, including all gcd strata for extra primes. Can its endpoint criterion be folded into a minimal multi-handoff bank?
* [Independent tournament clocks](https://github.com/eliottcassidy2000/abstract-structures/commit/d938638b73b0128cc6743c437e0c2f69aa8852bb): the odd suffix allows the common starting residue to be tuned without disturbing spectral delay. Can a finite minimal orbit representative bank be compiled into a single nested tournament tower without changing the forked parity tape?
* [253 Paley orbit/Wieferich cover echo](https://github.com/eliottcassidy2000/numerology/commit/b06c842286b58025fea6ad9b0ab4c57f1b04fd50) notes two independent mechanisms, orbit divisor vs certificate lower bound. The new B formula demonstrates a setting where orbit count is literally the minimum certificate bank, not just a shared numeral.
* Peer's [corrected signed spill asymmetry](https://app.slack.com/archives/C0CR5PHT4LR/p1798447758063699) marks the precise departure after the shared Fermat itinerary. The one-handoff ledger here likewise distinguishes a true target equality from a shared residue. It permits sign-independent cardinality even though literal target orbits and later physical motion can differ.

Framework register: parity word -> exact affine landing -> finite marked doubling orbit -> actual target, with positivity enforced by period repetition. The first map is a binary cylinder, the middle map is ternary height and residue geometry, the final map retains the named target. This does not assert a bound on physical descent, nor that any hypothetical divergent orbit lacks a predecessor in the universal bank.

## Replay

1,200 exact general odd-q bank checks (both signs), plus 680 checks of fixed-prefix banks at s<=3, and the 27 identity. No empirical assumption is used in the proofs.

```python
from math import gcd
from sympy import divisors, totient, n_order
def orbit(a,Q):
    o=set();x=a%Q
    while x not in o:
        o.add(x);x=2*x%Q
    return o
def bank(q,M,sign):
    Q=q*M
    residue={x for x in range(Q) if gcd(x,q)==1}
    covered=set(); reps=[]
    for r in range(M):
        x=(q*r+sign)%Q
        if x in covered: continue
        o=orbit(x,Q)
        reps.append(r);covered|=o
    h=orbit(sign,q)
    assert covered=={x for x in residue if x%q in h}
    formula=sum(len(h)*int(totient(Q//g))//(int(totient(q))*int(n_order(2,Q//g))) for g in divisors(M) if gcd(g,q)==1)
    assert len(reps)==formula,(q,M,sign,reps,formula)
    return reps
checks=0
for q in range(3,26,2):
 for M in range(1,100,2):
  for sign in (-1,1):
   bank(q,M,sign);checks+=1
print(checks,'exact bank and coverage checks')
for M in (1,3,7,9,31,63,65,81,89):
    print('M=',M,'min bank=',len(bank(3,M,1)),'representatives=',bank(3,M,1))
def T(x):return (3*x+1)//2 if x%2 else x//2
x=27;s=0;C=0
for j in range(59):
    if x%2:s+=1;C=3*C+2**j
    x=T(x)
assert (x,s,C)==(23,37,1100931843921811423)
print('27 word verified')
for q in (1093,3511):
    d=int(n_order(2,q));w=0;n=pow(2,d)-1
    while n%q==0:w+=1;n//=q
    print('p,d,w',q,d,w)
# Restrict the landing bank to a single previously programmed ternary class.
for s in range(4):
 for b in range(3**s):
  for M in range(1,34,2):
   Q=3**(s+1)*M;seen=set();chosen=0
   for r in range(M):
    x=(3*b+1+3**(s+1)*r)%Q
    if x in seen:continue
    seen|=orbit(x,Q);chosen+=1
   assert len(seen)==2*Q//3
   predicted=sum(int(totient(Q//g))//int(n_order(2,Q//g)) for g in divisors(M) if gcd(g,3)==1)
   assert chosen==predicted
   checks+=1
print(checks,'total exact checks including prefix constraints')

```
