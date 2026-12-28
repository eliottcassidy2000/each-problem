# Fermat/Mersenne cooling: exact eight-step smaller-predecessor phase bank
Status: exhaustive uniform residue certificate for contracting-slope inverse words, not Collatz descent.
Source: peer https://github.com/eliottcassidy2000/each-problem/commit/9f895f8117990b31eefdb78780b14c5e98cee5e0 and https://app.slack.com/archives/C0CR5PHT4LR/p1798481102389129.
Let P_j=(3^(2^j)-1)/2^(j+2), j>=3, an odd positive integer. For k<=8 we have P_j ≡ -2^(-j-2) mod 3^k exactly. An odd-step valuation word (a1,...,ak), all ai>=1, gives 2^E y=3^k x+A with E=sum ai and A accumulated by A<-3A+B, B<-2^ai B, starting A=0,B=1. It admits an integral inverse at target y iff B y≡A mod 3^k. This suffices for all intermediate integrality by successively reducing the equation mod3 and reversing the final step. Each intermediate is odd. If E<=floor(k log2 3), then every such inverse x is smaller than y, with positivity automatic at y=P_j>=205: A/B <=(3/2)^k−1<26 for k<=8. No missing intermediate parity or arithmetic condition occurs.

Since 2 has order 2*3^(k-1) mod3^k, exact enumeration of all positive compositions E<=floor(k log2 3) gives the union of legal phases j modulo that period, including words of any length <=k. Counts for k=1,...,8:
1 of 2; 4 of 6; 12 of 18; 37 of 54; 111 of 162; 335 of 486; 1013 of 1458; 3039 of 4374.
New first-covered phases after the peer's all-even and j=5 mod6 are:
- k=4, j=1 mod54, word (1,1,2,2).
- k=6, j=223 or415 mod486, words (1,1,1,2,2,2), (1,1,2,1,2,2).
- k=7, j mod1458 =3,349,361,385,655,733,1063,1423. Corresponding words (1,1,1,1,1,2,4), (1,1,1,2,2,2,2), (1,1,2,2,1,2,2), (1,2,1,1,2,2,2), (1,1,2,1,2,2,2), (1,1,1,1,2,1,4), (1,2,1,2,1,2,2), (1,1,1,2,1,1,4).
Lengths 3,5,8 add no new phases. Thus the sufficient phase density rises from 2/3 to 1013/1458 (~69.48%). These are smaller predecessors of the cooled endpoint, NOT of the original seed. An earlier shared vertex is not excluded, and no claim of future descent. For j>=5 this is also complete for *all* words of <=8 odd steps that beat P_j in source height: if B>3^k then B>=3^k+1 and B(y-C)>=3^k y for C=(3/2)^k−1 and y> (3^k+1)C (true for j>=5), so the inverse is not smaller.

Replay (pure Python):
```python
def words(k, E, cur=()):
    if not k:
        yield cur
        return
    for a in range(1,E-k+2):
        yield from words(k-1,E-a,cur+(a,))
old=set(); oldP=1
for k in range(1,9):
    M=3**k; P=2*3**(k-1); E=(3**k).bit_length()-1
    table={}
    for w in words(k,E):
        A,B=0,1
        for a in w: A,B=3*A+B,B*2**a
        table.setdefault(A*pow(B,-1,M)%M,w)
    hits={j:table[-pow(2,-j-2,M)%M] for j in range(P)
          if -pow(2,-j-2,M)%M in table}
    new={j:w for j,w in hits.items() if j%oldP not in old}
    old={j for j in range(P) if j%oldP in old or j in hits};oldP=P
    print(k,len(old),P,new)
```
Archive lenses: first-hit versus later join, named mod9 inverse ownership, first-spill pressure. The two-step gap-bank pairing in T09.3 likewise distinguishes an exact residue legality from a genuine magnitude theorem.