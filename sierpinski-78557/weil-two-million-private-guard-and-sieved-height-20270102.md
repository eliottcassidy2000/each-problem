# Two-million guard obstruction in every remaining Sierpiński lane, plus a sieved prime-height bound
2027-01-02. Extends the independently read private-digit lemma and smooth-order exclusion in 5440810a7d4bbbb2c21bff22ad66bd3929272191. Exact arithmetic for all five actual anchors, not a proof of a prime or of minimality.

For N=k*2^n+1, B given, E=product over all primes p<=B of the largest p-power strictly below N. Compute R=2^E mod N by successive prime-power exponentiation. Each row below has gcd(R-1,N)=1, so every prime divisor q of N has a prime >B dividing ord_q(2); otherwise ord_q(2)<=q-1<N divides E. The old anchor exponents are unchanged. The complete exclusion now reaches B=2,000,000 for every lane, and 3,000,000 for 55459.

- k=21181, n=620, B=2000000, #primes=148933, last=1999993, R=1575416419179700985785167335486888095772399590027579368345878810919644788150890861160422674675177936163798320852114707823398349519936178298664157984827076230906108277973856844221229879889127, gcd=1
- k=22699, n=190, B=2000000, #primes=148933, last=1999993, R=10339590821476725551599345573414905220527139537158921585830321, gcd=1
- k=24737, n=991, B=2000000, #primes=148933, last=1999993, R=354672380467833526686103324491021493863875372927811176853641301508302389862421035997001657524557875557307547107349259732496575097639950301729350737118023357339433100591994594013367987448173384840071541120655951023788623001406384441524660356267758109357555697330508445634921730713047931197533942748469479, gcd=1
- k=55459, n=130, B=3000000, #primes=216816, last=2999999, R=57173378014615934987910938594834585775069993, gcd=1
- k=67607, n=531, B=2000000, #primes=148933, last=1999993, R=291359176961391488689088803703561626342465509227595684860230726231295935085985152867115791710001820928002271610301281894515773637879288550272077284772037021232709198, gcd=1

The smallest prime >2,000,000 is 2,000,003; the smallest >3,000,000 is 3,000,017 (trial division through square root plus checks of smaller integers). By the private-point lemma, if an irredundant finite divisor-cover contains a class whose order is divisible by prime p, at least p distinct prime labels q in that cover satisfy q=1 mod 2p. Pick the prime dividing the anchor's order from the preceding arithmetic. The three pairwise coprime small terms in the original proof are all <2,000,003 and supply three distinct additional guard primes outside this group. Therefore any finite cover must have at least 2,000,006 primes in ALL five lanes, and 3,000,020 in lane 55459.

**New elementary height refinement.** The p guards are primes q=2pt+1, t positive. For p>=2,000,003 let W be the product of the sixteen odd primes 3 through 59, W=961380175077106319535, A=phi(W)=257227791764815872000. For each prime ell|W there is exactly one forbidden residue in t; because q>2p>59 none of the prime q can equal ell. Inclusion-exclusion over CRT gives at most
  T A/W +(2^16-1)
admissible t<=T: every nonempty subset count differs from T divided by its modulus by <1. This works uniformly for every actual p in the large-prime group; no estimate for prime distribution in progressions is needed. At least p distinct primes force T >= ceil((p-65535)W/A). The right-hand side and 2pT+1 increase in p. At p=2,000,003 the lower bound is T>=7,230,009, so largest guard q>=28,920,079,380,055. At p=3,000,017 it is T>=10,967,528, q>=65,805,540,895,953. These bounds improve the earlier 2p^2+1 height tariff substantially, using only a fixed sieve. They do not bound the largest guard from ABOVE.

Exact modular replay outline (Python):
```
from math import gcd, isqrt
def check(k,n,B,R):
    N=(k<<n)+1
    bad=bytearray(B+1)
    primes=[]
    for p in range(2,B+1):
        if not bad[p]:
            primes.append(p)
            if p*p<=B:
                bad[p*p:B+1:p]=b'\x01'*((B-p*p)//p+1)
    z=2
    for p in primes:
        v=p
        while v*p<N: v*=p
        z=pow(z,v,N)
    assert z==R and gcd(z-1,N)==1
```
Executed actual BigInt arithmetic of these five prime banks, not a probable-prime test. Independently reproduced the original one-million residue for 55459 while accumulating to three million. The finite cover hypothesis remains a restriction: neither an arbitrarily large finite cover nor a composite-only sequence with no finite cover has been excluded. All five missing prime witnesses remain open.
