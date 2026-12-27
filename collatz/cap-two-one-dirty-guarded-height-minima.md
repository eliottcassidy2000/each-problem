# Guarded physical minima with one dirty near-critical coast

This extends the clean two-sided CRT height test to all cap-30 coast segments with lag at least 27, total defect tariff at most 1 across the whole window, and stable entry at every segment. Use the [grammar](https://github.com/eliottcassidy2000/each-problem/commit/46741d0e7b4fe6abbf50c4d584c3573bdce55ccb) and \(t=(x+10)/54\). The forward-right endpoint must pass the next-start guard: either parity prefix 0010 or 000110, equivalent to \(t\equiv5\bmod8\) or \(t\equiv3\bmod32\), respectively. Thus the terminal location is not an arbitrary odd endpoint.

Index the eleven stable candidate words by \(0=AB^8,1=AB^9,2=DB^8,3+i=AB^iUB^{8-i}\) for \(0\le i\le7\), where A=001, B=011, U=01, D=00011. The omitted \(i=8\) ends unstable. The two clean cells have (length, odds) \((27,17),(30,19)\); every dirty cell is \((29,18)\). This exhausts the stated tariff and lag restrictions, including the possible placements of the single U.

For a word list compute its affine chart \((At+C)/D\) by composition. A proposed past list at middle coordinate \(t\) requires \(t\equiv C_P/D_P\pmod {A_P}\); a proposed future list with terminal guard \(t_{\rm right}\equiv h\bmod g\) requires \(t\equiv (hD_F-C_F)/A_F\pmod {gD_F}\). These two moduli are coprime. Thus the least positive representative gives a necessary lower bound for the pair, and literal replay at the minimizer gives equality.

| Segments each way | Congruence pairs | Clean minimum digits | Exactly one dirty minimum digits |
|---:|---:|---:|---:|
| 1 | 80 | 18 | 16 |
| 2 | 608 | 34 | 33 |
| 3 | 3584 | 49 | 48 |
| 4 | 18944 | 64 | 65 |
| 5 | 94208 | 81 | 81 |
| 6 | 450560 | 98 | 97 |
| 7 | 2097152 | 113 | 112 |

At 7+7 the one-dirty minimum is
\[
5428340510729506631151796841406701515579831332272400207619856992460658668312920402898825247310532583215628375381
\]
in \(t\). The past is seven copies of word 0; the future is \((0,0,10,0,0,0,0)\) and the right guard is \(5\bmod8\). The least center for *at most* one dirty word is therefore this 112-digit value. Both classes in every displayed row were replayed bit by bit, for 3,118 shortcut steps including terminal guards. No statement is made about a typical orbit containing such a clean window or about a cycle with unboundedly many dirty words.

## Reproduction (Python 3.8+)

```python
from functools import lru_cache

B = '011'
words = ['001'+B*8, '001'+B*9, '00011'+B*8]
words += ['001'+B*i+'01'+B*(8-i) for i in range(8)]

def chart(w):
    a,c,d = 1,0,1
    for b in w:
        if b == '1':
            a,c = 3*a,3*c+d
        d *= 2
    c += 10*(d-a)
    assert c % 54 == 0
    return a,c//54,d

maps = list(map(chart,words))
inverse = lru_cache(None)(lambda a,m: pow(a,-1,m))

def rows(s,past):
    out = [[],[]]
    def visit(a,c,d,ids,e):
        if len(ids) == s:
            if past:
                out[e].append((c*inverse(d,a)%a,a,ids,0))
            else:
                for g,h in [(8,5),(32,3)]:
                    m = g*d
                    out[e].append(((h*d-c)*inverse(a,m)%m,m,ids,g))
            return
        for i in range(2 if e else len(maps)):
            b,k,h = maps[i]
            visit(b*a,b*c+k*d,d*h,ids+(i,),e+(i>=2))
    visit(1,0,1,(),0)
    return out

def replay(w,t,u=None):
    x=54*t-10
    for bit in w:
        assert x>0 and x%2==int(bit)
        x=(3*x+1)//2 if bit=='1' else x//2
    if u is not None: assert x==54*u-10

for s in range(1,8):
    P,F=rows(s,True),rows(s,False)
    best=[None,None]
    for i,j in [(0,0),(0,1),(1,0)]:
        for rp,mp,p,_ in P[i]:
            for rf,mf,f,g in F[j]:
                t=(rp+mp*((rf-rp)*inverse(mp,mf)%mf)) or mp*mf
                if best[i+j] is None or t<best[i+j][0]:
                    best[i+j]=t,p,f,g
    for t,p,f,g in best:
        z=t
        for i in reversed(p):
            a,c,d=maps[i]
            v,r=divmod(d*z-c,a)
            assert not r and v>0 and v%2==1
            replay(words[i],v,z)
            z=v
        z=t
        for i in f:
            a,c,d=maps[i]
            v,r=divmod(a*z+c,d)
            assert not r and v>0 and v%2==1
            replay(words[i],z,v)
            z=v
        replay('0010' if g==8 else '000110',z)
    print(s,best)
```

Archive comparisons: [bounded AP resonance margin versus tail transfer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16560-L16567) separates an exact finite minimum from an eventual theorem; [blocker owners versus projection edge support](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38116-L38123) parallels charging the actual dirty position rather than the aggregate slope; [twisted subset pivot versus geometric symmetry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68945-L68947) is a reminder that coalescing affine weights does not coalesce named parity guards.
