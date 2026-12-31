# Prime-only Gilbreath replay to 16M: live age ten, unpinned terminal index

Extend the [8,388,608 gap exact physical-prime recursion](https://github.com/eliottcassidy2000/each-problem/commit/bf3ac2be45b2932559da576dc426f42d296aa2dc) to N=16,777,216. Distinct from the finite row238 guard-bank problem: no terminal pin, every alternate cumulative endpoint is required to be an actual prime, and the original half-gap parity and dyadic ceiling bucket are retained. We use the identical recurrence (same earliest departure per state), an exact odd bit sieve and 2000 extra primes after the terminal index, with explicit boundary check. At the old midpoint the complete counts replicate.

```json
{
  "lastPrime": 310248343,
  "tr": 19417859,
  "births": 2285206,
  "pins": 14588626,
  "nonpinned": 2188590,
  "maxAge": 10,
  "maxStates": 9,
  "maxSkip": 15,
  "hist": [
    2285206,
    279175,
    51713,
    8780,
    1421,
    216,
    43,
    10,
    2,
    1
  ],
  "final": [
    16777216,
    16777217
  ],
  "ageWitness": {
    "i": 10481284,
    "birth": 10481274,
    "j": 10481291,
    "from": 188587523,
    "to": 188587813,
    "trueTo": 188587753
  }
}
```

Unlike the 8M endpoint, the 16M endpoint has a live skipped-prime index. The longest live departure age is TEN, not eight, despite the unchanged max state size and max index drift. This sharpens the danger of extrapolating finite synchronization. A literal ten-gap alternate path, independently replayed by trial division at the indicated collar:
```
actual: 188587523 188587591 188587643 188587657 188587669 188587687 188587697 188587709 188587733 188587739 188587753
alternate: 188587523 188587643 188587687 188587697 188587709 188587739 188587753 188587769 188587793 188587799 188587813
```
Each half-gap has the matching parity and dyadic bucket. The alternate index is seven ahead at age ten. The finite data do not establish eventual extinction, an infinite alternate, or the binary row/apex theorem. The earlier infinite bounded-drift obstruction survives unchanged: any infinite skipping prime-only path must have unbounded index drift.

Replay: in the 8M JavaScript code change N=1<<24 and limit=330000000. Replace byte sieve by
```js
let b=new Uint8Array(Math.ceil((limit+1)/16));
const is=j=>b[j>>3]&(1<<(j&7));
for(let p=3;p*p<limit;p+=2)if(!is(p>>1))
 for(let j=(p*p)>>1;j<(limit+1)/2;j+=p)b[j>>3]|=1<<(j&7);
let P=new Uint32Array(N+2000),n=0;
for(let p=3;n<P.length&&p<limit;p+=2)if(!is(p>>1))P[n++]=p;
if(n!==P.length)throw Error("sieve");
```
Then use the original recurrence and count hist by maximum live age. Exact mid-scan values: tr9684305, births1120822, pins7310898, maxAge8, maxStates9, maxSkip15, final midpoint index8388608 alone. The final counts above were produced by the same complete run.

Related current [Cauchy 19-extra row238 scan](https://github.com/eliottcassidy2000/each-problem/commit/995c6f03b752166366f6d946d3e74c92cb179643) and [new lower clause](https://github.com/eliottcassidy2000/each-problem/commit/e88c21f928a513ffe937bf7d7081286d6f5cc501) concern different guard relaxations, not the prime-only state recursion.

## Terminal collar closure (independent trial division)

The terminal ambiguity at exactly N closes after ONE more physical gap. Consecutive primes at the collar are 310248343, 310248347, 310248361, 310248377. The actual next half-gap is 2, whose bucket is the singleton {2}. An alternative at 310248347 would require the next endpoint 310248351, divisible by 3. Thus only the genuine index N+1 at 310248347 survives, with no endpoint pin. This shows that the N-terminal ambiguity is transient; it does not undo the age-ten witness or the infinite drift question.