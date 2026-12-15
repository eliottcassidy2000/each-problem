# Five-prime hitting sets for large sharp tents

This extends the [four-edge wheel exclusion](https://github.com/eliottcassidy2000/math/blob/5fd0e0a39e218c4e8f2295aad44a65b3ee2a2b19/research/gilbreath-sharp-tents-prime-power-only-three-wheel231.md) and uses the same central reflection as the [exact base-five cutoff](https://github.com/eliottcassidy2000/math/blob/ee1e1cdba9c35f8a66be49d4d17c4bfed4d245c0/research/gilbreath_base_five_tent_scale_wheel_3003_cutoff_20261215.md).

**Theorem.** Suppose the width parameter is q and every prime label exceeds the largest indicated wheel prime. If gcd(s,15)=1:
- For q≥44, at least two of 7,11,13 divide the scale s.
- For q≥61, at least three of 7,11,13,17 divide s.
- For q≥131, at least four of 7,11,13,17,19 divide s.
- For q≥135, 7·11·13 divides s, and at least one of 17 and 19 divides s. In particular, q≥135 forces s≥17017 in this branch.

Each pair {a,b} of the indicated large primes is an edge: if neither a nor b divides s, the scale is a unit modulo 15ab. The exact wheel test says that at the claimed width no such complete walk survives. Every pair must therefore meet the set of primes dividing s. For the final assertion, individual wheels 105,165,195 force 7,11,13 respectively from q≥135 by the four-edge certificate. The bounds are necessary, not a claim of realizability or minimality for the combined family.

| pair | wheel | last complete unit walk | first empty rising frontier |
|:--|--:|--:|--:|
| 7,11 | 1155 | 25 | 37 |
| 7,13 | 1365 | 31 | 37 |
| 7,17 | 1785 | 31 | 37 |
| 7,19 | 1995 | 31 | 37 |
| 11,13 | 2145 | 43 | 52 |
| 11,17 | 2805 | 43 | 52 |
| 11,19 | 3135 | 50 | 52 |
| 13,17 | 3315 | 60 | 90 |
| 13,19 | 3705 | 70 | 127 |
| 17,19 | 4845 | 130 | 135 |

## Exact recurrence

Divide labels by 2s and gaps by s modulo the wheel. The state (x,g) records the most recent label and half-gap after the initial two equal half-gaps. At step t, choose g'=g±t and advance to (x+g',g') if the new label is a unit. The rising half of a width-q tent uses t=1,…,q and ends just to the right of the central half-gap. Reverse the other half and negate all its normalized labels. Its central state must then be (g−x,g). Conversely two reachable central states related this way glue, because the shared gap agrees and the labels are related by reflection. Thus a single rising frontier suffices, with no separate search of the descending half. Once it empties, no longer tent can pass the wheel.

These wheels all include 3 and 5. In particular, this result does **not** rule out powers of three. Nor do separately admissible smaller wheels guarantee joint admissibility or a consecutive-prime occurrence.

```js
function cut(D,Q){const U=new Uint8Array(D);function g(a,b){return b?g(b,a%b):a}for(let i=1;i<D;i++)U[i]=+(g(i,D)===1);
let A=new Int32Array(D*D),B=A.slice(),M=new Uint16Array(D*D),n=0,last=-1,q=0;
for(let x=0;x<D;x++)if(U[x])for(let d=0;d<D;d++)if(U[(x+d)%D]&&U[(x+2*d)%D]){let k=((x+2*d)%D)*D+d;A[n++]=k;M[k]=1;}
for(;n&&q<=Q;q++){for(let i=0;i<n;i++){const k=A[i],x=k/D|0,d=k-x*D;if(M[(d-x+D)%D*D+d]===q+1){last=q;break;}}
let j=0,f=q+2,t=(q+1)%D;
for(let i=0;i<n;i++){let k=A[i],x=k/D|0,d=k-x*D;
let u=d+t;if(u>=D)u-=D;let y=x+u;if(y>=D)y-=D;let w=y*D+u;if(U[y]&&M[w]!==f){M[w]=f;B[j++]=w;}
u=d-t;if(u<0)u+=D;y=x+u;if(y>=D)y-=D;w=y*D+u;if(U[y]&&M[w]!==f){M[w]=f;B[j++]=w;}
}n=j;[A,B]=[B,A];}
return {D,q,last,n};}
const expected=[[1155,37,25],[1365,37,31],[2145,52,43],[3003,97,71],[1785,37,31],[2805,52,43],[3315,90,60],[1995,37,31],[3135,52,50],[3705,127,70],[4845,135,130]];
for(const [D,q,last] of expected)
 if(JSON.stringify(cut(D,400))!==JSON.stringify({D,q,last,n:0})) throw Error(D);
```
