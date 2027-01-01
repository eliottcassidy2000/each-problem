# Row 238: the three-guard bank omitting 17 fails on a literal splice

The successful four-extra-guard bank {11,13,17,23} with baseline {3,5,7} was certified on the 2^24-gap prefix in [the four-guard replay](https://github.com/eliottcassidy2000/each-problem/commit/261a631dbc8608a789046a5c2f56b1096652060c). This is an explicit failure of the reduced extra bank {11,13,23}, with the same baseline and same half-gap parity and dyadic power-bin requirements.

A full forward/backward offset-bank and truncated absolute-difference-state scan of that reduced panel first returned FAIL at zero-based half-gap index 10,655,494, depth 238, value 2 (exit code 2). This scan processed earlier windows without a detected failure. The local reconstructed witness below is stronger than merely a frontier state: both endpoints equal actual prime endpoints, so it extends by the unchanged prime tape on either side and needs no auxiliary assumption about endpoint viability.

Take the 239 actual half-gaps starting at zero-based index 10,655,256 (prime 191909059, rank 10,655,258 counting prime 2 as rank 1). End at actual prime 191913647. Replace exactly the following half-gap values, with every unlisted value unchanged:

```text
index     old  new
10655259   28   24
10655261   11   15
10655291   13    9
10655292   17   21
10655322   53   45
10655323   21   29
10655329   14   12
10655331   16   14
10655332   14   10
10655333    6    8
10655335    9   15
10655338   20   18
10655339   30   32
10655355   13    9
10655356    8    6
10655357   25   31
10655435   15   11
10655436   11   15
10655442   11    9
10655443   10   12
10655459    8    6
10655460  124  126
10655478    8    6
10655479   25   27
10655492   23   17
10655493   39   45
```

All alternative endpoints stay positive and avoid divisibility by 3,5,7,11,13,23. They preserve the exact endpoint shift multiple of 4, and return to the original last endpoint; maximum absolute offset in units of 4 is 4. The omitted guard 17 rejects the candidate endpoints 191909141=17·11288773 and 191912779=17·11288987. The latter has further factors but is already rejected. Guard19 would NOT reject this particular witness; guards29 and31 would each reject one of its endpoints. The original cone apex at row238 is 0; the alternative cone apex is 2.

## Independent local verifier (exact integer arithmetic)

```python
from sympy import primepi, nextprime
start=10655256
P=191909059
assert primepi(P)==start+2
changes={
10655259:(28,24),10655261:(11,15),10655291:(13,9),10655292:(17,21),
10655322:(53,45),10655323:(21,29),10655329:(14,12),
10655331:(16,14),10655332:(14,10),10655333:(6,8),10655335:(9,15),
10655338:(20,18),10655339:(30,32),10655355:(13,9),10655356:(8,6),
10655357:(25,31),10655435:(15,11),10655436:(11,15),
10655442:(11,9),10655443:(10,12),10655459:(8,6),10655460:(124,126),
10655478:(8,6),10655479:(25,27),10655492:(23,17),10655493:(39,45)
}
x=[];y=[];q=P;hits=set();mx=0
for idx in range(start,start+239):
    nxt=int(nextprime(P));a=(nxt-P)//2
    old,b=changes.get(idx,(a,a));assert old==a
    top=1<<(a-1).bit_length()
    assert b>top//2 and b<=top and (a-b)%2==0
    x.append(a);y.append(b);q+=2*b;P=nxt
    assert (q-P)%4==0
    mx=max(mx,abs((q-P)//4))
    assert q>0 and all(q==p or q%p for p in (3,5,7,11,13,23))
    if q%17==0:hits.add(q)
assert P==q==191913647 and mx==4
assert hits=={191909141,191912779}
def apex(a):
    while len(a)>1:a=[abs(u-v) for u,v in zip(a,a[1:])]
    return a[0]
assert apex(x)==0 and apex(y)==2
```

This establishes that removing 17 from the successful four-extra-guard bank is unsafe, in the precise row-238 binary-reset model on the actual 2^24-gap prefix. It does not refute the original Proth–Gilbreath conjecture: the alternative tape has composite endpoints and is explicitly rejected by true primality. It does not yet certify inclusion-minimality of the entire four-bank; other reduced triples must be assessed separately. Nor does it exclude different three-guard choices outside this bank.
