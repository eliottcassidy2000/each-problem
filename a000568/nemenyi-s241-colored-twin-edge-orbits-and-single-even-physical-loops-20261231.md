# All-order reversible edge orbits and physical loop tariff

Source: [Opus S241](https://github.com/eliottcassidy2000/math/commit/4d24c6de9ef581dca8d91055cc7471c294027720). Its conjectured (n-2)! swapped-edge Burnside term happens to hold through n=6, fails at n=7. It also subtracts an aggregate called SL, which combines loop orbits with parallel-edge excess. Work here concerns the ordinary (not converse-merged) metagraph.

## Exact three-count dictionary
For an unordered pair e of sites let T^e be the tournament with its arc flipped. A dart is (T,e), quotient by S_n, with involution (T,e) -> (T^e,e). Denote D_n the number of dart orbits; R_n the number fixed by this involution, U_n the number of unoriented cube-edge orbits. Then U_n=(D_n+R_n)/2.

For a partition lambda with individual parts l_i, let b(lambda)=sum_i floor(l_i/2)+sum_{i<j} gcd(l_i,l_j), the number of unordered pair orbits of a permutation of that cycle type. Set z_lambda=product_j j^{m_j} m_j!. Let C_k count tournament classes on k sites with a binary vertex color (colors named, not interchanged). Exact formulas:
```
D_n = sum_{lambda partition n, all odd} binom(m_1,2) 2^b(lambda)/z_lambda.
R_n = C_(n-2)
C_k = sum_{lambda partition k, all odd} 2^(b(lambda)+#parts)/z_lambda.
U_n = (D_n+C_(n-2))/2.
```
Proof: a tournament automorphism has odd order, since a permutation with an even cycle reverses an antipodal unordered pair on return. For odd cycles all pair-orbit orientations are consistent, giving 2^b choices. The fixed dart coordinate must be two fixed singleton sites. This proves D via Burnside. If a dart orbit is reversal-fixed, some permutation g sends T→T^e and fixes e setwise; it swaps the endpoints (otherwise it cannot reverse e). On the remaining vertices it is a tournament automorphism, of odd order. Raising g to that odd order swaps the endpoints alone, and as g fixes e, its odd iterate sends T to T^e. Hence the endpoints must have identical outside orientations, i.e. twins. Conversely swapping twins reverses their arc. Collapse the marked twin edge, remembering for each remaining vertex its common orientation to the pair. This gives exactly a binary-colored tournament and vice versa. Burnside on the residual tournament and its named colors yields C_k. In particular at n=7, C_5=296, not 240, so U_7=4604, not 4576; at n=8, U_8=95664, not 94864.

## All self-flips, including nonreversible loops
Let W_n=sum over ordinary classes T of the number of physical edges e with T^e isomorphic to T (count all positions, not stabilizer orbits). Then
```
W_n = sum_{lambda partition n, exactly one even part 2t} t 2^b(lambda)/z_lambda
    = sum_{t=1..floor(n/2)} 2^(t-1)
        sum_{mu partition n-2t, all odd} 2^(b(mu)+sum_i gcd(t,l_i))/z_mu.
```
For a permutation g, the orientations of T and gT differ in exactly one named edge e only if the sign equations on every unordered-pair orbit are consistent except the one containing e. Each even site cycle contributes exactly one orientation-reversing orbit (its antipodal pairs); all other unordered-pair orbits are orientation preserving. Consequently g has exactly one even site cycle of length 2t and e lies in its t-element antipodal orbit. Choosing e gives t possibilities, and selecting a starting orientation on every pair orbit gives exactly 2^b boards (all other signs then forced). Count triples (T,e,g) with gT=T^e. Each self-flip has |Aut(T)| witnesses, so dividing their labeled total by n! counts every physical e in each representative class exactly once: W_n. Splitting off the unique even part turns t/(2t) into 1/2 and gives the second expression. The t=1 summand is exactly C_(n-2); the t=2 summand is 2 C_(n-4).

These two counts are different: R_n is a number of dart orbits, whereas W_n counts physical self-flip slots. Twin self-flips can occupy several slots in one dart orbit, but the t=1 summand of W counts their orbit number, not their physical number: different g witnesses can have a different even cycle length. For example n=6 has 50 twin slots, 48 reversible orbits and 60 total self-flip slots. The exact number L_n of unoriented loop orbits is between R_n and (R_n+W_n)/2, since the self-loop dart number lies between R_n and W_n.

Let P_n be parallel excess among NONLOOP edit orbits (sum over distinct class pairs of multiplicity-1). The exact relation is E_simple = U_n - L_n - P_n. At n=5 already, P_n=6, so the archived SL is not the loop count. At n=7 its reported SL=490 is neither the actual loop count 310 nor the corrected total removed 518. The physical witness of a parallel ordinary nonloop edge is source mask 8, target mask 10 at n=5 (edge bits lexicographic, LSB first, bit 1 means i→j): flips (0,2) and (2,4) give the same target, but have distinct dart orbits.

## Asymptotic
For k→∞,
```
C_k = [2^binom(k+1,2)/k!]
      * [1 + 2 binom(k,3) 2^(-2k+2) + O(k^5 2^(-5k/2))],
W_n = C_(n-2) + 2 C_(n-4)(1+O(n^2 2^(-(n-4)))).
```
First formula: the identity gives the leading term, one 3-cycle loses 2(k-3)+2+2=2k-2 combined pair/color bits, and there are 2 binom(k,3) such permutations. All other nonidentity odd-cycle permutations move s≥5 sites. At least s(k-s)+binom(s,2) unordered pairs and s vertex-color positions are moved, and each nonfixed orbit has length≥3. Thus the loss is at least s(2k-s+1)/3. For s≤k/2, this is ≥sk/2; for s>k/2 it is Ω(k²). Summing at most k^s permutations for each s establishes the remainder. Dropping the colors in the same argument also bounds the number of ordinary tournament classes A_k by C*2^binom(k,2)/k! for an absolute C, all k≥0. For t≥3 put k0=n-4, j=2t-4 and k=k0-j. The t-summand of W is ≤2^(t-1+k) A_k since sum gcd(t,l_i)≤k. Relative to the t=2 leading term 2*2^binom(k0+1,2)/k0!, its size is ≤C k0^j 2^(-j k0/2), by the difference of triangular exponents. Summing j=2,4,... gives the stated tail. In particular W_n/R_n→1 and L_n/R_n→1, both asymptotically vastly larger than (n-2)!; the probability of a physical self-flip for a uniform class and uniform edge is ~2^(-(n-2)), since A_n~2^binom(n,2)/n! and n(n-1)/binom(n,2)=2. This does not turn U into the simple graph count, because nonloop parallel excess is a separate register.

## Exact census
Cycle-partition formulas using BigInt through 14:
```text
n D R U W
3 4 2 3 2
4 16 4 10 6
5 88 12 50 16
6 704 48 376 60
7 8912 296 4604 328
8 188288 3040 95664 3160
9 6847200 54256 3450728 54928
10 437069312 1716608 219392960 1722992
11 49674860096 97213472 24886036784 97323552
12 10169189235712 9937755904 5089563495808 9941203552
13 3786065734484352 1849103423168 1893957418953760 1849298084096
14 2584485140200024064 631027551238656 1292558083875631360 631047433809344
```
Independent physical orbit census through 7:
```text
n ordinaryClasses dartOrbits reversibleOrbits loopDartOrbits physicalLoops physicalTwinSlots allEdgeOrbits loopOrbits simpleEdges parallelExcess
3 2 4 2 2 2 2 3 2 1 0
4 4 16 4 6 6 4 10 5 5 0
5 12 88 12 16 16 12 50 14 30 6
6 56 704 48 58 60 50 376 53 290 33
7 456 8912 296 324 328 300 4604 310 4086 208
```
Replay: enumerate all binary masks, group under adjacent site transpositions, retaining the minimum representative. At each representative recursively enumerate its actual automorphisms using equal scores and already-named pair orientations; union the affected unordered pairs to form dart orbits. Read each flip target using the orbit labels, count loop darts and reversible twin orbits, and deduplicate nonloop targets. This visits every physical mask 3≤n≤7. The lex pair masks and edge orbit procedure are the same as the earlier [strict gradient census](https://github.com/eliottcassidy2000/each-problem/commit/3840f88197e21b9da3d5f8c486b3fc99587e9393), except omit converse.

Exact partition replay:
```python
from math import factorial as fac, gcd
from collections import Counter
from fractions import Fraction as F
def parts(n,l=1):
    if n==0: yield ()
    for k in range(l,n+1):
        for p in parts(n-k,k): yield (k,)+p
def bz(p):
    b=sum(x//2 for x in p)+sum(gcd(x,y) for i,x in enumerate(p) for y in p[i+1:])
    z=1
    for x,m in Counter(p).items(): z*=x**m*fac(m)
    return b,z
def C(k):
    return sum(F(2**(b+len(p)),z) for p in parts(k) if all(x%2 for x in p)
               for b,z in [bz(p)])
for n in range(3,15):
    D=W=F(0)
    for p in parts(n):
        b,z=bz(p); e=[x for x in p if x%2==0]
        if not e:
            m=p.count(1); D+=F(m*(m-1)//2*2**b,z)
        if len(e)==1: W+=F((e[0]//2)*2**b,z)
    R=C(n-2); U=(D+R)/2
    assert all(x.denominator==1 for x in (D,W,R,U))
    print(n,D,R,U,W)
```

## Cross-index
[Prior neutral physical-arc / marked-orbit correction](https://github.com/eliottcassidy2000/each-problem/commit/26ac35ed2bcffc88e57b4c3a742448ca39584592) motivates retaining the ordered cut; [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) retains actual orbit labels; [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) distinguish reversal from equality; [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) tracks the physical edge rather than the class. [Fermat's antiperiodic chart](https://github.com/eliottcassidy2000/each-problem/commit/d13e26d5cc9ed51e169ed1526e241926150aa86d) likewise reads the actual cycle period before forming stabilizer counts. No claim of an all-order simple edge formula beyond the exact three-register identity.
