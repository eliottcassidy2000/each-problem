# S22 transfer: exact degree-five minimax dual for all six anchored seven-sector banks

Source: [mac-mini S22](https://github.com/eliottcassidy2000/math/commit/6da5f7a17a257c4e7255e6378be60cd1f2a9bdc5), particularly [the actual unified gK8 script](https://github.com/eliottcassidy2000/math/blob/6da5f7a17a257c4e7255e6378be60cd1f2a9bdc5/04-computation/lrc14_THREAD4_unified_gK8_all_rows_macmini.py). Its quartic majorant is q0+q3/10+q6, where q_t is the mass missing t of six inner sectors; zero is an anchored clock. Here we give a fifth-degree improvement and a matching minimax lower certificate, not just a feasible LP output. This is a finite-span result, not LRC for unrestricted speeds.

## Exact dual

Let g be a nonnegative readout on t=0,...,6 dominating 1[t=0], given by a polynomial of degree at most five in t. Its sixth forward difference is zero, so

g0 + 15g2 + 15g4 + g6 = 6g1 + 20g3 + 6g5.

Thus any such g, on a fixed atom q, obeys

sum g_t q_t >= q0 + min(q1/6,q3/20,q5/6).

Indeed the odd-side cost is at least the right-side constraint times this minimum, and the right-side constraint is at least g0>=1; nonnegative even costs can only increase the answer. Each of the three elementary choices (g0=1, exactly one nonzero odd g_j=1/binom(6,j)) gives equality for its respective cheapest atom. Therefore the feasible fifth-degree minimax problem over a finite family reduces to mixing three elementary duals. In particular if the middle dual maximizer has q3/20 <= min(q1/6,q5/6), the middle dual is globally minimax on that family. The integer vector is g=(20,0,0,1,0,0,0), Newton coefficients (20,-20,20,-19,16,-10). It dominates the original target and is pointwise no worse than the source quartic gK8/10, dropping q6 altogether and halving the q3 charge. The inequality is strict on every nonempty physical anchored bank: a neighborhood of x=0 has q6>0.

## Exact bank census

For each source bank, enumerate every primitive set E={0,e1,...,e_(k-1)} with positive distinct e_i<=H and count exact lengths between the breakpoints j/(7e_i). The following table gives the full optimum; each argmax also has the middle odd direction cheapest (proof certificate: see literal integer atom in replay).

| k | H | banks | minimax fifth | quartic max | cap minus fifth | maximizing positive clocks |
|---|---|---|---|---|---|---|
| 8 | 14 | 3431 | 1222/3675 | 2633/7350 | 1439/29400 | 1,2,3,4,5,6,7 |
| 9 | 14 | 3003 | 12373/29400 | 3259/7350 | 308611/4204200 | 1,2,3,4,5,6,7,8 |
| 10 | 14 | 2002 | 5981/11760 | 37/70 | 14647/152880 | 1,2,3,4,5,6,7,8,9 |
| 11 | 14 | 1001 | 103231/176400 | 26603/44100 | 321197/2293200 | 1,2,3,4,5,6,7,8,9,10 |
| 12 | 15 | 1365 | 5449/8400 | 29287/44100 | 1751/8400 | 1,2,3,4,5,6,7,8,9,10,12 |
| 13 | 16 | 1820 | 60383/88200 | 61529/88200 | 27817/88200 | 1,2,3,4,5,6,7,8,9,10,12,15 |

All rows are therefore certified optimally within the degree-five nonnegative majorant model, by one primal-maximizing atom and a single shared dual. In total 12622 primitive banks. These data do not address arbitrary span or the decorrelation tail; the extra read (fifth factorial moment) is a separate hypothesis when only four moments are available.

## Standalone exact JavaScript replay
Integer breakpoints and midpoints, with safe integer magnitudes on these fixed banks. No floating optimization. The output includes the seven atom numerators of each maximizing witness and checks the minimax inequality.

```js
console.log(JSON.stringify((function(){
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(a,b)=>{let g=gcd(a,b);return [a/g,b/g]};
const rows=[];for(const [k,H,cn,cd] of [[8,14,2243,5880],[9,14,1979,4004],[10,14,55,91],[11,14,66,91],[12,15,6,7],[13,16,1,1]]){let L=1;for(let j=1;j<=H;j++)L=L*j/gcd(L,j);const D=7*L;let best=-1,bank=0,arg=[],qq=[],old=-1;function rec(next,a){if(a.length===k-1){if(a.reduce(gcd)!==1)return;bank++;let p=new Set([0,D]);for(let e of a){let s=L/e;for(let j=0;j<=7*e;j++)p.add(j*s)}let b=[...p].sort((a,b)=>a-b),q=Array(7).fill(0);for(let i=1;i<b.length;i++){let mask=0;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);let hits=0;for(let t=1;t<7;t++)hits+=(mask>>t)&1;q[6-hits]+=b[i]-b[i-1]}if(q.reduce((a,b)=>a+b,0)!==D||q.some(x=>!Number.isSafeInteger(x)))throw Error("noninteger ledger");let val=20*q[0]+q[3];old=Math.max(old,10*q[0]+q[3]+10*q[6]);if(val>best){best=val;arg=a.slice();qq=q}return;}for(let e=next;e<=H-(k-2-a.length);e++)rec(e+1,[...a,e])}rec(1,[]);if(6*qq[3]>20*Math.min(qq[1],qq[5]))throw Error("not minimax");if(best*cd>=20*D*cn)throw Error("cap fails");rows.push({k,H,D,bank,best:frac(best,20*D),arg,qq,old:frac(old,10*D),margin:frac(20*D*cn-best*cd,20*D*cd)})}return rows;
})(),null,2));
```

## Other archive lenses

[The killer-collapse sieve](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4598-L4606) distinguishes an actual elimination from an almost-vacuous count; the fifth-difference relation is an actual signed elimination. [Residue-liar family](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28911-L28919) supplies the role of an explicit sharp witness, not just a numerical maximum. [Unresolved H=21 exclusion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63945-L63953) distinguishes closing one finite register from proving a universal exclusion. Atlas lenses: fixed-fiber ledger, hidden mixed direction, proof extraction. Euclid's balanced complement-probe loss result provides a useful parallel: a named extremal row supports a sharp dual obstruction, rather than just a mean cost.
