# Sharp two-phase inverse potential at precision 81

2026-12-28. Credit: Hadamard's two-phase inverse controller, [Slack certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798491457538149). This is an exact optimality statement for its **specified finite-state architecture**, not an obstruction to unrestricted inverse paths or ordinary Collatz.

Let z be a 3-adic unit, let 1≤a≤6, 1≤j≤4, and allow a macro when
`z' = 1 + 2^j(2^a z−1)/3^j`
is an integral 3-adic unit. It represents a inverse doublings followed by j inverse odd steps. For state s=z mod 3^D, the adversary chooses a lift z mod 3^(D+4) and the controller chooses a valid macro. The state after it is z' mod 3^D.

**Theorem.** Among bounded potentials on units modulo 81, the smallest possible ratio a/j in the amortized inequality a−rho*j+V(z')−V(z)≤0 (for some offered macro at every lift) is exactly rho=3/2. Moreover, with this macro bank, no potential on units modulo 3,9,27 certifies rho=3/2. Thus 81 is the least power-of-three precision at this ratio.

Proof: index states by ascending units. Define the undiscounted Bellman operator
`T(v)[s]=max_{lifts z of s} min_{valid (a,j)}(2*a−3*j+v[z'] )`.
The integer vector
`9,7,5,-2,3,3,7,3,4,1,2,0,4,5,1,4,5,2,8,6,4,0,-1,2,5,2,3,-1,0,-1,5,6,2,3,6,-1,8,6,4,-1,1,2,8,4,1,-3,1,-2,6,3,0,1,3,1`
satisfies T(v)=v exactly. The upper certificate comes from picking the minimizing macro for every lift; for the lower certificate choose a maximizing lift at every state, on which every valid macro has 2a−3j+v[z']−v[s]≥0. For any rho<3/2 every such macro has a−rho*j+(v[z']−v[s])/2 ≥ (3/2−rho)j >0. Alternatively, if a competing finite potential W existed, choose a state minimizing W−v/2; at its maximizing lift all macros violate the claimed inequality. This last argument requires no assumption that a sequence of adversarial lifts is realized by a physical integer orbit.

For D=1,2,3 define F(w)=max(w,T(w)) coordinatewise. Starting at zero, F^h(0) is strictly positive in every coordinate for h=1,3,5 respectively, with minima 3,3,1. If a supersolution W existed, subtract its minimum to make it nonnegative; monotonicity would give W≥F^h(0)≥1, contradiction at a zero coordinate. The following standalone integer replay checks every residue and every offered macro.

```python
def bank(D):
    M=3**D
    U=[x for x in range(M) if x%3]
    I={x:i for i,x in enumerate(U)}
    R=[[] for _ in U]
    for z in range(1,81*M):
        if not z%3: continue
        o=[]
        for a in range(1,7):
            for j in range(1,5):
                num=2**j*(2**a*z-1); den=3**j
                if num%den: continue
                y=1+num//den
                if y%3: o.append((a,j,I[y%M]))
        assert o
        R[I[z%M]].append(o)
    return R
def T(R,v):
    return [max(min(2*a-3*j+v[k] for a,j,k in O) for O in r)
            for r in R]
v=[9,7,5,-2,3,3,7,3,4,1,2,0,4,5,1,4,5,2,8,6,4,0,-1,2,5,2,3,-1,0,-1,5,6,2,3,6,-1,8,6,4,-1,1,2,8,4,1,-3,1,-2,6,3,0,1,3,1]
assert T(bank(4),v)==v
for D,h,m in [(1,1,3),(2,3,3),(3,5,1)]:
    R=bank(D); w=[0]*len(R)
    for _ in range(h): w=[max(x,y) for x,y in zip(w,T(R,w))]
    assert min(w)==m
```

The larger macro banks with multiple separated odd blocks are not constrained by this theorem; our earlier uniform 5/4 cover and Euler's 6/5 cover use different action sets. This exact dual certificate explains why simply optimizing Hadamard's 81-state potential cannot lower the ratio. The next test is to enlarge the bank or state precision, rather than tune weights inside the fixed bank.

Related previous result: [uniform 5/4 macro cover](https://github.com/eliottcassidy2000/each-problem/commit/f73b3b67a5378f8fdcfbcfc3b3b113eb350d5dae).
