# All-order Collatz descent for unphased legal repairs separated by 45 odd marks

For the latest mechanical first-crossing prefix, independently move any legal selection of positive-index odd marks one bit backward, with no phase constraint and consecutive selected mark indices differing by at least **45**. Every positive integer realizing such a prefix descends below its start at the coefficient crossing, apart from seed 1. This is an all-order theorem for this restricted language, not for arbitrary parity words or for the broader one-cut ±1 grammar of the [large-gap certificate](https://github.com/eliottcassidy2000/math/commit/d3315a861b1c60fa7181960410843b5f9c2eddf7). For gap 27, the [asymptotic descent theorem](./arbitrary-repair-gap-27-renewal-descent.md) now also has a separate finite certificate through **221508296079052469497974967309960620590654787957213811647822206283** odd marks, without assuming that the two regimes meet.

## Stable prefixes and exact circular minimum

Write β=log₂3 and i_j=floor(jβ). A repair is legal exactly when i_j−i_(j−1)=2, since gaps under consideration exceed one. The integer i_j is one less than the bit length of 3^j, so all phases used in the prefix computation are exact. Choose R with i_R−i_(R−1)=2, and set L=i_R−1. Such a prefix contains exactly the first R odd marks, whether repaired or not, and later repairs cannot touch it. In particular there is no uncertain final bit. With P=2^L the residue of its seed is

    a + Σ_(j repaired) w_j,    a=−Σ_(j=0)^(R−1) 3^(−1−j)2^i_j mod P,
    w_j=3^(−1−j) 2^(i_j−1) mod P.

The positive sign of w_j comes from subtracting the original odd contribution in the negative affine residue and replacing it with half that contribution. Every admissible word is a unique residue, and residue zero has smallest positive representative P.

Split the eligible marks at their median. Enumerate only spacing-compatible subsets on each side. A left subset retains its last index; the right subset retains its first, with the empty case treated as infinity for the right and minus infinity for the left. Let 2^v be the common lowest power of two dividing every right weight. Store right sums as (residue divided by 2^v, first index), sorted by the first field. For left sum l set t=(−a−l) mod P. The smallest positive combined residue is the first right sum strictly above t, wrapping cyclically once if needed, subject to first-right−last-left≥Q. The quotient comparison is strictly above floor(t/2^v). The strict inequality skips residue zero; if there is only a zero candidate the positive value is P. Scan the rejected boundary tags rather than relaxing the spacing across the split.

This exact search gives:

| Gap | R | L | Left bank | Right bank | Minimum positive residue |
|---:|---:|---:|---:|---:|---:|
| 27 | 64 | 100 | 22 | 22 | 4128381694240440565169544187 |
| 27 | 300 | 474 | 225488 | 225488 | 785391021259322337473949356761170236920722575977779615877321423723594010835068915587790036961214659848036685474930720773609363694427 |
| 45 | 512 | 810 | 2763052 | 2770662 | 2775594636013080430547094949780172977520962200091851990883744592352444715200267188233502523976696837367636584036727530093528808083233238201628066607641556904224012559391866026636760321762527938839523008798287988795608996439899659259 |

The minimizers in the final two rows use indices (4,35,84,113,151,185,218,254,289) and (24,115,163,219,274,336,387,448,500), respectively. The final row has bit length 769; the largest number of incompatible right tags skipped for one left query was 111. The code below gives an independent replay without needing to store all left sums or widen the right sums to L bits.

## Finite arithmetic bridge

For r odd marks put k=ceil(rβ). Failure requires

    x ≤ (r/3)·3^r/(2^k−3^r),

because the carry is C=Σ3^(r−1−j)2^i_j over actual positions and each term is at most 3^(r−1). Exhausting r=2,…,63 gives 3701 gap-27 configurations and 1462 gap-45 configurations, all satisfying strict descent at their smallest positive seed >1. For r=1 the terminal inequality is x>1, so the sole exception is seed 1. The maximum floors of the displayed bound on 64≤r<300 and 64≤r<512 are 27071 and 99729 respectively, far below the common 100-bit prefix minimum.

For a reduced approximation p/q with |β−p/q|<q^(−2), if r≤q/2 then k−rβ>1/(2q) and failure implies x<rq (use 2^δ−1≥δ ln 2 and 2/(3 ln 2)<1). The two certified approximations are

    gap 27 p = 702164685767874553294755684930763213148600868886972552128155609855
           q = 443016592158104938995949934619921241181309575914427623295644412566
    gap 45 p = 3456479965974452268626125476129
           q = 2180796053156940756896192173706.

To certify them without floating arithmetic, enclose ln 2 and ln 3 on scale 2^700 using 400 terms of 2Σ a^(2j+1)/[(2j+1)b^(2j+1)] for (a,b)=(1,3),(1,2). Sum termwise floors; adding 401 to that integer sum is an upper bound (rounding plus tail below one scale unit). Check gcd(p,q)=1 and bound |q ln 3−p ln 2| by ln 2/q from the intervals. The gap-27 terminal bound rq is below the 474-bit prefix minimum for every r≤q/2=221508296079052469497974967309960620590654787957213811647822206283. The gap-45 bound is below the 810-bit prefix minimum for every r≤10³⁰. Together with the short-prefix and direct checks, these ranges reach from r=1 up to their stated endpoints.

## Effective tail for gap 45

Write γ=β−1. The rank of legal positive slot j is floor(jγ). Gap 45 gives compressed rank separation ≥floor(45γ)=26. The number A_m of 26-separated subsets of m consecutive ranks obeys A_m=A_(m−1)+A_(m−26) for m≥26, with A_m=m+1 for 0≤m<26. The rational ρ=1.0976 satisfies (ρ−1)ρ²⁵>1 and m+1≤5ρ^m at those initial points, so A_m≤5ρ^m.

An L-bit factor needs mechanical sites from two before its left endpoint through its first excluded right site. The base rotation has at most L+4 such ordinary patterns; allow one additional type at the left boundary of the positive orbit. The potential marked sites (unmoved positions) in L+1 physical sites number at most α(L+1)+1, α=1/β; the legal slots among them number at most γ times that plus one, at most 0.3691L+2. Therefore for the number P_L of preterminal factors,

    P_L+1 ≤ 8(L+5)2^(0.0496 L).

The numerical bound uses (γ/β)log₂(1.0976)<0.0496; the same log series certifies it. It also prices any window entering from the right by a one-bit move. Terminal windows are not used.

The loose explicit [Rhin crossing bound used in the previous certificate](https://github.com/eliottcassidy2000/math/commit/d3315a861b1c60fa7181960410843b5f9c2eddf7) gives x≤2¹⁴r¹⁵ on a failure. A positive q-step cycle has minimum <2¹⁴q^14.3 by [Simons–de Weger, Corollary 13, p. 61](https://math.deweger.net/papers/%5B35%5DSidW-3n%2B1-ActaArith%5B2005%5D.pdf#page=11): both local-minimum count and odd-step count are at most q, and exp(13.3·0.46057)<2¹⁴. The trivial cycle also satisfies this upper bound.

On any putative failure at r>10³⁰ the 810-bit prefix implies y=log₂x≥768, so it is enough to check the estimates for y≥735. Let L=ceil log₂(1024(x+1)), which is at most y+12. If q≤P_L then

    log₂(2¹⁴q^14.3) ≤ 14+14.3[log₂(8(y+17))+0.0496(y+12)] < y.

The strict inequality holds at y=735 by log₂(8·752)<12.6, and the derivative of the right-hand upper expression is less than one thereafter. The same estimates give P_L+1<x. For z=log₂r≥99, L≤15z+26, so P_L+1<r/2 and L+2<r/2; verify at z=99 and then compare logarithmic derivatives with 1. Thus the first P_L+1 starting windows fit before the terminal crossing. Their preterminal states are <16(x+t) by the bounded log-slope strip and the affine carry, and hence below 2^L at the starting times. A duplicate parity word means equal residues modulo 2^L and now equal integers. Their cycle lies wholly before the crossing and has minimum at least x (all preterminal slopes are nonnegative). The preceding upper bound contradicts this. All r are now covered for Q=45. Nothing here bridges gap 27 past its explicit finite range.

## Small exact replay for the circular search

```js
function minimum(R,Q){
 let p=1n, pos=[];
 for(let j=0;j<=R;j++,p*=3n)pos.push(p.toString(2).length-1);
 if(pos[R]-pos[R-1]!==2)throw Error("unstable prefix");
 let L=pos[R]-1,P=1n<<BigInt(L),i3=P%3n===1n?(2n*P+1n)/3n:(P+1n)/3n,a=0n,b=i3,u=[];
 const mod=(x,m)=>(x%m+m)%m;
 for(let j=0;j<R;j++,b=b*i3%P){
   a=mod(a-(b<<BigInt(pos[j])),P);
   if(j&&pos[j]-pos[j-1]===2)u.push([j,mod(b<<BigInt(pos[j]-1),P)]);
 }
 const mid=u.length>>1, v=BigInt(pos[u[mid][0]]-1), P1=P>>v, tagbits=10n, tags=1023n;
 const A=u.slice(0,mid),B=u.slice(mid).reverse(),right=[tags];
 function visitRight(i,first,sum){
   for(let j=i;j<B.length;j++){const [k,w]=B[j];if(first-k<Q)continue;
     const t=(sum+(w>>v))%P1;right.push((t<<tagbits)|BigInt(k));visitRight(j+1,k,t);
   }
 }
 visitRight(0,Infinity,0n);right.sort((a,b)=>a<b?-1:a>b?1:0);
 let best=P, left=0;
 function visitLeft(i,last,sum){
   left++;
   const t=mod(-a-sum,P), key=((t>>v)+1n)<<tagbits;
   let lo=0,hi=right.length;
   while(lo<hi){const j=(lo+hi)>>1;if(right[j]<key)lo=j+1;else hi=j;}
   let s=lo===right.length?0:lo;
   while((right[s]&tags)<BigInt(last+Q)){if(++s===right.length)s=0;}
   const x=mod(((right[s]>>tagbits)<<v)-t,P)||P;if(x<best)best=x;
   for(let j=i;j<A.length;j++){const [k,w]=A[j];if(k-last>=Q)visitLeft(j+1,k,mod(sum+w,P));}
 }
 visitLeft(0,-10000,0n);return [L,left,right.length,String(best)];
}
```

## Archive comparisons

- [Ancestral carrier envelopes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8766-L8778) motivate bounding all later repairs from one untouched prefix rather than enumerating descendants.
- [Exact mod-25 free-pair split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25421-L25433) keeps the named compatibility test. The cross-split spacing tag plays that role in the circular sum bank.
- [Exposed boundary-gap packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53564-L53576) keep the endpoint rather than assigning a generic tolerance. The exact choice of L removes the uncertain incoming mark instead of treating its bit as independent.
