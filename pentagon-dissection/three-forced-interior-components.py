"""At least three interior components for every closed pentagon tile
at the four fixed placements. No tile data, no independent-library inputs
and no floating point. Python 3.10+, assertions enabled.

P has vertices z^i with z=exp(2*pi*i/5) (i in the exponential is the
imaginary unit). Let C be conjugation and R rotation by 144 degrees about
(z+1/z)z/4. Suppose K, CK, RK, CRK are closed, cover exactly P and have
pairwise disjoint interiors. No regular-closed or polygonal assumption.

Theorem: int(K) meets all three open sectors (+,-), (-,+), (+,+) for
the signs of Im u, Im R(u). In particular it has at least three
connected components, and so does each copy.

Proof. The two axes cannot meet int(K): an open point on either axis
would lie in both interiors of a reflected pair. Thus each connected
component of int(K) uses only one sector.

Fold P onto its upper half by f(w) = Re w + i |Im w|. Work away from
the four boundaries. At an upper point x inside P exactly one of
    x, Cx, R^{-1}x, R^{-1}Cx
belongs to int(K). Think of each candidate u as a binary variable
shared by the two exactly-one constraints at f(u), f(Ru), with the
appropriate marked slot at each. Discard if either endpoint is outside
P, or if u has a sector assumed absent. Do NOT identify two different
slots merely because their signs or even the folded neighbors agree.

Propagation from a constraint to one incoming slot: if some other slot
is forced, the incoming one is forbidden. If all the others are
forbidden, it is forced. It is unknown otherwise. At depth zero treat
each unexamined alternative as unknown. These are necessary implications
by induction, even when a walk revisits a constraint. The root is
impossible if all slots are forbidden or two are forced.

Below we certify a contradiction on removing each of three sectors.
Rescale Im by 1/sin(72 degrees), take the listed centers (X,Y)/100.
For (+,-) there are no remaining slots. For (-,+) and (+,+) each
of the two remaining slots is forbidden, at depths 2 and 4 respectively.
The proof is not testing membership at a boundary point: all tests of
polygon inclusion and of side signs used for this finite recursion
are STRICT at the given center. Hence the identical calculation works
on an open neighborhood. Each visited point depends on the original
point by an isometry there. A finite union of inverse images of the
closed sets' boundaries is nowhere dense. Pick one point in that
neighborhood outside all of them, so all the exactly-one equations
used in the calculation really do hold. Contradiction.

The arithmetic uses integer pairs for a+b*sqrt(5), and the coordinate
scale U. R's linear part in these coordinates has rows
(-1-sqrt(5), -sqrt(5))/4 and (-2+2sqrt(5),-1-sqrt(5))/4.
No claim about absence or necessity of the fourth sector, the minimum
number of components, or other placements. This strengthens a
connected-interior obstruction for the Davis placements; compare
https://github.com/eliottcassidy2000/each-problem/blob/5d7e8330301803417a40f8782945234caebfcc87/pentagon-dissection/README.md
"""
from functools import lru_cache
if not __debug__:raise RuntimeError("enable assertions")
def plus(u,v):return tuple(x+y for x,y in zip(u,v))
def minus(u,v):return tuple(x-y for x,y in zip(u,v))
def times(u,v):
    a,b=u;c,d=v
    return (a*c+5*b*d,a*d+b*c)
def sign(z):
    a,b=z
    if a>=0 and b>=0:return int(a+b>0)
    if a<=0 and b<=0:return -1
    return 1 if (a>0)==(a*a>5*b*b) else -1

U=100*4**12
pivot=(U*3//16,-U//16,-U//8,U//8)
def rot(p):
    # Rotation by 144 degrees in the rescaled coordinates
    a=p[:2];b=p[2:]
    v=minus(times((-1,-1),a),times((0,1),b))+plus(times((-2,2),a),times((-1,-1),b))
    assert all(i%4==0 for i in v)
    return tuple(i//4 for i in v)

def C(p):return p[:2]+tuple(-i for i in p[2:])
def R(p):return plus(pivot,rot(minus(p,pivot)))
def I(p):return plus(pivot,C(rot(C(minus(p,pivot)))))
def det(p,q):
    return minus(times(p[:2],q[2:]),times(p[2:],q[:2]))
def side(a,b,p):
    return sign(det(minus(b,a),minus(p,a)))
def edges(f):return list(zip(f,f[1:]+f[:1]))

w=(U,0,0,0);star=[]
for _ in range(5):
    star.append(w)
    w=rot(w)
P=[star[i]for i in (0,3,1,4,2)]
def inside(p):
    signs=[side(a,b,p)for a,b in edges(P)]
    assert min(signs)!=0
    return min(signs)>0
def half(p):
    t=sign(p[2:])
    assert t
    return '+' if t>0 else '-'
def fold(p):return C(p) if half(p)=='-' else p
def candidates(x,ban):
    assert half(x)=='+' and inside(x)
    for i,z in enumerate((x,C(x),I(x),I(C(x)))):
        w=R(z)
        assert I(w)==z and fold(z if i<2 else w)==x
        other=w if i<2 else z
        if not inside(other):continue
        s=half(z)+half(w)
        if s==ban:continue
        j=(2 if s[1]=='+' else 3) if i<2 else (0 if s[0]=='+' else 1)
        y=fold(other)
        assert (y,C(y),I(y),I(C(y)))[j]==z
        yield i,y,j

# Status of the incoming variable, assuming a solution: 1 forced,
# -1 forbidden, 0 unresolved. At the initial constraint report a conflict.
def test(X,Y,h,ban):
    @lru_cache(None)
    def rec(x,skip,d):
        states=[]
        for i,y,j in candidates(x,ban):
            if i!=skip:
                states.append(rec(y,j,d-1) if d>0 else 0)
        if skip==-1:
            return states
        if 1 in states:return -1
        if all(w==-1 for w in states):return 1
        return 0
    p=(X*(U//100),0,Y*(U//100),0)
    L=rec(p,-1,h)
    print(ban, X, Y, h, L)
    assert L.count(1)>1 or all(a==-1 for a in L)
test(-64,38,0,'+-')
test(46,42,2,'-+')
test(-8,62,4,'++')
