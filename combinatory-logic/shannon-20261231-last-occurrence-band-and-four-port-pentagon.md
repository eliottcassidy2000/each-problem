# Last-occurrence bands and the four-port pentagon (2026-12-31)

**Status:** proved elementary transfer, not a new universality theorem or Lean replay. Input: [SI1 paper, pinned](https://github.com/sigilante/paper-combinators/blob/35127b3e007559bbe668df50e3c56a705ba4df8e/si1-nonerasing-bases/main.tex), and [WeakBases.lean](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean) (actual source read), including its exact M2, M3 and variable-count lemmas. The paper gives the criterion I and either J or B with C/T, hence 22 of 64 helper sets. The following strengthens the rightmost-leaf witness to a joint order register on a cube face, and separately counts the finite linear geometry.

## 1. Universal associative register on the no-swap face

For a finite named alphabet A, let R(w) delete every letter occurrence except the last occurrence of its own name, retaining the surviving order. Define u*v=R(uv) on injective words, including the empty word e. This is a monoid: R(R(u)R(v))=R(uv) (the last occurrence of a letter in the concatenation is from v if present there, otherwise from u). It satisfies u*u=u and u*v*u=v*u. The empty word is a unit. For a term t, erase the combinator leaves (not the named variable leaves), take its left-to-right leaf word, and apply R. Interpreting S,B,W,I as e and all variables as arbitrary monoid elements makes S sound because xyz=xzyz, B sound by associativity, W sound by idempotence, I sound by the unit. Thus R is invariant under every arbitrary-position step and under full conversion, even if marked variables are duplicated and later contracted in the reverse direction. Unlike the paper's rightmost register it keeps the relative order of the FINAL occurrence of every individual name.

In fact this is the universal unital associative model of these equations with S,B,W,I interpreted as the unit. Taking x=y=e in xyz=xzyz gives z=z²; taking x=e gives yz=zyz, hence right-regular-band identity xyx=yx. Conversely those identities give xyz=xzyz. In any such monoid a repeated letter in a word can be deleted at its earlier occurrence by aua=ua (u is the intervening product); repetition of this reduction gives R(w). Distinct injective words cannot be identified by the identities, because the displayed monoid itself satisfies them. Consequently every associative unit-valued abstraction of this kind factors through R. This is a universal model statement, not a characterization of all nonassociative combinatory models or of convertibility.

A register on r labels has sum_{k=0}^r r!/(r-k)! states. A full-support state is exactly a transitive tournament (total order); lower supports are partial ordered histories. For two labels the latest-only register with empty state has 3 states e,a,b; the last-occurrence register has exactly 5: e,a,b,ab,ba. Projection to the final letter merges ab with b and ba with a. For three children it has 16 states; adding a separately marked parent gives 65, not 64. This is a literal 3-to-5 *information refinement*, not a numerical proof of any Moore/Fermat conjecture. It gives an associative order-preserving quotient of the ternary history language.

For any r>=2 the projections onto every unordered pair recover R: they record support and each relative order, hence the unique ordered support. Even on full-support words no fixed bank of pair projections omitting a pair is injective: put the omitted pair adjacent, swap them, and every other projection remains identical. Hence all binom(r,2) pair comparisons are necessary in this specific nonadaptive pair-query architecture. This identifies exactly what a tournament's named comparisons can recover. A physical Collatz path without repetitions has R equal to the complete chronological order of its named labels; to distinguish actual integer heights or certify that all positive integers reach the root one still needs arithmetic labels and the global coverage proof. Acyclic order alone is not a termination certificate for an infinite orbit.

## 2. Linear outputs and the marked four-port pentagon

Take distinct formal variables x1,...,xn and a closed combinator F. If F x1 ... xn converts to a bare binary application tree using each mark once in {S,B,W,I}, its left-to-right order must be x1,...,xn, by the band invariant (including full conversion). So at most Catalan(n-1) such outputs can occur. For directed reduction, variable counts show more: no S/W step can duplicate a marked subtree in a successful linear-output reduction, since counts never decrease; the band theorem does not require that directed restriction.

At four named inputs the bound is exactly 5, already with {B,I}. In left-associative combinator notation the table is:
- I: (((a b)c)d)
- B: ((a(b c))d)
- B B: ((a b)(c d))
- B B B: (a((b c)d))
- B (B B) B: (a(b(c d))).
Every row verified by the B/I rules (see replay below). These are precisely the five triangulations/refinements in the associahedral pentagon for a four-input packet. Without B/J, the source's RightVarLe1 lemma (its step statement applies at any equal total mark count) forces a left comb whenever the final output is linear; without C/T/J the band forces its original ordering. With B,C,I available the usual linear bracket abstraction gives every permutation and every Catalan shape: [x]x=I, [x](uv)=B u([x]v) if x occurs only in v, and C([x]u)v if only in u. Iteration abstracts each distinct variable once. At four labels this gives 5*24=120 named outputs. The parent/three-child comparison uses all four ports as names; it does not identify the physical output edge of a rooted ternary tree with an extra input.

## 3. Exact M3 blindness of the five shapes

M3 from the source has values 0,1,2, with a*b=b for a in {0,1}, and 2*0=1, 2*1=0, 2*2=2. For a bare binary tree of distinct named leaves with fixed left-to-right order, follow its right spine. Let E be the set of last leaves of the successive left subtrees hanging off that spine; their contiguous blocks partition the first n-1 leaves, so E always includes x_(n-1). A subtree evaluates to 2 iff its rightmost leaf has value 2 (induction). Thus if the final leaf is assigned 2 the value is 2, otherwise it is the assigned final bit XOR the parity of E-leaves assigned 2. This proves that the functions of all M3 assignments distinguish exactly 2^(n-2) shapes classes at n>=2 (all possible block compositions of n-1 occur). An optimal test bank for fixed leaf order has n-2 binary outcomes: assign 2 to one x_i with i<=n-2, all others 0. Each tests membership in E, and the information lower bound is n-2 bits. At four ports the five Catalan shapes reduce to four M3 functions: the first two rows of the table tie at E={c}; remaining rows give {b,c}, {a,c}, {a,b,c}. M2 sees only d. Allowing arbitrary permutations gives n(2^(n-1)-1) full M3 signatures for n>=2: choose the final label and a nonempty subset of the other labels as E, all realized by a suitable right-comb of blocks; distinct final labels are separated by assigning one of them 2 and the others 0. These statements concern evaluation of bare trees. M3 is NOT invariant under B, so the M3 collision is an observer limitation, not an equality of the five B-enabled outputs.

## Scope and three archived cross-links

- [Clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352): retain actual ordered address before quotient.
- [Hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): pair projections recover the order *only because of* the band identities, not arbitrary multiway data.
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the right-spine endpoints, not all subtree shapes, are precisely the M3 signature.

No claim about general Collatz, Chan–Pak, Fermat primes or Moore existence follows. Latest upstream [SFReify](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/SFReify.lean) escapes the non-erasing face: F can inspect the top-level factorization and F F defines K. Thus its collapse is not a counterexample to this invariant.

## Reproducible exact checks

The proof is symbolic. The following Python checks the five arity-four reductions and the signature count for all Catalan trees through n=7.

```python
from itertools import product
from functools import lru_cache
def A(x,*xs):
    for y in xs: x=(x,y)
    return x
def step(t):
    if not isinstance(t,tuple): return None
    h=t; args=[]
    while isinstance(h,tuple):
        args.insert(0,h[1]); h=h[0]
    if h=='B' and len(args)>=3:
        x,y,z,*tail=args; return A((x,(y,z)),*tail)
    if h=='I' and args: return A(args[0],*args[1:])
    left=step(t[0])
    if left is not None: return (left,t[1])
    right=step(t[1])
    return None if right is None else (t[0],right)
def nf(t):
    while (u:=step(t)) is not None:t=u
    return t
F=['I','B',A('B','B'),A('B','B','B'),A('B',A('B','B'),'B')]
assert [nf(A(f,0,1,2,3)) for f in F]==[
    (((0,1),2),3),((0,(1,2)),3),((0,1),(2,3)),(0,((1,2),3)),(0,(1,(2,3)))]
@lru_cache(None)
def trees(a,b):
    if b==a+1:return [a]
    return [(l,r) for k in range(a+1,b) for l in trees(a,k) for r in trees(k,b)]
def ev(t,v):
    if isinstance(t,int):return v[t]
    a,b=ev(t[0],v),ev(t[1],v)
    return 1-b if a==2 and b<2 else b
for n in range(2,8):
    sig={tuple(ev(t,v) for v in product(range(3),repeat=n)) for t in trees(0,n)}
    assert len(sig)==2**(n-2)
```
