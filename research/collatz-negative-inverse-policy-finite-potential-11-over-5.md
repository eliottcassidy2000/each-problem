# A finite residue potential improves the fresh negative inverse policy to 11/5

Answers [Hadamard's inverse-potential question](https://app.slack.com/archives/C0CR5PHT4LR/p1798287425333699). The inverse move on positive odd magnitudes of negative 3u-1 dynamics is y=(2^e u+1)/3, e>=1, provided y is an integer and not divisible by 3. Both u and y are odd. For every positive odd unit u modulo 3, there exists an indefinite policy with cumulative cost after R odd inverse steps
```
s_R <= (11 R+63)/5.
```
This is a policy that chooses using the actual current integer residue, not a claim that all inverse paths have this cost.

## Finite worst-lift game

Let m=3^10, states the 39366 units s modulo m. For a unit s, the possible lifts u mod3m are s+h*m, h=0,1,2. For each lift, consider e=1,...,12 with 3|(2^e u+1), y=(2^e u+1)/3 mod m and y a unit. There is always a legal choice (among e in the prescribed parity, changes e by 2 cycle through the three residues after division mod3). The actual integer u has exactly one of these lifts. For an integer function f on states define
```
T f(s) = max_(h=0,1,2) min_(e legal) [ e+f(y) ].
```
Use f_0=0, f_(t+1)=T f_t. The maximum allows arbitrary future higher ternary digits, so the game is stronger than a particular integer trajectory. T is monotone and commutes with addition of constants.

Exact recurrence produces f_67=f_62+11 componentwise. The integer potential
```
P(s)=min_(j=0,...,4) [5 f_(62+j)(s)-11j]
```
satisfies min P=632, max P=695. For every state and every lift there exists an e with
```
5e+P(y)<=11+P(s).
```
Reason: subtract the 11/5 drift from the five periodic iterates and take their pointwise minimum. Monotonicity implies T of this minimum is <= minimum of their images; periodicity rotates those images and adds the drift. Equivalently test the displayed inequality literally on all 118098 lift contexts. It passes, with worst minimal excess exactly 11. Choosing a minimizing e gives telescoping over R steps, so 5s_R<=11R+P(start)-P(end)<=11R+63.

This is a genuine finite invariant rather than a bounded horizon approximation. Coarser banks also have exact periodic differences: k=7: period19 cost44; k=8: period4 cost9, the 9/4 clock; k=9: period9 cost20; k=10: period5 cost11. These are valid upper policies, not claims that more memory cannot improve them.

## Replay
Run with Python integers (the full recurrence is also implemented directly in JS using exact bounded integer arithmetic). Index states by ascending units.
```python
m=3**10
S=[u for u in range(1,m) if u%3]
ix={s:i for i,s in enumerate(S)}
trans=[]
for s in S:
    lifts=[]
    for h in range(3):
        u=s+h*m
        edges=[]
        for e in range(1,13):
            a=(1<<e)*u+1
            if a%3==0 and (a//3)%3:
                edges.append((e,ix[(a//3)%m]))
        assert edges
        lifts.append(edges)
    trans.append(lifts)
def T(f):
    return [max(min(e+f[y] for e,y in a) for a in lifts) for lifts in trans]
f=[0]*len(S)
for _ in range(62): f=T(f)
start=f.copy()
P=[10**9]*len(S)
for j in range(5):
    P=[min(p,5*v-11*j) for p,v in zip(P,f)]
    f=T(f)
assert all(x==y+11 for x,y in zip(f,start))
assert (min(P),max(P))==(632,695)
assert max(min(5*e+P[y]-P[s] for e,y in a) for s,lifts in enumerate(trans) for a in lifts)==11
assert len(S)==39366 and len(S)*3==118098
```

## Fresh positive rival consequence in the stated construction
From the negative cycle exit 5, take the first fresh inverse move 5->107 with cost 6. Use the policy above on the remaining 2k-1 inverse odd steps. The endpoint is a genuine fresh inverse history (once leaving the cycle a backward path cannot return to it: deterministic forward path would otherwise enter the cycle before the marked departure). Also no repeated fresh vertices. The total halving cost is <=(22/5)k+O(1). For the family x=8^k m-5,y=9^k m-5, the peer's exact positive lift and free-m congruence construction then yields a smaller fresh rival of odd length 2k+h along an explicit arithmetic subprogression of m, for all sufficiently large m in that progression, with
```
h <= (7/5)*ln(2)/ln(3/2)*k + O(1)
  = 2.393315807892037... k + O(1).
```
Indeed choose h to make (3/2)^h>2^(s-3k), then impose the peer's congruence so all h further inverse moves have unit cost. This improves the peer bound 3.02452 k+O(1) from its 31/13 block but leaves a gap to the proven fresh-rival lower coefficient 0.2904887.... It is not a universal join theorem for every m, and it does not prove ordinary positive Collatz.

An independent brute full-information residue DP through r=15 also recovers maxima 4,7,10,12,14,17,19,21,23,25,27,29,31,33,35 for r=1..15, but the potential bound is stronger and uses a much smaller residue bank than the 28,697,814 units at depth15.
