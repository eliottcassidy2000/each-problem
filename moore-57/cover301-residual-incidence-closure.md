# Conditional Moore-57 change-cover rigidity through 301

This closes the residual-shore arithmetic left open by the [cover301 geometry and recovery certificate](https://github.com/eliottcassidy2000/each-problem/commit/d6642c1792e74cc53bb0348ba157d4ebd270c20c). **Conditional conclusion:** for two actual degree-57 diameter-two Moore graphs on the same labels, a change-cover of size at most 301 yields the supported isomorphism of the preceding cover method. This is not an existence or nonexistence result for a single graph.

The [cover300 result](https://github.com/eliottcassidy2000/each-problem/commit/4d6c17a6be4f68cd582181e246e05b8ea6eca560) handles smaller covers. Keep its notation: $C$ has size $c=301$, $X$ is the discarded outside set with $|X|\le6$, $R_0\subset C$ is the unresolved centre set of size $r$, and $f=A1_{R_0}$ in the actual graph used for the recovery. Write $S=\sum_C f$, $Z=\sum_X f$, $E=57r-S-Z$. The retained outside rows have $f=0$ or $f\ge2$. The new geometry supplies $S\ge15r+2Z$ and the same pair/adjacency charges. Use $M=2949$ as an upper bound for the number of retained outside rows.

## Small ranks

The [joint outside pair bound](https://github.com/eliottcassidy2000/each-problem/commit/167c799d174cddd66e919f0f43defc78fe7a939a) gives $r(57-r)\le c+|X|$, ruling out $7\le r\le50$. For $r=6$, retain the square slack in the same bound:
$$r(r-1)\ge 57r-c-|X|+\sum_{w\in C\cup X}(f(w)-1)^2.$$
Indeed the sum of the residual pair charges in $C$ and $X$ uses $d(d-1)=d-1+(d-1)^2$, and the retained outside charge is at least $E$. Hence the sum of squares is at most one; in particular $S\le302$ and $Z\le7$. This forces $E\ge33$, already larger than the entire pair budget $r(r-1)=30$.

## Large ranks: a strict capacity contradiction rather than exact equality

The previous adjacency-enhanced Jensen test leaves only $r=138,139,140,141$ at $S=15r,Z=0$. It suffices to start at those minimum values: its two branches are increasing in $S$ at fixed $Z$, and at $S=15r+2Z$ are increasing in $Z$, as follows from the derivatives in cover297 with $c=301,M=2949,r\ge51$. For the remaining integer ledger write $T=S-15r$ and define
$$
D=S-7c,\qquad
L=r(r-1)-(14S-56c+7r)-E.
$$
Let $P_C=\sum_{w\in C}(f(w)-7)_+$, and $P_O=\sum_{w\notin C\cup X}(f(w)-2)_+$. The internal charge minus $14S-56c+7r$ is the sum of $(f-7)^2$ on $R_0$ and $(f-7)(f-8)$ on $C\setminus R_0$. It dominates $\sum_C(7-f)_+=P_C-D$. The retained outside charge in excess of $E$ dominates $3P_O$ because $f(f-2)\ge3(f-2)$ for integer $f\ge3$ and is zero for the other allowed values. The discarded pair charges are nonnegative. Therefore
$$P_C+3P_O\le D+L,\qquad P_O\ge o:=\max(0,E-2M).$$
In particular discard $V:=D+L-3o<0$. Keeping only these necessary inequalities is enough.

For every retained outside site $w$ with $f(w)=2$, the Moore identity gives $Af(w)=r-2$. Set $a_w=d_C(w)$. Relative to the baseline $7$ on $C$ and $2$ outside, the total deviation on the neighbors of $w$ is $r-116-5a_w$. When $a_w\le4$ this is at least $(r-136)(5-a_w)$, since $r\le141$. Sum the positive deviations: each physical site is charged by at most 57 neighbors. Thus the number of edges from $C$ to the $f=2$ bank is at least
$$5(E-3P_O)/2-57(P_C+P_O+Z)/(r-136).$$
Here the size of the bank is at least $(E-3P_O)/2$ since an outside site with $f\ge3$ contributes at most $3(f-2)$ to $E$; the positive deviation on $X$ is at most $Z$.

On the other hand the *whole* exterior cut has at most $57c-2S+7r+P_C$ edges. Indeed $\sum_{w\in R_0}d_C(w)=S$ and $\sum_{w\in C\setminus R_0}d_C(w)\ge \sum_{w\in C\setminus R_0}f(w)\ge S-7r-P_C$. Put $q=r-136$. In the loss from the lower-minus-upper bound, the coefficients of $P_C,P_O$ are $1+57/q$ and $15/2+57/q$. The latter is less than three times the former. Thus the worst possible loss under the ledger occurs at $P_O=o$, $P_C=V$. After multiplication by $2q$, the resulting strict-excess test is
$$
(5E-2(57c-2S+7r))q-(2q+114)V-(15q+114)o-114Z>0.
$$
There are 13 remaining integer candidates, all passing. The least excess in these scaled units is 126, at $(r,T,Z)=(140,0,0)$. Thus no large $r$ survives.

### Integer replay of the residual bank
~~~js
const c=301,M=2949;
function J(r,S,E){
  const I=(2*S+r)**2-4*c*S-c*r,t=4*c*r*(r-1);
  return Math.max(M*(I+4*c*E-t),M*(I-4*c*E-t)+4*c*E*E);
}
let first=[],count=0,min=Infinity;
for(let r=51;r<=301;r++){
  if(J(r,15*r,42*r)>0)continue;
  first.push(r);
  // L>=0 gives 13T-Z <= r(r-1)-259r+56c, and 2Z<=T.
  for(let T=0;25*T<=2*(r*(r-1)-259*r+56*c);T++)for(let Z=0;2*Z<=T;Z++){
    const S=15*r+T,E=42*r-T-Z;
    if(E<0 || J(r,S,E)>0)continue;
    const D=S-7*c,L=r*(r-1)-(14*S-56*c+7*r)-E;
    const o=Math.max(E-2*M,0),V=D+L-3*o;
    if(V<0)continue;
    const q=r-136;
    const excess=(5*E-2*(57*c-2*S+7*r))*q-(2*q+114)*V-(15*q+114)*o-114*Z;
    count++;min=Math.min(min,excess);
    if(excess<=0)throw Error("residual candidate");
  }
}
if(first.join()!=="138,139,140,141"||count!==13||min!==126)throw Error("replay");
~~~

Consequently $r\le5$. The symmetric endpoint choice of [cover300, §4](https://github.com/eliottcassidy2000/each-problem/commit/4d6c17a6be4f68cd582181e246e05b8ea6eca560) gives $399\le301+84+6+5=396$ if seven disjoint same-sign resolved changes exist, impossible. The previously established residual small-cover finish now applies. The new capacity argument uses the actual neighbor equation, not arbitrary labelings of near-equality deficits.

Archive lenses: [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) distinguishes an aggregate score from its attached contacts; [named matroid basis covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) suggest charging the same physical budget before maximizing; [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) is a separate example where the dimension of the exceptional bank does not control its named incidence.
