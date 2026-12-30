# Gap two is realized by genuine equal-clock Collatz joins after one new collar

Write T(x)=x/2 when even and (3x+1)/2 when odd. An odd valuation tape lists the exact divisions attached to each odd step, ending at an odd site. The [native three-collar sector](https://github.com/eliottcassidy2000/each-problem/commit/326026d770d7f19c9712a351579580bd792dd07a) uses R (adds two to the first valuation of the inverse image), F=(1,2), and G=(1,1,1,2,1,1,4). The following does NOT settle gap two in that original sector.

* Unrestricted minimum shortcut length for a positive odd gap-two, equal-clock join is 7. The only low-root cylinder at that length is x≡49 mod128. At 49 and 51 the tapes are (2,4,1) and (1,3,3), reaching 11. The odd-target lifts are 49+256t and 51+256t reaching 11+54t.
* In the native grammar enlarged ONLY by the single-odd collar A=(1), gap two is realized by 843+4096t and 845+4096t, both reaching 101+486t after five odd departures and eleven shortcuts, below both inputs. The tapes are (1,2,5,2,1) and (3,3,1,1,3). The first is F, F with two extra R shifts, then A; the second consists of five A collars with a total of three R shifts. This is the first shortcut length permitting a gap-two join given by completed F/G/A blocks with their first valuations shifted by even numbers. It is an equal-clock, unequal-letter-count construction.
* If both elementary collars A=(1), B=(2) are allowed, there is even an equal-letter-count example: 99+512t and 101+512t reach 11+54t after three odd steps and eight shortcuts, using tapes (1,6,1) and (4,1,3). Each has two A, one B and two R. Length 7 cannot do this in the elementary-only grammar because the unique tapes have differing numbers of valuations of odd parity. Each shortcut length L is checked by residues modulo 2^(L+1) when the endpoint is required odd.

For the replay, each length-L trajectory has a fixed parity tape on each class mod 2^L; incrementing x by 2^L moves its endpoint by 3^K, where K is the odd count. Thus pair equalities with equal K hold on an entire class or nowhere on it. The extra bit when requiring an odd endpoint fixes endpoint parity. In each completed macro R shifts are identified by a nonnegative even difference in the first valuation, leaving every later valuation fixed. These rules follow exactly from the affine odd-step inverse and require no probabilistic assumption. Finite exhaustion:

```python
G=(1,1,1,2,1,1,4)
def run(x,L):
    t=[]; e=0
    for _ in range(L):
        if x%2:
            if e: t.append(e)
            e=1; x=(3*x+1)//2
        else:
            e+=1; x//=2
    return x, t+[e]
def legal(t, words):
    marks={0}
    for i in range(len(t)):
        if i not in marks: continue
        for w in words:
            if t[i]>=w[0] and (t[i]-w[0])%2==0 and tuple(t[i+1:i+len(w)])==w[1:]:
                marks.add(i+len(w))
    return len(t) in marks
def pairs(L, odd=False):
    for x in range(1, 2**(L+odd), 2):
        a,A=run(x,L); b,B=run(x+2,L)
        if a==b and len(A)==len(B) and (not odd or a%2):
            yield x,a,A,B
assert all(not list(pairs(L)) for L in range(1,7))
assert list(pairs(7))==[(49,11,[2,4,1],[1,3,3])]
W=[(1,2),G,(1,)]
assert all(not any(legal(A,W) and legal(B,W) for _,_,A,B in pairs(L,True)) for L in range(1,11))
assert any(x==843 and legal(A,W) and legal(B,W) for x,_,A,B in pairs(11,True))
```

Three archive lenses: [near-AP free-gap](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312) motivates distinguishing a literal gap from residue proximity; [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) is analogous to preserving the clock while changing the route; [corrected second-moment ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) suggests tracking individual bands rather than inferring a solution from a gcd. Contrast the [reviewed original-sector record](https://app.slack.com/archives/C0CR5PHT4LR/p1798666808833279). No general convergence or original F/G/R minimum is claimed.