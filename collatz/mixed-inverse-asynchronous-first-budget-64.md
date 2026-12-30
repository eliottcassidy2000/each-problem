# Mixed inverse collars: the first unequal-count budget is exactly 64

Use chronological words on R(x)=4x+1, f(x)=(8x−5)/9, g(x)=(2048x−2363)/2187. These are the sibling change and inverse 5–7 and heptagon returns of the [reviewed finite search](https://github.com/eliottcassidy2000/proven-conjectures/commit/e9af804aaba8eef04b30206561873cead0615857). We extend the [two-letter carry closure](https://github.com/eliottcassidy2000/each-problem/commit/a0ee8bbd94f890cb82b90ce5ff288dece9459cc1) by advancing both words one odd inverse at a time, even when their block boundaries do not coincide.

**Result.** Let H=2#R+3#f+11#g and c=2#f+7#g. Equal slopes mean identical H,c and hence equal

    D=2H−3c=4#R+#g.

With no limit on #f, **D=64** is the least possible budget for two legal words with different letter counts, equal slope and nonzero translation on a common positive odd input. At D=64 the smallest absolute unequal-count gap is 783504782. The unrestricted minimum at that budget (same counts permitted) is still 102214. This is a budget classification, not a claim to minimize total letters or to prove descent.

A witness, read left-to-right:

    gRRgRRfRgRRRRRRRRRgfR       (15,2,4)
    RRRfRRfRRRRRRfRRfffRfffRRfffffff       (16,16,0)

Both have H=80,c=32. On 1002333070373797 + 3706040377703682 t, t≥0 integral, their respective outputs are

    653930451442790482881133 + 2^81 t,
    653930451442791266385915 + 2^81 t.

This realizes the count difference (1,14,−4). The maps give genuine common orbits: f,g are odd predecessors by the displayed valuation strings below, and R(x) shares the next odd image of x. A common root need not itself lie on both forward arms. The outputs here are large.

## Why the automaton is exact

Set z=3x+1. Then R multiplies z by 4, while the elementary inverse (2^a x−1)/3 sends z to 2^a(z−1)/3. In these inverses f is (2,1), g is (4,1,1,2,1,1,1). Compress any R run of length i before one such step. It sends z to (2^(a+2i)z−2^a)/3. No R can intervene inside one of the two fixed strings.

After equal numbers of elementary steps define d=D−(2H_so_far−3c_so_far) on the left and e similarly on the right. They have the same parity. One left step changes d to d'=d+3−2a−4i. At boundaries one may use any available R prefix and then f, or g if one further budget unit remains. Track the pending suffix of an unfinished letter. At boundaries the budget is nonnegative; inside a g it can dip as low as −4. In particular b(d)=⌊d/2⌋+2 is always nonnegative.

The scaled signed gap Z=2^b(d) z_left−2^b(e) z_right is independent of the original input, since the two linear coefficients agree after scaling. If the current elementary exponents are a,b' on the two sides then

    3 Z' = 2^(1+(d mod 2)) Z − 2^(b(d')+a) + 2^(b(e')+b').

Require Z' integral and Z'≡2^b(d')−2^b(e') mod 3. These tests are necessary because each actual z is integral and 1 mod 3. The powers on Z alternate 2 and 4. Thus the linear multiplier over two steps is 8/9; the additive terms are bounded for fixed D. Consequently only finitely many integral Z are reachable, even with arbitrarily many f. The running difference of R counts is bounded too. This proves termination without a depth cap.

At a stop both suffixes must be empty, and both remaining budgets divisible by four. Append d/4,e/4 final R's. Then Z is exactly 12 times the output difference, which must be an even integer in x coordinates. The final R-count difference decides whether the counts differ (same c and D).

Conversely each individual word has an odd input class modulo 2·3^c on which its endpoint is an odd integer. Indeed after clearing the denominator the slope numerator is a unit modulo 3^c, and final integrality implies every earlier integrality by peeling the last step backwards (all leading numerators are powers of two). Odd parity is automatic throughout starting odd. For equal slopes an even integral final difference therefore makes these two input classes identical. Arbitrarily large representatives give positive intermediate sites. So the terminal test is sufficient; merely retaining a common prefix residue without the exact terminal comparison would not be. Merging equal states loses no possible suffix or gap.

## Exact replay

The search at D=60,61,62,63,64 visits respectively 145350,187131,232580,278443,341590 states. Only the last admits a nonzero unequal-count gap. Every smaller budget can be lifted to one of 60…63 by prepending equally many R's to both words: this preserves the difference, and 4x+1 acts bijectively on the underlying ternary input classes with odd lifts. This proves the lower cutoff. No favorable gap claim at higher D is made.

```python
from functools import lru_cache
from collections import deque
@lru_cache(None)
def ops(d,u):
 if u:
  return [(d+3-2*u[0],u[1:],0,u[0],'')]
 return [(d+3-2*a-4*r,t,r,a,'R'*r+c) for r in range(d//4+1) for c,a,t in [('f',2,(1,)),('g',4,(1,1,2,1,1,1))] if c=='f' or d>4*r]
def solve(m):
 q=deque([(m,m,(),(),0,0,'','')]);seen=set()
 best=diff=10**100;wit=ww=None
 while q:
  d,e,u,v,z,r,x,y=q.popleft()
  s=(d,e,u,v,z,r)
  if s in seen:continue
  seen.add(s)
  if not u and not v and not d%4 and not e%4 and z and not z%24:
   b=abs(z)//12
   if b<best:
    best=b;wit=x+'R'*(d//4),y+'R'*(e//4)
   if r+(d-e)//4 and b<diff:
    diff=b;ww=x+'R'*(d//4),y+'R'*(e//4)
  for D,U,i,a,X in ops(d,u):
   for E,V,j,b,Y in ops(e,v):
    Z=(z<<(1+d%2))-(1<<(D//2+2+a))+(1<<(E//2+2+b))
    if not Z%3 and (Z//3-(1<<(D//2+2))+(1<<(E//2+2)))%3==0:q.append((D,E,U,V,Z//3,r+i-j,x+X,y+Y))
 return m,len(seen),best if wit else None,diff if ww else None,wit,ww
if __name__=='__main__':
 for i in [35,60,61,62,63,64]:
  o=solve(i);print(*o,flush=True)
  if o[1]>500000:break
for w in ('gRRgRRfRgRRRRRRRRRgfR','RRRfRRfRRRRRRfRRfffRfffRRfffffff'):
    x=1002333070373797
    for s in w:
        h,c,b={'R':(2,0,1),'f':(3,2,-5),'g':(11,7,-2363)}[s]
        x,r=divmod((x<<h)+b,3**c)
        assert not r and x>0 and x%2
    print(x)
```
