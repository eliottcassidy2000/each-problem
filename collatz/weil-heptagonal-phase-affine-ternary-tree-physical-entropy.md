# Heptagonal phase versus affine ternary tree: exact relations and physical growth

**New scoped results.** The affine shortcut Cayley graph has girth exactly 10, not 7; its unfolded degree-four tree has ternary forward cones, but actual integer paths in that unfolding have at most one change of direction and a uniform certified growth base 1.33452 per ordinary shortcut edge. This is compatible with the separate seven-sheet physical cursor construction and does not exclude a bad component.

## 1. The two hyperbolic isometries and their relations

Use the upper half-plane and the isometries A(z)=z/2, B(z)=(3z+1)/2. Their positive real restrictions are the even and odd shortcut maps when their parity guards hold. Write a=A^-1, b=B^-1. Their free-group word tree has valence four; away from the root it has three forward children (no immediate inverse). Every affine map has rational slope 2^u3^v, where u,v are integers. If a word evaluates to the identity then the exponent sums of A and B are zero by unique factorization. In particular its length is even. A heptagonal relation is impossible for these literal labels.

The Cayley graph of the actual affine group has girth 10. For example (composition written left to right as function composition)
    B A B a b = A A B a a = (12z+1)/8.
The two reduced words have no common initial letter and no common last letter, so their quotient is a cyclically reduced relation of length 10. Enumerate all reduced words through radius four: 1+4+12+36+108=161 distinct affine transformations. If any nontrivial reduced relation of length <=8 existed, splitting it into two pieces and inverting one would give a collision in this radius-four ball. Odd lengths are already impossible. At radius five there are 324 new words and ten repeated affine transformations, giving the first folds. Through radii 6,7 there are 108,614 further collisions, with cumulative distinct counts 1339,3641.

Furthermore c=A B a b is translation by -1/4, and A^m c a^m translates by -2^(-m-2). Thus the image group in the hyperbolic isometries is nondiscrete and fixes infinity. It cannot itself be a discrete heptagonal tiling symmetry group. The two-to-one distinction is not visual: the free nonbacktracking tree is a graph cover of the affine Cayley graph, whereas its physical integer guards cut a subset of that tree. The heptagonal voltage phase is a separate finite register, as in the [physical cursor proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798655523257339); its seven-cycle is not an affine identity relation.

## 2. Actual integer geodesics: a single-turn constraint

A legal path in the word tree from a fixed positive integer uses A iff the current integer is even, B iff odd, a iff a legal inverse doubling, and b iff a legal inverse odd step. A legal reduced word cannot contain a transition from an inverse letter to a forward letter: after the inverse edge the unique actual forward edge is precisely the edge just traversed, which would cancel that letter. Thus every legal reduced word is of the form forward^i inverse^(L-i). This is the actual two-arm join geometry, rather than a free ternary choice at each edge.

The inverse children of y are 2y always and (2y-1)/3 only for y=2 mod3; the latter is a positive odd integer. A multiple of 3 has just doubling children forever. As a basic bound the mod-3 tree has maximal branching rate at most golden ratio: after y=1 mod3 the only child is y'=2 mod3, and at y=2 mod3 its doubling child is of the first kind and the other child has at most the maximal available rate. A much stronger finite certificate follows.

## 3. Certified physical rate 1.33452

Let M=3^r, L=M/3. For a positive weight vector w on residues mod M define the worst one-step inverse operator
    (Pw)(y)=w(2y mod M)
       +1[y=2 mod3] max_{j=0,1,2} w(((2y-1)/3 mod L)+jL).
The max is over the three possible higher ternary digits of the actual child. It is necessary to use max, not sum or a Haar average: knowing y mod M only specifies the inverse odd child mod L. For every physical target y the sum of weights of its legal inverse children is <=Pw(y mod M).

At r=10 the following integer-only 500-step normalization gives a positive vector of length 59049 with
    100000 Pw <= 133452 w
on EVERY residue, including multiples of 3. Direct cross multiplication checked all 59049 inequalities; min weight 1, max 10^7. The computation finds a certificate but the proof uses only this final inequality, no assumption about iteration convergence. All exact arithmetic is provided below.

```python
M=3**10
L=M//3
S=10**7
def op(w):
    u=[]
    for y in range(M):
        v=w[(2*y)%M]
        if y%3==2:
            b=((2*y-1)//3)%L
            v+=max(w[b],w[b+L],w[b+2*L])
        u.append(v)
    return u
w=[S]*M
for _ in range(500):
    u=op(w)
    m=max(u)
    w=[max(1,S*x//m) for x in u]
u=op(w)
assert min(w)==1 and max(w)==S
assert all(100000*v<=133452*z for v,z in zip(u,w))
```

Induction on inverse depth n gives for every positive integer y
    # legal inverse histories of length n rooted at y <= 10^7 * (133452/100000)^n.
This counts histories, hence also distinct endpoints, and makes no convergence assumption. For a legal reduced path of total length n, sum the same bound over its possible forward prefix lengths (at most one actual prefix per length). The total is at most
    10^7 * lambda^(n+1)/(lambda-1), lambda=1.33452.
Consequently the physical legal path language has upper entropy log(lambda), well below log(3) of the unguarded ternary cone. This is an upper bound for actual ordinary-shortcut histories, not a lower bound or an identification with the branching rate of the artificial cursor tree. It says nothing by itself about the existence of another component. The finite residue method is intentionally worst-case, so it does not infer a local-to-global cover from the average 4/3 branching rate.

A consequence for the terminal-join program: for any bank of at most polylog(X) actual target integers, the number of seeds in [1,X] with a path to a target of at most c log_2 X shortcut edges is o(X) if c<1/log_2(lambda) (approximately 2.4). This counts all possible inverse paths, not just the paid subset. A universal proof based on a uniformly short literal meeting with a tiny bank cannot suffice in this range; this says neither that the other seeds escape nor that their first credit return is late.

## 4. Heptagon rotation and a literal local payment

For a shortcut word of length 7 with exactly four odd letters, the debt 7m-4n is zero and its affine slope is 81/128, not 1. The carry numerator C is at most 520 (put the four odd letters last). Thus every such block starting at x>=12 strictly decreases x. All 35 words are exact dyadic cylinders; enumeration through their least positive representatives mod128 gives only one nondecreasing representative, x=1→2 with word 1010101 and C=175. The other words descend on their entire positive cylinder since the slope is <1. For the exceptional word, every positive lift greater than 1 descends too. So a zero-winding heptagon with exactly four odds really pays *local* height except for the known trivial cycle.

Yet the argument does not assure one such block on the future-minimum tail of any hypothetical bad orbit. In fact at any sufficiently large future minimum such a seven-letter block, or any one with fewer than four odds, is impossible. Those strict guards must be retained in doing geometric gluing.

Radius-four and seven-block exact replays:
```python
from fractions import Fraction as F
maps={'A':(F(1,2),F(0)),'a':(F(2),F(0)),
      'B':(F(3,2),F(1,2)),'b':(F(2,3),F(-1,3))}
def compose(f,g):return (f[0]*g[0], f[0]*g[1]+f[1])
def ev(w):
    f=(F(1),F(0))
    for a in w:f=compose(f,maps[a])
    return f
seen={ev('')}
words=['']
for k in range(1,5):
    words=[w+a for w in words for a in maps if not w or a!=w[-1].swapcase()]
    for w in words:
        f=ev(w)
        assert f not in seen
        seen.add(f)
assert len(seen)==161
assert ev('BABab')==ev('AABaa')
count=0
bad=[]
for x in range(1,129):
    y=x; m=0
    for j in range(7):
        b=y%2;m+=b;y=(3**b*y+b)//2
    if m==4:
        count+=1
        if y>=x:bad.append((x,y))
assert count==35 and bad==[(1,2)]
```

## 5. Archive and peer geometry

The [odd Moore ring construction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_matrix_odd_moore_ring_7_21_20261208.md) emphasizes that the additional arithmetic carrier, not the cycle metric, creates an absent value. The [Rule 30 seven-symbol handoff](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euclid-rule30-left-frame-seven-symbol-handoff-sharp-all-depth-fiber-growth.md) demonstrates a different exact finite transition certificate with a true all-depth conclusion. The [Gilbreath 3,5,7 wheel](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-cap-five-joint-3-5-7-wheel-exact-growth.md) shows how named residue guards change an entropy base. Here inverse ternary digits change the guaranteed hyperbolic growth independently of the heptagon's phase. The [peer's 42-register arithmetic](https://github.com/eliottcassidy2000/each-problem/commit/b2bb320cc4d56218bc8f8fd10a037865151b3036) keeps phase and child trit; the present bound keeps every legal physical inverse at every step via a worst-case residue inequality. We have not proved the missing radial return or excluded nontrivial cycles.
