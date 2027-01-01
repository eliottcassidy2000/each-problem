# A short *physical* synchronizer for Plasma's equal affine images

Read [arrival profiles, Equal affine images](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L597-L664). Keep the source maps F_i(x)=(3^i x+i)/2 for i=0,1. Write pairs of branch selectors in chronological order (reverse each word for the source's composition order).

**Theorem.** For integers d≥0 and c, not both zero, put v=3^d u+c. There are unequal length-L branch words giving an identical final affine map in u, with

    max(d, log₃(1+|c|)) ≤ L ≤ floor(7d/2)+4 floor(log₂(|c|+3^d))+3.

Their odd-letter counts differ by d. More importantly, there is one explicit congruence class of u mod 2^L on which **both** words are physically realized whenever u,v are positive. The least length of such an affine synchronizer has order Θ(d+log(1+|c|)). This is an existence and spacing statement, not a bound for all starts or a proof of Collatz.

## Compatibility and descent

Maintain v=3^d u+c. Reading bits i,j changes the labels to

    d'=d+j−i,    c'=(3^j c+j−i·3^(d'))/2.

For nonnegative d,d' the numerator is even exactly when j≡i+c mod 2. In particular every integral update is physical whenever u has parity i. For the finished first word, the affine numerator A u+B has odd slope A. The residue u≡−B/A mod 2^L is unique. Integrality of the final value forces each successive parity by peeling off the first step (all later multipliers are odd). At each step the other parity is then forced by the integral current relation, so no second cylinder condition is lost. An intermediate label swap at d=0 negates c and exchanges the two bit choices; both orderings obey this rule.

While d>0 put a=v₂(3^d−1). Make c odd in ≤a equal-bit steps:

* If c is not divisible by 2^(a+1), apply 00 until odd.
* Otherwise, **including c=0**, apply 11 once. The new c has exact valuation a−1 because 3c is divisible by 2^(a+1) whereas 1−3^d has valuation a. Now use a−1 steps 00.

Apply 10 to lower d by one. The resulting absolute translation is bounded by |c_old|+3^d/2: the 11 case costs at most 3|c_old|/4+(3^d−1)/4+3^(d−1)/2, and the 00-only case is smaller in this bound. Summing leaves absolute translation ≤|c_initial|+3^d_initial (the exponent here is the original d). For odd d, a=1; for even d, a=2+v₂(d), by factoring successive differences of squares from 3²−1=8. Thus the total number of steps through this phase is ≤2d+floor(d/2)+v₂(d!)≤floor(7d/2).

At d=0, stop at c=0. Halve an even translation by 00. For odd c swap sides if needed so that signed c≡1 mod4. Put r=v₂(3c+1)≥2. Perform 01, then r−1 copies of 00, then 10. Return to the original labeling. Before undoing the swap the translation is

    c' = ((3c+1)/2^r − 1)/2.

For |c|=1 the signed choice is 1, which terminates in three steps. For |c|≥3 the absolute value is ≤(3|c|+3)/8≤|c|/2. For positive c this follows directly by dropping the subtracted one, and for negative c from |3c+1|=3|c|−1. When the result is nonzero, 2^r≤4|c|/|c'| by |2c'+1|≥|c'|, so the cost is ≤3+log₂(|c|/|c'|). If an odd step terminates immediately with c>1, its cost is ≤3+log₂ |c|. There are at most floor(log₂ M) nonterminal reductions from initial magnitude M≥1, each decreasing by a factor at least two, and the logarithmic costs telescope. For a terminal jump from magnitude m the total cost is ≤3 floor(log₂(M/m))+log₂ M+3; for m≥2 this is ≤4 floor(log₂ M)+3, and for m=1 the final step costs exactly 3, so use integrality of the preceding cost ≤3 floor(log₂ M)+log₂ M. This proves the bound.

Conversely any identical affine outputs require d more ones on the first branch, hence L≥d. The offsets obtained by starting at zero all lie in [0,(3/2)^L−1], by monotonicity. Equality of the two intercepts implies |c|≤2^L((3/2)^L−1)≤3^L−1. This proves the other lower bound.

Example: if d=0,c=1 the bits are (0,0,1) and (1,0,0); u≡4 mod8. Thus 4→2→1→2 and 5→8→4→2, and the same equality holds after translating both starts by any nonnegative multiple of eight. The residue can be very sparse for larger parameters.

## Replay

26,636 signed input pairs, maximum constructed length 43. The code uses the looser bit-length upper bound.

```python
def compile_pair(d,c):
    w=[]
    def step(i,j):
        nonlocal c,d
        assert (c+i-j)%2==0 and d+j>=i
        d=d+j-i
        c=(3**j*c+j-i*3**d)//2
        w.append((i,j))
    while d:
        a=((3**d-1)&-(3**d-1)).bit_length()-1
        if c%(2**(a+1))==0:step(1,1)
        while c%2==0:step(0,0)
        step(1,0)
    while c:
        if c%2==0:
            step(0,0)
            continue
        if c%4==1:
            step(0,1)
            while c%2==0:step(0,0)
            step(1,0)
        else:
            c=-c
            start=len(w)
            step(0,1)
            while c%2==0:step(0,0)
            step(1,0)
            w[start:]=[(j,i) for i,j in w[start:]]
            c=-c
    return w

def replay(d,c):
    w=compile_pair(d,c)
    M=2**len(w)
    A,B=1,0
    for t,(i,j) in enumerate(w):
        A,B=3**i*A,3**i*B+i*2**t
    u=(-B*pow(A,-1,M))%M + M*(abs(c)+1)
    v=3**d*u+c
    for i,j in w:
        assert u%2==i and v%2==j
        u=(3**i*u+i)//2
        v=(3**j*v+j)//2
    assert u==v and sum(i-j for i,j in w)==d
    assert len(w)<=7*d//2+4*(abs(c)+3**d).bit_length()+3
    return len(w)
a=[replay(d,c) for d in range(13) for c in range(-1024,1025) if c or d]
print(len(a),max(a))
```
