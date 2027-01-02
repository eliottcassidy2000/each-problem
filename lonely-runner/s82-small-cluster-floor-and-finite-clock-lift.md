# S82: the small-cluster floor needs three separate rows, and a quantitative finite-clock lift

Source: [codex S82](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50770), actual [LRCFourteenSkeleton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean), [GoodSet](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean), [Gk8SingleFar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCGk8SingleFar.lean). The current file is a later revision, not the original S82 checkout. The glue assumes hsmall; it does not prove it.

## Exact correction (independent replay of a later archived correction)

After this replay, the next chronological source draw located [mac-mini S65cont16](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18465-L18489), which already states the same exact minima and the failed k<=2 floor. The result below independently confirms that prior audit by a different single-grid/zeta compiler; the new contribution here is the explicit finite-clock lift.

For 13 distinct positive speeds, write P for those <=13 and E for the co-offsets of the k others. Let G(P) be the slow-time event that every p in P is at distance >=1/14 from an integer. For 1<=k<=6 the maximal circular gap of E phases is >1/7 everywhere. At k=7 it is >1/7 except where seven distinct phases are equally spaced; any such time lies in one of the finite equations frac((b-a)x)=1/7, a!=b. Thus W(P,E)=mu(G(P)) for 1<=k<=7. For k=0 the actual union in GoodSet is EMPTY even when G(P) is not.

The hsmall floor witnessMP=14249/252252 is false over its literal unrestricted speed quantifier, even on distinct positive speeds and nonempty clusters. For k=1 take P={1,2,3,4,5,7,8,9,10,11,12,13} and the extra speed 14; W=7/858. For k=2 take P={1,2,3,4,5,7,8,9,11,12,13} and extra speeds 14,15; W=313/9702. Both are below witnessMP. This does not refute the conditional Lean assembly, only the assertion that its hypothesis is elementary for all k<=7. The k=0 row has direct time 1/14 if speeds are distinct (indeed all 1..13); if speeds repeat but are bounded by 13, that same time still works.

All 8192 subsets P of {1,...,13} can be integrated exactly in a single 178-endpoint grid of denominator 5045040. The minimum for |P|=13-k is:

- k=0: 0/1; minimizing bank 1,2,3,4,5,6,7,8,9,10,11,12,13; ties 1.
- k=1: 7/858; minimizing bank 1,2,3,4,5,7,8,9,10,11,12,13; ties 1.
- k=2: 313/9702; minimizing bank 1,2,3,4,5,7,8,9,11,12,13; ties 1.
- k=3: 14249/252252; minimizing bank 1,2,3,5,7,8,9,11,12,13; ties 1.
- k=4: 10601/114660; minimizing bank 1,2,3,5,7,8,9,11,13; ties 1.
- k=5: 2479/17640; minimizing bank 1,3,5,7,8,9,11,13; ties 1.
- k=6: 45107/229320; minimizing bank 1,5,7,8,9,11,13; ties 1.
- k=7: 3029/10780; minimizing bank 1,5,7,8,9,11; ties 1.
- k=8: 2243/5880; minimizing bank 1,5,7,8,9; ties 1.
- k=9: 1979/4004; minimizing bank 1,11,12,13; ties 1.
- k=10: 55/91; minimizing bank 1,12,13; ties 1.
- k=11: 66/91; minimizing bank 1,13; ties 1.
- k=12: 6/7; minimizing bank 1; ties 13.
- k=13: 1/1; minimizing bank empty; ties 1.

For distinct physical speeds, use k=0 direct, k=1,2 their own positive floors, k=3..7 the source witnessMP floor. The general repeated-speed form can first drop duplicates; for k<=7 and nonempty E, smaller P only increases its safe mass. No claim is made that the large-cluster floor is proved.

## Finite fast-clock handoff (new sufficient inequality)

For positive integer physical cluster speeds v_i, choose an integer reference M>0 (not required to be a physical speed). Let R=max_i |v_i-M|, let B be the number of distinct nonzero signed differences v_i-v_j and let A=sum_{p in P} p. Let W be the good slow-time mass where all p are safe and the cluster phases have a gap strictly >1/7, as above. A sufficient finite-clock condition is

    M W > A + B R. Assume R/M<6/7, which follows from this inequality if B>=2; when B=0 choose M=v_1.

Proof. For each p, remove slow times with nearest-integer distance in [1/14,1/14+p/(2M)] (the removed mass is at most p/M, since nonzero integer multiplication preserves Haar measure). Remove times with an ordered nonzero signed difference in the fractional interval (1/7,1/7+R/M] (each costs at most R/M). When the upper endpoint exceeds one use the clipped interval; the sufficient inequality in the nontrivial B>0 case already rules that out. If a strict gap is <=1/7+R/M it has two distinct neighboring endpoints, so such a pair detects it, except the single coincident-phase case where the gap is 1. If B=0 and R>0, instead take M=v_1, R=0; the stated sufficient criterion is used with this reference in that degenerate case. The stated inequality leaves some x at which all p have clearance >p/(2M) and a cluster gap >1/7+R/M.

Write the cluster phase at x as frac((v_i-M)x). This is a common rotation of the co-offset phase set, up to reflection. Choose a common rotation theta making its gap centered at phase zero. Choose tau with frac(M tau)=theta and |tau-x|<=1/(2M). Each small speed moves by <=p/(2M); each offset phase moves by <=R/(2M). The remaining gap has width >1/7 and is centered around zero in the sense that the arc of radius 1/14 around zero is still empty. Therefore each physical phase v_i tau is safe too. This constructs a genuine physical lonely time. Taking M near the midpoint of the physical cluster minimizes R over integer references; B uses named differences, not k(k-1) with multiplicity. For fixed offsets and P this gives an explicit finite threshold; positive W alone is not asserted to suffice for arbitrary finite M. The exact same-address correction protects the actual clock. No global LRC conclusion.

## Replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const D=14*Array.from({length:13},(_,i)=>i+1).reduce((a,b)=>a/gcd(a,b)*b,1);
const cuts=new Set([0,D]);
for(let p=1;p<=13;p++)for(let j=0;j<p;j++){
  cuts.add((14*j+1)*D/(14*p)); cuts.add((14*j+13)*D/(14*p));
}
const a=[...cuts].sort((a,b)=>a-b), mass=new Array(8192).fill(0);
for(let i=1;i<a.length;i++){
  const n=a[i-1]+a[i]; let m=0;
  for(let p=1;p<=13;p++){
    const r=n*p%(2*D); if(r*14>=2*D&&r*14<=26*D)m|=1<<(p-1);
  }
  mass[m]+=a[i]-a[i-1];
}
for(let i=0;i<13;i++)for(let m=0;m<8192;m++)if(!(m>>i&1))mass[m]+=mass[m|1<<i];
for(let k=0;k<=13;k++){
  let mn=D, mask=-1, ties=0;
  for(let m=0;m<8192;m++)if(m.toString(2).replaceAll("0","").length===13-k){
    if(mask<0||mass[m]<mn){mn=mass[m];mask=m;ties=1}
    else if(mass[m]===mn)ties++;
  }
  const g=gcd(mn,D);
  console.log(k,mn/g,D/g,mask,ties);
}
```

Integer arithmetic is exact since products are below 2^53. Three archive lenses: [Schur interval extremality with zero subtlety](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20577-L20585), [marked owner cuts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39881-L39889), [cluster correlations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63517-L63525). Atlas [compactness and an exit](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md). Lagrange's recent physical multi-clock escape is a complementary marked lifting idea. No Lean kernel replay claimed.
