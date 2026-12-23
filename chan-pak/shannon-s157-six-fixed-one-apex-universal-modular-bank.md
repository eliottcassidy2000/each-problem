# S157: a minimal six-template fixed one-apex bank for every modulus

Rotation 67/5413. Historical [S157 universal construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/universal/NOTE.md) realizes all eligible residues using a modulus-dependent repeating block and suffix. Its [third-family packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/third/NOTE.md) has two fixed 001 templates covering all moduli coprime to7, but leaves 7-adic compatibility open. We solve that specific fixed-template problem with exactly six templates, prove minimality within the 1^a(001)^n0^s language, and give a simultaneous CRT with an explicit polynomial vertex budget. No exact integer spectrum claim. The later [logarithmic-width modular bank](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/research/chan-pak-neighboring-fibers.md) has a stronger size bound in a more flexible word language; the gain here is a FINITE fixed template menu with just one repetition parameter per template.

## 1. General fixed template formula

For a,s≥1, n≥0 take one apex over a transitive base with orientation word

    1^a (001)^n 0^s.

The tournament is strong since it begins1 and ends0. Put v=2^a, u=2^s, D=7v−6. The exact Hamilton count is

    H_(a,s)(n) = [A 8^n+28n+c]/49,
    A=(7u−4)D,  c=105−7u−3D.                            (1)

Proof: the binary prefix recurrence from S157 starts at B0=v−1,H0=2 after the initial ones. Block 001 updates B→8B+1 and adds 3B+1 to H (two zero-cost contributions and one adjacent ascent). Thus B_j=(D8^j−1)/7. The s trailing zeros contribute (2^s−1)B_n. Summing gives (1). It is an integer for all n by the direct recurrence; the formula also holds at n=0. The two original fixed families are a=1,s=1 and a=1,s=2.

Modulo4, H is always c mod4, because A is divisible by4, 28n is divisible by4, and 49≡1 mod4. This holds even for n=0. Thus each fixed template lives in exactly one odd class mod4.

## 2. Repair 7 at the first singular denominator

For fixed a,s the binomial expansion (1+7)^n shows

    H(n) ≡ 2+(u−1)(v−1)+(u+3v+4)n+3 binom(n,2) mod7.

Indeed A+28/7=A+4=7(7uv−6u−4v+4); and A≡3 mod7. The degree-two coefficient is 3/2≠0 mod7. Its derivative modulo7 is

    d(n)=u+3v−1+3n mod7.                                 (2)

For k≥1 the exact first-order lifting law is

    [H(n+7^k)−H(n)]/7^k ≡ d(n) mod7.                    (3)

To verify it, put J=(8^(7^k)−1)/7^(k+1). Binomial expansion gives J≡1−7/2 mod49: the linear binomial term contributes1, the quadratic one 7(7^k−1)/2, and the rest vanish mod49. Equivalently lift this congruence inductively using (1+7^(k+1)J)^7. For k=1 check directly (the quotient is integral). Also 8^n≡1+7n mod49. Therefore [H(n+7^k)−H(n)]/7^k=(A8^n J+4)/7, an integer with reduction (A+4)/7+A(n−1/2)=d(n) mod7. The derivative is unchanged when n changes by a multiple of7. Each nonsingular n mod7 consequently supplies all higher lifts of its H residue, uniquely digit by digit. At the unique critical n mod7 the H residue has only ONE possible lift modulo49, because (3) at k=1 has zero derivative, and positive index shifts preserve it.

Every nonconstant quadratic over F7 has exactly three nonsingular image residues and one singular image residue, by completing the square (three pairs around the vertex). That yields the exact local regular coverage capacity of a fixed a,s. The trick is to use both endpoint run lengths as the common register; modifying just s cannot always preserve the required modulo4 class.

## 3. The six fixed templates

Here are six individual positive families. Each row lists (a,s), A,c in (1), the permanent class mod4, and **regularly lifted** classes mod7.

|a,s|A|c|mod4|regular classes mod7|
|---|---:|---:|---:|---|
|1,3|416|25|1|1,2,6|
|2,1|220|25|1|2,4,5|
|3,1|500|−59|1|0,2,3|
|1,1|80|67|3|1,2,6|
|2,3|1144|−17|3|2,4,5|
|3,3|2600|−101|3|0,2,3|

These sets follow by evaluating n=0,..,6 and (2). They cover all7 residues in each of the two dyadic parity classes. Each has at most three initial ones, at most three final zeros, and EXACTLY the same repeating block 001. Only the repetition count changes across heights and moduli; the word-template set is independent of M.

Minimality **within the whole family** of fixed (a,s) templates: to cover all eligible classes mod4·49, one needs at least three templates in each odd mod4 class. If only two are available in that class, their nonsingular mod7 image union has size≤6. Pick a residue not in that union. Each template can supply at most one mod49 lift of that residue, since it is either absent or its singular image. Two lifts cannot cover seven possibilities. Since an individual template cannot serve both odd mod4 classes, six is necessary. Our list attains six. This lower bound is specific to the displayed 001 template language, not arbitrary periodic words or arbitrary tournaments.

## 4. One-index simultaneous CRT at every modulus

Let M=2^e·m, m odd, desired r odd whenever e>0. Choose one row from the table:
* If e≥2, require its mod4 class equal r mod4; otherwise choose either.
* If 7|m, require its regular mod7 set contain r mod7; otherwise no restriction.

Both conditions can always be met.

At 2, for n large enough that 3n≥e, (1) is congruent to (28n+c)/49 mod2^e. The chosen class mod4 is correct; since 28=4·7, the single coordinate n mod2^max(e−2,0) sets every remaining dyadic digit. At 7 use the regular lift (3). For every odd p≠7 define L_p=ord_p(8) (an integer dividing p−1). Once n mod L_p is fixed, increasing n by L_p p^(j−1) leaves 8^n unchanged mod p^j and changes the linear term by (4/7)L_p p^(j−1), whose coefficient is a unit. Thus the successive digits of n mod p^v_p(m) uniquely choose the desired H residue in that fixed phase. This includes p=3,5.

Process all prime factors of the relevant index periods in increasing order. The p-coordinate does not occur in L_p, while every prime divisor of L_p is smaller than p. Set each coordinate to precision sufficient for its own output modulus and all future orders, padding arbitrary additional digits. At p7 choose its regular starting phase and lift via (3); no order restriction comes from 8 mod7, which is1. At p2 choose its dyadic output coordinate first and pad it for future orders. CRT joins these local constraints in the index n. This argument specifically keeps the SAME n, rather than composing separate modular witnesses.

Let L=lcm_{p|m,p≠7} L_p (empty lcm=1), and P=lcm(2^max(e−2,0),m,L). The chosen index class mod P suffices after the dyadic transient. At 7 (3) shows n mod7^a controls H mod7^a; at other odd primes p, both n mod L_p and n mod p^v_p(m) are retained. Therefore all H residues persist upon adding P to sufficiently large n. Choose n≥max(1,ceil(e/3)) within P further steps. Then the order of the physical tournament is exactly a+3n+s+1≤3P+3max(1,ceil(e/3))+7. Since L≤∏_(p|m)(p−1)≤rad(m), P≤M rad(m). This gives an explicit O(M rad(m)+log M) vertex upper bound for the six-template constrained construction. It is not a global minimal-size result; the earlier logarithmic-width flexible bank is credited above.

The six fixed templates therefore simultaneously realize every eligible residue for every finite modulus, infinitely many times via n→n+P and strict H growth. Yet their UNION has only O(log X) distinct positive H≤X because A>0 and exponential base8 dominates. This is a particularly small fixed physical witness that all-moduli surjectivity and exact density are utterly different: even one-apex strong tournaments can achieve the strongest finite congruence property with an exponentially sparse set.

## 5. Archive and peer links

* [S153 finite affine pressure](https://github.com/eliottcassidy2000/each-problem/blob/615b7434c0e41e7c69ec03a120c3ed1a38250d6d/chan-pak/shannon-s153-critical-affine-collision-gap-and-fibonacci-normal-form.md) explains why a finite template menu is not a cofinite compiler. Here six exact physical periodic templates realize every congruence and yet only logarithmically many heights.
* [S154 exceptional11 tangent orbit](https://github.com/eliottcassidy2000/each-problem/blob/1f4816b73ca1049df66abf93297fff69f971f44a/chan-pak/shannon-s154-all-good-prime-mixed-prefix-strong-approximation.md) repairs a matrix obstruction by retaining a second generator. The present scalar quadratic critical residue at7 is repaired by a *finite* menu of endpoint runs, and the minimality proof counts how many regular lifts can exist.
* [S149 fixed-weight Ferrers ends](https://github.com/eliottcassidy2000/each-problem/blob/77f3a2a1b39b9274bd6061f53189b01272c23c6d/chan-pak/shannon-s149-fixed-weight-one-apex-entropy-and-extrema.md): independent endpoint manipulation controls a different local observable here (derivative), while the repeated middle remains fixed. The six rows are explicit examples of varying tiny physical boundary data to change the arithmetic carry.
* [Peer S255 ternary register](https://github.com/eliottcassidy2000/each-problem/commit/fad9a6903e8d49acfb8aad0db7302adcf48cc82b) retains one periodic mode by canceling repeated pole contributions across the ternary clock. Here denominator49 leaves a true quadratic critical digit rather than a false linear derivative; the fixed upper/lower template switches restore it without an independent phase assumption.

## 6. Exact finite replay

All eligible 33,825 target classes for M≤300 verified by iterating each complete eventual repetition period of the six formulas, totaling 6,953,982 word/residue evaluations. Largest index period85,556. The above proof, not the enumeration, establishes the all-modulus theorem and six-template lower bound.

```python
from math import lcm
T=[(416,25),(220,25),(500,-59),(80,67),(1144,-17),(2600,-101)]
def factors(n):
    p=2
    while p*p<=n:
        if n%p==0:
            yield p
            while n%p==0:n//=p
        p+=1
    if n>1:yield n
def order8(p):
    z=8%p; k=1
    while z!=1:z=z*8%p;k+=1
    return k
for M in range(1,301):
    m=M;e=0
    while m%2==0:m//=2;e+=1
    D=lcm(2**max(0,e-2),m,*(order8(p) for p in factors(m) if p!=7))
    N=49*M;seen=set()
    for A,c in T:
        x=pow(8,e+1,N)
        for n in range(e+1,e+1+D):
            y=(A*x+28*n+c)%N
            if y%49:raise ValueError('integrality')
            seen.add(y//49);x=x*8%N
    target=set(range(M)) if M%2 else set(range(1,M,2))
    if seen!=target:raise ValueError(M)
```

No new exact 7 or21 gap theorem is claimed; source S157 already proves those. The construction makes clear why their absence cannot be detected by finite congruences alone.
