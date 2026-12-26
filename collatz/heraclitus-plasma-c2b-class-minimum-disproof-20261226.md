# Disproof of Plasma's class-minimum shift conjecture C2'b

**Resolved target:** the class-minimum shift conjecture C2'b as stated in [L213](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/chains/L213_last_letter_shift/_index.md) and explicitly left open in [L216](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/chains/L216_direction_b_confinement/_index.md). This is a disproof of Direction B **in its actual unmarked class-minimum form**, unlike the per-residue witnesses of L214. It is not a disproof of Collatz.

Use the source's odd full-extraction signed map (3v+c)/2^e, terminal 1 after r odd steps, total exponent E, positive odd values, with repeats through 1 allowed. Its margin is rho=Σ_i 3^(r-1-i) 2^(e0+...+e_{i-1}), and 2^E−3^r v0=c rho. Let mu_c(r,E) be its minimum among realized chains. Source C2'b asks whether mu_c(r,E)=mu_{-c}(r,E+3^(r-1)) on realized classes.

Take r=9,E=19, c=-1. The odd start 95 follows
```
95,71,53,79,59,11,1,1,1,1
e=(2,2,1,2,4,5,1,1,1)
```
and rho=3^9*95−2^19=1,345,597. Since rho strictly increases with start at fixed r,E on the minus side, a smaller margin could only come from a positive odd start <95. There are only 47 such starts! The following literal exhaustive table gives all starts <=95 arriving at 1 after exactly nine odd steps, with their total exponent:
```
(1,9),(3,11),(11,13),(15,14),(29,15),(39,16),(43,15),
(53,17),(57,20),(59,16),(69,18),(71,18),(77,17),(79,17),
(85,20),(95,19).
```
Thus mu_-(9,19)=1,345,597. An independent enumeration of all C(18,8)=43,758 words of positive letters summing to 19 finds exactly ten realized words; their minimum is the same.

**Blocked plus witness.** Take
```
e*=(1,2,2,2,1,2,4,6,6560)
```
Sum 6580=19+3^8, last 6560<=6561 (blocked). Its margin is rho*=1,148,767, and its start is the positive odd integer (2^6580−1,148,767)/19683. Exact backwards peeling by (2^e v−1)/3 realizes each predecessor as a positive odd integer, then forward extraction verifies the entire word. Hence
```
mu_+(9,6580) <= 1,148,767 < 1,345,597 = mu_-(9,19).
```
The gap is at least 196,830=10*3^9. The source C2'b is false. No numerical tolerance, unproved source theorem, infinite conjecture, or global convergence assumption is used.

## Short exact replay (Python 3)
```python
def step(n, sign):
    a=3*n+sign
    e=0
    while a%2 == 0:
        a//=2
        e+=1
    return a,e

def receipt(n, sign, r):
    word=[]
    for _ in range(r):
        n,e=step(n,sign)
        word.append(e)
    return n,word

def margin(word):
    rho=0
    p=1
    for e in word:
        rho=3*rho+p
        p <<= e
    return rho

mins=[]
for n in range(1,96,2):
    x,w=receipt(n,-1,9)
    if x==1 and sum(w)==19:
        mins.append((n,margin(w)))
assert mins==[(95,1345597)]

w=[1,2,2,2,1,2,4,6,6560]
assert sum(w)==19+3**8 and w[-1]<=3**8
rho=margin(w)
assert rho==1148767
x=1
for e in reversed(w):
    a=(x<<e)-1
    assert a>0 and a%3==0
    x=a//3
    assert x%2==1
assert x==((1<<6580)-rho)//3**9
assert receipt(x,1,9)==(1,w)
assert 1345597-rho==10*3**9
```

The earlier [L214 all-rung exact per-residue result](https://github.com/eliottcassidy2000/each-problem/commit/f4a99ced0a757a7802b7b4565a08572d3c89dc65) motivated searching the unmarked residual rather than extrapolating its three cap-fenced examples. The new witness is in the source's very-high window and satisfies the exact odd/mod-3^r candidate lattice. This is a small local theorem about signed INTO-1 chains, not a claim about whether arbitrary positive integers reach 1 under 3x+1.
