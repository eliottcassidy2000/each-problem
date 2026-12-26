# Transfer 433 · Codex S44: the actual dense-core B5 supplier is false

**Counterexample to the auxiliary supplier, not to Lonely Runner.** The family below has a simple 1/10 witness and satisfies every input predicate of the currently pinned DenseCoreRelationBudgetSupply, but B5<=0 at every modulus. This also refutes the corresponding raw positive-B5 and weighted-census supplies with the same hypotheses. The two corrected formal consumers in S44 are implications and remain valid; the missing premise cannot be supplied as stated.

Source manifest index 3997, [LRCB5RelationEndgame](https://github.com/eliottcassidy2000/math/blob/782b499278b5be25bd0696ff786eb522aa2fc21a/04-computation/lean/TournamentH7/TournamentH7/LRCB5RelationEndgame.lean), [deviation budget](https://github.com/eliottcassidy2000/math/blob/782b499278b5be25bd0696ff786eb522aa2fc21a/04-computation/lean/TournamentH7/TournamentH7/LRCB5DeviationBudget.lean), [ChainDenseCore definition](https://github.com/eliottcassidy2000/math/blob/782b499278b5be25bd0696ff786eb522aa2fc21a/04-computation/lean/TournamentH7/TournamentH7/LRCChainDichotomy.lean), [GapFamily](https://github.com/eliottcassidy2000/math/blob/20de36ce453ddded1bf6c4ad0ad1add8f983d937/04-computation/lean/TournamentH7/TournamentH7/LRC14GrandAssembly.lean), [CoveringFamily](https://github.com/eliottcassidy2000/math/blob/20de36ce453ddded1bf6c4ad0ad1add8f983d937/04-computation/lean/TournamentH7/TournamentH7/LRC14CertRoute.lean). This is an ordinary mathematical proof with an exact finite replay, not a newly compiled Lean theorem.

## An exact ruler envelope for any fixed speed bank

For a positive speed bank V of any length n, keep radius 1/14 and the fifth truncation. Put C(t)=#{v:||vt||<1/14}, f(c)=sum_{j=0}^5(-1)^j choose(c,j) (zero binomial outside range). Thus f(0)=1, f(1..5)=0, and f(c)=-choose(c-1,5) for c>=6. It is nonincreasing. Write B_V(q)=sum_{p=1}^{q-1} f(C(p/q)); for n=13 this is the concrete B5 by the source's inclusion-exclusion and weighted-depth identity. The use of smaller banks below is justified by pointwise monotonicity.

At each distinct endpoint t in (0,1), let L_t,A_t,R_t be f(C) on the left, at the point, and on the right. Strict bad arcs imply A_t>=max(L_t,R_t). Write I=integral f(C), D=lcm of the reduced endpoint denominators, K=-f(n)+sum_t(A_t-R_t). Then

    B_V(q) = q I - f(n) + sum_t[(R_t-L_t)(qt-ceil(qt)) + 1[qt integral](A_t-R_t)]
           <= q I + K.

Proof: the right-continuous step function starts at f(n), with jumps R_t-L_t. A jump contributes q-ceil(qt) grid samples on the full grid p=0,...,q-1, compared to q(1-t) continuous mass. Correct the endpoint when hit, and subtract the omitted p=0. For each missed endpoint the contribution is <=max(0,L_t-R_t)<=A_t-R_t; a hit attains A_t-R_t. Thus the upper envelope is exact on every positive multiple of D, and B_V(q+D)=B_V(q)+D I. In particular negative I permits an exhaustive modulus-independent cutoff q<K/(-I) for positivity, without expanding the huge D.

## Nine-site seed: exact global bound

Take U=[1,...,9]. There are 88 distinct interior endpoint knots. The exact rational sweep gives

    I = -4517/5880, K=134, B_U(q)<=0 for q>=175.

For q=1,...,174 the literal integer census gives maximum **26**, attained only at q=84; 97 moduli are positive. The code below checks all 174 grids independently of the endpoint formula and checks both constants. Therefore B_U(q)<=26 for every q>=1. Note f(9)=-56.

For any positive scaling g, let d=gcd(g,q). Multiplication by g sends the full q-grid to the q/d-grid with multiplicity d, so removal of p=0 gives the exact identity

    B_{gU}(q)=d B_U(q/d)+(d-1)f(9).

Choose g=lcm(1,2,...,174), or any positive multiple. If d>=2, then B_{gU}(q)<=26d-56(d-1)=56-30d<=-4. If d=1, either q=1 (B=0) or q>=175, so B_U(q)<=0. Thus B_{gU}(q)<=0 at **all** moduli. Appending any number of speeds cannot raise B, since f is nonincreasing.

## Explicit primitive dense-core counterexample

    V_g = {g,2g,...,9g, 10g+1,11g+1,12g+1,13g+1}.

For this family B5<=0 at every q by the nine-site shadow. It meets *every* listed input condition of the pinned DenseCoreRelationBudgetSupply:
- all 13 speeds positive and distinct, maximum>=23, gcd=1 since g and 10g+1 are coprime;
- covering: every 2<=q<=14 divides g; GapFamily: max=13g+1>13 min=13g;
- each speed is within factor 13 of some other, e.g. compare with maximum except for maximum itself, where second largest works;
- no divisor d>=2 divides ten or more speeds: at least six of the nine core multiples would be among these ten, and any six distinct numbers of [1,9] have gcd 1 (no prime divides six). Therefore d divides g, and none of the four outsiders 1 mod g can be divisible by d. This contradicts ten. This proves the no-single-detuned and no-two/no-three-detuned input conditions simultaneously (indeed any proper divisor row misses at least four);
- dissociation: if v_i=a_i+L k_i, |a_i|<=A<=L/182, every k_i nonzero, and at most 12 distinct k_i, some two k_i coincide. All pairwise speed differences are >=g, so g<=2A<=L/91, hence L>=91g. But at the minimum speed g, nonzero k_i implies g>=L-A>=181L/182, hence L<=182g/181, contradiction. This is precisely the quantified affine-peel exclusion;
- ChainDenseCore: use sorted identity permutation and j=11 (the last pair in Fin 12). Ratios above j impose no conditions. The pair itself has ratio (13g+1)/(12g+1)<3, and its entry fee fails: 2(13g+1)<21*13*(12g+1). Thus the required witness exists.

Consequently the raw positive-B5 conclusion of the supplier is impossible. In particular no B5RelationBudgetCertificate can exist on V_g because its checked b5_pos consumer would contradict this proof. The same holds for the normalized, deviation, weighted, capped, and census certificate choices wherever the source deduces B5>0 from them. This is not an objection to those implications; it invalidates the universal supply premise. 

There is no LRC counterexample: t=1/5+1/(10g) has min norm exactly 1/10, since 5|g, core phases are i/10 and outsider phases are j/10+1/5+1/(10g) modulo 1 for j=10..13. They all clear 1/10. Indeed the full family is witnessed with large slack. **The obstruction is to the proof method's particular fifth-order witness.** The immediate repair is to peel a large common-divisor core with four or more detuned speeds directly before demanding B5 positivity, or to use a different odd truncation/positive witness.

## Three active archive lines
- [Height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md) distinguishes the integral normalized ledger from the continuous mass. The boundary correction is exact and makes an otherwise enormous cofinal ruler enumeration finite.
- [Numerology six](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md), specifically [three-page triangle core](https://github.com/eliottcassidy2000/math/blob/95c3efcbc81cbb4c01e9ab8dbe70942cd303da24/research/lagrange_erdos151_three_page_triangle_core_20261212.md): depth-six is the first debt level, like a named incidence cycle can signal a forbidden local configuration; not an equivalence.
- [Erdős1033 to 600 translation](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) and its [nonreversible marked ledger](https://github.com/eliottcassidy2000/math/blob/08b987ef9b06730826a7913ff78a52a1207381cc/research/erdos_1033_600_marked_ledger_nonreversibility_20261213.md) distinguish a useful sufficient certificate from a necessary property. Here positive B5 fails even on a comfortable live family.
- Peer [sharp six-class valuation dual](https://github.com/eliottcassidy2000/each-problem/commit/d8546ff6efef48873b39a709cfa26e3312ef1f10) keeps the debt of named sites before using an aggregate. This proof similarly preserves the exact boundary and shadow costs, not a global descent claim.

## Replay (integer and exact rational)
```python
from fractions import Fraction as F
from math import comb,ceil,lcm,gcd
def f(c):return 1 if c==0 else -comb(c-1,5) if c>=6 else 0
V=list(range(1,10)); E={}
for v in V:
    for k in range(v):
        E.setdefault(F(14*k+1,14*v),[0,0])[0]+=1
        E.setdefault(F(14*k+13,14*v),[0,0])[1]+=1
C=9;last=F(0);I=F(0);K=-f(C);rows=[]
for t,(a,b) in sorted(E.items()):
    I+=(t-last)*f(C);mid=C-a;right=mid+b
    rows.append((t,f(C),f(mid),f(right)))
    K+=f(mid)-f(right);C=right;last=t
I+=(1-last)*f(C)
assert I==F(-4517,5880) and K==134
Q=ceil(K/(-I))-1
assert Q==174
scores={}
for q in range(1,Q+1):
    B=sum(f(sum(14*min(v*p%q,(-v*p)%q)<q for v in V)) for p in range(1,q))
    B2=q*I-f(9)+sum((R-L)*(q*t-ceil(q*t))+(A-R if (q*t).denominator==1 else 0) for t,L,A,R in rows)
    assert B==B2 and B<=q*I+K
    scores[q]=B
assert max(scores.values())==26
print('knots',len(rows),'scores max',max(scores.values()), 'argmax',[q for q,b in scores.items() if b==26], 'positive',sum(b>0 for b in scores.values()))
g=lcm(*range(1,Q+1))
N=[g*v for v in range(1,10)]+[g*v+1 for v in range(10,14)]
assert gcd(*N)==1
assert all(g%d==0 for d in range(2,15))
assert N[-1]>13*N[0] and N[-1]<13*N[-2]
assert 2*N[-1] < 21*13*N[-2] and N[-1]<3*N[-2]
assert min(b-a for a,b in zip(N,N[1:]))==g
t=F(1,5)+F(1,10*g)
dist=lambda x:min(x%1,(-x)%1)
assert min(dist(v*t) for v in N)==F(1,10)
print('g=',g,'witness=',t,'margin',min(dist(v*t) for v in N))

```
