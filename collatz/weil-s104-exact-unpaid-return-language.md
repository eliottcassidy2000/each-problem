# S104: the unpaid-return language is exactly five cylinders

Source: [S104 positive atoms and integer descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/descent/POSITIVE_ATOMS_AND_INTEGER_DESCENT.md). Its auxiliary (3,3) controller has every local return finite, but resetting at a larger source (e.g. 3->5) is unpaid. We classify ALL unpaid first returns.

Use accelerated Collatz T(n)=(3n+1)/2^a, a=v_2(3n+1), on positive odd n. Start Q=1, increment by 2 for a divisible by 3 (branch), otherwise decrement by 1 (leaf), stop at Q=0. Write F(n) for the terminal odd state and P=(n+1)(3/2)^Q. The source proves P nonincreasing, with strict uniform contraction on every branch, so the return terminates. A paid return means F(n)<n.

**Theorem.** For every odd n>1, F(n)>=n if and only if its entire return word is one of
1, 3111, 3311111, 3131111, 3113111.
All five increase n strictly. Equivalently n is in one of the following five disjoint residue classes, with the exact ending affine map shown:

| word | residue | modulus | F(n) |
|---|---:|---:|---|
|1|3|4|(3n+1)/2|
|3111|125|128|(81n+179)/64|
|3311111|1357|4096|(2187n+16177)/2048|
|3131111|2269|4096|(2187n+12289)/2048|
|3113111|2877|4096|(2187n+9697)/2048|

Thus the unpaid sources have natural density 1059/4096 among all positive integers, or 1059/2048 among positive odd integers. In particular every nondecreasing return is at most seven accelerated odd steps; every other return gives genuine strict source payment, even if its controller run is long.

## Proof

For any unpaid return P_end/P_start=(F(n)+1)/((3/2)(n+1))>=2/3. All native factors are <=1.

For a leaf with a>=2 its ratio is <=(3n+5)/(6(n+1))<=2/3, with equality only at n=1,a=2. Encountering 1 on a nonterminal source n>1 makes the entire eventual return end at 1, which is paid. Thus no such leaf occurs on an unpaid return: every leaf has a=1.

For a branch a>=6 write the next odd number as m. The exact ratio is (27/4)(m+1)/(2^a m+2), at most 27/132<2/3. So every branch in an unpaid return has a=3.

There can be at most two branches. If every visited odd state is >=63, each a=3 branch has ratio (27/32)(n+3)/(n+1)<=891/1024. Three branches give ratio <=(891/1024)^3<2/3, contradiction. If the trajectory ever drops below 63, direct exact replay of the 31 odd starting values <=61 shows that they all reach 1, with maximum odd value 3077. Therefore any unpaid source n>3077 never enters that lower band. For the remaining odd sources 3..3077, replay of the terminating controller gives only the five listed words and at most two branches (the explicit verification below is finite, independent of the all-source convergence question).

The queue balance forces exactly 2j+1 leaves for j branches, with every proper prefix leaving Q>0. With j=0,1,2 the only such words are exactly the five listed. Conversely their full return multipliers are 3/2,81/64,2187/2048, each >1, and their additive carries positive. Exact valuation cylinders use 2^D n_end=3^k n+C and n_end odd, so n congruent to (2^D-C)·3^(-k) mod 2^(D+1). The given residues follow; they are disjoint by the first-return grammar. Sum the densities: 1/4+1/128+3/4096=1059/4096.

## Finite exact replay

```python
from collections import Counter

def step(n):
    z=3*n+1; a=0
    while z%2==0:
        z//=2; a+=1
    return z,a

peak=1
for n in range(1,62,2):
    x=n
    for _ in range(1000):
        peak=max(peak,x)
        if x==1: break
        x,_=step(x)
    else: raise AssertionError("low source did not enter 1")
assert peak==3077

patterns=Counter()
for n in range(3,3078,2):
    x=n; Q=1; w=[]
    for _ in range(60*n.bit_length()):
        x,a=step(x); w.append(str(a))
        Q+=2 if a%3==0 else -1
        if Q==0: break
    else: raise AssertionError("controller length bound failed")
    if x>=n: patterns[''.join(w)]+=1
assert patterns=={'1':769,'3111':24,'3311111':1,'3131111':1,'3113111':1}
for w in patterns:
    D=0; C=0
    for a in map(int,w):
        C=3*C+2**D; D+=a
    A=3**len(w); m=2**(D+1); r=((2**D-C)*pow(A,-1,m))%m
    print(w,A,C,r,m)
assert 3*891**3 < 2*1024**3
```
I independently ran a BigInt JavaScript replay yielding the same peak, 796 unpaid cases and five exact residues.

## Reduction and boundary

This converts the previously open source-payment obligation into a concrete five-cylinder escape task: prove that each orbit of the controller either reaches 1 or, after a finite run of possibly unpaid returns, achieves a net decrease below its original immutable source. It does not assert that exiting the five cylinders once suffices: a paid return may not outweigh all preceding increases. A proof that every such block pays its full source debt would imply ordinary Collatz by strong induction. The five literal increasing affine maps provide an exact finite language on which to search for a compensated reset, not a universal descent proof.

Connections: [named first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). The positive certificate eliminates an infinite auxiliary word bank, while preserving actual valuation guards and the outstanding height debt.

## Exact unpaid-run pressure

The five return words are a prefix code with total valuations 1,6,11,11,11. Each exact word cylinder has one class modulo 2^(D+1); its endpoint affine map transports its free high bits bijectively onto arbitrary odd residues at any finite precision (the multiplier 3^k is odd). Thus for any fixed number l of consecutive unpaid returns, the initial odd sources have exact relative natural density p^l, p=1059/2048. This is cylinder counting, not an independence assumption about an individual integer orbit.

A sharper all-height bound uses a variable-length prefix antichain. Let sigma be the positive root of 2^(-sigma)+2^(-6sigma)+3*2^(-11sigma)=1, sigma=0.441170998808875... . Give each branch word weight 2^(-sigma D). Stop a sequence of unpaid words as soon as its cumulative valuation D reaches L=ceil(log_2 X). The resulting finite prefix antichain has total weight 1, and every leaf has L<=D<=L+10. Therefore it has at most 2^(sigma(L+10)) leaves. Each leaf cylinder has modulus 2^(D+1)>X and contains at most one positive source <=X. So O(X^sigma) seeds <=X can sustain unpaid returns through cumulative valuation L; in particular the same bound holds for seeds with all returns unpaid forever. This buys a genuine count bound sharper than the fixed-round density estimate. It does not control orbits with alternating paid/unpaid returns or imply that any individual seed must pay its full accumulated debt.
